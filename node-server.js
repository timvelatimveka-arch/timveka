import NodeID3 from 'node-id3'
import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url)
//const __dirname = "/var/data/"
import http from 'http'
const bodyparser = import("body-parser")
const mv = import("mv")
const moveFile = import("move-file")
import {Server} from 'socket.io'
const uri = "mongodb://localhost:27017"
import upload from 'express-fileupload'
import fetch from 'node-fetch'
import fs from 'fs'
import cors from 'cors';
import {spawn} from "child_process";
import dns from 'node:dns/promises'
import { MongoClient } from 'mongodb'
import ffmpeg from 'fluent-ffmpeg'
import ffmpegStatic from 'ffmpeg-static'
import ffprobeStatic from 'ffprobe-static'

ffmpeg.setFfmpegPath(ffmpegStatic);
ffmpeg.setFfprobePath(ffprobeStatic.path);

let disbursalPool = []

async function compressUploadedVideo(uploadedFile, finalOutputPath) {
  // 1. Create a unique temporary file path in the OS temp folder
  const tempId = crypto.randomBytes(16).toString('hex');
  const ext = path.extname(uploadedFile.name) || '.mp4';
  const tempInputPath = path.join(os.tmpdir(), `upload-${tempId}${ext}`);

  try {
    // 2. Write the incoming buffer to the temp file
    // (Note: If your middleware already uses temp files, use uploadedFile.tempFilePath instead)
    if (uploadedFile.tempFilePath && fs.existsSync(uploadedFile.tempFilePath)) {
      fs.copyFileSync(uploadedFile.tempFilePath, tempInputPath);
    } else {
      await fs.promises.writeFile(tempInputPath, uploadedFile.data);
    }

    const originalSizeBytes = uploadedFile.size;
    const targetSizeBytes = originalSizeBytes * 0.5;

    // 3. Probe and compress
    await new Promise((resolve, reject) => {
      ffmpeg.ffprobe(tempInputPath, (err, metadata) => {
        if (err) return reject(err);

        const durationSeconds = metadata.format.duration;
        if (!durationSeconds || durationSeconds <= 0) {
          return reject(new Error('Could not determine video duration.'));
        }

        const totalTargetBitrateKbps = Math.floor((targetSizeBytes * 8) / durationSeconds / 1000);
        const audioBitrateKbps = 128;
        const videoBitrateKbps = Math.max(totalTargetBitrateKbps - audioBitrateKbps, 100);

        ffmpeg(tempInputPath)
          .videoCodec('libx264')
          .videoBitrate(`${videoBitrateKbps}k`)
          .audioCodec('aac')
          .audioBitrate(`${audioBitrateKbps}k`)
          .outputOptions([
            '-preset fast',
            '-movflags +faststart'
          ])
          .on('end', () => resolve())
          .on('error', (encodeErr) => reject(encodeErr))
          .save(finalOutputPath); // Writes compressed file directly to final storage
      });
    });

    return finalOutputPath;
  } finally {
    // 4. Always clean up the temporary file, even if compression fails
    if (fs.existsSync(tempInputPath)) {
      await fs.promises.unlink(tempInputPath).catch(() => {});
    }
  }
}


let __dirname;
// 1. Safely emulate __dirname depending on your module system
const currentDir = typeof __dirname !== 'undefined' 
  ? __dirname 
  : path.dirname(fileURLToPath(import.meta.url));

// 2. Traverse upward until package.json is found
export function getProjectRoot(startDir = currentDir) {
  let dir = startDir;
  while (dir !== path.parse(dir).root) {
    if (fs.existsSync(path.join(dir, 'package.json'))) {
      return dir;
    }
    dir = path.dirname(dir);
  }
  return startDir; // Fallback to current directory if not found
}

__dirname = getProjectRoot()


/* 
const mongoClient = new MongoClient("mongodb+srv://timvekacomms_db_user:o7OXWPQx2XwbV8Vc@mainbrainrepo.vkyxsjs.mongodb.net", { monitorCommands: true });
mongoClient.connect()// Enable command monitoring for debugging
*/
const mongoClient = new MongoClient(uri, { monitorCommands: true });
mongoClient.connect()// Enable command monitoring for debugging


import express from 'express'
import { Readable, PassThrough } from "node:stream"
const {zlib} = import("node:zlib")
const app = express()

const server = http.createServer(app)

const port = process.env.PORT || 4000
const HOST = "0.0.0.0"

const io = new Server(server, {
  cors: {
    origin: ["https://timveka.site", "https://timveka.site", "http://localhost:4000"],
    methods: ["GET", "POST"]
  }
});


const tempDir = path.join(__dirname+"/TempHls")



app.use(cors())
app.use(express.json({limit:"1mb"}));
app.use(upload());
app.use(express.static(__dirname));
app.use(express.static(__dirname+'/Images'));
app.use(express.static(__dirname+'/Assets'));



let disbursalsPool = []

//Date and time
let currentDate;
let currentMonth;
let currentMonthString;
let currentYear;
let currentHours;
let currentMins;

async function allocateTime(){
	
	let date = new Date()
	
	let months = ["January", "February", "March", "April" , "May" , "June" , "July" , "August" , "September" , "October" , "November" , "December"]
	
	currentDate = date.getDate();
	currentMonth = date.getMonth();
	currentYear = date.getFullYear();
	currentMonthString = months[currentMonth];
	currentHours = date.getHours();
	currentMins = date.getMinutes();
	
}




let serverTime = {
	"date":currentDate,
	"month":currentMonth,
	"year":currentYear,
	"hours":currentHours,
	"mins":currentMins
};

let dayTrack = 0

let onboardRates = null

//////////////////////////////////////////////Tools///////////////////////////////////////////////////

const checkIfSocketActive = async(userId)=>{
	
	let output = false
	
	try{
		
		let getSockets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-sockets"})
		
		let sockets = getSockets.body 
		
		let search = sockets.find((sockets)=>{
			return sockets.userId === userId
		})
		
		if(search){
			output = search.active
		}
		
	}catch(error){
		console.log(error)
	}
	
	return output
	
}

const addUserSocket = async(userId)=>{
	let output = false
	try{
		
		let getSockets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-sockets"})
		
		let sockets = getSockets.body 
		
		let newSocketData = {
			"userId": userId,
			"active": true,
			"mediaId": null,
			"format":null
		}
		
		sockets.push(newSocketData)
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-sockets"},{$set:{"body":sockets}})
		
		output = true
		
	}catch(error){
		console.log(error)
	}
	return output
}
async function updateAudioTagsNode(filePath, title, genre, producers) {
  const producerString = Array.isArray(producers) 
    ? producers.join(', ') 
    : producers;

  const tags = {
    title: title,
    artist: 'timveka.site', // Enforced artist field
    genre: genre,
    performerInfo: producerString, // Maps to TPE2 (Album Artist / Band)
    userDefinedText: [
      {
        description: 'PRODUCER',
        value: producerString
      }
    ]
  };
  

  try {
    // NodeID3.update merges new tags with existing ones and overwrites the file
    await NodeID3.update(tags, filePath);
    console.log(`Successfully updated tags for: ${path.basename(filePath)}`);
  } catch (error) {
    console.error('Failed to update ID3 tags:', error);
    throw error;
  }
}
async function timeProcessor(){
	const now = new Date();
    const timezoneOffsetMinutes = now.getTimezoneOffset();
    
    // getTimezoneOffset() returns the difference in minutes between UTC and local time.
    // It returns a positive value if the local time zone is behind UTC (e.g., -120 for GMT+2)
    // and a negative value if the local time zone is ahead of UTC (e.g., 60 for GMT-1).
    // To get the offset in hours as we typically understand it (e.g., +2 for GMT+2),
    // we need to divide by -60.
    
    const timezoneOffsetHours = Math.round(timezoneOffsetMinutes / -60);
	
	allocateTime()
	
	serverTime["date"] = currentDate,
	serverTime["month"] = currentMonth,
	serverTime["year"] = currentYear,
	serverTime["hours"] = currentHours,
	serverTime["mins"] = currentMins
	serverTime["timezone"] = timezoneOffsetHours
	
	let d1 = serverTime.date
	let m1 = serverTime.month
	let y1 = serverTime.year
	
	if(
		d1 != dayTrack
	){
		dayTrack = d1
	}
	
	dayTrack = serverTime.date
	
}

function checkTime(date){
    let output = false 
    
    if(serverTime.timezone == date.timezone){
        if(
            serverTime.date == date.date &&
            serverTime.month == date.month &&
            serverTime.year == date.year
            ){
            output = true
        }
    }else{
        let utz = date.timezone 
        let stz = serverTime.timezone 
        let diff = utz-stz 
        let targetHours = serverTime.hours + diff
        if(
            serverTime.month == date.month &&
            serverTime.year == date.year
            ){
            if(date.date == serverTime.date){
                output = true
            }else{
                if(date.hours == targetHours || date.hours == targetHours+1 || date.hours == targetHours-1){
                    output = true
                }
            }
        }
    }
    
    return output
}	

async function evaluateUserAccounts(){
	
	try{
		
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		
		for(var i=0; i<users.length; i++){
			
			let user = users[i]
			
			if(user.endDate){				
				
				let expirationDate = user.endDate
				
				let y1 = serverTime.year 
				let y2 = expirationDate.year 
				let m1 = serverTime.month 
				let m2 = expirationDate.month
				let d1 = serverTime.date
				let d2 = expirationDate.date
				
				if(y1 == y2){
					//date within year of expiry 
					if(m1 == m2){
						//month in month of expiry 
						if(d2 > d1){
							//if end date is greater than server date
							user.subscribed = false
						}
					}
				}
			}
			
		}
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
		
	}catch(error){
		console.log(error)
	}
	
}

async function checkConnection(urlString) {
	try {
		// Extract just the hostname ("www.floatrates.com") from the full URL
		const { hostname } = new URL(urlString);
		await dns.lookup(hostname);
		return true;
	} catch (error) {
		console.log("url not responsive:", error.code || error.message);
		return false;
	}
}

async function getRates() {
	const url = "http://www.floatrates.com/daily/usd.json";
	let output = null;
	try{		
		// 1. Await the connection check
		if (await checkConnection(url)) {
			const res = await fetch(url);
			
			// 2. Use .text() to get the JSON string directly (or JSON.stringify(await res.json()))
			const response = await res.json();
		
			await mongoClient
			.db("CriterionDev")
			.collection("Main")
			.updateOne({ name: "exchange-rates" }, { $set: { body: response } });
		
			output = response;
			onboardRates = output;
		} else {
			// Note: Verify whether this collection should be "Main" or "MainData"
			const doc = await mongoClient
			.db("CriterionDev")
			.collection("MainData")
			.findOne({ name: "exchange-rates" });
		
			output = doc ? doc.body : null;
			onboardRates = output;
		}
	}catch(error){
		console.log(error)
	}
	
	return output;
}


function convertCurrency(to,from,value){
	let output = null 
	
	//Convert back to dollars 
	
	let targetRate = onboardRates[from.toLowerCase()]
	
	let inverse = targetRate.inverseRate
	
	let backToDollars = value*inverse
	
	let targetRateTwo = onboardRates[to.toLowerCase()]
	
	let rate = targetRateTwo.rate
	
	output = backToDollars*rate
	
	return output 
}

function generateCodeDigits(length) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += Math.floor(Math.random() * 10);
  }
  return result;
}
function convertCurrenciesArray(currencies){
	let output = []
	
	for(var i=0; i<currencies.length; i++){
		let currency = currencies[i]
		output.push(currency.toUpperCase())
	}
	
	return output
}
function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

function generateUserId(){
	let output = "TMV-"
	for(var i=0; i<5;i++){
		output += getRandomInt(9)
	}
	return output
}

function generateByPassCode(){
	let output = ""
	
	for(var i=0; i<4;i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output
}
async function filterTracks(tracks,mode){
	let output = []
	
	for(var i=0; i<tracks.length; i++){
		let track = tracks[i]
		if(mode == 1){
			if(track.beat == true){
				output.push(track)
			}
		}
		if(mode == 2){
			if(track.beat == false){
				output.push(track)
			}
		}
	}
	
	return output
}

function processTrackEventOrder(tracks){
	let output = null 
	
	let rearranged = tracks.sort((a,b)=>{
		a.plays-b.plays
	})
	
	output = rearranged
	
	return output
}
function searchVibes(vibes,pattern){
	let output = false 
	
	for(var i=0; i<vibes.length; i++){
		let vibe = vibes[i]
		if(pattern.test(vibe) == true){
			output = true
		}
	}
	
	return output
}

function searchInstruments(instruments,pattern){
	let output = false 
	
	for(var i=0; i<instruments.length; i++){
		let instrument = instruments[i]
		if(pattern.test(instrument) == true){
			output = true
		}
	}
	
	return output
}

function searchTracks(tracks,searchInput,targetUserId,tracksBeats){
	let output = []
	
	let pattern = new RegExp(searchInput)
	
	/*
		* tracksBeats = true for beats; false for tracks
	*/
	if(targetUserId){
		
		//when you searching for tracks in client profile or producer profile
		for(var i=0; i<tracks.length; i++){
			let track = tracks[i]
			if(track.ownerId === targetUserId){			
				if(tracksBeats == true){
					if(track.beat == true){						
						let instruments = track.instruments 
						let vibes = track.vibes
						if(pattern.test(track.title) == true){
							output.push(track)
						}else{
							if(searchInstruments(instruments,pattern) == true){
								output.push(track)
							}
							if(searchVibes(vibes,pattern) == true){
								output.push(track)
							}
						}
					}
				}else{
					if(track.beat == false){						
						let instruments = track.instruments 
						let vibes = track.vibes
						if(pattern.test(track.title) == true){
							output.push(track)
						}else{
							if(searchInstruments(instruments,pattern) == true){
								output.push(track)
							}
							if(searchVibes(vibes,pattern) == true){
								output.push(track)
							}
						}
					}
				}
			}
		}
		
	
	}else{
		//when you are searching the general pool
		for(var i=0; i<tracks.length; i++){
			let track = tracks[i]
			if(tracksBeats == true){
				if(track.beat == true){						
					let instruments = track.instruments 
					let vibes = track.vibes
					if(pattern.test(track.title) == true){
						output.push(track)
					}else{
						if(searchInstruments(instruments,pattern) == true){
							output.push(track)
						}
						if(searchVibes(vibes,pattern) == true){
							output.push(track)
						}
					}
				}
			}else{
				if(track.beat == false){						
					let instruments = track.instruments 
					let vibes = track.vibes
					if(pattern.test(track.title) == true){
						output.push(track)
					}else{
						if(searchInstruments(instruments,pattern) == true){
							output.push(track)
						}
						if(searchVibes(vibes,pattern) == true){
							output.push(track)
						}
					}
				}
			}
		}
		
	}
	
	return output
}
function generateTrackId(isBeat){
	let output = null 
	if(isBeat == true){
		output = "B"
	}else{
		output = "T"
	}
	
	for(var i=0; i<4; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output
}

function generateImageId(){
	let output = "PI-"
	
	for(var i=0; i<6; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output
}
async function filterTicketData(tickets,input,passedEvents){
	
	let output = []
	
	let evaluateTicketDate = (ticket,passed)=>{
		let output = false
		
		let d1 = ticket.dateExpiring.date 
		let d2 = serverTime.date 
		let m1 = ticket.dateExpiring.month
		let m2 = serverTime.month 
		let y1 = ticket.dateExpiring.year 
		let y2 = serverTime.year
		
		if(y2 == y1){			
			if(passed == true){
				if(m2 > m1){
					output = true
				}else{
					if(m2 == m1){
						if(d2 > d1 || d2 == d1){
							output = true
						}
					}
				}
			}else{
				if(m2 < m1){
					output = true
				}else{
					if(m2 == m1){
						if(d2 < d1){
							output = true
						}
					}
				}
			}
		}
		
		return output
	}
	
	try{
		//search ticket numbers first
		for(var i=0; i<tickets.length; i++){
			let ticket = tickets[i]
			let pattern = new RegExp(ticket.id)
			if(pattern.test(input) == true){
				if(evaluateTicketDate(ticket,passedEvents)){					
					output.push(ticket)
				}
			}
		}
		//search ticket phone number 
		for(var i=0; i<tickets.length;i++){
			let ticket = tickets[i]
			let number = ticket.contactNumber 
			let pattern = new RegExp(ticket.contactNumber)
			if(pattern.test(input) == true){
				if(evaluateTicketDate(ticket,passedEvents)){					
					output.push(ticket)
				}
			}
		}
		
	}catch(error){
		console.log(error)
	}
	
	return output
}
function generateTicketId(){
	let output = null 
	
	let blueprint = "TMVC-"
	
	for(var i=0; i<4;i++){
		let digit = getRandomInt(9)
		blueprint += digit
	}
	
	return output
}

async function locateUser(userID){
	let output = null 
	
	try{
		
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.userId === userID
		})
		output = user
		
	}catch(error){
		console.log(error)
	}
	
	return output
}

async function locateEvent(eventId){
	
	let output = null 
	
	try{
		
		let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
		let events = getEvents.body 
		let event = events.find((events)=>{
			return events.id === eventId
		})
		output = event
		
	}catch(error){
		console.log(error)
	}
	
	return output
	
}
function generateArtworkId(mode){
	let output ;
	
	if(mode == 0){
		output = "EVA-"
	}else{
		output = "A"
	}
	
	for(var i=0; i<6; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output
}
function generateEventId(){
	let output = "E"
	
	for(var i=0; i<4; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output 
}
function getCountryCode(country){
	
	let codes = {
	  "Australia": "AU",
	  "Afghanistan": "AF",
	  "Albania": "AL",
	  "Algeria": "DZ",
	  "Angola": "AO",
	  "Argentina": "AR",
	  "Armenia": "AM",
	  "Aruba": "AW",
	  "Austria": "AT",
	  "Azerbaijan": "AZ",
	  "Belgium": "BE",
	  "Bahamas": "BS",
	  "Bahrain": "BH",
	  "Bangladesh": "BD",
	  "Barbados": "BB",
	  "Belarus": "BY",
	  "Belize": "BZ",
	  "Bermuda": "BM",
	  "Bhutan": "BT",
	  "Bolivia": "BO",
	  "Bosnia": "BA",
	  "Botswana": "BW",
	  "Brazil": "BR",
	  "Brunei": "BN",
	  "Bulgaria": "BG",
	  "Burundi": "BI",
	  "CFA": "XOF",
	  "CFP": "XPF",
	  "Cambodia": "KH",
	  "Canada": "CA",
	  "Cape Verde": "CV",
	  "Cayman Islands": "KY",
	  "Chili Peso": "CL",
	  "China": "CN",
	  "Colombia": "CO",
	  "Comoros": "KM",
	  "Congo": "CG",
	  "Costa Rica": "CR",
	  "Croatia": "HR",
	  "Cuba": "CU",
	  "Cyprus": "CY",
	  "Czech": "CZ",
	  "Denmark": "DK",
	  "Djibouti": "DJ",
	  "Dominican Republich": "DO",
	  "East Caribbean": "XCD",
	  "Egypt": "EG",
	  "El Salvador": "SV",
	  "Estonia": "EE",
	  "Ethiopia": "ET",
	  "Falkland Islands": "FK",
	  "Finland": "FI",
	  "Fiji": "FJ",
	  "Gambia": "GM",
	  "Georgia": "GE",
	  "Germany": "DE",
	  "Ghana": "GH",
	  "Gibraltar": "GI",
	  "Great Britain": "GB",
	  "Greece": "GR",
	  "Guatemala": "GT",
	  "Guinea": "GN",
	  "Guyana": "GY",
	  "Haiti": "HT",
	  "Honduras": "HN",
	  "Hong Kong": "HK",
	  "Hungary": "HU",
	  "Iceland": "IS",
	  "India": "IN",
	  "Indonesia": "ID",
	  "Iran": "IR",
	  "Iraq": "IQ",
	  "Ireland": "IE",
	  "Israel": "IL",
	  "Italy": "IT",
	  "Jamaica": "JM",
	  "Japan": "JP",
	  "Jordan": "JO",
	  "Kazakhstan": "KZ",
	  "Kenya": "KE",
	  "Kuwait": "KW",
	  "Kyrgyzstan": "KG",
	  "Laos": "LA",
	  "Latvia": "LV",
	  "Lebanon": "LB",
	  "Lesotho": "LS",
	  "Liberia": "LR",
	  "Libya": "LY",
	  "Lithuania": "LT",
	  "Luxembourg": "LU",
	  "Macau": "MO",
	  "Macedonia": "MK",
	  "Malagasy": "MG",
	  "Malawi": "MW",
	  "Malaysia": "MY",
	  "Maldives": "MV",
	  "Malta": "MT",
	  "Mauritania": "MR",
	  "Mauritius": "MU",
	  "Mexico": "MX",
	  "Moldova": "MD",
	  "Mongolia": "MN",
	  "Morocco": "MA",
	  "Mozambique": "MZ",
	  "Myanmar": "MM",
	  "NL Antilles": null,
	  "Namibia": "NA",
	  "Nepal": "NP",
	  "Netherlands": "NL",
	  "New Zealand": "NZ",
	  "Nicaragua ": "NI",
	  "Nigeria": "NG",
	  "North Korea": "KP",
	  "Norway": "NO",
	  "Oman": "OM",
	  "Pakistan": "PK",
	  "Panama": "PA",
	  "Papua New Guinea": "PG",
	  "Paraguay": "PY",
	  "Peru": "PE",
	  "Philippines": "PH",
	  "Poland": "PL",
	  "Portugal": "PT",
	  "Qatar": "QA",
	  "Romania": "RO",
	  "Russia": "RU",
	  "Rwanda": "RW",
	  "Samoa": "WS",
	  "Sao Tome/Principe": "ST",
	  "Saudi Arabia": "SA",
	  "Serbia": "RS",
	  "Seychelles": "SC",
	  "Sierra Leone": "SL",
	  "Singapore": "SG",
	  "Slovakia": "SK",
	  "Slovenia": "SI",
	  "Solomon Islands": "SB",
	  "Somali ": "SO",
	  "South Africa": "ZA",
	  "South Korea": "KR",
	  "Spain": "ES",
	  "Sri Lanka": "LK",
	  "St Helena": "SH",
	  "Sudan": "SD",
	  "Suriname": "SR",
	  "Swaziland": "SZ",
	  "Sweden": "SE",
	  "Switzerland": "CH",
	  "Syria": "SY",
	  "Taiwan": "TW",
	  "Tanzania": "TZ",
	  "Thailand": "TH",
	  "Tonga": "TO",
	  "Trinidad/Tobago": "TT",
	  "Tunisia": "TN",
	  "Turkey": "TR",
	  "Turkmenistan": "TM",
	  "USA ": "US",
	  "Uganda": "UG",
	  "Ukraine": "UA",
	  "Uruguay": "UY",
	  "United Arab Emirates": "AE",
	  "Vanuatu": "VU",
	  "Venezuela": "VE",
	  "Vietnam": "VN",
	  "Yemen": "YE",
	  "Zambia": "ZM",
	  "Zimbabwe": "ZW"
	}

	
	let code = codes[country]
	
	return code
	
}

function generateBatchDisbursalID(){
	let output = "TMWVD"
	
	for(var i=0; i<7 ; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	
	return output
}

async function GenerateTransactionObjects(tracks,data){
	let output = []
	
	try{		
	
		await timeProcessor()
		let get_users = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = get_users.body 
	
		tracks.forEach((track)=>{
			
			let user = users.find((users)=>{
				return users.userId === data.userId
			})
			
			let reciever = users.find((users)=>{
				return users.userId === track.ownerId
			})
			
			//disable sensitive information
			user.password = null
			reciever.password = null
			reciever.byPassCode = null
			user.byPassCode = null
			user.preferredPaymentMethod = null
			receiver.preferredPaymentMethod = null
			
			let transactionIdx = generateBatchDisbursalID()
			
			let object = {
				"trackId":track.id,
				"transactionId":transactionIdx,
				"value": track.value,
				"currency":track.currency,
				"narration":`Beat Sale - ${track.id} - ${track.title} - from {user.firstName} ${user.lastName} #${user.userId}`,
				"refData": `Beat Sale - ${transactionIdx}`,
				"reciever":receiver,
				"user":user,
				"phoneNum":reciever.contactNumber,
				"accountName":data.accountName,
				"method": receiver.preferredPaymentMethod,
				"transaction":data.transaction,
				"objectType":1
			}
			output.push(object)
		})
	}catch(error){
		console.log(error)
	}
	
	return output
}

async function GenerateTransactionObject(data,customNarration){
	
	await timeProcessor()
	
	let output = {
		"trackId":null,
		"transactionId":null,
		"value": data.transaction.value,
		"currency":data.transaction.currency,
		"narration":customNarration,
		"refData": `Timveka - Income Disbursal`,
		"reciever":null,
		"user":null,
		"phoneNum":null,
		"accountName":null,
		"method": null,
		"transaction":data.transaction,
		"completionStatus":"Pending",
		"objectType":1,
		"date":serverTime
	}
	
	let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
	let users = getUsers.body
	let user = users.find((users)=>{
		return users.userId === data.transaction.userId
	})
	let reciever;
	if(data.transaction.recieverId !== "System"){		
		reciever = users.find((users)=>{
			return users.userId === data.transaction.recieverId
		})
	}else{
		reciever = "System"
	}
	//disable sensitive information
	if(reciever !== "System"){		
		reciever.password = null
		reciever.byPassCode = null
		receiver.preferredPaymentMethod = null
	}
	user.password = null
	user.byPassCode = null
	user.preferredPaymentMethod = null
	output.user = user
	output.reciever = reciever
	
	output.transactionId = generateBatchDisbursalID()
	
	output.method = receiver.preferredPaymentMethod
	if(output.method){
		output.accountName = output.method.accountName
	}
	
	return output
}

async function DisburseRevenues(objects,type){
	let output = {"status":false,"userData":null}
	try{
		
		if(type == 5 || type == 2){
			
			let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body 
			let tracks = getTracks.body 
			
			let buyer = users.find((users)=>{
				return users.userId === data.transaction.userId
			})
			objects.forEach((data)=>{
				
				let track = tracks.find((tracks)=>{
					return tracks.id === data.trackId
				})
				track.clientId = data.user
				
				let owner = users.find((users)=>{
					return users.userId === track.ownerId
				})
				
				
				owner.sales.push(data)
				buyer.purchases.push(data)
				
			})
			output.status = true 
			//disable sensitive information
			output.userData = buyer
			output.userData.password = null
			
			output.userData.byPassCode = null
			output.userData.preferredPaymentMethod = null
		}
		
		
		
	}catch(error){
		console.log(error)
		output.status = false
		output.userData = null
	}
	return output
}

async function ProcessBatchDisbursals(objects,method){
	let output = {successful: [],unsuccessful:[],pending:[]}
	
	try{
			
		let getWithdrawalsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"withdrawals-record"})
		let getDisbursementRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursment-record"})
		let get_users = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = get_users.body 
		let disbursements = getDisbursementRecord.body
		let withdrawals = getWithdrawalsRecord.body
		
		objects.forEach(async(transaction)=>{
			if(method == 0){
				if(transaction.reciever === "System"){
					  req = await fetch("https://api.lipila.dev/api/v1/disbursements/bank", {
						  method: "POST",
						  headers: {
							"accept": "application/json",
							"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
							"callbackUrl": "https://lipila.io/callback",
							"Content-Type": "application/json"
						  },
						  body: JSON.stringify({
							referenceId: transaction.transactionId, 
							amount: tranasction.value,
							narration: tranasction.narration,
							accountNumber: "0156615904019",
							currency: tranasction.currency,
							swiftCode: "AZAMZMLU",
							firstName: "Lukundo",
							lastName: "Mugala",
							phoneNumber: "260777967934",
							accountHolderName: "Lukundo Mugala",
							referenceData: transaction.refData
						  })
						})
					if(req.status == 200){						
						if(status === "Successful" || status === "Pending"){
							
							data.completionStatus = status
							withdrawals.push(data)
							if(data.completionStatus === "Successful"){								
								output.successful.push(transaction)
							}else{
								output.pending.push(transaction)
							}
						}else{
							output.unsuccessful.push(transaction)
						}
					}else{
						console.log(req.status)
						output.unsuccessful.push(transaction)
					}
				}
				else{						
					req = await fetch("https://api.lipila.dev/api/v1/disbursements/bank", {
					  method: "POST",
					  headers: {
						"accept": "application/json",
						"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
						"callbackUrl": "https://lipila.io/callback",
						"Content-Type": "application/json"
					  },
					  body: JSON.stringify({
						referenceId: data.transactionId, 
						amount: data.value,
						narration: data.narration,
						accountNumber: preferences.transactionNumber,
						currency: data.currency,
						swiftCode: preferences.swiftCode,
						firstName: data.reciever.firstName,
						lastName: data.reciever.lastName,
						phoneNumber: data.phoneNum,
						accountHolderName: preferences.accountName,
						referenceData: data.refData
					  })
					});
					if(req.status == 200){						
						let res = await req.json()
						let status = res.status 
						if(status === "Successful" || status === "Pending"){
							let user = users.find((users)=>{
								return users.userId === data.transaction.recieverId
							})
							data.completionStatus = status
							user.withdrawals.push(data)
							if(data.completionStatus === "Successful"){								
								output.successful.push(transaction)
							}else{
								output.pending.push(transaction)
							}
						}else{
							output.unsuccessful.push(transaction)
						}
					}else{
						console.log(req.status)
						output.unsuccessful.push(transaction)
					}
				}
			}
			else{
				if(transaction.reciever === "System"){
					req = await fetch("https://api.lipila.dev/api/v1/disbursements/mobile-money", {
					  method: "POST",
					  headers: {
						"accept": "application/json",
						"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
						"callbackUrl": "https://lipila.io/callback",
						"Content-Type": "application/json"
					  },
					  body: JSON.stringify({
						referenceId: transaction.transactionId,
						amount: transaction.value,
						narration: transaction.narration,
						accountNumber: "260975183256",
						currency: transaction.currency,
						referenceData: transaction.refData
					  })
					});	
					if(status === "Successful" || status === "Pending"){
						
						data.completionStatus = status
						withdrawals.push(data)
						if(data.completionStatus === "Successful"){								
							output.successful.push(transaction)
						}else{
							output.pending.push(transaction)
						}
					}else{
						output.unsuccessful.push(transaction)
					}			
				}else{
					req = await fetch("https://api.lipila.dev/api/v1/disbursements/mobile-money", {
					  method: "POST",
					  headers: {
						"accept": "application/json",
						"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
						"callbackUrl": "https://lipila.io/callback",
						"Content-Type": "application/json"
					  },
					  body: JSON.stringify({
						referenceId: transaction.transactionId,
						amount: transaction.value,
						narration: transaction.narration,
						accountNumber: transaction.method.transactionNumber,
						currency: transaction.currency,
						referenceData: transaction.refData
					  })
					});	
					if(req.status == 200){						
						let res = await req.json()
						let status = res.status 
						if(status === "Successful" || status === "Pending"){
							let user = users.find((users)=>{
								return users.userId === data.transaction.recieverId
							})
							data.completionStatus = status
							user.withdrawals.push(data)
							if(data.completionStatus === "Successful"){								
								output.successful.push(transaction)
							}else{
								output.pending.push(transaction)
							}
						}else{
							output.unsuccessful.push(transaction)
						}
					}else{
						console.log(req.status)
						output.unsuccessful.push(transaction)
					}
				}						
			}
		})
	}
	catch(error){
		console.log(error)
	}
	return output
}

/////////////////////////////////////////////////*SOCKET CALLS*/////////////////////////////////////////////


app.post("/convert-currency-rates", async(request,response)=>{
	try{
		
		let data = request.body 
		let to = data.to
		let from = data.from 
		let value = data.value 
		
		let conversion = convertCurrency(to,from,value)
		
		response.send(JSON.stringify({"status":"success","value":conversion}))
		
	}catch{
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.get("/get-available-currencies", async(request,response)=>{
	try{
		
		let currencies = Object.keys(onboardRates)
		let conversion = convertCurrenciesArray(rates)
		response.send(JSON.stringify({"status":"success","data":conversion}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/check-time",async(request,response,next)=>{
	try{		
		let data = request.body
		response.setHeader("Content-Type","application/json")
		
		await timeProcessor()
		
		console.log(serverTime,data)
		
		let check = checkTime(data)
		
		if( check == true){
			response.send(JSON.stringify({"status":true}))
		}else{
			response.send(JSON.stringify({"status":false}))
		}
	}catch(error){
		next(error)
		console.log(error)
	}
})


app.get("/get-server-time", async(request,response)=>{
	try{
		
		await timeProcessor()
		response.send(JSON.stringify({"status":"success","data":serverTime}))
		
	}catch(error){
		console.log(error)
	}
})


io.on("connection", (socket)=>{
	
	
	
})

app.get("/", async(request,response)=>{
	try{
		let page = fs.createReadStream(__dirname+"index.html")
		response.send(page)
	}catch(error){
		console.log(error)
		response.sendStatus(404)
	}
})

app.post("/update-user-data", async(request,response)=>{
	let data = request.body 
	let accessorId = data.accessorId 
	let user = data.user 
	
	try{
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getProfiles = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let profiles = getProfiles.body 
			
			let index = profiles.findIndex((profiles)=>{
				return profiles.userId === user.userId
			})
			
			let original = profiles[index]
			
			user.password = original.password 
			user.byPassCode = original.byPassCode
			user.addressDetails = original.addressDetails 
			user.preferredPaymentMethod = original.preferredPaymentMethod
			
			profiles[index] = user 
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":profiles}})
			
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/sign-up-user", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let getAdmins = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"admin-profiles"})
		let getProfiles = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let profiles = getProfiles.body 
		let admins = getAdmins.body 
		
		if(data.mode == 0){
			
			let searchEmail = profiles.find((profiles)=>{
				return profiles.emailAddress === data.emailAddress
			})
			
			let searchNumber = profiles.find((profiles)=>{
				return profiles.contactNumber === data.contactNumber
			})
			
			if(!searchEmail && !searchNumber){
				
				data.userId = generateUserId()
				data.byPassCode = generateByPassCode()
				
				let process = await addUserSocket(data.userId)
				
				if(process == true){
					
					profiles.push(data)
					await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":profiles}})
					response.send(JSON.stringify({"status":"success","data":data}))
					
				}else{
					response.send(JSON.stringify({"status":"server-error"}))
				}
				
			}else{
				if(searchEmail){
					response.send(JSON.stringify({"status":"email-exists"}))
				}else{
					data.adminId = generateUserId()
					data.byPassCode = generateByPassCode()
					let process = await addUserSocket(data.adminId)
					
					if(process == true){
						
						admins.push(data)
						await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"admin-profiles"},{$set:{"body":admins}})
						response.send(JSON.stringify({"status":"success","data":data}))
						
					}else{
						response.send(JSON.stringify({"status":"server-error"}))
					}
				}
			}
		}else{
			let searchEmail = profiles.find((admins)=>{
				return admins.emailAddress === data.emailAddress
			})
			if(!searchEmail){
				
			}else{
				response.send(JSON.stringify({"status":"email-exists"}))
			}
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/login-user", async(request,response)=>{
	try{
		
		let data = request.body 
		let getAdmins = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"admin-profiles"})
		let getProfiles = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let getSockets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-sockets"})
		let profiles = getProfiles.body 
		let admins = getAdmins.body 
		let sockets = getSockets.body
		let identifier = data.id
		let password = data.password
		let mode = data.mode
		
		if(mode == 0){
			let searchEmail = profiles.find((profiles)=>{
				return profiles.emailAddress === identifier
			})
			
			let searchNum = profiles.find((profiles)=>{
				return profiles.contactNumber === identifier
			})
			
			if(searchEmail){
				console.log(data)
				if(searchEmail.password === password){
					
					let socket = sockets.find((sockets)=>{
						return sockets.userId === searchEmail.userId
					})
					
					socket.active = true
					
					await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-sockets"},{$set:{"body":sockets}})
					
					response.send(JSON.stringify({"status":"success", "data":searchEmail}))
				
				}else{
					response.send(JSON.stringify({"status":"invalid-data"}))
				}
			}else{
				if(searchNum){
					if(searchNum.password === password){
						
						let socket = sockets.find((sockets)=>{
							return sockets.userId === searchNum.userId
						})
						
						socket.active = true
						
						searchNum.addressDetails = null
						searchNum.password = null
						
						await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-sockets"},{$set:{"body":sockets}})
							
						response.send(JSON.stringify({"status":"success", "data":searchNum}))
						
					}else{
						response.send(JSON.stringify({"status":"invalid-data"}))
					}
				}else{
						response.send(JSON.stringify({"status":"invalid-data"}))
				}
			}
		}
		else{
			let search = admins.find((admins)=>{
				return admins.emailAddress === identifier
			})
			if(search.password === password){
				
				let socket = sockets.find((sockets)=>{
					return sockets.userId === search.userId
				})
				
				socket.active = true
				
				search.addressDetails = null
				search.password = null
				
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-sockets"},{$set:{"body":sockets}})
					
				response.send(JSON.stringify({"status":"success", "data":search}))
				
			}else{
				response.send(JSON.stringify({"status":"invalid-data"}))
			}
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/add-track-data", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let userId = data.userId
		
		let check = await checkIfSocketActive(userId)
		
		if(check == true){			
			
			let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			
			let tracks = getTracks.body

			tracks.push(data.track)
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":tracks}})
			
			response.send(JSON.stringify({"status":"success"}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
		
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-all-tracks", async(request,response)=>{
	try{
		
		let data = request.body 
		let mode = data.mode
		
		let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
		let tracks = getTracks.body
		let process = await filterTracks(tracks,mode)
		let x = processTrackEventOrder(process)
		
		
		response.send(JSON.stringify({"status":"success","tracks":x}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

function sortEventsArray(descending){
	if(descending == false){
		
	}else{
		
	}
}

async function PrepareEvents(events,mode,userId){
	let output = []
	try{
		//rank events first 
			
		events.sort((a,b)=>{
			a.plays - b.plays
		})
		
		//isolate top performers to show them first 
		
		let count = 0
		
		let topPerformers = []
		
		for(var i=0; i<events.length; i++){
			let event = events[i]
			if(count < 20){
				topPerformers.push(event)
				count = count+1					
			}else{
				break
			}
		}
		
		//remove top performers from current pool 
		topPerformers.forEach((event)=>{
			let i = events.findIndex((events)=>{
				return events.id === event.id
			})
			events.splice(i,1)
		})
		
		let missers = []
		
		//create semi shuffled array for those events which missed the mark
		
		events.sort((a,b)=>{
			a.plays - b.plays
		})
		
		let steps = 0
		
		events.forEach((event)=>{
			let eIndex = events.findIndex((events)=>{
				return events.id === event.id
			})
			 
			if(step == 2){
				let digit = getRandomInt(events.length-0)
				let reversed = events.toReversed()
				let x = reversed[digit]
				let search = missers.find((missers)=>{
					return missers.id === x.id
				})
				if(!search){
					missers.push(x)
					step = 0
					events.splice(eIndex,1)
				}
			}else{
				missers.push(event)
				step = step+1
				events.splice(eIndex,1)
			}
		})
		
		//load output array 
		
		topPerformers.forEach((event)=>{
			output.push(event)
		})
		missed.forEach((event)=>{
			output.push(event)
		})
		
	}catch(error){
		console.log(error)
	}
	return output
}

app.post("/get-all-events", async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId
		
		let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
		let events = getEvents.body 
		
		let process_events = await PrepareEvents(events,userId)
		
		response.send(JSON.stringify({"status":"success","events":process_events}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})


app.post("/search-tracks", async(request,response)=>{
	try{
		
		let data = request.body 
		let searchInput = data.searchInput
		let tracksBeats = data.tracksBeats
		let userId = data.userId
		let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
		let tracks = getTracks.body 
		
		let process = searchTracks(tracks,searchInput,userId,tracksBeats)
		
		response.send(JSON.stringify({"status":"success","data":process}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.get("/get-track/:id", async(request,response)=>{
	try{
		
		let track = request.params.id
		let stream = fs.createReadStream(__dirname+`/Instrumentals/${track}.mp3`)
		stream.pipe(response)
		
	}catch(error){
		console.log(error)
		response.sendStatus(404)
	}
})
app.get("/get-song/:id", async(request,response)=>{
	try{
		
		let track = request.params.id
		let stream = fs.createReadStream(__dirname+`/User Tracks/${track}.mp3`)
		stream.pipe(response)
		
	}catch(error){
		console.log(error)
		response.sendStatus(404)
	}
})

app.get("/get-event-video/:id",async(request,response)=>{
	try{
		
		let videoId = request.params.id
		let stream = fs.createReadStream(__dirname+`/Event Videos/${videoId}.mp4`)
		stream.pipe(response)
		
	}catch(error){
		console.log(error)
		response.sendStatus(404)
	}
})

app.post("/get-specific-track-data", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let trackId = data.trackId
		
		let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
		let tracks = getTracks.body 
		let track = tracks.find((tracks)=>{
			return tracks.id === trackId
		})
		if(track){
			console.log(track)
			response.send(JSON.stringify({"status":"success","data":track}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-specific-event-data", async(request,response)=>{
	try{
		
		let data = request.body 
		let eventId = data.eventId 
		
		let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
		let events = getEvents.body 
		
		let event = events.find((events)=>{
			return events.id === eventId
		})
		
		if(event){
			response.send(JSON.stringify({"status":"success","data":event}))			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))			
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

async function GenerateTrackPlaylist(tracks,userId){
	let output = []
	try{
		
		let getPromotedTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"promoted-tracks"})
		let promotedTracks = getPromotedTracks.body 
		
		let getPlaysLog = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-plays-data"})
		let playLogs = getPlaysLog.body 
		//sort all tracks according to plays
		let rankTracks = await ProcessUserTopPlays(tracks,playLogs)
		
		rankTracks.forEach((track)=>{
			output.push(track)
		})
		
		let step = 1
		
		for(var i=0; i<rankTracks.length;i++){
			let track = rankTracks[i]
			if(i == step){
				let index = getRandomInt(promotedTracks.length)
				let input = promotedTracks[index]
				input.promoted = true 
				output.push(input)
				
			}else{
				output.push(track)
			}
		}
		
	}catch(error){
		console.log(error)
	}
	return output
}

app.get('/get-all-tracks', async(request,response)=>{
	try{
		
		let data = request.body
		
		let userId = data.userId
		
		let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
		let tracks = getTracks.body 
		
		let prepareTracks = await GenerateTrackPlaylist(tracks,userId)
		
		response.send(JSON.stringify({"status":"success","tracks":prepareTracks}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.get("/get-artwork", (request,response)=>{
	try{
		let id = request.body.id
		console.log(id)
		let stream = fs.createReadStream(__dirname+"/Artwork/"+id+".png",(error)=>{
			if(error){
				console.log(error)
			}else{
				stream.pipe(response)
			}
		})
	}catch(error){
		console.log(error)
		response.sendStatus(404)
	}
})

async function ProcessUserTopPlays(tracks,playLogs){
	let output = []
	
	let associatedLogs = []
	
	//get only relevant play logs
	tracks.forEach((track)=>{
		
		let logs = playLogs.filter((playLogs)=>{
			return playLogs.trackId === track.id
		}) 
		
		logs.forEach((log)=>{
			associatedLogs.push(log)
		})
		
	})
	
	let analysisArray = []
	
	//generate analysis objects
	tracks.forEach((track)=>{
		analysisArray.push({
			"track":track,
			"plays":0
		})
	})
	
	//attach values tp analysis objects
	associatedLogs.forEach((log)=>{
		let targetTrack = analysisArray.find((analysisArray)=>{
			return analysisArray.track.id === log.trackId
		})
		let new_value = targetTrack.plays + 1
		targetTrack.plays = new_value
	})
	
	//rank analysis objects from highest to lowest
	analysisArray.sort((a,b)=>{
		return a.plays - b.plays
	})
	
	let rank = 1
	
	analysisArray.forEach((object)=>{
		//set track rank value
		if(ranks <= 9){			
			let track = object.track 
			track.rank = rank
			output.push(track)
			rank = rank+1
		}
	})
	
	
	return output
}
async function ProcessUserTopPlays2(tracks,playLogs){
	let output = []
	
	let associatedLogs = []
	
	//get only relevant play logs
	tracks.forEach((track)=>{
		
		let logs = playLogs.filter((playLogs)=>{
			return playLogs.trackId === track.id
		}) 
		
		logs.forEach((log)=>{
			associatedLogs.push(log)
		})
		
	})
	
	let analysisArray = []
	
	//generate analysis objects
	tracks.forEach((track)=>{
		analysisArray.push({
			"track":track,
			"plays":0,
			"repeats":0
		})
	})
	
	//attach values tp analysis objects
	associatedLogs.forEach((log)=>{
		let targetTrack = analysisArray.find((analysisArray)=>{
			return analysisArray.track.id === log.trackId
		})
		let new_value = targetTrack.plays + 1
		targetTrack.plays = new_value
	})
	
	//rank analysis objects from highest to lowest
	analysisArray.sort((a,b)=>{
		return a.plays - b.plays
	})
	
	
	analysisArray.forEach((object)=>{
		output.push(object)
	})
	
	return output
}

app.post("/get-user-top-tracks",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getPlaysLog = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-plays-data"})
			let playLogs = getPlaysLog.body 
			
			let songs = data.songs 
			let catalogue = data.catalogue 
			
			let tracks = []
			
			songs.forEach((song)=>{
				tracks.push(song)
			})
			catalogue.forEach((song)=>{
				tracks.push(song)
			})
			
			let process_data = await ProcessUserTopPlays2(tracks,playLogs)
			
			response.send(JSON.stringify({"status":"success","data":process_data}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}
	catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-user-top-tracks-performance",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getPlaysLog = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-plays-data"})
			let playLogs = getPlaysLog.body 
			
			let songs = data.songs 
			let catalogue = data.catalogue 
			
			let tracks = []
			
			songs.forEach((song)=>{
				tracks.push(song)
			})
			catalogue.forEach((song)=>{
				tracks.push(song)
			})
			
			let process_data = await ProcessUserTopPlays(tracks,playLogs)
			
			response.send(JSON.stringify({"status":"success","data":process_data}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}
	catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/send-track-update-data", async(request,response)=>{
	try{
		
		await timeProcessor()
		
		let data = request.body 
		let trackId = data.track.id
		
		let getTrackPlayLogs = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-plays-data"});
		let logs = getTrackPlayLogs.body 
		
		let newLog = {
			"trackId":trackId,
			"date":serverTime,
			"playLogs":[]
		}
		
		let newUserPlayLog = {
			"userId":data.userId,
			"repeats":0
		}
		
		let log = null
		
		logs.forEach((x)=>{
			if(x.trackId === trackId){
				if(
					serverTime.date === track.dateUploaded.date &&
					serverTime.month === track.dateUploaded.month &&
					serverTime.year === track.dateUploaded.year
				){
					log = x
				}
			}
		})
		if(log){
			let playLogs = log.playLogs
			
			let x = playLogs.find((playLogs)=>{
				return playLogs.userId === data.userId
			})
			if(x){
				let new_value = x.repeats + 1
				x.repeats = new_value
			}else{
				playLogs.push(newUserPlayLog)
			}
		}else{
			newLog.playLogs.push(newUserPlayLog)
			logs.push(newLog)
		}
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-plays-data"},{$set:{"body":logs}});
		
		response.send(JSON.stringify({"status":"success"}))
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/send-event-update-data", async(request,response)=>{
	try{
		await timeProcessor()
		let data = request.body 
		let userId = data.userId 
		
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			
			let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
			let events = getEvents.body 
			
			let event = events.find((events)=>{
				return events.id === data.event.id
			})
			
			if(event){
				
				let logs = event.plays
				
				let newLog = {
					"trackId":trackId,
					"date":serverTime,
					"playLogs":[]
				}
				
				let newUserPlayLog = {
					"userId":data.userId,
					"repeats":0
				}
				
				let log = null
				
				logs.forEach((x)=>{
					if(x.trackId === trackId){
						if(
							serverTime.date === track.dateUploaded.date &&
							serverTime.month === track.dateUploaded.month &&
							serverTime.year === track.dateUploaded.year
						){
							log = x
						}
					}
				})
				if(log){
					let playLogs = log.playLogs
					
					let x = playLogs.find((playLogs)=>{
						return playLogs.userId === data.userId
					})
					if(x){
						let new_value = x.repeats + 1
						x.repeats = new_value
					}else{
						playLogs.push(newUserPlayLog)
					}
				}else{
					newLog.playLogs.push(newUserPlayLog)
					logs.push(newLog)
				}
				
				await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"},{$set:{"body":events}})
				response.send(JSON.stringify({"status":"success"}))
				
			}else{
				console.log("Event deleted:"+data.event.id)
				response.send(JSON.stringify({"status":"server-error"}))
			}
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/send-event-views-update-data", async(request,response)=>{
	try{
		await timeProcessor()
		let data = request.body 
		let userId = data.userId 
		
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			
			let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
			let events = getEvents.body 
			
			let event = events.find((events)=>{
				return events.id === data.event.id
			})
			
			if(event){
				
				event.views = event.views+1
				await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"},{$set:{"body":events}})
				response.send(JSON.stringify({"status":"success"}))
				
			}else{
				console.log("Event deleted:"+data.event.id)
				response.send(JSON.stringify({"status":"server-error"}))
			}
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/send-event-update-data", async(request,response)=>{
	try{
		
		let data = request.body 
		let eventId = data.id
		
		let getAllEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"});
		let events = getAllEvents.body 
		
		let event = events.find((events)=>{
			return events.id === eventId
		})
		event.plays = event.plays+1
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"registered-events"},{$set:{"body":events}})
		
		
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.userId === track.ownerId
		})
		if(user){
			
			let events = user.events
			
			let searchEvents = songs.find((events)=>{
				return events.id === event.id
			})
			
			if(searchEvents){
				searchEvents.plays = searchEvents.plays+1
			}
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
		
			response.send(JSON.stringify({"status":"success"}))
			
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/track-like-unlike",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		let trackId = data.id
		let getAllTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"});
		let tracks = getAllTracks.body 
		
		let track = tracks.find((tracks)=>{
			return tracks.id === trackId
		})
		
		let likes = track.likes
		
		if(likes.includes(userId) == true){
			let index = likes.indexOf(userId)
			likes.splice(index,1)
		}else{
			likes.push(userId)
		}
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":tracks}})
		
		
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.userId === track.ownerId
		})
		if(user){
			
			let songs = user.songs 
			let catalogue = user.catalogue 
			
			let searchSongs = songs.find((songs)=>{
				return songs.id === track.id
			})
			let searchCatalogue = catalogue.find((catalogue)=>{
				return catalogue.id === track.id
			})
			if(searchSongs){
				let likes = searchSongs.likes
		
				if(likes.includes(userId) == true){
					let index = likes.indexOf(userId)
					likes.splice(index,1)
				}else{
					likes.push(userId)
				}
			}
			if(searchCatalogue){
				let likes = searchCatalogue.likes
		
				if(likes.includes(userId) == true){
					let index = likes.indexOf(userId)
					likes.splice(index,1)
				}else{
					likes.push(userId)
				}
			}
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
		
			response.send(JSON.stringify({"status":"success"}))
			
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/delete-track-data",async(request,response)=>{
	try{
		
		let data = request.body 
		let trackId = data.trackId 
		let userId = data.userId 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let getTrackData = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			let tracks = getTrackData.body
			let trackIndex = tracks.find((tracks)=>{
				return tracks.id === trackId
			})
			tracks.splice(trackIndex,1)
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":tracks}})
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"server-error"}))			
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/upload-track-data/:id", async(request,response)=>{
	try{
		
		let userId = request.params.id 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			
			let trackData = request.body
			
			let newTrackId = generateTrackId(trackData.beat)
			trackData.id = newTrackId
			trackData.link = `timveka.site?${newTrackId}`
			console.log(trackData)
			let getTrackData = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			let tracks = getTrackData.body
			tracks.push(trackData)
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body
			
			let user = users.find((users)=>{
				return users.userId === trackData.ownerId
			})
			
			if(trackData.beat == true){
				user.catalogue.push(trackData)
			}else{
				user.songs.push(trackData)
			}
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":tracks}})
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			response.send(JSON.stringify({"status":"success","track":trackData,"user":user}))
			
			console.log("sent")
			
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/upload-untagged-instrumental",async(request,response)=>{
	try{
		
		//extract data 
		let userData =JSON.parse( request.body.userData )
		
		let userId = userData.userId
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			let fileName = request.body.fileName 
			let file = request.files.file
			file.mv(__dirname+`/Untagged Instrumentals/${fileName}`,(error)=>{
				if(error){
					console.log(error)
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					response.send(JSON.stringify({"status":"success"}))
				}
			})
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/upload-tagged-instrumental",async(request,response)=>{
	try{
		
		//extract data 
		let userData = JSON.parse(request.body.userData)
		
		let userId = userData.userId
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			let fileName = request.body.fileName
			let file = request.files.file
			file.mv(__dirname+`/Instrumentals/${fileName}`,(error)=>{
				if(error){
					console.log(error)
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					response.send(JSON.stringify({"status":"success"}))
				}
			})
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/upload-user-song",async(request,response)=>{
	try{
		
		//extract data 
		let userData = JSON.parse(request.body.userData)
		
		let userId = userData.userId
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			let fileName = request.body.fileName
			let file = request.files.file
			file.mv(__dirname+`/User Tracks/${fileName}`,(error)=>{
				if(error){
					console.log(error)
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					response.send(JSON.stringify({"status":"success"}))
				}
			})
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})


app.post("/upload-profile-image/:id",async(request,response)=>{
	try{
		
		let target = request.params.id
		
		let socketCheck = await checkIfSocketActive(target)
		
		if(socketCheck == true){
			
			let file = request.files.file
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body 
			
			let x = users.find((users)=>{
				return users.userId === target
			})
			
			let imageId = generateImageId()
			
			x.currentProfileImage = imageId 
			
			//set profile image in storage 
			file.mv(__dirname+`/Profile Images/${imageId}.png`,async(error)=>{
				if(error){
					console.log(error)
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
					response.send(JSON.stringify({"status":"success","currentId":imageId}))
				}
			})
			
			
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.get("/get-secure-user-data/:id", async(request,response)=>{
	try{
		
		let userId = request.params.id 
		let userProfiles = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = userProfiles.body
		let user = users.find((users)=>{
			return users.userId === userId
		})
		//wipe important data 
		user.addressDetails = null
		user.password = null
		user.previousYears = []
		response.send(JSON.stringify({"status":"success","data":user}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.get("/get-profile-image/:id", async(request,response)=>{
	try{
		
		let imageId = request.params.id 
		let stream = fs.createReadStream(__dirname+`/Profile Images/${imageId}.png`)
		stream.pipe(response)
		
	}catch(error){
		response.sendStatus(404)
	}
})



app.post("/search-tickets",async(request,response)=>{
	try{
		
		let data = request.body 
		let ticketId = data.ticketId
		let passedEvents = data.passedEvents
		let getTickets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"ticket-record"})
		let tickets = getTickets.body 
		
		let process = await filterTicketData(tickets,ticketId,passedEvents)
		
		response.send(JSON.stringify({"status":"success","data":process}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/confirm-sold-ticket",async(request,response)=>{
	try{
		
		let ticket = request.body 
		
		let getTickets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"ticket-record"})
		let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
		
		let tickets = getTickets.body 
		let events = getEvents.body 
		
		let ticketx = tickets.find((tickets)=>{
			return tickets.id === ticket.id
		})
		let event = events.find((events)=>{
			return events.id === ticket.eventId
		})
		ticketx.confirmed = true
		let newValue = event.confirmedTickets+1
		event.confirmedTickets = newValue
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"registered-events"},{$set:{"body":events}})
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"ticket-record"},{$set:{"body":tickets}})
		
		response.send(JSON.stringify({"status":"success"}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/download-submission-data",async(request,response)=>{
	try{
		let submission = request.body 
		console.log(submission)
		let fileId = submission.zipFileId
		let stream = fs.createReadStream(__dirname+`/Custom Beat Submissions/${fileId}.zip`)
		stream.pipe(response)
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/check-user-email-address",async(request,response)=>{
	try{
		
		let data = request.body 
		let email = data.emailAddress
		
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			response.send(JSON.stringify({"status":"success","exists":true}))
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/check-user-by-pass-code",async(request,response)=>{
	try{
		
		let data = request.body 
		let code = data.code
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			if(user.byPassCode === code){				
				response.send(JSON.stringify({"status":"success","exists":true}))
			}else{
				response.send(JSON.stringify({"status":"success","exists":false}))
			}
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/check-user-password",async(request,response)=>{
	try{
		
		let data = request.body 
		let password = data.password
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			console.log(user.password, password)
			if(user.password === password){				
				response.send(JSON.stringify({"status":"success","exists":true}))
			}else{
				response.send(JSON.stringify({"status":"success","exists":false}))
			}
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/change-user-password",async(request,response)=>{
	try{
		
		let data = request.body 
		let password = data.password
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			user.password = password
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/change-email-address",async(request,response)=>{
	try{
		
		let data = request.body 
		let newEmailAddress = data.newEmailAddress
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			user.emailAddress = newEmailAddress
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/change-producer-name",async(request,response)=>{
	try{
		
		let data = request.body 
		let newName = data.newName
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			user.producerName = newName
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/change-contact-number",async(request,response)=>{
	try{
		
		let data = request.body 
		let newNumber = data.newNumber
		let email = data.emailAddress
		let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
		let users = getUsers.body 
		let user = users.find((users)=>{
			return users.emailAddress === email
		})
		if(user){
			user.contactNumber = newNumber
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			response.send(JSON.stringify({"status":"success"}))
		}else{
			response.send(JSON.stringify({"status":"success","exists":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.get("/check-leap-year",async(request,response)=>{
	try{
		
		let getLeapYear = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"leap-year-switch"})
		let leapYear = getLeapYear.status 
		response.send(JSON.stringify({"status":leapYear}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.post("/generate-new-ticket", async(request,response)=>{
	try{
		
		let data = request.body

		let genId = await generateTicketId()
		
		let event = await locateEvent(data.eventId)
		
		if(event){
		
			let user = await locateUser(data.userId)

			if(user){
				
				let newTicket = {
					"id":genId,
					"userId":data.userId,
					"value":data.ticketValue,
					"currency":data.currency,
					"eventId":data.eventId,
					"dateExpiring":data.event,
					"datePurchased":serverTime,
					"confirmed":false,
					"level":data.level,
					"contactNumber":user.contactNumber
				}
				
				let getTickets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"ticket-record"})
				
				let tickets = getTickets.body 
				
				tickets.push(newTicket)
				
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"ticket-record"},{$set:{"body":tickets}})
				
				
			}else{
				response.send(JSON.stringify({"status":"server-error"}))
			}
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.post("/upload-event-artwork-small", async(request,response)=>{
	try{
		
		let file = request.files.file 
		
		let userId = request.params.id 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let artworkId = generateArtworkId()
			
			file.mv(__dirname+`/Artwork/${artworkId}.png`,(error)=>{
				if(error){
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					response.send(JSON.stringify({"status":artworkId}))
				}
			})
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/upload-event-artwork-large", async(request,response)=>{
	try{
		
		let file = request.files.file 
		
		let userId = request.body.userId
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let artworkId = generateArtworkId(0)
			
			file.mv(__dirname+`/Artwork/${artworkId}.png`,(error)=>{
				if(error){
					response.send(JSON.stringify({"status":"server-error"}))
				}else{
					response.send(JSON.stringify({"status":artworkId}))
				}
			})
		}else{
			response.send(JSON.stringify({"status":"server-error","artworkId":artworkId}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/upload-event-promo-video",async(request,response)=>{
	try{
		
		let file = request.files.file 
		
		let userId = request.body.userId
		let event = JSON.parse(request.body.event)
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let videoId = generateVideoId()
			
			const finalStoragePath = __dirname+`/Event Videos/${videoId}.mp4`
			
			await compressUploadedVideo(uploadedVideo, finalStoragePath);
			
			response.send(JSON.stringify({"status":"success","videoId":videoId}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.post("/upload-event-info/:id", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let userId = request.params.id 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body
			let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
			let events = getEvents.body
			let eventId = generateEventId()
			data.id = eventId 
			data.link = "timveka.site?"+eventId 
			events.push(data)
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"registered-events"},{$set:{"body":events}})
			
			//update user data
			
			let user = users.find((users)=>{
				return users.userId === data.ownerId
			})
			
			if(user){
				user.events.push(data)
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			}
			
			response.send(JSON.stringify({"status":"success","data":data,"user":user}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.get("/confirm-payment-request/:id",async(request,response)=>{
	try{
		response.status(200).send("Order created")
	}catch(error){
		console.log(error)
	}
})

app.post("/send-payment-request", async(request,response)=>{
	try{
		
		let paymentInfo = request.body 
		
		let paymentMethod = paymentInfo.method 
		
		let user = paymentInfo.userData
		
		if(paymentMethod == 0){
			const req = await fetch("https://api.lipila.dev/api/v1/collections/card", {
			  method: "POST",
			  headers: {
				accept: "application/json",
				"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
				callbackUrl: "https://lipila.io/callback",
				"Content-Type": "application/json",
			  },
			  body: JSON.stringify({
				customerInfo: {
				  firstName: user.firstName,
				  lastName: user.lastName,
				  phoneNumber: user.contactNumber,
				  city: user.addressDetails.city,
				  country: getCountryCode(user.addressDetails.country),
				  address: `${user.addressDetails.resAddOne} ${user.addressDetails.resAddTwo} ${user.addressDetails.resAddThree}`,
				  zip: user.addressDetails.zipCode,
				  email: user.emailAddress,
				},
				collectionRequest: {
				  referenceId: paymentInfo.paymentRequest.id,
				  amount: Number(paymentInfo.paymentRequest.value),
				  narration: paymentInfo.paymentRequest.description,
				  accountNumber: cleanPhone(user.contactNumber),
				  currency: paymentInfo.paymentRequest.currency,
				  backUrl: `https://www.timveka.site/confirm-payment-request/${paymentInfo.paymentRequest.id}`,
				  referenceData: paymentInfo.paymentRequest.id,
				},
			  }),
			});

			
			let statusCode = req.status 
			
			if(statusCode == 200){
				const res = await req.json();
				response.send(JSON.stringify({"status":"success","data":res}))
			}else{
				console.log(statusCode)
				response.send(JSON.stringify({"status":"server-error"}))
			}
		}else{
			const req = await fetch("https://api.lipila.dev/api/v1/collections/mobile-money", {
			  method: "POST",
			  headers: {
				"accept": "application/json",
				"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
				"callbackUrl": "https://lipila.io/callback",
				"Content-Type": "application/json"
			  },
			  body: JSON.stringify({
				referenceId: paymentInfo.paymentRequest.id,
				amount: Number(paymentInfo.paymentRequest.value),
				narration: paymentInfo.paymentRequest.description,
				accountNumber: paymentInfo.accountNumber,
				currency: paymentInfo.paymentRequest.currency,
				email: user.emailAddress,
				referenceData: paymentInfo.paymentRequest.id
			  })
			});

			let statusCode = req.status 
			
			if(statusCode == 200){
				const res = await req.json()
				console.log("here",res)
				response.send(JSON.stringify({"status":"success","data":res}))
			}else{
				console.log(statusCode)
				response.send(JSON.stringify({"status":"server-error"}))
			}
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.post("/generate-custom-disbursal",async(request,response)=>{
	try{
		
		let data = request.body
		let accessorId = data.userId
		let socketCheck = await checkIfSocketActive(accessorId)
		if(socketCheck == true){
			
			let reciever = data.transaction.recieverId
			
			let newDisbursal = await GenerateTransactionObject(data.transaction)
			
			disbursalPool.push(newDisbursal)
			
			response.send(JSON.stringify({"status":"success"}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/process-disbursal",async(request,response)=>{
	try{
		
		await timeProcessor()
		
		let data = request.body 
		
		let mode = data.transactionMode 
		let method = data.transactionMethod
		
		if(mode == 0){
			
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let getSales = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"plattform-income"})
			let sales = getSales.body 
			let users = getUsers.body
			let transactionObject = await GenerateTransactionObject(data,data.transaction.description)
			sales.push(transactionObject)
			let user = users.find((users)=>{
				return users.userId === data.transaction.userId
			})
			if(user){
				
				user.subscribed = true 
				user.endDate = serverTime
				user.purchases.push(transactionObject)
				
				
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"plattform-income"},{$set:{"body":sales}})
				response.send(JSON.stringify({"status":"success","newUserData":user}))
			}else{
				response.send(JSON.stringify({"status":"server-error"}))
			}
			
		}
		if(mode == 1){
			
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let getSales = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"plattform-income"})
			let sales = getSales.body 
			let users = getUsers.body
			let transactionObject = await GenerateTransactionObject(data,data.transaction.description)
			
			sales.push(transactionObject)
			let user = users.find((users)=>{
				return users.userId === data.transaction.userId
			})
			if(user){
				
				user.subscribed = true 
				user.endDate = serverTime
				user.purchases.push(transactionObject)
				
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
				
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"plattform-income"},{$set:{"body":sales}})
				response.send(JSON.stringify({"status":"success","newUserData":user}))
			
			}else{
				response.send(JSON.stringify({"status":"server-error"}))
			}
		}
		if(mode == 2){
			
			let getTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			let tracks = getTracks.body
			
			let track = tracks.find((tracks)=>{
				return tracks.id === data.transaction.trackId
			})
			
			let tracksArray = [track]
			
			let prepareTransationObjects = await GenerateTransactionObjects(tracksArray,data)
			
			let disbursalProcess = await DisburseRevenues(prepareTransationObjects)
			
			if(disbursalProcess.status == true){
				console.log("Batch disbursal successful")
				response.send(JSON.stringify({"status":"success","newUserData":disbursalProcess.userData}))
			}else{
				response.send(JSON.stringify({"status":"server-error"}))
			}
		}
		if(mode == 3){
			let getDisbursementRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursment-record"})
			
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let getSales = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"artist-subscription-sales"})
			let sales = getSales.body 
			let users = getUsers.body
			let disbursements = getDisbursementRecord.body
			sales.push(data.transaction)
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"artist-subscription-sales"},{$set:{"body":sales}})
			let buyer = users.find((users)=>{
				return users.userId === data.transaction.userId
			})
			let seller = users.find((users)=>{
				return users.userId === data.transaction.recieverId
			})
			
			let purchases = buyer.purchases
			
			let filtered = purchases.filter((purchases)=>{
				return purchases.objectType == 0
			})
			
			let search = filtered.find((filtered)=>{
				return filtered.id === data.transaction.id
			})
			if(!search){				
				let newObject = {
					"id":data.transaction.id,
					"attachedTrack":data.transaction.trackId,
					"submissions":[],
					"dateStarted":null,
					"value":0.00,
					"currency":data.transaction.value,
					"clientId":data.transaction.userId,
					"producerId":data.transaction.recieverId,
					"productionNotes":null,
					"objectType":0,
					"jobStatus": "Incomplete",
					"transaction":data.transaction
				}
				seller.customBeatSales.push(newObject)
				buyer.purchases.push(newObject)
				await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
				response.send(JSON.stringify({"status":"success","newUserData":buyer}))
			}
			response.send(JSON.stringify({"status":"success","newUserData":buyer}))
		
		}
		if(mode == 4){
			let getSaleCommissions = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"sale-commissions"})
			let getFailedTicketSales = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"failed-ticket-sales"})
			let getDisbursementRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursment-record"})
			let disbursements = getDisbursementRecord.body
			let failedTickets = getFailedTicketSales.body
			let saleCommissions = getSaleCommissions.body
			
			let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let getEvents = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"registered-events"})
			let events = getEvents.body 
			let users = getUsers.body
			
			let buyer = users.find((users)=>{
				return users.userId === data.transaction.userId
			})
			let seller = users.find((users)=>{
				return users.userId === data.transaction.recieverId
			})
			
			
			let event  = events.find((events)=>{
				return events.id === data.transaction.eventId
			})
			
			const evaluateTicketLevel = (transaction)=>{
				let output = -1
				
				let ticketPrices = event.ticketPrices
				
				if(currencyConversion(event.currency,transaction.currency,ticketPrices.vvip) == transaction.value){
					output = 1
				}
				if(currencyConversion(event.currency,transaction.currency,ticketPrices.vip) == transaction.value){
					output = 2
				}
				if(currencyConversion(event.currency,transaction.currency,ticketPrices.ordinary) == transaction.value){
					output = 3
				}
				return output
			}
			let newTicket = {
				"id":generateTicketId(),
				"userId":buyer.userId,
				"value":currencyConversion(data.transaction.currency,seller.preferredCurrency,data.transaction.value),
				"currency":event.currency,
				"eventId":data.transaction.eventId,
				"dateExpiring":event.date,
				"datePurchased":serverTime,
				"confirmed":false,
				"level":evaluateTicketLevel(data.transaction),
				"contactNumber":buyer.contactNumber,
				"objectType":2
			}
			
			event.ticketsSold.push(newTicket)
			
			seller.events.forEach((event)=>{
				event.ticketsSold.push(newTicket)
			})
			
			let convertedValue = await currencyConversion(event.currency, "ZMW" ,ticket.value )
			let generateCommissionId = ()=>{
				let output = "TSC-"
				for(var i=0; i<8; i++){
					let digit = getRandomInt(9)
					output += digit
				}
				return output
			}
			saleCommissions.push({
				"id":generateCommissionId(),
				"value":convertedValue,
				"currency":"ZMW"
			})
			
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"sale-commissions"},{$set:{"body":saleCommissions}})
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-profiles"},{$set:{"body":users}})
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"registered-events"},{$set:{"body":events}})
			
			response.send(JSON.stringify({"status":"success","newUserData": buyer}))
			
		}
		if(mode == 5){
			let tracksArray = data.tracksArray 
			
			let prepareTransationObjects = await GenerateTransactionObjects(tracksArray,data)
			
			let disbursalProcess = await DisburseRevenues(prepareTransationObjects)
			
			if(disbursalProcess.status == true){
				console.log("Batch disbursal successful")
				response.send(JSON.stringify({"status":"success","newUserData":disbursalProcess.userData}))
			}else{
				response.send(JSON.stringify({"status":"server-error"}))
			}
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})



app.post("/check-transaction-status", async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		let transaction = data.transaction 
		let socketCheck = await checkIfSocketActive(userId)
		if(socketCheck == true){
			
			const params = new URLSearchParams({
				referenceId: transaction.id
			});

			const req = await fetch(`https://api.lipila.dev/api/v1/collections/check-status?${params}`,{
				method: "GET",
				headers: {
					"accept": "application/json",
					"x-api-key": "lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6"
				}
			})

			const status = req.status 	
			if(status == 200){
				let res = await req.json().catch(() => null)
				if(res){				
					response.send(JSON.stringify({"status":res.status}))
				}else{
					console.log(req)
					response.send(JSON.stringify({"status":"server-error"}))
				}
			}else{
				console.log(status)
				response.send(JSON.stringify({"status":"server-error"}))
			}
			
			
		}else{
			console.log(status)
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log("socket")
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-admin-withdrawals-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getWithdrawalsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"withdrawals-record"})
			let withdrawals = getWithdrawalsRecord.body
			
			response.send(JSON.stringify({"status":"success","data":withdrawals}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-admin-income-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getIncomeRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"plattform-income"})
			let income = getIncomeRecord.body
			
			response.send(JSON.stringify({"status":"success","data":income}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/get-admin-commission-income-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getCommissionRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"sale-commissions"})
			let commissions = getCommissionRecord.body
			
			response.send(JSON.stringify({"status":"success","data":commissions}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-admin-commission-income-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getIncomeRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"plattform-income"})
			let income = getIncomeRecord.body
			
			response.send(JSON.stringify({"status":"success","data":income}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-disburssals-master-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getDisbursalsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursals-record"})
			let disbursements = getDisbursalsRecord.body
			
			response.send(JSON.stringify({"status":"success","data":disbursements}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-incomplete-transaction-data",async(request,response)=>{
	try{
		
		let data = request.body;
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){			
			let getDisbursalsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursals-record"})
			let getPendingDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"pending-disbursals-record"})
			let getFailedDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"failed-disbursals-record"})
			let failedDisbursements = getFailedDisbursementsRecord.body 
			let pendingDisbursements = getPendingDisbursementsRecord.body
			
			response.send(JSON.stringify({"status":"success","pending":pendingDisbursements,"failed":failedDisbursements}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/check-system-password",async(request,response)=>{
	
	try{
		
		let getSystemPassword = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"system-password"})

		let code = request.body.code
		
		if(code === getSystemPassword.password){
			response.send(JSON.stringify({"status":true}))
		}else{
			response.send(JSON.stringify({"status":false}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
	
})

app.post("/get-all-producers",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getUsers = await mongoClient.db("RewiredBeats").collections("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body 
			let producers = users.filter((users)=>{
				return users.accountType === "Producer"
			})
			
			response.send(JSON.stringify({"status":"success","data":producers}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))			
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-all-artists",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getUsers = await mongoClient.db("RewiredBeats").collections("MainData").findOne({"name":"user-profiles"})
			let users = getUsers.body 
			let artists = users.filter((users)=>{
				return users.accountType === "Artist"
			})
			
			response.send(JSON.stringify({"status":"success","data":artists}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))			
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/user-disconnected",async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		let getSockets = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-sockets"})
		let sockets = getSockets.body 
		let socket = sockets.find((sockets)=>{
			return sockets.userId === userId
		})
		if(socket){
			socket.active = false
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-sockets"},{$set:{"body":sockets}})
		}
		
	}catch(error){
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/log-user-window-load",async(request,response)=>{
	try{
		
		let userIPAddress = request.ipAddress 
		let newLog = {
			"userId":null,
			"in":serverTime,
			"hours":0,
			"out":null
		}
		
		let getUserLogOns = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-log-on-data"})
		let userLogOns = getUserLogOns.body 
		
		userLogOns.push(newLog)
		
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"user-log-on-data"},{$set:{"body":userLogOns}})
		
		response.send(JSON.stringify({"status":"success"}))
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

async function ProcessTransactionChartData(transactions,currency,mode){
	
	let output = {
		"labels":[],
		"transactionValues":[]
	}
	
	if(mode == 0){
		//Months output
		let monthsArray = ["January","February","March","April","May","June","July","August","September","October","November","December"]
		
		let monthIntArray = []
		
		let monthGroups = {}
		
		transactions.forEach((transaction)=>{
			let month = transaction.date.month
			if(monthIntArray.includes(month) == false){
				monthIntArray.push(month)
			}
		})
		
		monthIntArray.sort((a, b) => a - b)
		
		monthIntArray.forEach((interger)=>{
			output.labels.push(monthsArray[interger])
		})
		
		transactions.forEach((transaction)=>{
			let month = transaction.date.month 
			let value = transaction.value 
			if(transaction.currency === currency){
				let monthText = monthsArray[month]
				if(!monthGroups[monthText]){
					monthGroups[monthText] = transaction.value
				}else{
					let new_value = monthGroups[monthText] + transaction.value
					monthGroups[monthText] = new_value
				}
			}
		})
		
		let labels = output.labels 
		
		labels.forEach((label)=>{
			transactionValues.push(monthGroups[label])
		})
	}else{
		let datesArray = [
		  "1", "2", "3", "4", "5", "6", "7", "8", "9", "10",
		  "11", "12", "13", "14", "15", "16", "17", "18", "19", "20",
		  "21", "22", "23", "24", "25", "26", "27", "28", "29", "30",
		  "31"
		]
		
		let dateIntArray = []
		
		let dateGroups = {}
		
		transactions.forEach((transaction)=>{
			let date = transaction.date.date
			if(dateIntArray.includes(date) == false){
				dateIntArray.push(date)
			}
		})
		
		dateIntArray.sort((a, b) => a - b)
		
		dateIntArray.forEach((interger)=>{
			output.labels.push(datessArray[interger])
		})
		
		transactions.forEach((transaction)=>{
			let month = transaction.date.month 
			let value = transaction.value 
			if(transaction.currency === currency){
				let dateText = datesArray[month]
				if(!dateGroups[dateText]){
					dateGroups[dateText] = transaction.value
				}else{
					let new_value = dateGroups[dateText] + transaction.value
					dateGroups[dateText] = new_value
				}
			}
		})
		
		let labels = output.labels 
		
		labels.forEach((label)=>{
			transactionValues.push(monthGroups[label])
		})
	}
	
	return output
	
}

app.post("/generate-transaction-chart-data", async(request,response)=>{
	try{
		
		let data = request.body 
		let userId = data.userId 
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let transactions = data.transactions
			
			let mode = data.mode 
			
			let currrency = data.currency
			
			let process_data = await ProcessTransactionChartData(transactions,currency,mode)
			
			response.send(JSON.stringify({"status":"success","data":process_data}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

async function ProcessLogOnChartData(logs,selectedDate){
	  const cutoffTime = new Date(
			selectedDate.year,
			selectedDate.month,
			selectedDate.date,
			selectedDate.hours,
			selectedDate.mins
	  ).getTime();

	  return logs.filter(log => {
			if (!log.in) return false;
			const logTime = new Date(
			log.in.year,
			log.in.month,
			log.in.date,
			log.in.hours,
			log.in.mins
			).getTime();
	
			return logTime <= cutoffTime;
	  });
}

function getFormattedTimeDifference(startObj, endObj) {
	let start = new Date(startObj.year, startObj.month, startObj.date, startObj.hours, startObj.mins);
	let end = new Date(endObj.year, endObj.month, endObj.date, endObj.hours, endObj.mins);
	
	// Ensure start is before end for clean calendar subtraction
	if (start > end) {
		[start, end] = [end, start];
	}
	
	let years = end.getFullYear() - start.getFullYear();
	let months = end.getMonth() - start.getMonth();
	let days = end.getDate() - start.getDate();
	let hours = end.getHours() - start.getHours();
	let mins = end.getMinutes() - start.getMinutes();
	
	if (mins < 0) {
		mins += 60;
		hours--;
	}
	if (hours < 0) {
		hours += 24;
		days--;
	}
	if (days < 0) {
		// Get total days in the previous month relative to 'end'
		const prevMonthDays = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
		days += prevMonthDays;
		months--;
	}
	if (months < 0) {
		months += 12;
		years--;
	}
	
	return {
		date: days,
		month: months,
		year: years,
		hours: hours,
		mins: mins
	};
}

app.post("/get-user-log-on-performance", async(request,response)=>{
	try{
		
		await timeProcessor()
		
		let data = request.body 
		let userId = data.userId 
		let selectedDate = data.selectedDate
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			
			let getUserLogOns = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-log-on-data"})
			let userLogOns = getUserLogOns.body 
			
			let filtered_logs = userLogOns.filter((userLogOns)=>{
				return userLogOns.in.year == selectedDate.year
			})
			
			let process = await ProcessLogOnChartData(filtered_logs,selectedDate)
			
			response.send(JSON.stringify({"status":"success","data":process}))
			
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
		
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post("/get-admin-plattform-income-data", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let userId = data.userId
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let getIncome = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"plattform-income"})
			let income = getIncome.body 
			response.send(JSON.stringify({"status":"success","data":income}))
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/get-admin-withdrawals-data", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let userId = data.userId
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let getWithdrawals = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"withdrawals-record"})
			let withdrawals = getIncome.body 
			response.send(JSON.stringify({"status":"success","data":withdrawals}))
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})
app.post("/get-admin-commission-income-data", async(request,response)=>{
	try{
		
		let data = request.body 
		
		let userId = data.userId
		
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let getCommissionIncome = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"sale-commissions"})
			let commissions = getIncome.body 
			response.send(JSON.stringify({"status":"success","data":commissions}))
		}else{
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.post ("/upload-track-artwork",async(request,response)=>{
	try {
	    let data = request.files;
	    let file = data.file;
	    let userData = JSON.parse(request.body.userData);
	    let userId = userData.userId;
	    let fileName = request.body.fileName;
	    let socketCheck = await checkIfSocketActive(userId);
	    if (socketCheck == true) {
			
			let getTrackData = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"track-data"})
			let getUserData = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
			let userProfiles = getUserData.body
			let trackData = getTrackData.body 
			let track = trackData.find((trackData)=>{
				return trackData.id === request.body.trackId
			})
			track.artworkId = generateArtworkId(0)
			let user = userProfiles.find((userProfiles)=>{
				return userProfiles.userId === userId
			})
			
			
			fileName = `${track.artworkId}.png`;
			file.mv(__dirname + `/Artwork/${fileName}`, async(error) => {
				if (error) {
					console.log(error);
					response.send(JSON.stringify({ status: "server-error" }));
				} else {
					if(user){
						let catalogue = user.catalogue
						let songs = user.songs
						
						let track_x = null 
						track_x = catalogue.find((catalogue)=>{
							return catalogue.id === request.body.trackId
						})
						if(!track_x){
							track_x = songs.find((catalogue)=>{
								return catalogue.id === request.body.trackId
							})
							track_x.artworkId = fileName
							await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":trackData}})
							response.send(JSON.stringify({ status: "success"}));
						}else{

							track_x.artworkId = fileName
							await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"track-data"},{$set:{"body":trackData}})
							response.send(JSON.stringify({ status: "success"}));
							
						}
						
						
					}
				}
			});
	    } else {
	    	response.send(JSON.stringify({ status: "server-error" }));
	    }
	} catch (error) {
		console.log(error);
		response.send(JSON.stringify({ status: "server-error" }));
	}
})

app.post("/register-track-for-promo", async(request,response)=>{
	try{
		let data = request.body
		let userId = data.userId
		let socketCheck = await checkIfSocketActive(userId)
		
		if(socketCheck == true){
			let getPromotedTracks = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"promoted-tracks"})
			let promotedTracks = getPromotedTracks.body 
			promotedTracks.push(data.track)
			await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"promoted-tracks"},{$set:{"body":promotedTracks}})
			response.send(JSON.stringify({"status":"success"}))
		}else{			
			response.send(JSON.stringify({"status":"server-error"}))
		}
	}catch(error){
		console.log(error)
		response.send(JSON.stringify({"status":"server-error"}))
	}
})

app.get('/healthz', (req, res) => {
    res.status(200).send('OK');
});

// To this:
server.listen(port, HOST, () => {
  console.log(`Server running on http://${HOST}:${port}`);
});


setInterval(()=>{
	evaluateUserAccounts()
},1000*60*60)

setInterval(async()=>{await timeProcessor()},1000)
//retry failed ticket commission transfers
setInterval(async()=>{
	let ticketRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"failed-ticket-sales"});
	let commissions = ticketRecord.body
	commissions.forEach((commission)=>{
		
	})
},1000*60*30)
setInterval(async()=>{
	let getSecurityClearance = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursals-enabled"})
	let status = getSecurityClearance.status
	if(status == true){		
		//Centrally manage disbursals for security
		let instanceDisbursals = []
		disbursalPool.forEach((transaction)=>{
			instanceDisbursals.push(transaction)
			let index = disbursalPool.findIndex((disbursalPool)=>{
				return disbursalPool.transactionId === transaction.transactionId
			})
			disbursalPool.splice(index,1)
		})
		
		let bankDisbursals = []
		let momoDisbursals = []
		
		instanceDisbursals.forEach((disbursal)=>{
			if(method.code == 0){
				bankDisbursals.push(disbursal)
			}else{
				momoDisbursals.push(disbursal)
			}
		})
		let processBankDisbursals = await ProcessBatchDisbursals(bankDisbursals,0)
		let processMomoDisbursals = await ProcessBatchDisbursals(momoDisbursals,1)
		
		//handle left overs 
		
		let getDisbursementRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursment-record"})
		let getFailedDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"failed-disbursals-record"})
		let getPendingDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"pending-disbursals-record"})
		let disbursements = getDisbursementRecord.body 
		let failedDisbursements = getFailedDisbursementsRecord.body 
		let pendingDisbursements = getPendingDisbursementsRecord.body 
		
		let s1 = processBankDisbursals.successful
		let p1 = processBankDisbursals.pending
		let u1 = processBankDisbursals.unsuccessful
		s1.forEach((transaction)=>{			
			disbursements.push(transaction)
		})
		u1.forEach((transaction)=>{			
			failedDisbursements.push(transaction)
		})
		p1.forEach((transaction)=>{			
			pendingDisbursements.push(transaction)
		})
		let s2 = processCashDisbursals.successful
		let p2 = processCashDisbursals.pending
		let u2 = processCashDisbursals.unsuccessful
		s2.forEach((transaction)=>{			
			disbursements.push(transaction)
		})
		u2.forEach((transaction)=>{			
			failedDisbursements.push(transaction)
		})
		p2.forEach((transaction)=>{			
			pendingDisbursements.push(transaction)
		})
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"disbursment-record"},{$set:{"body":disbursements}})
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"failed-disbursals-record"},{$set:{"body":failedDisbursements}})
		await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"pending-disbursals-record"},{$set:{"body":pendingDisbursements}})
	}
	
},30*1000)

setInterval(async()=>{
	
	let instanceDisbursals = []
	
	//get relevant data
	let getWithdrawalsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"withdrawals-record"})
	let getUsers = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"user-profiles"})
	let getDisbursementRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"disbursals-record"})
	let getFailedDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"failed-disbursals-record"})
	let getPendingDisbursementsRecord = await mongoClient.db("RewiredBeats").collection("MainData").findOne({"name":"pending-disbursals-record"})
	let disbursements = getDisbursementRecord.body 
	let failedDisbursements = getFailedDisbursementsRecord.body 
	let pendingDisbursements = getPendingDisbursementsRecord.body
	let users = getUsers.body
	let withdrawals = getWithdrawalsRecord.body
	//check pending disbursals
	
	pendingDisbursements.forEach(async(transaction)=>{
		const params = new URLSearchParams({
		  referenceId: transaction.transactionId,
		});

		const req = await fetch(
		  `https://api.lipila.dev/api/v1/disbursements/check-status?${params}`,
		  {
			method: "GET",
			headers: {
			  accept: "application/json",
			  "x-api-key":"lsk_01a17346-4c4d-74cc-980e-6671e0d2fcd6",
			},
		  },
		);

		if(req.status == 200){
			const res = await response.json();
			let status = res.status 
			if(status === "Successful"){
				transaction.completionStatus = status
				let index = pendingDisbursements.findIndex((pendingDisbursements)=>{
					return pendingDisbursements.transactionId === transaction.transactionId
				})
				if(transaction.transaction.recieverId !== "System"){					
					let user = users.find((users)=>{
						return users.userId === transaction.transaction.recieverId
					})
					let withdrawalsx = user.withdrawals
					let withdrawal = withdrawalsx.find((withdrawalsx)=>{
						return withdrawalsx.transactionId === transaction.transactionId
					})
					withdrawal.completionStatus = status
				}else{
					let withdrawal = withdrawals.find((withdrawals)=>{
						return withdrawals.transactionId === transaction.transactionId
					})
					withdrawal.completionStatus = status
				}
				pendingDisbursements.splice(index,1)
				disbursements.push(transaction)
			}else if(status === "Pending"){
				//no action
			}else{
				transaction.completionStatus = status
				let index = pendingDisbursements.findIndex((pendingDisbursements)=>{
					return pendingDisbursements.transactionId === transaction.transactionId
				})
				if(transaction.transaction.recieverId !== "System"){					
					let user = users.find((users)=>{
						return users.userId === transaction.transaction.recieverId
					})
					let withdrawalsx = user.withdrawals
					let withdrawal = withdrawalsx.find((withdrawalsx)=>{
						return withdrawalsx.transactionId === transaction.transactionId
					})
					withdrawal.completionStatus = status
				}else{
					let withdrawal = withdrawals.find((withdrawals)=>{
						return withdrawals.transactionId === transaction.transactionId
					})
					withdrawal.completionStatus = status
				}
				withdrawal.completionStatus = status
				pendingDisbursements.splice(index,1)
				failedDisbursements.push(transaction)
			}
			
		}else{
			console.log(req.status)
		}
	})
	
	//retry failed disbursements
	let bankDisbursals = []
	let momoDisbursals = []
	failedDisbursements.forEach((transaction)=>{
		instanceDisbursals.push(transaction)
		let index = failedDisbursements.findIndex((failedDisbursements)=>{
			return failedDisbursements.transactionId === transaction.transactionId
		})
		failedDisbursements.splice(index,1)
	})
	
	instanceDisbursals.forEach((disbursal)=>{
		if(method.code == 0){
			bankDisbursals.push(disbursal)
		}else{
			momoDisbursals.push(disbursal)
		}
	})
	let processBankDisbursals = await ProcessBatchDisbursals(bankDisbursals,0)
	let processMomoDisbursals = await ProcessBatchDisbursals(momoDisbursals,1)
	let s1 = processBankDisbursals.successful
	let p1 = processBankDisbursals.pending
	let u1 = processBankDisbursals.unsuccessful
	s1.forEach((transaction)=>{			
		disbursements.push(transaction)
	})
	u1.forEach((transaction)=>{			
		failedDisbursements.push(transaction)
	})
	p1.forEach((transaction)=>{			
		pendingDisbursements.push(transaction)
	})
	let s2 = processMomoDisbursals.successful
	let p2 = processMomoDisbursals.pending
	let u2 = processMomoDisbursals.unsuccessful
	s2.forEach((transaction)=>{			
		disbursements.push(transaction)
	})
	u2.forEach((transaction)=>{			
		failedDisbursements.push(transaction)
	})
	p2.forEach((transaction)=>{			
		pendingDisbursements.push(transaction)
	})
	await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"disbursment-record"},{$set:{"body":disbursements}})
	await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"failed-disbursals-record"},{$set:{"body":failedDisbursements}})
	await mongoClient.db("RewiredBeats").collection("MainData").updateOne({"name":"pending-disbursals-record"},{$set:{"body":pendingDisbursements}})	
	
},1000*60*30)