
let messagingRecieverId = "System"
let messagingSenderId = null
let mwUserEngaged = false
let mwMode = -1
let changeUserPriceEngaged = false
let contentId = null
let mtp_email_regex = new RegExp("(?:[a-z0-9!#\$%&'*+/=?^_`{|}~-]+(oldestNewestText2?:\\.[a-z0-9!#\$%&'*+/=?^_`{|}~-]+)*|\"(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21\\x23-\\x5b\\x5d-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])*\")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\\x01-\\x08\\x0b\\x0c\\x0e-\\x1f\\x21-\\x5a\\x53-\\x7f]|\\\\[\\x01-\\x09\\x0b\\x0c\\x0e-\\x7f])+)])")

let selectedDob = {
	"date":null,
	"month":null,
	"year":null
}
let selectedEventDate = {
	"date":null,
	"month":null,
	"year":null
}

let selectedTransactionDate = {
	"date":null,
	"month":null,
	"year":null
}

let ticketCatMode = 0

let globalTicketPrices = {
	"vvip":null,
	"vip":null,
	"ordinary":null
}

let proceedToPay = false

let ticketIndex = null

let orderBeatMode = false

let vvipActive = false
let vipActive = false
let ordinaryActive = false

let spBeatEvent = false

let orderBeatEngaged = false
let uploadedBeatArtwork = null
let selectedArtworkInput = document.getElementById("beat-upload-artwork-input")
let prevTrackEngaged = true
let nextTrackEngaged = true
let categorySelectorEngaged = false
let withdrawalInputActive = false
let changePaymentDetailsActive = false
let eByPasssInputsActive = false
let beatListActive = true
let trackListActive = false
let leapYear = false
let dateSelectorActive = false
let selectedCountry = null
let selectedCurrency = "USD"
let clientTrackListMode = 0
let clientCustomPurchasesMode = 0
const audioPlayer = new Audio()
const videoPlayer = document.getElementById("eventVideoDsp")
let playAllActive = false
let loginActive = false
let termsAndConditionsActive = false
let aboutUsActive = false
let credActive = false
let beatUploadActive = false 
let processCompleteActive = false 
let producerSignUp = false 
let artistSignUp = false 
let freeBeatUpload = false
let addStemsToOrder = false
let paymentWindowActive = false
let paymentSelectorActive = false
let paymentDetailsActive = false
let currencyWindowOpen = false 
let adShown = false
let ignoreAdTrackers = false
let seconds = 10
let userData = null
let adminData = null
let adminEngaged = false
let mainMenuOpen = false
let customMenuOpen = false
let signUpMode = false
let uploadEventActive = false
//Page Swap functionality 
let currentPage = null
let currentIndex = 0
let lastIndex = null
//Dialog interfaces 
let dialogActive = true
let dialogActiveTwo = false
let musicMarketingActive = false
let messagingActive = false
let mptsActive = false
let alertActive = false
let promptActive = false
let loaderActive = false
let performanceConsoleActive = false
let messages = []
let generalPlaylist = []
let shoppingCart = []
let tcAgreed = false
let proceedToProducerPack = false
let currentPaymentRequest = null
let selectedTrack = null
let selectedEvent = null
let selectedOrder = null
let eventSaleMode = false
let confirmModeActive = false
let searchPassedEvents = false
let currentTrackObject = {
	"titleId":null,
	"playsCountId":null,
	"likesCountId":null,
}
let credentialsMode = 0
let credentialsStage = 1
let credentialsEmail = null

let eventMgtActive = true
let addTrackActive = false
let addBeatActive = false
let pxx = null
let xx = null
let selectedDate = null
let selectedMonth = null
let selectedYear = null
let globalServerTime = null
let prvDateLimit = null
let prvMonth = null
let vibeSelectorActive = false
let vibeSelectorMode = false
let addFundsEngaged = false
let cashMovementEngaged = false
let selectedGender = "Male"

let selectedPaymentMethod = -1

let beatUploadMode = false

let monthMap = {}

const monthsArray = ["January","February","March","April","May","June","July","August","September","October","November","December"]

let eventPlayerMode = false


let currentBlobUrl = null;

let performanceYearsArray = []
let performanceMonthsArray = []
let performanceYearIndex = -1
let performanceMonthIndex = -1
let performanceCatIndex = -1
let performanceConsolePerspective = "Top Tracks"
let performanceCategoriesArray = []

contentId = window.location.search.slice(1)

document.body.style.width = window.innerWidth + 'px';
document.body.style.height = window.innerHeight + 'px';

const socket = window.location.hostname === "localhost"
  ? io("http://localhost:4000")
  : io({
      transports: ["websocket", "polling"]
    });



const tsSwitch = document.getElementById("tsSwitch")
const tsIndicator = document.getElementById("tsIndicator")
const tsActuator = document.getElementById("tsActuator")

const withdrawalInputWindow = document.getElementById("withdrawalInputWindow")
const changePaymentDetailsWindow = document.getElementById("changePaymentDetailsWindow")
const byPassCodeInputWindow = document.getElementById("byPassCodeInputWindow")
const closeMainMenuBtn = document.getElementById("closeMainMenu")

const startEventVideo = document.getElementById("startEventVideo")
const eventVideoDsp = document.getElementById("eventVideoDsp")
const eventThumnail = document.getElementById("eventThumnail")
const buyTicketNowIcon = document.getElementById("buyTicketNowIcon")
const buyTicketNowContainer = document.getElementById("buyTicketNowContainer")
const buyTicketNowText = document.getElementById("buyTicketNowText")
const eventNameText = document.getElementById("eventNameText")
const eventDescriptionText = document.getElementById("eventDescriptionText")
const eventLocationText = document.getElementById("eventLocationText")
const eventPriceText = document.getElementById("eventPriceText")

const evmOne = document.getElementById("evmOne")
const evmOneBtn = document.getElementById("evmOneBtn")
const evmOneText = document.getElementById("evmOneText")
const evmTwo = document.getElementById("evmOne")
const evmTwoBtn = document.getElementById("evmOneBtn")
const evmTwoText = document.getElementById("evmOneText")
const evmThree = document.getElementById("evmOne")
const evmThreeBtn = document.getElementById("evmOneBtn")
const evmThreeText = document.getElementById("evmOneText")

const profileHomeMenuBtn = document.getElementById("profileHomeMenuBtn")
const logoImage = document.getElementById("logoImage")
const adContainers = document.querySelectorAll('div.adx1');
const xr = document.getElementById("producerAd")
const shoppingCartHolder = document.getElementById("shoppingCartHolder")
const shoppingCartBtn = document.getElementById("shoppingCartBtn")
const previousPage = document.getElementById("pp2")
const previousPageTwo = document.getElementById("pp1")
const previousPageThree = document.getElementById("pp3")
const previousPageFour = document.getElementById("pp4")
const previousPageFive = document.getElementById("pp5")
const previousPageSix = document.getElementById("pp6")
const previousPageSeven = document.getElementById("pp7")
const previousPageEight = document.getElementById("pp8")
const evtPrevPageOne = document.getElementById("evt-prev-page-one")
const evtPrevPageTwo = document.getElementById("evt-prev-page-two")
const evtPrevPageThree = document.getElementById("evt-prev-page-three")

const beatListSection = document.getElementById("beatListSection")
const resultIndicator = document.getElementById("resultIndicator")
const menuBtn = document.getElementById("menuBtn")
const prodMenuBtn = document.getElementById("prod-menuBtn")
const clientMenuBtn = document.getElementById("client-menu-btn")

const closeAlert = document.getElementById("closeAlert")
const loadingWindow = document.getElementById("loadingWindow")
const promptWindow = document.getElementById("promptWindow")
const promptMessage = document.getElementById("promptMessage")
const yesBtn = document.getElementById("yesBtn")
const noBtn = document.getElementById("noBtn")
const alertMessage = document.getElementById("alertMessage")
const alertWindow = document.getElementById("alertWindow")
const dialogBackground = document.getElementById("dialogBackground")
const dialogBackgroundTwo = document.getElementById("dialogBackgroundTwo")
const loadingMessage = document.getElementById("loadingMessage")
//Page Sections
const mainPage = document.getElementById("mainPage")
const eventMarketerPage = document.getElementById("eventMarketerPage")
const customBeatStore = document.getElementById("customBeatStore")
const customOrdersInput = document.getElementById("customOrdersInput")
const customOrdersCollect = document.getElementById("customOrdersCollect")
const clientHistory = document.getElementById("clientHistory")
const specificBeatWindow = document.getElementById("specificBeatWindow")
const findMyTicketx = document.getElementById("findMyTicketx")
const eventMgtPageOne = document.getElementById("evt-page-one")
const eventMgtPageTwo= document.getElementById("evt-page-two")
const eventMgtPageThree= document.getElementById("evt-page-three")
const eventMgtMain= document.getElementById("eventMgtMain")
const newEventBtn = document.getElementById("newEventBtn")
const newEventText = document.getElementById("newEventText")
//Menu Holders 
const nonUserMenu = document.getElementById("nonUserMenu")
const userPresentMenu = document.getElementById("userPresentMenu")
const profileMenu = document.getElementById("profileMenu")
const mainMenu = document.getElementById("mainMenu")
const customMenu = document.getElementById("customMenus")
const cartMenu = document.getElementById("cartMenu")
const producerTrackMenu = document.getElementById("producerTrackMenu")


const paymentWindow = document.getElementById("paymentWindow")
const paymentSelectorSection = document.getElementById("paymentSelectorSection")
const paymentDetailsSection = document.getElementById("paymentDetailsSection")
const amountDueValue = document.getElementById("amountDueValue")
const transactionNarration = document.getElementById("transactionNarration")
const extraDetailsSection = document.getElementById("extraDetailsSection")
const walletInputSection = document.getElementById("walletInputSection")
const mobileWalletInput = document.getElementById("mobileWalletInput")
const grandTotalHeader = document.getElementById("cos-price-header")
const grandTotalText = document.getElementById("cos-price-value")
const mtnBtn = document.getElementById("mtnBtn")
const mtnHolder = document.getElementById("mtnHolder")
const airtelBtn = document.getElementById("airtelBtn")
const airtelHolder = document.getElementById("airtelHolder")
const atmBtn = document.getElementById("atmBtn")
const atmHolder = document.getElementById("atmHolder")

const currencySelectorWindow = document.getElementById("currencySelectorWindow")
const currencyList = document.getElementById("currencyList")

const beatUploadWindow = document.getElementById("beatUploadWindow")



const processCompleteWindow  = document.getElementById("processCompleteWindow")
const messagex  = document.getElementById("message")
const specialCode  = document.getElementById("specialCode")
const processDoneBtn  = document.getElementById("processDoneBtn")

const pIndicator = document.getElementById("pIndicator")
const pSect = document.getElementById("pSect")
const pSwitch = document.getElementById("pSwitch")
const pActuator = document.getElementById("pActuator")

const zIndicator = document.getElementById("zIndicator")
const zSect = document.getElementById("zSect")
const zSwitch = document.getElementById("zSwitch")
const zActuator = document.getElementById("zActuator")

const freeBeatSwitch = document.getElementById("freeBeatSwitch")
const freeBeatIndicator = document.getElementById("freeBeatIndicator")
const freeBeatActuator = document.getElementById("freeBeatActuator")

const addStemsSection = document.getElementById("addStemsSection")
const addStemsSect = document.getElementById("addStemsSect")
const addStemsIndicator = document.getElementById("addStemsIndicator")
const addStemsSwitch = document.getElementById("addStemsSwitch")
const addStemsActuator = document.getElementById("addStemsActuator")

const loginWndow = document.getElementById("loginWndow")
const idInput = document.getElementById("idInput")
const passwordInput = document.getElementById("passwordInputx")
const loginInit = document.getElementById("loginInit")
const forgotBtn = document.getElementById("forgotBtn")

const changeCredentialsWindow = document.getElementById("changeCredentialsWindow")
const credIns = document.getElementById("credIns")
const firstField = document.getElementById("firstField")
const secondField = document.getElementById("secondField")
const credentialsProceedBtn = document.getElementById("credentialsProceed")

const shopCartSection = document.getElementById("shopCartSection")
const shopCartTotalHeader = document.getElementById("shopCartTotalHeader")
const shopCartTotalValue = document.getElementById("shopCartTotalValue")
const shopCartList = document.getElementById("shopCartList")
const shopCartProceed = document.getElementById("shopCartProceed")

//About Us Elements 
const aboutUsSection = document.getElementById("aboutUsSection")
const aboutUsHeader = document.getElementById("aboutUsHeader")
const aboutUsDivider = document.getElementById("aboutUsDivider")
const aboutUsContent = document.getElementById("aboutUsContent")


//Player controls

const trackName = document.getElementById("trackName")
const prodName = document.getElementById("prodName")
const seekbar = document.getElementById("seekbar")
const playerTime = document.getElementById("playerTime")
const prevTrack = document.getElementById("prevTrack")
const playPauseBtn = document.getElementById("playPauseBtn")
const nextTrack = document.getElementById("nextTrack")
const playerBuySection = document.getElementById("playerBty")
const playerBuyValue = document.getElementById("playerBuyValue")
const playerBuyNowBtn = document.getElementById("player-buy-now-button")
//Ad Mob
const nextAdBtn = document.getElementById("nextAdBtn")
const closeBtn = document.getElementById("closeBtn")
const closeBtnTwo = document.getElementById("closeBtnTwo")
const adMobSection = document.getElementById("adMobSection")
const admobCountSection = document.getElementById("admobCountSection")
const adMobSecondCount = document.getElementById("adMobSecondCount")
const getItNowBtn = document.getElementById("getItNowBtn")

//Non User Menu
const homeBtnOne = document.getElementById("homeBtnOne")
const signUpOne = document.getElementById("signUpOne")
const loginOne = document.getElementById("loginOne")
const aboutUsOne = document.getElementById("aboutUsOne")
const findMyTicket = document.getElementById("findMyTicket")

//User present menu
const homeBtnTwo = document.getElementById("homeBtnTwo")
const logOutBtn = document.getElementById("logOutBtn")
const aboutUsTwo = document.getElementById("aboutUsTwo")
const findMyTicket2 = document.getElementById("findMyTicket2")
const profileBtn = document.getElementById("profileBtn")

//Profile Menu Btns 
const newEventMenuBtn = document.getElementById("newEventMenuBtn")
const uploadTrackMenuBtn = document.getElementById("uploadTrackMenuBtn")
const uploadInsMenuBtn = document.getElementById("uploadInsMenuBtn")
const changePasswordBtn = document.getElementById("changePasswordBtn")
const changeEmailAddressBtn = document.getElementById("changeEmailAddressBtn")
const changeMobileBtn = document.getElementById("changeMobileBtn")
const changeNameBtn = document.getElementById("changeNameBtn")
const changeUserBeatPriceBtn = document.getElementById("changeUserBeatPriceBtn")

const agreeSection = document.getElementById("agreeSection")
const agreeSect = document.getElementById("agreeSect")
const agreeIndicator = document.getElementById("agreeIndicator")
const agreeSwitch = document.getElementById("agreeSwitch")
const agreeActuator = document.getElementById("agreeActuator")
const tcBtn = document.getElementById("tcBtn")

const paymentProfileImage = document.getElementById("payment-profile-image")
const profileImageInput = document.getElementById("profileImageInput")
const firstNameInput = document.getElementById("firstNameInput")
const lastNameInput = document.getElementById("lastNameInput")
const phoneNumberInput = document.getElementById("phoneNumberInput")
const emailInput = document.getElementById("emailInput")
const resOneInput = document.getElementById("resOneInput")
const resTwoInput = document.getElementById("resTwoInput")
const resThreeInput = document.getElementById("resThreeInput")
const districtInput = document.getElementById("districtInput")
const passwordInputTwo = document.getElementById("passwordInput")
const prodNameInput = document.getElementById("prodNameInput")
const confirmPasswordInput = document.getElementById("confirmPasswordInput")
const countryBtnHolder = document.getElementById("countryBtnHolder")
const countryBtn = document.getElementById("countryBtn")
const zipCodeInput = document.getElementById("zipCodeInput")
const cityInput = document.getElementById("cityInput")
const prefCurrencyDropDown = document.getElementById("prefCurrencyDropDown")
const prefCurrencyText = document.getElementById("prefCurrencyText")
const mainDateText = document.getElementById("mainDateText")
const mainDateIns = document.getElementById("mainDateIns")
const signUpBtn = document.getElementById("signUpBtnx")
const initPaymentProcess = document.getElementById("initPaymentProcess")
const termsAndConditions = document.getElementById("termsAndConditions")
const selectGenderText = document.getElementById("selectGenderText")
const selectGenderDropDown = document.getElementById("selectGenderDropDown")



const c1 = document.getElementById("c1")
const c2 = document.getElementById("c2")
const c3 = document.getElementById("c3")
const slideOne = document.getElementById("slideOne")
const launchWindowDsp = document.getElementById("launchWindowDsp")

/*Specific Content Values*/
const specificContentPriceHeader = document.getElementById("sp-priceHeader")
const specificContentPriceValue = document.getElementById("sp-priceValue")
const specificContentTrackName = document.getElementById("sp-trackName")
const specificContentGenre = document.getElementById("sp-genre")
const specificContentProducer = document.getElementById("sp-producer")
const specificContentVibesList = document.getElementById("sp-vibes-dsp")
const specificContentInstrumentsList = document.getElementById("sp-ins-dsp")



//Main Playlist Options COntrols 

const tplOne = document.getElementById("tplOne")
const tplOneBtn = document.getElementById("tplOneBtn")
const tplOneText = document.getElementById("tplOneText")
const tplTwo = document.getElementById("tplTwo")
const tplTwoBtn = document.getElementById("tplTwoBtn")
const tplTwoText = document.getElementById("tplTwoText")

//Client Section Option Buttons 
const clientOptOne = document.getElementById("clientOptOne")
const clientOptOneBtn = document.getElementById("clientOptOneBtn")
const clientOptOneText = document.getElementById("clientOptOneText")
const clientOptTwo = document.getElementById("clientOptTwo")
const clientOptTwoBtn = document.getElementById("clientOptTwoBtn")
const clientOptTwoText = document.getElementById("clientOptTwoText")
const clientOptThree = document.getElementById("clientOptThree")
const clientOptThreeBtn = document.getElementById("clientOptThreeBtn")
const clientOptThreeText = document.getElementById("clientOptThreeText")

//Producer Option Buttons 
const producerOptOne = document.getElementById("producerOptOne")
const producerOptOneBtn = document.getElementById("producerOptOneBtn")
const producerOptOneText = document.getElementById("producerOptOneText")
const producerOptTwo = document.getElementById("producerOptTwo")
const producerOptTwoBtn = document.getElementById("producerOptTwoBtn")
const producerOptTwoText = document.getElementById("producerOptTwoText")
const producerOptThree = document.getElementById("producerOptThree")
const producerOptThreeBtn = document.getElementById("producerOptThreeBtn")
const producerOptThreeText = document.getElementById("producerOptThreeText")
const producerOptFour = document.getElementById("producerOptFour")
const producerOptFourBtn = document.getElementById("producerOptFourBtn")
const producerOptFourText = document.getElementById("producerOptFourText")

/*TIcket Section Controls*/
const fmtTicketAlert = document.getElementById("fmt-tap-ins-alert")
const fmtInput = document.getElementById("fmtInput")
const fmtSearch = document.getElementById("fmtSearch")
const ticketListView = document.getElementById("fmtResultSection")
const ticketOptOne = document.getElementById("ticketOptOne")
const ticketOptOneBtn = document.getElementById("ticketOptOneBtn")
const ticketOptOneText = document.getElementById("ticketOptOneText")
const ticketOptTwo = document.getElementById("ticketOptTwo")
const ticketOptTwoBtn = document.getElementById("ticketOptTwoBtn")
const ticketOptTwoText = document.getElementById("ticketOptTwoText")
const noTicketResults = document.getElementById("noTicketResults")

/*Client Side Panels*/
const clientHistoryList = document.getElementById("client-history-list")
const cataloguePanel = document.getElementById("cataloguePanel")
const clientPurchaseHistory = document.getElementById("clientPurchaseHistory")
const clientPurchaseHistory2 = document.getElementById("clientPurchaseHistory2")

/*Producer Side Panels*/
const customBeatsList = document.getElementById("customBeatsList")
const producerTrackListSection = document.getElementById("producerTrackListSection")
const producerUploadedBeatListSection = document.getElementById("producerUploadedBeatListSection")


/*Producer Profile top section elements*/
const profileImage = document.getElementById("profileImage")
const producerName = document.getElementById("producerName")
const newProfileImage = document.getElementById("newProfileImage")
const editProfileImage = document.getElementById("editProfileImage")
const playAllIcon = document.getElementById("playAllIcon")
const playAllBtn = document.getElementById("playAllBtn")
const orderIcon = document.getElementById("orderIcon")
const orderBtn = document.getElementById("orderBtn")
const votesCount = document.getElementById("votesCount")
const playsCount = document.getElementById("playsCount")
const connectBtn = document.getElementById("connectBtn")

/*Client Profile top section*/
const clientProfileImage = document.getElementById("client-profileImage")
const clientName = document.getElementById("clientName")
const clientTrackList = document.getElementById("clientTrackList")
const clientTrackListRes = document.getElementById("ctl1")
const clientNewTrackBtn = document.getElementById("addNewTrackBtnx")
const clientNewTrackText = document.getElementById("addNewTrackTextx")
const clientOptionsBar = document.getElementById("clientOptionsBar")
const clientTrackListDropDown = document.getElementById("client-cat-drop-downx")
const clientTrackListDropDownText = document.getElementById("client-cat-textx")
const clientTrackListDropDown2 = document.getElementById("client-cat-drop-down")
const clientTrackListDropDownText2 = document.getElementById("client-cat-text")
const noCustomPurchases = document.getElementById("ctl2")
const noCataloguePurchases = document.getElementById("ctl3")

//Custom Order Page Elements

const customSaleInitImage = document.getElementById("custom-sale-initiator-image")
const customSaleSellerImage = document.getElementById("custom-sale-seller-image")
const customSaleInitName = document.getElementById("custom-sale-init=tag")
const customSaleSellerName = document.getElementById("custom-sale-seller=tag")
const customSaleProdContactText = document.getElementById("producer-reach-out")
const customSaleProdContactImg = document.getElementById("xxx3")
const noInstrumentalHeader = document.getElementById("noInstrumentalHeader")
const customSaleTrack = document.getElementById("orderInputTrack")
const customSaleInstructions = document.getElementById("customSaleInstructions")
const completeCustomOrder = document.getElementById("completeCustomOrder")

//Custom Order Output Page Elements 
const orderOutputInitImage = document.getElementById("orderOutInitImage")
const orderOutputSellerImage = document.getElementById("orderOutSellerImage")
const orderOutInitTag = document.getElementById("orderOutInitTag")
const orderOutSellerTag = document.getElementById("orderOutSellerTag")
const orderProdContact = document.getElementById("producer-reach-out-2")
const orderOutputOrderNumber = document.getElementById("orderOutputOrderNumber")
const noInstrumentalHeader2 = document.getElementById("noInstrumentalHeader2")
const orderOutputTrack = document.getElementById("orderOutputTrack")
const orderFileName = document.getElementById("zipFileName")
const orderDateUploaded = document.getElementById("zipDateUploaded")
const orderDownloadButton = document.getElementById("downloadBtn")
const orderDownloadText = document.getElementById("downloadBtnText")
const orderOutputProdMsg = document.getElementById("orderOutputProdMsgs")
const buyBeatsRightNow = document.getElementById("buyBeatsRightNow")
const buyTicketsRightNow = document.getElementById("buyTicketsRightNow")

const currencySelectHeader = document.getElementById("currencySelectHeader")

const dateSelectorSection = document.getElementById("dateSelectorSection")
const dateDropDown = document.getElementById("dateDropDown")
const monthDropDown = document.getElementById("monthDropDown")
const yearDropDown = document.getElementById("yearDropDown")
const dateText = document.getElementById("datexText")
const monthText = document.getElementById("monthxText")
const yearText = document.getElementById("yearxText")
const completeSelectDate = document.getElementById("completeSelectDate")

const mainPoolInput = document.getElementById("mainPoolInput")
const mainPoolSearch = document.getElementById("mainPoolSearch")

//Instruments and vibe selector
const instrumentsAndVibesSelector = document.getElementById("instrumentsAndVibesSelector")
const insSelectHeader = document.getElementById("insSelectHeader")
const instrumentsList = document.getElementById("instrumentsList")
const vibesList = document.getElementById("vibesList")
const bubbleList = document.getElementById("bubbleList")
const vibeInsElements = document.getElementsByClassName("vibeOrIns")

const noVibe = document.getElementById("noVibe")
const noIns = document.getElementById("noIns")
const instrumentsSelectedSection = document.getElementById("instrumentsSelectedSection")
const vibesSelectedSection = document.getElementById("vibesSelectedSection")
const openVibeSel = document.getElementById("ovs1")
const openInsSel = document.getElementById("ovs2")


const linkText = document.getElementById("linkText_xx")
const linkCopyBtn = document.getElementById("linkCopyBtn_xx")
const previewTrackBtn = document.getElementById("sp-preview")
const spBuyNow = document.getElementById("sp-buy-now")

const orderSct = document.getElementById("orderSct")

const addNewBeat = document.getElementById("addTrackBtn2")
const addNewBeatText = document.getElementById("addTrackText2")

const addNewBeat2 = document.getElementById("addTrackBtn3")
const addNewBeatText2 = document.getElementById("addTrackText3")

const addNewBeat3 = document.getElementById("addNewTrackBtnx")
const addNewBeatText3 = document.getElementById("addNewTrackTextx")

const producersBeatList = document.getElementById("cbl2")
const producersTrackList = document.getElementById("cbldf")
const producersSalesList = document.getElementById("cbldf")
const noProducersTracks = document.getElementById("cblnr2")
const noProducersBeats = document.getElementById("cblnr3")
const noProducersSales = document.getElementById("cblnr1")
const producerTracksOldestNewestDropDown = document.getElementById("oldestNewestDropDown3")
const producerTracksOldestNewestText = document.getElementById("oldestNewestText3")
const producerOldestNewestDropDown = document.getElementById("oldestNewestDropDown4")
const producerOldestNewestText = document.getElementById("oldestNewestText4")
const producerSalesOldestNewestDropDown = document.getElementById("oldestNewestDropDown2")
const producerSalesOldestNewestText = document.getElementById("oldestNewestText2")

const beatnameInput = document.getElementById("beatnameInput")
const genreInput = document.getElementById("genreInput")
const descriptionInput = document.getElementById("descriptionInput")
const prodNameInputx = document.getElementById("prodNameInputx")
const coProdNameInput = document.getElementById("coProdNameInput")
const untaggedFile = document.getElementById("untaggedFile")
const browseUntagged = document.getElementById("browseUntagged")
const browseTagged = document.getElementById("browseTagged")
const untaggedFileName = document.getElementById("untaggedFileName")
const taggedFileName = document.getElementById("taggedFileName")
const uploadCurrencyDropDown = document.getElementById("priceDropDown")
const uploadCurrencyText = document.getElementById("currencyDsp")
const fileUploadBtn = document.getElementById("fileUploadBtn")
const untaggedInputSection = document.getElementById("untaggedInputSection")
const taggedHeader = document.getElementById("taggedHeader")
const taggedFile = document.getElementById("taggedFile")
const beatPriceInput = document.getElementById("priceInput")
const actualPriceSection = document.getElementById("actualPriceSection")
const freeBeatSect= document.getElementById("freeBeatSect")

const evtPageTwoArtwork = document.getElementById("evt-event-artwork")
const evtPageTwoName = document.getElementById("evt-event-name")
const evtPageTwoLocation = document.getElementById("evt-event-location")
const evtPageTwoDesc = document.getElementById("evt-event-description")
const evtPageTwoTicketsSold = document.getElementById("evt-event-tickets-sold-value")
const evtPageTwoVVIP = document.getElementById("evtOptxOne")
const evtPageTwoVIP = document.getElementById("evtOptxOne")
const evtPageTwoOrdinary = document.getElementById("evtOptxOne")
const noTicketsHeader = document.getElementById("noTicketsHeader")

const withdrawalHeaderText = document.getElementById("withdrawal-header-text")
const withdrawalAmountValue = document.getElementById("withdrawalAmountValue")
const withdrawalCurrencyHeader = document.getElementById("withdrawalCurrencyHeader")
const withdrawalHeaderLogo = document.getElementById("withdrawal-header-logo")


const eventTicketListDsp = document.getElementById("evt-event-tickets-issued-list")
const eventListDsp = document.getElementById("evt-events-list")
const eventAnnualRevenue = document.getElementById("evt-total-revenue-value")
const activeEventsHeader = document.getElementById("evt-active-events-value")
const noEventsHeader = document.getElementById("noEventsHeader")
const evtOne = document.getElementById("evtOne")
const evtOneBtn = document.getElementById("evtOneBtn")
const evtOneText = document.getElementById("evtOneText")
const evtTwo = document.getElementById("evtOne")
const evtTwoBtn = document.getElementById("evtOneBtn")
const evtTwoText = document.getElementById("evtOneText")

//New event form elements 

const eventName = document.getElementById("eventName")
const eventDesc = document.getElementById("eventDesc")
const eventLocation = document.getElementById("eventLocation")
const eventArtworkSmall = document.getElementById("eventArtworkSmall")
const eventArtworkLarge = document.getElementById("eventArtworkLarge")
const eventArtworkSmallDsp = document.getElementById("eventArtworkSmallDsp")
const eventArtworkLargeDsp = document.getElementById("eventArtworkLargeDsp")
const eventVideoInput = document.getElementById("eventVideoInput")
const addEventVideoBtn = document.getElementById("addEventVideoBtn")
const addEventVideoText = document.getElementById("addEventVideoText")
const uploadedVideoSection = document.getElementById("files-availablex")
const vidFileName = document.getElementById("vidFileNavidDateUploadedme")
const vidSize = document.getElementById("vidDateUploaded")
//VVIP
const evmOnex = document.getElementById("evmOnex")
const evmOneBtnx = document.getElementById("evmOneBtnx")
const evmOneTextx = document.getElementById("evmOneTextx")
//VIP
const evmTwox = document.getElementById("evmOnex")
const evmTwoBtnx = document.getElementById("evmOneBtnx")
const evmTwoTextx = document.getElementById("evmOneTextx")

//Ordinary
const evmThreex = document.getElementById("evmOnex")
const evmThreeBtnx = document.getElementById("evmOneBtnx")
const evmThreeTextx = document.getElementById("evmOneTextx")

const ticketClassCategoryDropDown = document.getElementById("ticketClassCategoryDropDown")
const ticketClassCategoryText = document.getElementById("ticketClassCategoryText")

const ticketClassPriceInputx = document.getElementById("ticketClassPriceInputx")
const ticketClassPriceDropDown = document.getElementById("ticketClassPriceDropDown")
const ticketClassPriceCurrency = document.getElementById("ticketClassPriceCurrency")

const eventDateValue = document.getElementById("eventDateValue")
const eventDateIns = document.getElementById("eventDateIns")

const submitEventBtn = document.getElementById("submitEventBtn")

const musicMarketingWindow = document.getElementById("musicMarketingWindow")
const startMarketing = document.getElementById("startMartketing")
const startMarketingIcon = document.getElementById("startMarketingIcon")
const startMarketingText = document.getElementById("startMarketingText")

const multiPurposeTrackList = document.getElementById("multiPurposeTrackList")
const mptsHeader = document.getElementById("mpts-header")
const mptsNoDataHeader = document.getElementById("mpts-no-data-header")
const mptsActualList = document.getElementById("mpts-actual-list")

/*Event page Elements*/

const multiPurposePerformanceConsole = document.getElementById("multiPurposePerformanceConsole")

//Inner Elements
const _yearControls = document.getElementById("myearControls")
const _prevYearBtn = document.getElementById("mprevYearBtn")
const _yearText = document.getElementById("myearText")
const _nextYearBtn = document.getElementById("mnextYearBtn")
const _monthControls = document.getElementById("mmonthControls")
const _prevMonthBtn = document.getElementById("mprevMonthBtn")
const _monthText = document.getElementById("mMonthText")
const _nextMonthBtn = document.getElementById("mnextMonthBtn")
const _clientCredDspSect = document.getElementById("mclientCredDspSect")
const _chartSection = document.getElementById("mtdsp-chart-section")
const _listSection = document.getElementById("mtdsp-list-section")
const _nextClientBtn = document.getElementById("mnextClientBtn")
const _clientSelectedName = document.getElementById("mclientSelectedName")
const _prevClientBtn = document.getElementById("mprevClientBtn")
const _clientSelectedImage = document.getElementById("mclientSelectedImage")
const _ordersCountClient = document.getElementById("mordersCountClient")
const _clientPerfCatSect = document.getElementById("mclientPerfCatSect")
const _prevPerfCategoryBtn = document.getElementById("mprevPerfCategoryBtn")
const _clientCatText = document.getElementById("mclientCatText")
const _nextPerfCategoryBtn = document.getElementById("mnextPerfCategoryBtn")
const _chartContainerPerformance = document.getElementById("mchartContainerPerformance")
const mtdsp_client_options = document.getElementById("mtdsp-client-options-holder")
const mtdsp_prod_options = document.getElementById("mtdsp-prod-options-holder")
const mtdsp_admin_options = document.getElementById("mtdsp-admin-options-holder")

/* Admin Option Sections */

//Client Options Section 
const mtdspClientOptOneBtn = document.getElementById("mtdsp_client_opt_one_btn")
const mtdspClientOptTwoBtn = document.getElementById("mtdsp_client_opt_two_btn")
const mtdspClientOptThreeBtn = document.getElementById("mtdsp_client_opt_three_btn")
const mtdspClientOptFourBtn = document.getElementById("mtdsp_client_opt_four_btn")
const mtdspClientOptFiveBtn = document.getElementById("mtdsp_client_opt_five_btn")

const mtdspClientIconOneHolder = document.getElementById("mtdsp_client_icon_one_holder")
const mtdspClientIconTwoHolder= document.getElementById("mtdsp_client_icon_two_holder")
const mtdspClientIconThreeHolder= document.getElementById("mtdsp_client_icon_three_holder")
const mtdspClientIconFourHolder = document.getElementById("mtdsp_client_icon_four_holder")
const mtdspClientIconFiveHolder = document.getElementById("mtdsp_client_icon_five_holder")

const mtdspClientIconOne = document.getElementById("mtdsp_client_icon_one")
const mtdspClientIconTwo = document.getElementById("mtdsp_client_icon_two")
const mtdspClientIconThree = document.getElementById("mtdsp_client_icon_three")
const mtdspClientIconFour = document.getElementById("mtdsp_client_icon_four")
const mtdspClientIconFive = document.getElementById("mtdsp_client_icon_five")

const mtdspClientTextOne = document.getElementById("mtdsp_client_text_one")
const mtdspClientTextTwo = document.getElementById("mtdsp_client_text_two")
const mtdspClientTextThree = document.getElementById("mtdsp_client_text_three")
const mtdspClientTextFour = document.getElementById("mtdsp_client_text_four")
const mtdspClientTextFive = document.getElementById("mtdsp_client_text_five")

//Producer Options Section 

const mtdspProdOptOneBtn = document.getElementById("mtdsp_prod_opt_one_btn")
const mtdspProdOptTwoBtn = document.getElementById("mtdsp_prod_opt_two_btn")
const mtdspProdOptThreeBtn = document.getElementById("mtdsp_prod_opt_three_btn")
const mtdspProdOptFourBtn = document.getElementById("mtdsp_prod_opt_four_btn")
const mtdspProdOptFiveBtn = document.getElementById("mtdsp_prod_opt_five_btn")
const mtdspProdOptSixBtn = document.getElementById("mtdsp_prod_opt_six_btn")
		   
const mtdspProdIconOneHolder = document.getElementById("mtdsp_prod_icon_one_holder")
const mtdspProdIconTwoHolder= document.getElementById("mtdsp_prod_icon_two_holder")
const mtdspProdIconThreeHolder= document.getElementById("mtdsp_prod_icon_three_holder")
const mtdspProdIconFourHolder = document.getElementById("mtdsp_prod_icon_four_holder")
const mtdspProdIconFiveHolder = document.getElementById("mtdsp_prod_icon_five_holder")
const mtdspProdIconSixHolder = document.getElementById("mtdsp_prod_icon_six_holder")
		   
const mtdspProdIconOne = document.getElementById("mtdsp_prod_icon_one")
const mtdspProdIconTwo = document.getElementById("mtdsp_prod_icon_two")
const mtdspProdIconThree = document.getElementById("mtdsp_prod_icon_three")
const mtdspProdIconFour = document.getElementById("mtdsp_prod_icon_four")
const mtdspProdIconFive = document.getElementById("mtdsp_prod_icon_five")
const mtdspProdIconSix = document.getElementById("mtdsp_prod_icon_six")
		   
const mtdspProdTextOne = document.getElementById("mtdsp_prod_text_one")
const mtdspProdTextTwo = document.getElementById("mtdsp_prod_text_two")
const mtdspProdTextThree = document.getElementById("mtdsp_prod_text_three")
const mtdspProdTextFour = document.getElementById("mtdsp_prod_text_four")
const mtdspProdTextFive = document.getElementById("mtdsp_prod_text_five")
const mtdspProdTextSix = document.getElementById("mtdsp_prod_text_six")

//Producer Options Section 

const mtdspAdminOptOneBtn = document.getElementById("mtdsp_admin_opt_one_btn")
const mtdspAdminOptTwoBtn = document.getElementById("mtdsp_admin_opt_two_btn")
const mtdspAdminOptThreeBtn = document.getElementById("mtdsp_admin_opt_three_btn")
const mtdspAdminOptFourBtn = document.getElementById("mtdsp_admin_opt_four_btn")
const mtdspAdminOptFiveBtn = document.getElementById("mtdsp_admin_opt_five_btn")
const mtdspAdminOptSixBtn = document.getElementById("mtdsp_admin_opt_six_btn")
		   
const mtdspAdminIconOneHolder = document.getElementById("mtdsp_admin_icon_one_holder")
const mtdspAdminIconTwoHolder= document.getElementById("mtdsp_admin_icon_two_holder")
const mtdspAdminIconThreeHolder= document.getElementById("mtdsp_admin_icon_three_holder")
const mtdspAdminIconFourHolder = document.getElementById("mtdsp_admin_icon_four_holder")
const mtdspAdminIconFiveHolder = document.getElementById("mtdsp_admin_icon_five_holder")
const mtdspAdminIconSixHolder = document.getElementById("mtdsp_admin_icon_six_holder")
		   
const mtdspAdminIconOne = document.getElementById("mtdsp_admin_icon_one")
const mtdspAdminIconTwo = document.getElementById("mtdsp_admin_icon_two")
const mtdspAdminIconThree = document.getElementById("mtdsp_admin_icon_three")
const mtdspAdminIconFour = document.getElementById("mtdsp_admin_icon_four")
const mtdspAdminIconFive = document.getElementById("mtdsp_admin_icon_five")
const mtdspAdminIconSix = document.getElementById("mtdsp_admin_icon_six")
		   
const mtdspAdminTextOne = document.getElementById("mtdsp_admin_text_one")
const mtdspAdminTextTwo = document.getElementById("mtdsp_admin_text_two")
const mtdspAdminTextThree = document.getElementById("mtdsp_admin_text_three")
const mtdspAdminTextFour = document.getElementById("mtdsp_admin_text_four")
const mtdspAdminTextFive = document.getElementById("mtdsp_admin_text_five")
const mtdspAdminTextSix = document.getElementById("mtdsp_admin_text_six")


//With drawal buttons

const clientWithdrawBtn = document.getElementById("client-withdraw-btn")
const clientWithdrawIcon = document.getElementById("client-withdraw-icon")
const clientWithdrawText = document.getElementById("client-withdraw-text")
const prodWithdrawBtn = document.getElementById("prod-withdraw-btn")
const prodWithdrawIcon = document.getElementById("prod-withdraw-icon")
const prodWithdrawText = document.getElementById("prod-withdraw-text")
const byPassCodeHeaderx = document.getElementById("emergency-by-pass-code-header")
const byPassCodeInputx = document.getElementById("emergency-by-pass-code-input")
const initByPassProceed = document.getElementById("emergency-by-pass-code-btn")

const prodAnnualRevenue = document.getElementById("prodAnnualRevenue")
const prodMonthlyRevenue = document.getElementById("prodMonthlyRevenue")
const prodFundsAvailable = document.getElementById("prod-withdraw-value-text")
const clientReportPanel = document.getElementById("clientReportPanel")
const clientAnnualRevenue = document.getElementById("clientAnnualRevenue")
const clientMonthlyRevenue  = document.getElementById("clientMonthlyRevenue")
const clientFundsAvailable  = document.getElementById("client-withdraw-value-text")
const mtdsp_availFunds = document.getElementById("mtdsp_availFunds")
const mtdsp_availFundsValue = document.getElementById("mtdsp-withdraw-value-text")
const mtdsp_AnnualRevenue  = document.getElementById("mtdsp_AnnualRevenue")
const mtdsp_MonthlyRevenue  = document.getElementById("mtdsp_MonthlyRevenue")

const messagingWindow = document.getElementById("messaging-window")
const mwSender = document.getElementById("mw-sender")
const mwReciever = document.getElementById("mw-reciever")
const mwSubjectInput = document.getElementById("mw-subject-input-field")
const mwEmailAddressInput = document.getElementById("mw-email-input-field")
const mwContactNumInput = document.getElementById("mw-phone-input-field")
const mwContentDsp = document.getElementById("mw-content-dsp")
const mwAttachContent = document.getElementById("mw-attach-content-btn")
const mwMainTextInput = document.getElementById("mw-text-main-input")
const mwSendBtn = document.getElementById("mw-send-btn")

const contactUsBtn2 = document.getElementById("contactUsBtn")
const contactUsBtn = document.getElementById("contactUsBtn2")

const fileNameDspText = document.getElementById("file-name-dsp-text")
const xFileBrowseBtn = document.getElementById("x-file-browse-btn")
const producerFilesInputSect = document.getElementById("producer-files-input")
const xFileInputIns = document.getElementById("x-file-input-ins")
const collectSectionClient = document.getElementById("collect-section-client")
const collectSectionProd = document.getElementById("collect-section-prod")
const copyProdLinkText = document.getElementById("linkText_xx_prod")
const copyProdLinkBtn = document.getElementById("linkCopyBtn_xx_prod")
const copyClientLinkText = document.getElementById("linkText_xx_client")
const copyClientLinkBtn = document.getElementById("linkCopyBtn_xx_client")

const addFundsBtns = document.getElementsByClassName("addFundsBtn")

const uploadHeader = document.getElementById("uploadHeader")

const uploadArtworkDsp = document.getElementById("uploadArtworkDsp")
const uploadArtworkHdr = document.getElementById("uploadArtworkHdr")


for(var i=0;i<addFundsBtns.length;i++){
	let button = addFundsBtns[i]
	button.addEventListener("mousedown",()=>{
		button.style.background = "#be9047"
		button.style.color = "white"
	})
	button.addEventListener("mouseup",()=>{
		button.style.background = "none"
		button.style.color = "#be9047"
	})
}

clientWithdrawBtn.addEventListener("mousedown",()=>{switchWithdrawElements(0,0)})
clientWithdrawText.addEventListener("mousedown",()=>{switchWithdrawElements(0,0)})
clientWithdrawIcon.addEventListener("mousedown",()=>{switchWithdrawElements(0,0)})
clientWithdrawBtn.addEventListener("mouseup",()=>{switchWithdrawElements(1,0)})
clientWithdrawText.addEventListener("mouseup",()=>{switchWithdrawElements(1,0)})
clientWithdrawIcon.addEventListener("mouseup",()=>{switchWithdrawElements(1,0)})

prodWithdrawBtn.addEventListener("mousedown",()=>{switchWithdrawElements(0,1)})
prodWithdrawText.addEventListener("mousedown",()=>{switchWithdrawElements(0,1)})
prodWithdrawIcon.addEventListener("mousedown",()=>{switchWithdrawElements(0,1)})
prodWithdrawBtn.addEventListener("mouseup",()=>{switchWithdrawElements(1,1)})
prodWithdrawText.addEventListener("mouseup",()=>{switchWithdrawElements(1,1)})
prodWithdrawIcon.addEventListener("mouseup",()=>{switchWithdrawElements(1,1)})


startMarketing.addEventListener("mousedown",()=>{
	startMartketing.style.background = "none"
	startMartketingText.style.color = "#be9047"
	startMartketingIcon.src = "Images/music_marketing_inactive.png"
})
startMarketing.addEventListener("mouseup",()=>{
	startMartketing.style.background = "#be9047"
	startMartketingText.style.color = "white"
	startMartketingIcon.src = "Images/music_marketing_active.png"
})
startMarketingText.addEventListener("mousedown",()=>{
	startMartketing.style.background = "none"
	startMartketingText.style.color = "#be9047"
	startMartketingIcon.src = "Images/music_marketing_inactive.png"
})
startMarketingText.addEventListener("mouseup",()=>{
	startMartketing.style.background = "#be9047"
	startMartketingText.style.color = "white"
	startMartketingIcon.src = "Images/music_marketing_active.png"
})
startMarketingIcon.addEventListener("mousedown",()=>{
	startMartketing.style.background = "none"
	startMartketingText.style.color = "#be9047"
	startMartketingIcon.src = "Images/music_marketing_inactive.png"
})
startMarketingIcon.addEventListener("mouseup",()=>{
	startMartketing.style.background = "#be9047"
	startMartketingText.style.color = "white"
	startMartketingIcon.src = "Images/music_marketing_active.png"
})



currentPage = mainPage
seekbar.value = 0

async function updateUserData(userx){
	let output = false 
	try{
		let req = await fetch("/update-user-data",{
			"method":"POST",
			"body":JSON.stringify({"accessorId":accessorId,"user":userx}),
			"headers":{"Content-Type":"application/json"}
		})
		let res = await req.json()
		let status = res.status 
		if(status === "success"){
			output = true
		}
	}catch(error){
		console.log(error)
	}
	return output 
}

async function uploadBeatArtwork(trackId){
	let output = false
	if(userData){		
		try{
			let form = new FormData()
			form.append("file",selectedArtworkInput.files[0])
			form.append("userData",JSON.stringify(userData))
			form.append("trackId",trackId)
			
			let req = await fetch("/upload-track-artwork",{
				"method":"POST",
				"body":form
			})
			
			let res = await req.json()
			
			let status = res.status 
			
			if(status === "success"){
				output = true
			}
			
		}catch(error){
			console.log(error)
		}
	}
	return output
}

async function processArtistTopTracks(user){
	
	let output = []
	
	let reqBody = {
		"userId":user.userId,
		"songs":user.songs,
		"catalogue":user.catalogue
	}
	let req = await fetch("/get-user-top-tracks",{
		"method":"POST",
		"body":JSON.stringify(reqBody),
		"headers":{"Content-Type":"application/json"}
	})
	let res = await req.json()
	let status = res.status 
	if(status === "success"){
		let outputArray = res.data
		outputArray.forEach((track)=>{				
			output.push(track)
		})
	}
	
	return output
	
}

async function loadUserTopTracks(){
	
	_clientCredDspSect.style.display = "none"
	_chartSection.style.display = "block"
	_listSection.style.display = "block"
	
	//load top tracks 
	
	let user = await getUserData(userData.userId)
	
	if(user.accountType === "Artist"){
		let topTracks = await processArtistTopTracks(user)
	}
	else if(user.accountType === "Producer"){
		let topTracks = await processArtistTopTracks(user)
	}
	else{
		//empty
	}
	
}

function swapAdminOptions(section,option){
	if(section == 1){
		if(option == 1){
			mtdspClientOptOneBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspClientOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			loadUserTopTracks()
		}
		if(option == 2){
			mtdspClientOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptTwoBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspClientOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 3){
			mtdspClientOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptThreeBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspClientOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 4){
			mtdspClientOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFourBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspClientOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 5){
			mtdspClientOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspClientOptFiveBtn.style["box-shadow"] = "0px 0px 18px #be9047"
		}
	}
	if(section == 2){
		if(option == 1){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
			loadUserTopTracks()
		}
		if(option == 2){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 3){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 4){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 5){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 6){
			mtdspProdOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspProdOptSixBtn.style["box-shadow"] = "0px 0px 18px #be9047"
		}
	}
	if(section == 3){
		if(option == 1){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 2){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 3){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 4){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 5){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 18px #be9047"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 6px black"
		}
		if(option == 6){
			mtdspAdminOptOneBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptTwoBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptThreeBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFourBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptFiveBtn.style["box-shadow"] = "0px 0px 6px black"
			mtdspAdminOptSixBtn.style["box-shadow"] = "0px 0px 18px #be9047"
		}
	}
}

async function sendMessageProcess(){
	let proceed = false
	let reqBody = null 
	let url = null
	if(mwUserEngaged == false){
		if(mwSubjectInput.value === null || mwSubjectInput.value === ""){
			alert("Subject input cannot be empty")
		}
		else{
			
			if(mwContactNumInput.value === null || mwContactNumInput.value === "" ){
				alert("Contact Number input cannot be empty")
			}else{
				if(mwEmailAddressInput.value === null || mwEmailAddressInput.value === ""){
					alert("Email address input cannot be empty")
				}else{
					let test = mtp_email_regex.test(mwEmailAddressInput.value)
					if(test == false){
						alert("Invalid email address input")
					}else{
						
						if(mwMode == 0){
							url = "/send-message-system-inbox"
							reqBody = {
								"id":null,
								"senderId":null,
								"recieverId":null,
								"emailAddress":mwEmailAddressInput.value,
								"phoneNumber":mwContactNumInput.value,
								"message":mwMainTextInput.text,
								"date":await getServerTime(),
								"subject":mwSubjectInput.value,
								"attachedData":selectedAttachedData,
								"accessorId": null
							}
						}else if(mwMode == 1){
							url = "/send-internal-user-message"
							reqBody = {
								"id":null,
								"senderId":messagingSenderId,
								"recieverId":messagingRecieverId,
								"emailAddress":mwEmailAddressInput.value,
								"phoneNumber":mwContactNumInput.value,
								"message":mwMainTextInput.text,
								"date":await getServerTime(),
								"subject":mwSubjectInput.value,
								"attachedData":selectedAttachedData,
								"accessorId": userData.userId
							}
						}else{
							url = "/send-message-user-inbox"
							reqBody = {
								"id":null,
								"senderId":messagingSenderId,
								"recieverId":messagingRecieverId,
								"emailAddress":mwEmailAddressInput.value,
								"phoneNumber":mwContactNumInput.value,
								"message":mwMainTextInput.text,
								"date":await getServerTime(),
								"subject":mwSubjectInput.value,
								"attachedData":selectedAttachedData,
								"accessorId": adminData.adminId
							}
						}
						proceed = true
					}
				}
			}
		}
	}else{
		if(mwSubjectInput.value === null || mwSubjectInput.value === ""){
			alert("Subject input cannot be empty")
		}
		else{
			
			if(mwMode == 0){
				url = "/send-message-system-inbox"
				reqBody = {
					"id":null,
					"senderId":null,
					"recieverId":null,
					"emailAddress":mwEmailAddressInput.value,
					"phoneNumber":mwContactNumInput.value,
					"message":mwMainTextInput.text,
					"date":await getServerTime(),
					"subject":mwSubjectInput.value,
					"attachedData":selectedAttachedData,
					"accessorId": null
				}
			}else if(mwMode == 1){
				url = "/send-internal-user-message"
				reqBody = {
					"id":null,
					"senderId":messagingSenderId,
					"recieverId":messagingRecieverId,
					"emailAddress":mwEmailAddressInput.value,
					"phoneNumber":mwContactNumInput.value,
					"message":mwMainTextInput.text,
					"date":await getServerTime(),
					"subject":mwSubjectInput.value,
					"attachedData":selectedAttachedData,
					"accessorId": userData.userId
				}
			}else{
				url = "/send-message-user-inbox"
				reqBody = {
					"id":null,
					"senderId":messagingSenderId,
					"recieverId":messagingRecieverId,
					"emailAddress":mwEmailAddressInput.value,
					"phoneNumber":mwContactNumInput.value,
					"message":mwMainTextInput.text,
					"date":await getServerTime(),
					"subject":mwSubjectInput.value,
					"attachedData":selectedAttachedData,
					"accessorId": adminData.adminId
				}
			}
			proceed = true
			
		}
	}
	
	if(proceed == true){
		closeMessagingWindow()
		setTimeout(async()=>{
			openLoader()
			
			setTimeout(async()=>{
				
				let req = await fetch(url,{
					"method":"POST",
					"body":JSON.stringify(reqBody),
					"headers":{"Content-Type":"application/json"}
				})
				
				let res = await req.json()
				
				let status = res.status 
				
				if(status === "success"){
					alert("Your message has been sent successfully")
					setTimeout(()=>{
						closeLoader()
					},400)
				}else{
					alert("Something went wrong. Please try again later.")
					setTimeout(()=>{
						closeLoader()
					},400)
				}
				
			},300)
			
		},400)
	}
	
}

function changeCollectionSectionPages(index){
	if(index == 0){
		collectSectionClient.style.display = "block"
		collectSectionProd.style.display = "none"
	}
	if(index == 1){
		collectSectionClient.style.display = "none"
		collectSectionProd.style.display = "block"
	}
}

function runProducerOrderFileInput(){
	xFileInputIns.click()
}

xFileInputIns.addEventListener("change",()=>{
	fileNameDspText.innerHTML = xFileInputIns.files[0].name
})

function switchWithdrawElements(mode,set){
	
	let clientSet = [
		clientWithdrawBtn,
		clientWithdrawIcon,
		clientWithdrawText
	]
	let prodSet = [
		prodWithdrawBtn,
		prodWithdrawIcon,
		prodWithdrawText
	]
	
	let selectedSet = null 
	
	if(set == 0){
		selectedSet = clientSet
	}else{
		selectedSet = prodSet
	}
	
	//Mode = 0 for press down
	//Mode = 1 for release
	
	if(mode == 0){
		if(set == 0){
			selectedSet.forEach((element)=>{
				if(element == clientWithdrawBtn){
					element.style.background = "none"
				}
				if(element == clientWithdrawText){
					element.style.color = "#be9047"
				}
				if(element == clientWithdrawIcon){
					element.src = "Images/withdrawal_inactive.png"
				}
			})
		}else{
			selectedSet.forEach((element)=>{
				if(element == prodWithdrawBtn){
					element.style.background = "none"
				}
				if(element == prodWithdrawText){
					element.style.color = "#be9047"
				}
				if(element == prodWithdrawIcon){
					element.src = "Images/withdrawal_inactive.png"
				}
			})
		}
	}else{
		if(set == 0){
			selectedSet.forEach((element)=>{
				if(element == clientWithdrawBtn){
					element.style.background = "#be9047"
				}
				if(element == clientWithdrawText){
					element.style.color = "white"
				}
				if(element == clientWithdrawIcon){
					element.src = "Images/withdrawal_active.png"
				}
			})
		}else{
			selectedSet.forEach((element)=>{
				if(element == prodWithdrawBtn){
					element.style.background = "#be9047"
				}
				if(element == prodWithdrawText){
					element.style.color = "white"
				}
				if(element == prodWithdrawIcon){
					element.src = "Images/withdrawal_active.png"
				}
			})
		}
	}
	
	
}

function CategorySelectorHandler(next){
	if(next == true){
		if(performanceCatIndex == -1){
			performanceCatIndex = 0
		}else{
			performanceCatIndex = performanceCatIndex+1
		}
	}else{
		if(performanceCatIndex == -1){
			performanceCatIndex = 0
		}else{
			if(performanceCatIndex > 0){				
				performanceCatIndex = performanceCatIndex-1
			}
		}
	}
	let category = performanceCategoriesArray[performanceCatIndex]
	swapText(_clientCatText,`${category}`)
	changeChart(category)
}

function swapText(textView,newText){
	textView.style.opacity = "0"
	setTimeout(()=>{
		//change Text
		textView.innerHTML = newText
		setTimeout(()=>{
			textView.style.opacity = "1"
		},20)
	},200)
}


function YearSelectorHandler(next){
	if(next == true){
		if(performanceYearIndex == -1){
			performanceYearIndex = 0
		}else{
			performanceYearIndex = performanceYearIndex+1
		}
	}else{
		if(performanceYearIndex == -1){
			performanceYearIndex = 0
		}else{
			if(performanceYearIndex > 0){				
				performanceYearIndex = performanceYearIndex-1
			}
		}
	}
	swapText(_yearText,`${performanceYearsArray[performanceYearIndex]}`)
}
function MonthSelectorHandler(next){
	if(next == true){
		if(performanceMonthIndex == -1){
			performanceMonthIndex = 0
		}else{
			if(performanceMonthIndex < 11){				
				performanceMonthIndex = performanceMonthIndex+1
			}
		}
	}else{
		if(performanceMonthIndex == -1){
			performanceMonthIndex = 0
		}else{
			if(performanceMonthIndex > 0){				
				performanceMonthIndex = performanceMonthIndex-1
			}
		}
	}
	swapText(_monthText,`${performanceMonthsArray[performanceMonthIndex]}`)
}

let currentSelectorIds = []
let currentSelectedTracks = []

function loadTrackSelectorList(tracks){
	currentSelectorIds.length = 0
	currentSelectedTracks.length = 0
	mptsActualList.innerHTML = null
	let listContainer = document.createElement("div")
	tracks.forEach(async(track)=>{
		let container = document.createElement("div")
		container.setAttribute("class","general-track-listing")
		let selector = document.createElement("input")
		selector.setAttribute("class","general-track-selector-2")
		selector.setAttribute("id",`${track.id}`)
		selector.addEventListener("click",()=>{
			if(currentSelectedTracks.includes(track.id)){
				let index = currentSelectedTracks.indexOf(track.id)
				currentSelectedTracks.splice(index,1)
				selector.checked = false
			}else{
				currentSelectedTracks.push(track.id)
				selector.checked = true
			}
		})
		currentSelectorIds.push(`${track.id}`)
		let artwork = document.createElement("img")
		artwork.setAttribute("class","general-track-artwork-2")
		let getImage = await fetch("/get-artwork/",{
			"method":"POST",
			"body":JSON.stringify({"id":track.artworkId}),
			"headers":{"Content-Type":"application/json"}
		})
		if(getImage.status == 200){
			let blob = await getImage.blob()
			let image = URL.createObjectURL(blob)
			artworkImage.src = image
		}else{
			artworkImage.src = "Images/logo.jpg"
		}
		let detailsSection = document.createElement("div")
		detailsSection.setAttribute("class","general-track-details-2")
		let trackTitle = document.createElement("p")
		trackTitle.setAttribute("class","general-track-id-2")
		let producerName = document.createElement("p")
		producerName.setAttribute("class","general-track-date-2")
		let trackIns = document.createElement("p")
		trackIns.setAttribute("class","general-track-ins-header-2")
		let trackVibes = document.createElement("p")
		trackVibes.setAttribute("class","general-track-vibes-header-2")
		trackTitle.innerHTML = track.title
		producerName.innerHTML = track.producers 
		trackIns.innerHTML = `${track.instruments}`
		trackVibes.innerHTML = `${track.vibes}`
		detailsSection.appendChild(trackTitle)
		detailsSection.appendChild(producerName)
		detailsSection.appendChild(trackIns)
		detailsSection.appendChild(trackVibes)
		container.appendChild(artwork)
		container.appendChild(detailsSection)
		container.appendChild(selector)
		listContainer.appendChild(container)
	})
	mptsActualList.innerHTML = listContainer
}

function loadMTDSPTrackList(view,tracks){
	
	view.innerHTML = null
	let listContainer = document.createElement("div")
	tracks.forEach(async(track)=>{
		let container = document.createElement("div")
		container.setAttribute("class","general-track-listing")
		let selector = document.createElement("input")
		selector.setAttribute("class","general-track-selector")
		selector.setAttribute("id",`${track.id}`)
		selector.addEventListener("click",()=>{
			if(currentSelectedTracks.includes(track.id)){
				let index = currentSelectedTracks.indexOf(track.id)
				currentSelectedTracks.splice(index,1)
				selector.checked = false
			}else{
				currentSelectedTracks.push(track.id)
				selector.checked = true
			}
		})
		currentSelectorIds.push(`${track.id}`)
		let artwork = document.createElement("img")
		artwork.setAttribute("class","general-track-artwork")
		let getImage = await fetch("/get-artwork",{
			"method":"POST",
			"body":JSON.stringify({"userId":userData.userId}),
			"headers":{"Content-Type":"application/json"}
		})
		if(getImage.status == 200){
			let blob = await getImage.blob()
			let image = URL.createObjectURL(blob)
			artworkImage.src = image
		}else{
			artworkImage.src = "Images/logo.jpg"
		}
		let detailsSection = document.createElement("div")
		detailsSection.setAttribute("class","general-track-details")
		let trackTitle = document.createElement("p")
		trackTitle.setAttribute("class","general-track-id")
		let trackRanking = document.createElement("p")
		trackRanking.setAttribute("class","general-track-id")
		let producerName = document.createElement("p")
		producerName.setAttribute("class","general-track-date")
		let trackIns = document.createElement("p")
		trackIns.setAttribute("class","general-track-ins-header")
		let trackVibes = document.createElement("p")
		trackVibes.setAttribute("class","general-track-vibes-header")
		trackTitle.innerHTML = track.title
		trackRanking.innerHTML = track.rank
		producerName.innerHTML = track.producers 
		trackIns.innerHTML = `${track.instruments}`
		trackVibes.innerHTML = `${track.vibes}`
		detailsSection.appendChild(trackTitle)
		detailsSection.appendChild(producerName)
		detailsSection.appendChild(trackIns)
		detailsSection.appendChild(trackVibes)
		container.appendChild(artwork)
		container.appendChild(detailsSection)
		container.appendChild(selector)
		listContainer.appendChild(container)
	})
	view.innerHTML = listContainer
}

function evaluateTransactionClassification(transaction){
	
	let output = null
	
	if(transaction.type == 0){
		output = "Producer Subcription Purchase"
	}
	if(transaction.type == 1){
		output = "Artist Subcription Purchase"
	}
	if(transaction.type == 2){
		output = "Single Instrumental Purchase"
	}
	if(transaction.type == 3){
		output = "Custom Production Purchase"
	}
	if(transaction.type == 4){
		output = "Ticket Purchase"
	}
	if(transaction.type == 5){
		output = "Multi-Instrumental Purchase"
	}
	if(transaction.type == 6){
		output = "Music Marketing"
	}
	if(transaction.type == 7){
		output = "Deposit"
	}
	if(transaction.type == 8){
		output = "Withdrawal"
	}
	
	return output
}

function loadTransactionsList(view,transactions){
	view.innerHTML = null 
	let listContainer = document.createElement("div")
	transactions.forEach(async(transaction)=>{
		let container = document.createElement("div")
		container.setAttribute("class","general-transaction-object")
		let topSection = document.createElement("div")
		topSection.setAttribute("class","gto-top-section")
		let senderImage = document.createElement("img")
		senderImage.setAttribute("class","gto-sender")
		let cashTransLogo = document.createElement("img")
		cashTransLogo.setAttribute("class","gto-cash-logo")
		let recieverImage = document.createElement("img")
		recieverImage.setAttribute("class","gto-reciever")
		let detailsSection = document.createElement("div")
		detailsSection.setAttribute("class","gto-details-section")
		
		//text elements 
		let transactionId = document.createElement("p")
		transactionId.setAttribute("class","gto-transaction-id")
		let transactionDate = document.createElement("p")
		transactionDate.setAttribute("class","gto-transaction-date")
		let description = document.createElement("p")
		description.setAttribute("class","gto-transaction-description")
		let transactionType = document.createElement("p")
		transactionType.setAttribute("class","gto-transaction-type")
		let classHeader = document.createElement("p")
		classHeader.setAttribute("class","gto-transaction-class-header")
		let classValue = document.createElement("p")
		classValue.setAttribute("class","gto-transaction-class-value")
		let priceHeader = document.createElement("p")
		priceHeader.setAttribute("class","gto-transaction-price-header")
		let priceValue = document.createElement("p")
		priceValue.setAttribute("class","gto-transaction-price-value")
		let completionsStatus = document.createElement("p")
		completionStatus.setAttribute("class","gto-transaction-comp-status")
		
		transactionId.innerHTML = transaction.id 
		transactionDate.innerHTML = `${processDateString(transaction.date)}`
		description.innerHTML = transaction.transaction.description 
		if(transaction.deposit == true){
			transactionType.innerHTML = "DEPOSIT"
			transaction.style.border = "4px solid darkgreen"
			transaction.style.color = "darkgreen"
		}else{
			transactionType.innerHTML = "WITHDRAWAL"
			transaction.style.border = "4px solid #be9047"
			transaction.style.color = "	#be9047"
		}
		
		priceValue.innerHTML = `${transaction.value} ${transaction.currency}`
		completionStatus.innerHTML = transaction.completionStatus
		
		classValue.innerHTML = evaluateTransactionClassification(transaction.transaction)
		
		topSection.appendChild(senderImage)
		topSection.appendChild(cashTransLogo)
		topSection.appendChild(recieverImage)
		container.appendChild(topSection)
		detailsSection.appendChild(transactionId)
		detailsSection.appendChild(transactionDate)
		detailsSection.appendChild(description)
		detailsSection.appendChild(transactionType)
		detailsSection.appendChild(classHeader)
		detailsSection.appendChild(classValue)
		detailsSection.appendChild(priceHeader)
		detailsSection.appendChild(priceValue)
		detailsSection.appendChild(completionsStatus)
		container.appendChild(detailsSection)
		listContainer.appendChild(container)
		
	})
	view.innerHTML = listContainer
}

function refreshYearsArray(transactions){
	let upperLimit = -1
	let lowerLimit = -1
	transactions.forEach((transaction)=>{
		if(upperLimit > -1){
			if(transaction.date.year > upperLimit){
				upperLimit = transaction.date.year
			}
		}else{
			upperLimit = transaction.date.year
		}
		if(lowerLimit > -1){
			if(transaction.date.year < lowerLimit){
				lowerLimit = transaction.date.year
			}
		}else{
			lowerLimit = transaction.date.year
		}
	})
	
	performanceYearsArray.length = 0
	
	performanceYearsArray.push(lowerLimit)
	
	let limitReachead = false 
	
	while(true){
		let newValue = lowerLimit+1
		performanceYearsArray.push(newValue)
		if(newValue == upperLimit){
			break
		}
	}
	
}

function refreshYearsArray(transactions){
	let upperLimit = -1
	let lowerLimit = -1
	transactions.forEach((transaction)=>{
		if(upperLimit > -1){
			if(transaction.date.year > upperLimit){
				upperLimit = transaction.date.year
			}
		}else{
			upperLimit = transaction.date.year
		}
		if(lowerLimit > -1){
			if(transaction.date.year < lowerLimit){
				lowerLimit = transaction.date.year
			}
		}else{
			lowerLimit = transaction.date.year
		}
	})
	
	performanceYearsArray.length = 0
	
	performanceYearsArray.push(lowerLimit)
	
	let limitReachead = false 
	
	while(true){
		let newValue = lowerLimit+1
		performanceYearsArray.push(newValue)
		if(newValue == upperLimit){
			break
		}
	}
	
}

function loadRecieptDetailsList(items,view){
	
	view.innerHTML = null 
	
	let listContainer = document.createElement("div")
	
	for(var i=0; i< items.length; i++){
		
		let item = items[i]
		
		let container = document.createElement("div")
		let itemName = document.createElement("p")
		let itemDesc = document.createElement("p")
		let itemValue = document.createElement("p")
		
		//set attributes
		container.setAttribute("class","recieptListingObject")
		itemName.setAttribute("class","recieptListingName")
		itemDesc.setAttribute("class","recieptListingDesc")
		itemValue.setAttribute("class","recieptListingValue")
		
		//load text 
		
		itemName.innerHTML = item.name
		itemDesc.innerHTML = item.description 
		itemValue.innerHTML = `${item.value} ${item.currency}`
		
		//assemble object
		container.appendChild(itemName)
		container.appendChild(itemDesc)
		container.appendChild(itemValue)
		
		listContainer.appendChild(container)
		
	}
	
	view.appendChild(listContainer)
	
}

async function processCompleteTransaction(transaction,method){
	
	let output = null
	
	try{
		
		let requestBody = {
			"transaction":transaction,
			"transactionMethod":method,
			"transactionMode":0,
			"tracksArray":null
		}
		
		if(transaction.type == 0){
			
			requestBody.transactionMode = transaction.type
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				
				userData = response.newUserData
				output = true
				
			}else{			
				output = false
				console.log(`Producer Package Process Output -${response}`)
			}
		}
		if(transaction.type == 1){
			
			requestBody.transactionMode = transaction.type
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				
				userData = response.newUserData
				output = true
				
			}else{				
				output = false
			}
		}
		if(transaction.type == 2){
			requestBody.transactionMode = transaction.type
			
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				
				userData = response.newUserData
				output = true
				
			}else{				
				output = false
			}
		}
		if(transaction.type == 3){
			requestBody.transactionMode = transaction.type
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				
				userData = response.newUserData
				output = true
				
			}else{			
				output = false
				console.log(`Custom Production Sale Process Output -${response}`)
			}
		}
		if(transaction.type == 4){
			requestBody.transactionMode = transaction.type
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				
				userData = response.newUserData
				output = true
				
			}else{			
				output = false
				console.log(`Custom Production Sale Process Output -${response}`)
			}
		}
		if(transaction.type == 5){
			requestBody.transactionMode = 1
			requestBody.tracksArray = shoppingCart 
			let request = await fetch("/process-disbursal",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				output = true
			}
			else if(status === "partial"){
				output = true
				alert("Some transactions with some sellers where not completed. You can access your completed purchases in your <b>Profile Page</b>")
			}
			else{
				alert("Your transaction has not been completed successfully.")
			}
		}
		
		
	}catch(error){
		output = false
		console.log(error)
	}
	return output
}

let tries = 0

setInterval(async()=>{
	
	if(currentPaymentRequest){
		if(currentPaymentRequest.failed == false && currentPaymentRequest.confirmed == false&& currentPaymentRequest.started == true){
			if(userData){	
				try{					
					const req = await fetch("/check-transaction-status",{
						"method":"POST",
						"body":JSON.stringify({"userId":userData.userId,"transaction":currentPaymentRequest}),
						"headers":{"Content-Type":"application/json"}
					})
					const res = await req.json()
					
					const status = res.status 
					if(status != "server-error"){						
						if(status === "Successful"){
							
							let server_response = null
							if(currentTransaction.type == 0 || currentTransaction.type == 1){								
								server_response = await processCompleteTransaction(currentPaymentRequest,0).catch(()=>{null})
							}else{
								server_response = await processCompleteTransaction(currentPaymentRequest,null).catch(()=>{null})
							}
							if(server_response && server_response == true){								
								//cancel current payment request data
								currentPaymentRequest = null 
								alert("Your transaction has been completed successfully. All the best!")
							}else{		
								console.log(`payment-update-response: ${server_response}`)
							}
							
						}else if(status === "Pending"){
							console.log(`${currentPaymentRequest.id} - pending`)
						}else{
							if(tries < 21){								
								tries = tries+1
								console.log(status)
							}else{
								currentPaymentRequest.failed = true
								currentPaymentRequest.started = false
								currentPaymentRequest.confirmed = false
								alert("Your transaction was not completed successfully. Please check that the account supplied is sufficiently funded and try again.")
							}
						}
					}else{
						if(tries < 21){								
								tries = tries+1
								console.log(status)
						}else{
							currentPaymentRequest.failed = true
							currentPaymentRequest.started = false
							currentPaymentRequest.confirmed = false
							alert("Your transaction was not completed successfully. Please check that the account supplied is sufficiently funded and try again.")
						}
					}
					
				}catch(error){
					console.log(error)
				}
			}
		}
	}
},5000)

async function runPaymentProcess(){
	if(selectedPaymentMethod < 0){
		alert("Please select payment method to continue")
	}else{
		
		if(cashMovementEngaged == false){			
			try{
				
				if(selectedPaymentMethod == 0){		
					openLoader()
					let requestBody = {
						"paymentRequest": currentPaymentRequest,
						"userData": userData,
						"method": selectedPaymentMethod
					}
					
					let request = await fetch("/send-payment-request",{
						"method":"POST",
						"body":JSON.stringify(requestBody),
						"headers":{"Content-Type":"application/json"}
					})
					
					let response = await request.json()
					
					let status = response.status 
					
					if(status === "success"){
						
						let transactionData = response.data 
						if(transactionData.status === "Pending"){
							let url = transactionData.cardRedirectionUrl
							alert("Now processing your order. Do not close this page.")
							setTimeout(()=>{
								closeLoader()
								setTimeout(async()=>{							
									window.open("_blank",url)
									currentPaymentRequest.started = true
								},1000)
							},700)
						}else{
							currentPaymentRequest.failed = true
							alert("Something went wrong. Please try again later.")
							setTimeout(()=>{
								closeLoader()
							},700)
						}
						
					}else{
						alert("Something went wrong. Please try again later")				
					}
				}else{
					if(mobileWalletInput.value != "" || mobileWalletInput.value != null){					
						
						let regex = new RegExp("[0-9]")
						
						if(regex.test(mobileWalletInput.value) == true){
							openLoader()						
							let requestBody = {
								"paymentRequest": currentPaymentRequest,
								"userData": userData,
								"method": selectedPaymentMethod,
								"accountNumber":mobileWalletInput.value
							}
							
							let request = await fetch("/send-payment-request",{
								"method":"POST",
								"body":JSON.stringify(requestBody),
								"headers":{"Content-Type":"application/json"}
							})
							
							let response = await request.json()
							
							let status = response.status 
							
							if(status === "success"){
								
								let transactionData = response.data 
								
								if(transactionData.status === "Pending"){								
									alert("Now processing your order. Do not close this page.</br>Note: MTN may sometimes delay to send prompts. Please dial *115# and confirm your transaction if this happens")
									setTimeout(async()=>{
										closeLoader()
										currentPaymentRequest.started = true
									},700)
								}else{
									currentPaymentRequest.failed = true
									currentPaymentRequest.started = false
									alert("Something went wrong. Please try again later")
									setTimeout(()=>{
										closeLoader()
									},700)
								}
								
								
							}else{
								alert("Something went wrong. Please try again later")
								setTimeout(()=>{
									closeLoader()
								},700)
							}
						}else{
							alert("Invalid mobile money number. Please type in a valid  mobile wallet number and try again.")
						}
						
					}else{
						alert("Mobile money number cannot be empty")
					}
					
				}
				
				
			}catch(error){
				console.log(error)
				alert("Something went wrong. Please try again later")
				setTimeout(()=>{
					closeLoader()
				},700)
			}
		}
		else{
			try{
				let req = await fetch("/",{
					"method":"POST",
					"body":JSON.stringify(reqBody),
					"headers":{"Content-Type":"application/json"}
				})
				
				let res = await req.await()
				
				let status = res.status 
				
				if(status === "success"){
					
				}else{
					alert("Something went wrong. Please try again later")
					setTimeout(()=>{
						closeLoader()
					},400)
				}
			}catch(error){
				console.log(error)
				alert("Something went wrong. Please try again later")
				setTimeout(()=>{
					closeLoader()
				},400)
			}
		}
	}
} 

function loadTicketSale(){
	videoPlayer.pause()
	playPauseBtn.src = "Images/play.png"
	swapPages(6)
	setTimeout(()=>{},1000)
}

async function setEventPrice(level){
	if(!userData){		
		if(level == 0){
			eventPriceText.innerHTML = `${selectedEvent.ticketPrices.vvip} ${selectedEvent.currency}`
		}
		else if(level == 1){
			eventPriceText.innerHTML = `${selectedEvent.ticketPrices.vip} ${selectedEvent.currency}`
		}
		else{
			eventPriceText.innerHTML = `${selectedEvent.ticketPrices.ordinary} ${selectedEvent.currency}`
		}
	}else{
		if(level == 0){
			let conversion = await currencyConversion(userData.preferrecCurrency,selectedEvent.currency,selectedEvent.ticketPrices.vvip)
			eventPriceText.innerHTML = `${conversion} ${userData.preferredCurrency}`
		}
		else if(level == 1){
			let conversion = await currencyConversion(userData.preferrecCurrency,selectedEvent.currency,selectedEvent.ticketPrices.vip)
			eventPriceText.innerHTML = `${conversion} ${userData.preferredCurrency}`
		}
		else{
			let conversion = await currencyConversion(userData.preferrecCurrency,selectedEvent.currency,selectedEvent.ticketPrices.oridnary)
			eventPriceText.innerHTML = `${conversion} ${userData.preferredCurrency}`
		}
	}
}

async function loadEventVideo(player, eventId) {
	try {
		const response = await fetch(`/get-event-video/${eventId}`);
		if (!response.ok) throw new Error(`Failed to fetch video: ${response.status}`);
	
		const videoBlob = await response.blob();
	
		// Free up memory from any previously loaded blob URL
		if (currentBlobUrl) {
			URL.revokeObjectURL(currentBlobUrl);
		}
	
		currentBlobUrl = URL.createObjectURL(videoBlob);
	
		videoPlayer.src({
			src: currentBlobUrl,
			type: videoBlob.type || 'video/mp4'
		});
	
		videoPlayer.load();
		
		videoPlayer.play()
		
		playPauseBtn.src = "Images/pause.png"
		
	} catch (error) {
		alert(`Error loading event video: ${error}`);
	}
}

function getVideoDuration(player) {
	return new Promise((resolve) => {
		const duration = videoPlayer.duration();
	
		// If metadata is already loaded, return duration immediately
		if (duration && !Number.isNaN(duration) && duration !== Infinity) {
		return resolve(duration);
		}
	
		// Otherwise, wait for metadata to load first
		player.one('loadedmetadata', () => {
		resolve(player.duration());
		});
	});
}

async function prepareEventPage(){
	ticketIndex = null
	if(selectedEvent){
		eventNameText.innerHTML = selectedEvent.name
		eventDescriptionText.innerHTML = selectedEvent.description
		eventLocationText.innerHTML = selectedEvent.location
		eventPriceText.innerHTML = "Select Ticket"
	}else{
		prevTrackEngaged = true 
		nextTrackEngaged = true
		loadEventsPlaylist()
		selectedEvent = generalPlaylist[0]
		eventNameText.innerHTML = selectedEvent.name
		eventDescriptionText.innerHTML = selectedEvent.description
		eventLocationText.innerHTML = selectedEvent.location
		eventPriceText.innerHTML = "Select Ticket"
	}
	
	//Load event artwork 
	
	prodName.innerHTML = selectedEvent.name
	
	let getEventThumb = await fetch("/get-event-thumbnail/"+selctedEvent.thumbnailId)
	
	let res = await getEventThumb.blob()
	
	let url = URL.createObjectURL(res)
	
	eventThumnail.src = url 
	
	setTimeout(()=>{url.revokeObjectURL()},1000)
	
}

async function UploadEventArtwork(mode){
	let output = null
	try{
		
		if(mode == 0){
			let form = new FormData()
			form.append("file",eventArtworkSmall.files[0])
			form.append("userId",userData.userId)
			
			let request = await fetch("/upload-event-artwork-small",{
				"method":"POST",
				"body": form
			})
			
			let response = await request.json()
			
			let status = await response.status 
			
			output = response
			
		}else{
			let form = new FormData()
			form.append("file",eventArtworkSmall.files[0])
			form.append("userId",userData.userId)
			
			let request = await fetch("/upload-event-artwork-large/"+userData.userId,{
				"method":"POST",
				"body": form
			})
			let response = await request.json()
			
			let status = await response.status 
			
			output = response
		}
		
	}catch(error){
		console.log(error)
		output = "server-error"
	}
	
	return output
}

async function UploadEventVideo(){
	let output = null
	
	try{
		
		let form = new FormData()
		form.append("file",eventVideoInput.files[0])
		form.append("userId",userData.userId)
		
		let request = await fetch("/upload-event-promo-video",{
			"method":"POST",
			"body":form
		})
		
		let response = await request.json()
		
		output = response
		
	}catch(error){
		console.log(error)
		output = "server-error"
	}
	
	return output
}

function checkEvtInputFields(){
	let output = false 
	
	let fields = [
		eventName,
		eventDesc,
		eventLocation
	]
	
	let filled = 0
	
	fields.forEach((field)=>{
		if(field.value != null && field.value != ""){
			filled = filled+1
		}
		
	})
	
	if(filled == fields.length){
		
		let correct = 0
		
		fields.forEach((field)=>{
			
			let regex = new RegExp("[A-Za-z0-9_-/#*()]")
			
			let test = regex.test(field.value)
			
			if(test == true){
				correct = correct+1
			}else{
				if(field == eventName){
					alert("Event name input can only contain letters,numbers and these special characters: _-/#*()")
				}else if(field == eventDesc){
					alert("Event description input can only contain letters,numbers and these special characters: _-/#*()")
				}else{
					alert("Event location input can only contain letters,numbers and these special characters: _-/#*()")
				}
			}
			
		})
		
		if(correct == fields.length){
			
			if(eventArtworkSmall.files[0]){
				if(eventArtworkLarge.files[0]){
					if(eventVideoInput.files[0]){
						output = true
					}else{
						alert("Please select event promo video (.mp4)")
					}
				}else{
					alert("Please select event artwork (large) (16:9)")
				}
			}else{
				alert("Please select event artwork (small) (500 x 500)")
			}
			
		}
		
		
	}else{
		alert("Please fill all text fields with the relevant information.")
	}
	
	return output
}

async function evaluateEventStatus(event){
	
	let output = false
	
	let serverTime = await getServerTime()
	
	let d1 = event.date.date
	let m1 = event.date.month
	let y1 = event.date.year
	
	let d2 = serverTime.date
	let m2 = serverTime.month
	let y2 = serverTime.year
	
	if(
		y1 == y2
	){
		if(m2 > m1){
			output = true
		}else{
			if(m2 == m1){
				if(d2 > d1){
					output = true
				}else if( d2 == d1){
					output = true
				}else{
					output = false
				}
			}
		}
	}else if(y2 > y1){
		output = false
	}
	
	return output
	
}

async function loadEventsList(events,view){
	view.innerHTML = null
	
	let listContainer = document.createElement("div")
	
	for(var i=0; i<events.length; i++){
		let event = events[i]
		
		let mainContainer = document.createElement("div")
		let artwork = document.createElement("img")
		let detailsSection = document.createElement("div")
		let textDetails = document.createElement("div")
		let eventName = document.createElement("p")
		let eventId = document.createElement("p")
		let eventDate = document.createElement("p")
		let eventTicketLevel = document.createElement("p")
		let eventStatus = document.createElement("p")
		
		//set attributes 
		
		mainContainer.setAttribute("class","ticket-list-object")
		artwork.setAttribute("class","ticket-artwork")
		detailsSection.setAttribute("class","xxt-details-section")
		textDetails.setAttribute("class","xxt-text-details")
		eventName.setAttribute("class","xxt-list-event-name-two")
		eventId.setAttribute("class","xxt-list-event-id")
		eventDate.setAttribute("class","xxt-list-date")
		
		eventTicketLevel.setAttribute("class","xxt-list-price-level-two")
		eventStatus.setAttribute("class","xxt-confirmed-indicator-two")
		
		//set text 
		eventName.innerHTML = event.title
		eventId.innerHTML = event.id
		eventDate.innerHTML = processDateString(event.date)
		let prices = event.ticketPrices
		if(prices.vip == null && prices.vvip == null && prices.ordinary != null ){			
			eventTicketLevel.innerHTML = "Ordinary"
		}else if(prices.vvip == null && prices.vip != null && prices.ordinary != null ){
			eventTicketLevel.innerHTML = "VIP,Ordinary"
		}else{
			eventTicketLevel.innerHTML = "VVIP,VIP,Ordinary"
		}
		if(await evaluateEventStatus(event) == true){			
			eventStatus.innerHTML = "&nbsp;OPEN&nbsp;"
		}else{
			eventStatus.innerHTML = "&nbsp;CLOSED&nbsp;"
		}
		
		mainContainer.appendChild(artwork)
		textDetails.appendChild(eventName)
		textDetails.appendChild(eventId)
		textDetails.appendChild(eventDate)
		textDetails.appendChild(eventTicketLevel)
		textDetails.appendChild(eventStatus)
		detailsSection.appendChild(textDetails)
		mainContainer.appendChild(detailsSection)
		
		mainContainer.addEventListener("mousedown",()=>{
			mainContainer.style["box-shadow"] = "0px 0px 1px black"
		})
		mainContainer.addEventListener("mouseup",()=>{
			mainContainer.style["box-shadow"] = "0px 0px 7px black"
		})
		mainContainer.addEventListener("click",()=>{
			selectedEvent = event
			changeEvtPage(1)
		})
		listContainer.appendChild(mainContainer)
		
	}
	
	view.appendChild(listContainer)
	
}

function openVibeSelector(page){
	closeLoader()
	refreshVibesAndInstruments()
	vibeSelectorActive = true
	
	if(page == 0){
		
		selectedVibes.length = 0
		insSelectHeader.innerHTML = "Select upto four vibes for your track"
		instrumentsList.style.display = "none"
		vibesList.style.display = "block"
		vibeSelectorMode = 0
		bubbleList.innerHTML = null
		vibesSelectedSection.innerHTML = null
		noVibe.style.display = "block"
		
	}else{
		
		selectedInstruments.length = 0
		insSelectHeader.innerHTML = "Select upto four key instruments for your track"
		instrumentsList.style.display = "block"
		vibesList.style.display = "none"
		vibeSelectorMode = 1
		bubbleList.innerHTML = null
		instrumentsSelectedSection.innerHTML = null
		noIns.style.display = "block"
		
	}
	dialogBackgroundHandler(true)
	setTimeout(()=>{
		instrumentsAndVibesSelector.style.display = "block"
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				instrumentsAndVibesSelector.style["margin-top"] = "10%"
			}else{
				instrumentsAndVibesSelector.style["margin-top"] = "5%"
			}
			setTimeout(()=>{
				instrumentsAndVibesSelector.style["opacity"] = "1"
			},300)
		},10)
	},500)
}

let selectedVibes = []
let selectedInstruments = []

instrumentsAndVibesSelector.style["transition"] = "all linear 20ms"

function refreshVibesAndInstruments(){
	for(var i=0; i<vibeInsElements.length; i++){
		let element = vibeInsElements[i]
		element.style.color = "black"
		element.style["text-shadow"] = "none"
	}
}

for(var i=0; i<vibeInsElements.length; i++){
	
	let element = vibeInsElements[i]
	element.addEventListener("click",()=>{
		let text = element.innerHTML 
		if(vibeSelectorMode == 0){
			if(selectedVibes.includes(text) == true){
				let index = selectedVibes.indexOf(text)
				selectedVibes.splice(index,1)
				element.style.color = "black"
				element.style["text-shadow"] = "none"
				loadVibes(selectedVibes,bubbleList)
				loadVibes(selectedVibes,vibesSelectedSection)
				if(selectedVibes.length == 0){
					noVibe.style.display = "block"
				}
			}else{
				if(selectedVibes.length < 4){					
					element.style.color = "#be9047"
					element.style["text-shadow"] = "0px 0px 2px black"
					selectedVibes.push(text)
					loadVibes(selectedVibes,bubbleList)
					loadVibes(selectedVibes,vibesSelectedSection)
					noVibe.style.display = "none"
				}else{
					instrumentsAndVibesSelector.style.background = "#be9047"
					setTimeout(()=>{
						instrumentsAndVibesSelector.style.background = "white"						
					},20)
				}
			}
			
		}else{
			if(selectedInstruments.includes(text) == true){
				let index = selectedInstruments.indexOf(text)
				selectedInstruments.splice(index,1)
				element.style.color = "black"
				element.style["text-shadow"] = "none"
				loadVibes(selectedInstruments,bubbleList)
				loadVibes(selectedInstruments,instrumentsSelectedSection)
				
				if(selectedInstruments.length == 0){
					noIns.style.display = "block"
				}
			}else{
				if(selectedInstruments.length < 4){					
					element.style.color = "#be9047"
					element.style["text-shadow"] = "0px 0px 2px black"
					selectedInstruments.push(text)
					loadVibes(selectedInstruments,bubbleList)
					loadVibes(selectedInstruments,instrumentsSelectedSection)
					noIns.style.display = "none"
				}else{
					instrumentsAndVibesSelector.style.background = "#be9047"
					setTimeout(()=>{
						instrumentsAndVibesSelector.style.background = "white"						
					},20)
				}
			}
			
		}
	})
	
}

async function setMediaParams(mediaId,format,isBeat){
	let output = false
	const reqBody = {
		"mediaId":mediaId,
		"format":format,
		"isBeat": isBeat
	}
	
	let request = await fetch("/set-media-params",{
		"method":"POST",
		"body":JSON.stringify(reqBody),
		"headers":{"Content-Type":"application/json"}
	})
	
	let response = await request.json()
	
	let status = response.status 
	
	if(status === "success"){
		output = true
	}
}

async function deleteTrackInfo(trackId){
	try{
		
		let request = await fetch("/delete-track-data",{
			"method":"POST",
			"body":JSON.stringify({"trackId":trackId,"userId":userData.userId}),
			"headers":{"Content-Type":"application/json"}
		})
		
		let response = await request.json()
		
		let status = response.status 
		
		if(status === "success"){
			console.log("failed upload deleted")
		}
		
	}catch(error){
		console.log(error)
	}
}

function closeVibeSelector(){
	instrumentsAndVibesSelector.style["margin-top"] = "300%"
	setTimeout(()=>{
		instrumentsAndVibesSelector.style["opacity"] = "0"
		setTimeout(()=>{
			instrumentsAndVibesSelector.style["display"] = "none"
			setTimeout(()=>{
				vibeSelectorActive = false
				if(alertActive == false && promptActive == false){					
					dialogBackgroundHandler(false)
				}
			},10)
		},300)
	},100)
}

async function searchGeneralPool(){
	
	openLoader()
	
	try{
		let input = mainPoolInput.value
	
		if(beatListActive == true){
			
			requestBody = {
				"searchInput": input,
				"tracksBeats": true,
				"userId":null
			}		
			let request = await fetch("/search-tracks",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.Status
			
			if(status === "success"){
				let tracks = response.data
				loadTracks(tracks,0,beatListSection,true)
				closeLoader()
				setTimeout(()=>{
					resultIndicator.innerHTML = `Showing results for search: ${input}`
				},400)
			}else{
				alert("Something went wrong. Please try again later.")
				setTimeout(()=>{
					closeLoader()
				},400)
			}
			
		}
		if(trackListActive == true){
			requestBody = {
				"searchInput": input,
				"tracksBeats": true,
				"userId":null
			}		
			let request = await fetch("/search-tracks",{
				"method":"POST",
				"body":JSON.stringify(requestBody),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.Status
			
			if(status === "success"){
				let tracks = response.data
				loadTracks(tracks,1,beatListSection,true)
				closeLoader()
				setTimeout(()=>{
					resultIndicator.innerHTML = `Showing results for search: ${input}`
				},400)
			}else{
				alert("Something went wrong. Please try again later.")
				setTimeout(()=>{
					closeLoader()
				},400)
			}
		}
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please try again later.")
		setTimeout(()=>{
			closeLoader()
		},400)
	}
	
	
	
	
}

async function searchProducerPool(){
	
	openLoader()
	
	try{
		let input = mainPoolInput.value
	
		if(prodBeatListActive == true){
			
			requestBody = {
				"searchInput": input,
				"tracksBeats": true,
				"userId":null
			}		
			let request = await fetch("/search-tracks",requestBody)
			
			let response = await request.json()
			
			let status = response.Status
			
			if(status === "success"){
				let tracks = response.data
				loadTracks(tracks,0,beatListSection,true)
				closeLoader()
				setTimeout(()=>{
					resultIndicator.innerHTML = `Showing results for search: ${input}`
				},400)
			}else{
				alert("Something went wrong. Please try again later.")
				setTimeout(()=>{
					closeLoader()
				},400)
			}
			
		}
		if(prodTrackListActive == true){
			requestBody = {
				"searchInput": input,
				"tracksBeats": true,
				"userId":null
			}		
			let request = await fetch("/search-tracks",requestBody)
			
			let response = await request.json()
			
			let status = response.Status
			
			if(status === "success"){
				let tracks = response.data
				loadTracks(tracks,1,beatListSection,true)
				closeLoader()
				setTimeout(()=>{
					resultIndicator.innerHTML = `Showing results for search: ${input}`
				},400)
			}else{
				alert("Something went wrong. Please try again later.")
				setTimeout(()=>{
					closeLoader()
				},400)
			}
		}
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please try again later.")
		setTimeout(()=>{
			closeLoader()
		},400)
	}
}

async function calculateTransactionsTotal(transactions, asString){
	let output = null 
	
	let totalValue = 0.0 
	
	let preferredCurrency = null 
	
	if(adminData && adminEngaged == true){
		preferredCurrency = adminData.preferredCurrency
	}else{
		preferredCurrency = userData.preferredCurrency
	}
	
	transactions.forEach(async(transaction)=>{
		let currency = transaction.currency
		if(currency === preferredCurrency){
			totalValue = totalValue + transaction.value
		}else{
			let conversion = await currencyConversion(preferredCurrency,transaction.currency,transaction.value)
			totalValue = totalValue + conversion
		}
	})
	
	if(asString == true){
		output = `${totalValue} ${prefferedCurrency}`
	}else{
		output = totalValue
	}
	
	return output 
}

async function filterTransactionsByDate(transactions){
	let output = []
	
	let serverTime = await getServerTime()
	
	transactions.forEach((transaction)=>{
	    const d1 = transaction.date
		if(
			d1.date == serverTime.date &&
			d1.month == serverTime.month &&
			d1.year == serverTime.year
		){
			output.push(transaction)
		}
	})
	
	return output
}



async function getAllProducers(){
	let output = null
	try{
		
		let reqBody = {"userId":null}
		
		if(adminData && adminEngaged == true){
			reqBody.userId = adminData.adminId
		}else{
			reqBody.userId = userData.userId
		}
		
		let req = await fetch("/get-all-producers",{
			"method":"POST",
			"body":JSON.stringify(reqBody),
			"headers":{"Content-Type":"application/json"}
		})
		
		let res = await req.json()
		
		let status = res.status 
		
		if(status === "success"){
			output = res.data
		}
		
	}catch(error){
		console.log(error)
	}
	return output
}

async function getAllArtists(){
	let output = null
	try{
		
		let reqBody = {"userId":null}
		
		if(adminData && adminEngaged == true){
			reqBody.userId = adminData.adminId
		}else{
			reqBody.userId = userData.userId
		}
		
		let req = await fetch("/get-all-artists",{
			"method":"POST",
			"body":JSON.stringify(reqBody),
			"headers":{"Content-Type":"application/json"}
		})
		
		let res = await req.json()
		
		let status = res.status 
		
		if(status === "success"){
			output = res.data
		}
		
	}catch(error){
		console.log(error)
	}
	return output
}

/*multi purpose processor to generate line chart for different label sets regarding transactions*/
async function PrepareSalesPerformanceChart(canvas,transactions,mode,currency){
	
	let reqBody = {
		"userId":userData.userId,
		"transactions":transactions,
		"mode":mode,
		"currency":currency
	}
	
	let req = await fetch("/generate-transaction-chart-data",{
		"method":"POST",
		"body":JSON.stringify(reqBody),
		"headers":{"Content-Type":"application/json"}
	})
	
	let res = await req.json()
	
	let status = res.status 
	
	if(status === "success"){
		
		let x = res.data
			
			let labels = x.labels
			let transactionValues = x.transactionValues
			
			new Chart(_chartContainerPerformance, {
				type: 'line',
				data: {
				  labels: labels,
				  datasets: [
					  {
						label: 'Transaction Performance',
						data: transactionValues,
						fill: true,
						backgroundColor: 'rgba(75, 192, 192, 0.2)',
						borderColor: 'rgb(75, 192, 192)',
						tension: 0.1
					  }
				  ]
				},
				options: {
				  scales: {
					y: {
					  beginAtZero: true
					}
				  }
				}
			})
		
	}else{
		alert("Something went wrong while generating your chart data")
	}
	
}
/*Performance of log on records and time spent on the app*/
async function PrepareLogOnPerformanceChart(canvas,array){
	try{
		
		let req = await fetch("/get-user-log-on-performance",{
			"method":"POST",
			"body":JSON.stringify({"userId":userData.userId}),
			"headers":{"Content-Type":"application/json"}
		})
		let res = await req.json()
		
		let status = res.status 
		
		if(status === "success"){
			let x = res.data
			
			let labels = x.labels
			let logOnValues = x.logOnValues
			let hoursSpentValues = x.hoursSpentValues
			
			new Chart(_chartContainerPerformance, {
				type: 'line',
				data: {
				  labels: labels,
				  datasets: [
					  {
						label: 'Log Ons',
						data: logOnValues,
						fill: true,
						backgroundColor: 'rgba(75, 192, 192, 0.2)',
						borderColor: 'rgb(75, 192, 192)',
						tension: 0.1
					  },{
						label: 'Hours Spent',
						data: hoursSpentValues,
						fill: true,
						backgroundColor: 'rgba(139, 0, 0, 0.2)',
						borderColor: 'rgb(139, 0, 0)',
						tension: 0.1
					  }
				  ]
				},
				options: {
				  scales: {
					y: {
					  beginAtZero: true
					}
				  }
				}
			})
		}else{
			alert("Something went wrong while loading your chart data")
		}
		
	}catch(error){
		console.log(error)
		alert("Something went wrong while loading your chart data")
	}
}
/*Performance of specific track plays and repeats*/
async function PreparePlaysPerformanceChart(canvas,track){
	try{
		
		let req = await fetch("/get-user-top-tracks-performance",{
			"method":"POST",
			"body":JSON.stringify({"userId":userData.userId}),
			"headers":{"Content-Type":"application/json"}
		})
		
		let res = await req.json()
		
		let status = res.status 
		
		if(status === "success"){
			
			let x = res.data
			
			let labels = x.labels
			let playsValues = x.plays
			let repeatsValues = x.repeats
			
			new Chart(_chartContainerPerformance, {
				type: 'line',
				data: {
				  labels: labels,
				  datasets: [
					  {
						label: 'Plays',
						data: playsValues,
						fill: true,
						backgroundColor: 'rgba(75, 192, 192, 0.2)',
						borderColor: 'rgb(75, 192, 192)',
						tension: 0.1
					  },{
						label: 'Repeats',
						data: repeatsValues,
						fill: true,
						backgroundColor: 'rgba(139, 0, 0, 0.2)',
						borderColor: 'rgb(139, 0, 0)',
						tension: 0.1
					  }
				  ]
				},
				options: {
				  scales: {
					y: {
					  beginAtZero: true
					}
				  }
				}
			})
		}else{
			alert("Something went wrong while loading your chart data")
		}
		
	}
	catch(error){
		console.log(error)
		alert("Something went wrong while loading your chart data")
	}
}
/*Prepare producer market share distribution*/
async function PrepareUserMarketShare(canvas,producers){}
/*Prepare producer sales performance distribution*/
async function PrepareVibesDistribution(canvas,producers){}



function refreshFindMyTicket(){
	
	ticketListView.innerHTML = null 
	noTicketResults.style.display = "block"
	
}

function evaluateTicketSearchEligibility(){
	let output = false 
	
	if(userData){		
		let subscribed = userData.subscribed 
		
		if(subscribed == true){
			
			let type = userData.accountType
			
			if(type === "User"){
				alert("You must be either an artist or a producer to use this feature")
			}else{
				output = true
			}
			
		}else{
			alert("Sorry. You must have an active subscription package to use this feature")
		}
	}else{
		alert("You have to be logged in to use this feature")
	}
	
	return output
}

function manageConvergence(data){
	pxx = xx 
	xx = data
}

async function checkFields(){
    var output = false
    
	let st = await getServerTime()
	
    let array = [
                
        firstNameInput,
        lastNameInput,
        emailInput,
        phoneNumberInput,
		prodNameInput,
		customBeatTransInput,
        resOneInput,
        resTwoInput,
        resThreeInput,
        districtInput,
        cityInput,
        zipCodeInput,
        passwordInputTwo,
        confirmPasswordInput
    ]
	
    var filled = 0
    for (var i=0; i<array.length; i++) {
		let field = array[i]
		if(producerSignUp == true){			
			if (field != resThreeInput) {
				if (field.value != null && field.value != "") {
					filled = filled + 1
				}
			} else {
				filled = filled + 1
			}
		}else{
			if (field != resThreeInput && field != prodNameInput && field != customBeatTransInput) {
				if (field.value != null && field.value != "") {
					filled = filled + 1
				}
			} else {
				filled = filled + 1
			}
		}
    }
    if (filled == array.length) {
        var correct = 0
        for (var i =0; i< array.length; i++) {
			let field = array[i]
            let input = array[i].value
			if(field == prodNameInput){				
				if(producerSignUp == false){
					correct = correct + 1
				}else{
					let regex = new RegExp("[A-Za-z0-9]")
					if (regex.test(input)) {
						correct = correct + 1
					} else {
						alert("Producer name can only contain letters and numbers.")
					}
				}
			}
			if(field == customBeatTransInput){				
				if(producerSignUp == false){
					correct = correct + 1
				}else{
					let regex = new RegExp("[0-9][.]{0,1}")
					if (regex.test(input)) {
						correct = correct + 1
					} else {
						alert("Custom Production Price can only contain numbers and a single (1) decimal point.")
					}
				}
			}
            if (field == firstNameInput || field == lastNameInput) {
                let regex = new RegExp("[A-Za-z]")
                if (regex.test(input)) {
                    correct = correct + 1
                } else {
                    alert("First name and last name can only contain letters.")
                }
            }
            if (field == cityInput) {
                let regex = new RegExp("[A-Za-z]")
                if (regex.test(input)) {
                    correct = correct + 1
                } else {
                    alert("City can only contain letters.")
                }
            }
            if (field == zipCodeInput) {
                let regex = new RegExp("[A-Za-z0-9#/-]")
                if (regex.test(input)) {
                    correct = correct + 1
                } else {
                    alert("Special characters allowed: #/-")
                }
            }
            if (field == emailInput) {
                if (mtp_email_regex.test(input)) {
                    correct = correct + 1
                } else {
                    alert("Invalid email address")
                }
            }
            if (field == resOneInput || field == resTwoInput || field == resThreeInput || field == districtInput) {
                let regex = new RegExp("[A-Za-z0-9#/-]")
                if (field != resThreeInput && regex.test(input)) {
                    correct = correct + 1
                } else {
                    if(field == districtInput){
                        alert("District / Region / Province can only contain letters, number and these special characters: #/-")
                    }

                    if(field == resOneInput){
                        alert("Residential Address line 1 can only contain letters, number and these special characters: #/-")
                    }

                    if(field == resTwoInput){
                        alert("Residential Address line 2 can only contain letters, number and these special characters: #/-")
                    }

                    if(field == resThreeInput){
                        if (i.value != null && i.value != ""){
                            alert("Residential Address line 3 can only contain letters, number and these special characters: #/-")
                        } else {
                            correct = correct + 1
                        }
                    }

                }
            }
            if (field == passwordInputTwo) {
                if (passwordInputTwo.value === confirmPasswordInput.value) {
                    let regex = new RegExp("[A-Za-z*#/-][0-9]{1,}")
                    if (regex.test(input) && passwordInputTwo.value.length >= 8) {
                        correct = correct + 2
                    } else {
                        alert("Password must contain 8 characters and can only contain letters, atleast 1 number and these special characters: *#/-")
                    }
                } else {
                    alert("Passwords do not match")
                }
            }
            if (field == phoneNumberInput) {
                let regex = new RegExp("[0-9]")
                if (regex.test(input)) {
                    correct = correct + 1
                } else {
                    alert("Contact number invalid")
                }
            }
        }
		if(correct == array.length){
			if(selectedCountry){	
				if(selectedCurrency){	
					if(tcAgreed == true){	
						//check date of birth
						let yearx = selectedDob.year
						
						let diff = st.year - 16
						
						if(yearx <= diff){
							output = true					
						}else{
							alert("Sorry. You have to be 16 years or older to join this plattform")
						}
						
					}else{
						alert("You must accept terms and conditions of service to continue.")
					}
				}else{
					alert("Please select preferred currency of origin to continue")
				}
			}else{
				alert("Please select a country of origin to continue")
			}
		}
    } else {
        alert("Please fill all text fields with the relevant information")
    }
    
    return output
}

async function uploadProfileImage(user){
	try{
		
		let form = new FormData()
		
		form.append("file",profileImageInput.files[0])
		
		let request = await fetch("/upload-profile-image/"+userData.userId,{
			"method":"POST",
			"body": form
		})
		let response = await request.json()
		let status = response.status
		
		if(status != "success"){
			alert("Something went wrong while uploading your profile image")
		}else{
			userData.currentProfileImage = response.currentId
		}
		
	}
	catch(error){
		console.log(error)
		alert("Something went wrong while uploading your profile image")
	}
}

async function createNewUser(){
	let fieldsCheck = await checkFields()
	if(fieldsCheck == true){		
		let serverTime = await getServerTime()
		let newUser = null 
		if(producerSignUp == true){			
			newUser = {
				"userId": null,
				"firstName":firstNameInput.value,
				"lastName":lastNameInput.value,
				"gender":selectedGender,
				"dob": selectedDob,
				"dateCreated": serverTime,
				"addressDetails": {
					"resAddOne": resOneInput.value,
					"resAddTwo": resTwoInput.value,
					"resAddThree": resThreeInput.value,
					"city": cityInput.value,
					"region": districtInput.value,
					"country": selectedCountry,
					"zipCode": zipCodeInput.value
				},
				"accountType": "Producer",
				"catalogue": [],
				"songs": [],
				"contactNumber": phoneNumberInput.value,
				"emailAddress": emailInput.value,
				"password": passwordInputTwo.value,
				"preferredCurrency": selectedCurrency,
				"financialYear": serverTime.year,
				"previousYears": [],
				"currentProfileImage":null,
				"producerName":prodNameInput.value,
				"subscribed": false,
				"endDate":null,
				"events":[],
				"sales":[],
				"purchases":[],
				"withdrawals":[],
				"deposits":[],
				"pageCode",
				"byPassCode":null,
				"customOrderPrice":null,
				"customOrderCurrency":null,
				"preferredPaymentMethod":{"transactionNumber":null,"swiftcode":null,"accountName":null,"code":null},
				"mode":0
			}
		}
		else if(artistSignUp == true){
			newUser = {
				"userId": null,
				"firstName":firstNameInput.value,
				"lastName":lastNameInput.value,
				"gender":selectedGender,
				"dob": selectedDob,
				"dateCreated": serverTime,
				"addressDetails": {
					"resAddOne": resOneInput.value,
					"resAddTwo": resTwoInput.value,
					"resAddThree": resThreeInput.value,
					"city": cityInput.value,
					"region": districtInput.value,
					"country": selectedCountry,
					"zipCode": zipCodeInput.value
				},
				"accountType": "Artist",
				"catalogue": [],
				"songs": [],
				"contactNumber": phoneNumberInput.value,
				"emailAddress": emailInput.value,
				"password": passwordInputTwo.value,
				"preferredCurrency": selectedCurrency,
				"financialYear": serverTime.year,
				"previousYears": [],
				"currentProfileImage":null,
				"producerName":null,
				"subscribed": false,
				"endDate":null,
				"events":[],
				"sales":[],
				"purchases":[],
				"withdrawals":[],
				"deposits":[],
				"pageCode",
				"byPassCode":null,
				"customOrderPrice":null,
				"customOrderCurrency":null,
				"preferredPaymentMethod":{"transactionNumber":null,"swiftcode":null,"accountName":null,"code":null},
				"mode":0
			}
		}else{
			if(adminEngaged == false){				
				newUser = {
					"userId": null,
					"firstName":firstNameInput.value,
					"lastName":lastNameInput.value,
					"gender":selectedGender,
					"dob": selectedDob,
					"dateCreated": serverTime,
					"addressDetails": {
						"resAddOne": resOneInput.value,
						"resAddTwo": resTwoInput.value,
						"resAddThree": resThreeInput.value,
						"city": cityInput.value,
						"region": districtInput.value,
						"country": selectedCountry,
						"zipCode": zipCodeInput.value
					},
					"accountType": "User",
					"purchases": [],
					"sales": [],
					"customBeatSales":[],
					"catalogue": [],
					"songs": [],
					"contactNumber": phoneNumberInput.value,
					"emailAddress": emailInput.value,
					"password": passwordInputTwo.value,
					"preferredCurrency": selectedCurrency,
					"financialYear": serverTime.year,
					"previousYears": [],
					"currentProfileImage":null,
					"producerName":null,
					"subscribed": false,
					"endDate":null,
					"events":[],
					"sales":[],
					"purchases":[],
					"withdrawals":[],
					"deposits":[],
					"pageCode",
					"byPassCode":null,
					"customOrderPrice":null,
					"customOrderCurrency":null,
					"preferredPaymentMethod":{"transactionNumber":null,"swiftcode":null,"accountName":null,"code":null},
					"mode":0
				}
			}else{
				dminEngaged == false){				
				newUser = {
					"adminId": null,
					"firstName":firstNameInput.value,
					"lastName":lastNameInput.value,
					"gender":selectedGender,
					"dob": selectedDob,
					"dateCreated": serverTime,
					"addressDetails": {
						"resAddOne": resOneInput.value,
						"resAddTwo": resTwoInput.value,
						"resAddThree": resThreeInput.value,
						"city": cityInput.value,
						"region": districtInput.value,
						"country": selectedCountry,
						"zipCode": zipCodeInput.value
					},
					"accountType": "Admin",
					"purchases": [],
					"sales": [],
					"customBeatSales":[],
					"catalogue": [],
					"songs": [],
					"contactNumber": phoneNumberInput.value,
					"emailAddress": emailInput.value,
					"password": passwordInputTwo.value,
					"preferredCurrency": selectedCurrency,
					"financialYear": serverTime.year,
					"previousYears": [],
					"currentProfileImage":null,
					"producerName":null,
					"subscribed": false,
					"endDate":null,
					"events":[],
					"byPassCode":null,
					"customOrderPrice":null,
					"customOrderCurrency":null,
					"preferredPaymentMethod":{"transactionNumber":null,"swiftcode":null,"accountName":null,"code":null},
					"mode":1
				}
			}
		}
		
		let sendUserData = await fetch("/sign-up-user",{
			"method":"POST",
			"body":JSON.stringify(newUser),
			"headers":{"Content-Type":"application/json"}
		})
		
		let response = await sendUserData.json()
		
		let status = response.status 
		
		if(status === "success"){
			
			signUpMode = false
			
			userData = response.data
			
			if(profileImageInput.files[0]){				
				await uploadProfileImage()
			}
			
			closePaymentWindow()
			setTimeout(()=>{
				openProcessCompleteWindow(`Welcome ${newUser.firstName} ${newUser.lastName}. Kindly use menu button to access your user options </br> Below is your by-pass code incase you forget your login credentials. Please keep it safely`,userData.byPassCode)
				if(orderBeatMode == true){
					swapPages(2)
					loadCustomSalePage()	
				}else{
					if(proceedToPay == true){
						currentPaymentRequest.userId = userData.userId
						runPaymentProcess()
					}
				}
			},800)
			
		}
		else if(status === "email-exists" || status === "phoneNumber"){
			if(status === "email-exists"){
				alert("This email address is already registered. Please use another one")
			}else{
				alert("This phone number is already registered. Please use another one")
			}
		}
		else{
			alert("Something went wrong. Please try again later")
		}
	}
}

async function downloadSelectedOrder(){
	openLoader()
	let sale = selectedOrder
	let lastSub = sale.submissions[sale.submissions.length-1]
	let getZip = await fetch("/download-submission-data",{
		"method":"POST",
		"body":JSON.stringify(lastSub),
		"headers":{"Content-Type":"application/json"}
	})
	const a = document.createElement("a");
	let response = await getZip.blob()
	let url = URL.createObjectURL(response)
	a.href = url;
	a.download = `${sale.id} - Submission (${lastSub.id}) - timveka.site`;
	document.body.appendChild(a);
	a.click();
	a.remove();
	
	alert("Your download will start shortly. Please wait")
	
	setTimeout(()=>URL.revokeObjectURL(url),4000);
	setTimeout(()=>{	
		//open ad
		let mode = getRandomInt(1)
		if(mode == 0){						
			let link = getSmartLink(mode)
			window.open(link,"_blank")
		}else{
			let max = adContainers.length-1
			let index = getRandomInt(max)
			let container = adContainers[index]
			let actualAd = container.firstElementChild
			actualAd.click()
		}
	},2000)
	closeLoader()
}

async function loadCustomSalePage(){
	//Load Track
	if(selectedTrack){
		if(selectedTrack.clientId || selectedTrack.freeBeat == true){
			customSaleTrack.style.display = "none"
			noInstrumentalHeader.style.display = "block"
		}else{			
			customSaleTrack.style.display = "block"
			noInstrumentalHeader.style.display = "none"
			loadTracks([selectedTrack],0,customSaleTrack,false)
		}
	}else{
		customSaleTrack.style.display = "none"
		noInstrumentalHeader.style.display = "block"
	}
	
	customSaleInstructions.text = "Tell the producer the changes which you want made to this beat"
	
	customSaleSellerName.innerHTML = `Producer:</br>${xx.firstName} ${xx.lastName}`
	customSaleInitName.innerHTML = `Client:</br>${userData.firstName} ${userData.lastName}`
	customSaleProdContactText.innerHTML = xx.contactNumber
	
	//load profile images 
	
	if(xx.currentProfileImage){
		let getImageOne = await fetch("/get-profile-image/"+xx.currentProfileImage)
		let image = await getImageOne.blob()
		let url = URL.createObjectURL(image)
		customSaleSellerImage.src = url
	}else{
		if(xx.gender === "Male"){
			customSaleSellerImage.src = "Images/man.png"
		}else{
			customSaleSellerImage.src = "Images/womman.png"
		}
	}
	if(userData.currentProfileImage){
		let getImageTwo = await fetch("/get-profile-image/"+userData.currentProfileImage)
		let image = await getImageTwo.blob()
		let url = URL.createObjectURL(image)
		customSaleInitImage.src = url
	}else{
		if(xx.gender === "Male"){
			customSaleInitImage.src = "Images/man.png"
		}else{
			customSaleInitImage.src = "Images/womman.png"
		}
	}
	
}

async function loadCollectionPage(){
	
	resetAudioPlayer()
	
	selectedTrack = selectedOrder.attachedTrack
	
	let submissions = selectedOrder.submissions
	
	let lastSubmission = submissions[submissions.length-1]
	
	console.log(selectedTrack)
	
	//Load Track
	if(selectedTrack){
		orderOutputTrack.style.display = "block"
		noInstrumentalHeader2.style.display = "none"
		loadTracks([selectedTrack],0,orderOutputTrack,false)
	}else{
		orderOutputTrack.style.display = "none"
		noInstrumentalHeader2.style.display = "block"
	}
	
	orderOutputOrderNumber.innerHTML = selectedOrder.id
	orderOutSellerTag.innerHTML = `Producer:</br>${xx.firstName} ${xx.lastName}`
	orderOutInitTag.innerHTML = `Client:</br>${userData.firstName} ${userData.lastName}`
	orderProdContact.innerHTML = xx.contactNumber
	orderFileName.innerHTML = `${lastSubmission.zipFileId}.zip`
	orderDateUploaded.innerHTML = "Uploaded on: "+processDateString(lastSubmission.dateSubmitted)
	
	//load profile images 
	
	if(xx.currentProfileImage){
		let getImageOne = await fetch("/get-profile-image/"+xx.currentProfileImage)
		let image = await getImageOne.blob()
		let url = URL.createObjectURL(image)
		orderOutputSellerImage = src = url
	}else{
		if(xx.gender === "Male"){
			orderOutputSellerImage.src = "Images/man.png"
		}else{
			orderOutputSellerImage.src = "Images/woman.png"
		}
	}
	
	let buyer = await getUserData(selectedOrdr.clientId)
	if(buyer.currentProfileImage){
		let getImageTwo = await fetch("/get-profile-image/"+buyer.currentProfileImage)
		let image = await getImageTwo.blob()
		let url = URL.createObjectURL(image)
		orderOutputInitImage.src = url
	}else{
		if(buyer.gender === "Male"){
			orderOutputInitImage.src = "Images/man.png"
		}else{
			orderOutputInitImage.src = "Images/woman.png"
		}
	}
	
	if(buyer.userId === userData.userId){
		changeCollectionSectionPages(0)
	}
	if(seller.userId === userData.userId){
		changeCollectionSectionPages(1)
	}
	
}

function clearView(view){
	let children = view.children 
	for(var i=0; i<children.length; i++){
		let child = children[i]
		view.removeChild(child)
	}
	view.replaceChildren()
	view.innerHTML = null
}

function openLoginWindow(){
	dialogBackgroundHandlerTwo(true)
	setTimeout(()=>{		
		loginActive = true
		loginWndow.style.display = "block"
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				loginWndow.style["margin-top"] = "10%"
			}else{				
				loginWndow.style["margin-top"] = "5%"
			}
			setTimeout(()=>{
				loginWndow.style["opacity"] = "1"
			},100)
		},200)
	},300)
}

function closeLoginWindow(){
	loginWndow.style["margin-top"] = "300%"
	setTimeout(()=>{
		loginWndow.style["opacity"] = "1"
		setTimeout(()=>{
			loginWndow.style["display"] = "none"
			loginActive = false
			setTimeout(()=>{
				if(credActive == false){					
					dialogBackgroundHandlerTwo(false)
				}
			},30)
		},200)
	},100)
}

function openCredentialsWindow(){
	dialogBackgroundHandlerTwo(true)
	setTimeout(()=>{		
		credActive = true
		changeCredentialsWindow.style.display = "block"
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				changeCredentialsWindow.style["margin-top"] = "10%"
			}else{				
				changeCredentialsWindow.style["margin-top"] = "5%"
			}
			setTimeout(()=>{
				changeCredentialsWindow.style["opacity"] = "1"
			},100)
		},200)
	},300)
}

function resetCredentialsWindow(){
	credActive = false
	credentialsStage = 1
	credentialsMode = 0
	credentialsEmail = null
	credIns.innerHTML = "Type in your email address or phone number"
	secondField.style.display = "none"
	firstField.setAttribute("placeholder","Email Address/Phone Number")
	firstField.setAttribute("type","")
}

function closeCredentialsWindow(){
	changeCredentialsWindow.style["margin-top"] = "300%"
	setTimeout(()=>{
		changeCredentialsWindow.style["opacity"] = "1"
		setTimeout(()=>{
			
			changeCredentialsWindow.style["display"] = "none"
			
			resetCredentialsWindow()
			
			setTimeout(()=>{
				dialogBackgroundHandlerTwo(false)
			},30)
		},200)
	},100)
}

function openProcessCompleteWindow(message,code){
	processCompleteActive = true
	messagex.innerHTML = message
	if(code != null){
		specialCode.innerHTML = code
	}else{
		specialCode.style.display ="none"
	}
	setTimeout(()=>{		
		dialogBackgroundHandlerTwo(true)
		processCompleteWindow.style.display = "block"
		setTimeout(()=>{	
			if(window.innerWidth <= 1000){
				processCompleteWindow.style["margin-top"] = "12%"
			}else{
				processCompleteWindow.style["margin-top"] = "2%"
			}
			setTimeout(()=>{		
				processCompleteWindow.style["opacity"] = "1"
			},100)
		},300)
	},30)
}

function closeProcessCompleteWindow(){
	
	processCompleteWindow.style["margin-top"] = "200%"
	setTimeout(()=>{		
		processCompleteWindow.style.opacity = "0"
		setTimeout(()=>{		
			processCompleteWindow.style.display = "none"
			processCompleteActive = false
			messagex.innerHTML = null
			specialCode.innerHTML = null
			setTimeout(()=>{				
				dialogBackgroundHandlerTwo(false)
			},30)
		},30)
	},100)
	
}

function ResetUploadFields(){
	
	selectedVibes.length = 0
	selectedInstruments.length = 0
	
	vibesSelectedSection.innerHTML = null
	instrumentsSelectedSection.innerHTML = null
	selectedCurrency = userData.preferredCurrency
	
	let fields = [
		beatnameInput,
		genreInput,
		descriptionInput,
		prodNameInputx,
		coProdNameInput,
		untaggedFileName,
		taggedFileName,
		beatPriceInput,
		taggedFile,
		untaggedFile,
		uploadCurrencyText
	]
	
	for(var i=0; i<fields.length; i++){
		
		let field = fields[i]
		
		if(field != untaggedFileName && field != taggedFileName && field != taggedFile && field != untaggedFile){
			field.value = null
		}else{
			if(field == untaggedFileName){
				field.innerHTML = "Select untagged .wav file"
			}
			if(field == taggedFileName){
				field.innerHTML = "Select tagged .mp3 file"
			}
			if(field == uploadCurrencyText){
				field.innerHTML = userData.preferrecCurrency
			}
			if(field == taggedFile){
				field.files.length = 0
			}
			if(field == untaggedFile){
				field.files.length = 0
			}
		}
		
	}
	
	freeBeatUpload = false
	actualPriceSection.style.display = "none"
	untaggedInputSection.style.display = "none"
	taggedHeader.innerHTML = "Select Tagged Instrumental"
	setTimeout(()=>{			
		freeBeatIndicator.style["color"] = "grey"
		setTimeout(()=>{
			freeBeatSwitch.style["background"] = "grey"
			setTimeout(()=>{		
				freeBeatActuator.style["margin-left"] = "0px"
			},100)
		},100)
	},30)
}

function openUploadWindow(mode){
	
	ResetUploadFields()
	
	beatUploadActive = true
	
	dialogBackgroundHandlerTwo(true)
	
	setTimeout(()=>{		
		beatUploadActive = true
		beatUploadWindow.style.display = "block"
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				beatUploadWindow.style["margin-top"]="10%"
			}else{
				beatUploadWindow.style["margin-top"]="2%"
			}
			setTimeout(()=>{
				beatUploadWindow.style["opacity"]="1"	

				if(mode == 0){
					//for beat uploads
					beatUploadMode = true
					uploadHeader.innerHTML = "Upload Instrumental"
					untaggedInputSection.style.display = "block"
					actualPriceSection.style.display = "block"
					taggedHeader.innerHTML = "Select Tagged Instrumental"
				}else{
					//for track uploads 
					beatUploadMode = false
					prodNameInputx.setAttribute("placeholder","Artist Name")
					uploadHeader.innerHTML = "Upload Track"
					coProdNameInput.style.display = "none"
					untaggedInputSection.style.display = "none"
					actualPriceSection.style.display = "none"
					freeBeatSect.style.display = "none"
					taggedHeader.innerHTML = "Select Track"
				}
				
			},100)
		},100)
	},300)
	
}

function closeUploadWindow(){
	beatUploadActive = false
	beatUploadWindow.style["margin-top"] = "300%"
	setTimeout(()=>{
		beatUploadWindow.style["opacity"] = "0"
		setTimeout(()=>{
			beatUploadWindow.style.display = "none"
			beatUploadActive = false
			dialogBackgroundHandlerTwo(false)
		},300)
	},100)
}

function calculateGrandTotal(paymentReq){
	let output = null 
	
	let initialValue = paymentReq.value
	
	let adjustments = paymentReq.adjustments
	
	let totalAdjustmentsValue = 0.0
	
	for(var i=0; i<adjustments; i++){
		let x = adjustments[i]
		totalAdjustmentsValue = totalAdjustmentsValue+x.value
	}
	
	let grandTotal = initialValue+totalAdjustmentsValue
	
	output = `${grandTotal} ${paymentReq.currency}`
	
	return output
}

function openPaymentWindow(page){
	
	if(page == 1){
		paymentWindowActive = true
		paymentDetailsActive = false
		paymentSelectorActive = true
		
		dialogBackgroundHandlerTwo(true)
		
		setTimeout(()=>{		
			paymentWindow.style.display = "block"
			paymentSelectorSection.style.display = "block"
			paymentDetailsSection.style.display = "none"
			grandTotalHeader.style.display = "none"
			grandTotalText.style.display = "none"
			//Set values 
			if(currentPaymentRequest.type == 0 || currentPaymentRequest.type == 1 || currentPaymentRequest.type == 2){			
				amountDueValue.innerHTML = `${currentPaymentRequest.value} ${currentPaymentRequest.currency}`
				transactionNarration.innerHTML = `${currentPaymentRequest.description}`
				extraDetailsSection.style.display = "none"
			}else if(currentPaymentRequest.type == 3 || currentPaymentRequest.type == 4){
				extraDetailsSection.style.display = "block"
				amountDueValue.innerHTML = `${currentPaymentRequest.value} ${currentPaymentRequest.currency}`
				transactionNarration.innerHTML = `${currentPaymentRequest.description}`
				//load adjustments 
				loadRecieptDetailsList(currentPaymentRequest.adjustments,extraDetailsSection)
				grandTotalHeader.style.display = "block"
				grandTotalText.style.display = "block"
				grandTotalText.innerHTML = calculateGrandTotal(currentPaymentRequest)
			}else{
				extraDetailsSection.style.display = "block"
				amountDueValue.style.display = "none"
				transactionNarration.style.display = "none"
				//load adjustments 
				loadRecieptDetailsList(currentPaymentRequest.adjustments,extraDetailsSection)
				grandTotalHeader.style.display = "block"
				grandTotalText.style.display = "block"
				grandTotalText.innerHTML = calculateGrandTotal(currentPaymentRequest)
			}
			setTimeout(()=>{
				if(window.innerWidth <= 1000){
					paymentWindow.style["margin-top"] = "12%"
				}else{				
					paymentWindow.style["margin-top"] = "5%"
				}
				setTimeout(()=>{
					paymentWindow.style["opacity"] = "1"
					
					setTimeout(()=>{
						paymentSelectorSection.style.opacity = "1"
					},200)
					
				},100)
			},30)
		},200)
	}else{
		
		const inputFields = [
			firstNameInput,
			lastNameInput,
			prodNameInput,
			emailInput,
			phoneNumberInput,
			resOneInput,
			resTwoInput,
			resThreeInput,
			districtInput,
			cityInput,
			passwordInput,
			confirmPasswordInput,
			zipCodeInput,
			customBeatTransInput
		]
		
		inputFields.forEach((field)=>{
			field.value = null
		})
		
		countryBtn.innerHTML = "Select Country"
		prefCurrencyText.innerHTML = "USD"
		paymentWindowActive = true
		paymentDetailsActive = true
		paymentSelectorActive = false
		
		dialogBackgroundHandlerTwo(true)
		
		setTimeout(()=>{		
			paymentWindow.style.display = "block"
			paymentSelectorSection.style.display = "none"
			paymentDetailsSection.style.display = "block"
			
			setTimeout(()=>{
				if(window.innerWidth <= 1000){
					paymentWindow.style["margin-top"] = "12%"
				}else{				
					paymentWindow.style["margin-top"] = "5%"
				}
				setTimeout(()=>{
					paymentWindow.style["opacity"] = "1"
					
					setTimeout(()=>{
						paymentSelectorSection.style.opacity = "1"
					},200)
					
				},100)
			},30)
		},200)
	}
	
}

function closePaymentWindow(){
	
	signUpMode = false
	cashMovementEngaged = false
	cashMovementEngaged = false
	paymentWindowActive = false 
	paymentDetailsActive = false
	paymentSelectorActive = false
	paymentSelectorSection.style.display = "none"
	paymentDetailsSection.style.display = "none"
	setTimeout(()=>{		
		paymentWindow.style["margin-top"] = "300%"
		setTimeout(()=>{
			paymentWindow.style["opacity"] = "0"
			setTimeout(()=>{
				dialogBackgroundHandlerTwo(false)
			},200)
		},200)
	},30)
}



function closeCurrencySelector(){
	currencySelectorWindow.style["margin-top"] = "300%"
	setTimeout(()=>{
		currencySelectorWindow.style["display"] = "none"
		currencySelectorWindow.style["opacity"] = "0"
		currencyWindowOpen = false
		setTimeout(()=>{
			if(alertActive == false && performanceConsoleActive == false && promptActive == false && loaderActive == false){				
				dialogBackgroundHandler(false)
			}
		},300)
	},200)
}

function closeCountrySelector(){
	currencySelectorWindow.style["margin-top"] = "300%"
	setTimeout(()=>{
		currencySelectorWindow.style["display"] = "none"
		currencySelectorWindow.style["opacity"] = "0"
		currencyWindowOpen = false
		setTimeout(()=>{
			dialogBackgroundHandler(false)
		},300)
	},200)
}

function loadCurrencies(){
	currencyList.innerHTML = null
	let array = [
	  "AUD",
	  "AFN",
	  "ALL",
	  "DZD",
	  "AOA",
	  "ARS",
	  "AMD",
	  "AWG",
	  "EUR",
	  "AZN",
	  "BSD",
	  "BHD",
	  "BDT",
	  "BBD",
	  "BYN",
	  "BZD",
	  "BMD",
	  "BTN",
	  "BOB",
	  "BAM",
	  "BWP",
	  "BRL",
	  "BND",
	  "BGN",
	  "BIF",
	  "XOF",
	  "XAF",
	  "XPF",
	  "KHR",
	  "CAD",
	  "CVE",
	  "KYD",
	  "CLP",
	  "CNY",
	  "COP",
	  "KMF",
	  "CDF",
	  "CRC",
	  "CUP",
	  "CZK",
	  "DKK",
	  "DJF",
	  "DOP",
	  "XCD",
	  "EGP",
	  "USD",
	  "ETB",
	  "FKP",
	  "FJD",
	  "GMD",
	  "GEL",
	  "GHS",
	  "GIP",
	  "GBP",
	  "GTQ",
	  "GNF",
	  "GYD",
	  "HTG",
	  "HNL",
	  "HKD",
	  "HUF",
	  "ISK",
	  "INR",
	  "IDR",
	  "IRR",
	  "IQD",
	  "ILS",
	  "JMD",
	  "JPY",
	  "JOD",
	  "KZT",
	  "KES",
	  "KWD",
	  "KGS",
	  "LAK",
	  "LBP",
	  "LSL",
	  "LRD",
	  "LYD",
	  "MOP",
	  "MKD",
	  "MGA",
	  "MWK",
	  "MYR",
	  "MVR",
	  "MRU",
	  "MUR",
	  "MXN",
	  "MDL",
	  "MNT",
	  "MAD",
	  "MZN",
	  "MMK",
	  "ANG",
	  "NAD",
	  "NPR",
	  "NZD",
	  "NIO",
	  "NGN",
	  "KPW",
	  "NOK",
	  "OMR",
	  "PKR",
	  "PAB",
	  "PGK",
	  "PYG",
	  "PEN",
	  "PHP",
	  "PLN",
	  "QAR",
	  "RON",
	  "RUB",
	  "RWF",
	  "WST",
	  "STN",
	  "SAR",
	  "RSD",
	  "SCR",
	  "SLE",
	  "SGD",
	  "SBD",
	  "SOS",
	  "ZAR",
	  "KRW",
	  "LKR",
	  "SHP",
	  "SDG",
	  "SRD",
	  "SZL",
	  "SEK",
	  "CHF",
	  "SYP",
	  "TWD",
	  "TZS",
	  "THB",
	  "TOP",
	  "TTD",
	  "TND",
	  "TRY",
	  "TMT",
	  "UGX",
	  "UAH",
	  "UYU",
	  "AED",
	  "VUV",
	  "VES",
	  "VND",
	  "YER",
	  "ZMW",
	  "ZWG"
	]

	
	for(var i=0; i<array.length; i++){
		let currency = array[i]
		let newElement = document.createElement("li")
		newElement.setAttribute("class","currency-list-item")
		
		newElement.addEventListener("click", ()=>{
			selectedCurrency = currency
			newElement.style.color = "#b88b45"
			if(signUpMode == true){
				prefCurrencyText.innerHTML = currency
				customBeatTransCurrencyText.innerHTML = currency
			}
			if(beatUploadActive == true){
				uploadCurrencyText.innerHTML = currency
			}
			if(uploadEventActive == true){
				ticketClassPriceCurrency.innerHTML = currency
			}
			setTimeout(()=>{
				closeCurrencySelector()
			},300)
		})
		
		newElement.innerHTML = currency
		
		currencyList.appendChild(newElement)
	}
	
}

function loadCountries(){
	
	currencyList.innerHTML = null
	
	const array = [
	  "Australia",
	  "Afghanistan",
	  "Albania",
	  "Algeria",
	  "Angola",
	  "Argentina",
	  "Armenia",
	  "Aruba",
	  "Austria",
	  "Azerbaijan",
	  "Belgium",
	  "Bahamas",
	  "Bahrain",
	  "Bangladesh",
	  "Barbados",
	  "Belarus",
	  "Belize",
	  "Bermuda",
	  "Bhutan",
	  "Bolivia",
	  "Bosnia",
	  "Botswana",
	  "Brazil",
	  "Brunei",
	  "Bulgaria",
	  "Burundi",
	  "Cambodia",
	  "Canada",
	  "Cape Verde",
	  "Cayman Islands",
	  "Chile",
	  "China",
	  "Colombia",
	  "Comoros",
	  "Congo",
	  "Costa Rica",
	  "Croatia",
	  "Cuba",
	  "Cyprus",
	  "Czech",
	  "Denmark",
	  "Djibouti",
	  "Dominican Republic",
	  "Egypt",
	  "El Salvador",
	  "Estonia",
	  "Ethiopia",
	  "Falkland Islands",
	  "Finland",
	  "Fiji",
	  "Gambia",
	  "Georgia",
	  "Germany",
	  "Ghana",
	  "Gibraltar",
	  "Great Britain",
	  "Greece",
	  "Guatemala",
	  "Guinea",
	  "Guyana",
	  "Haiti",
	  "Honduras",
	  "Hong Kong",
	  "Hungary",
	  "Iceland",
	  "India",
	  "Indonesia",
	  "Iran",
	  "Iraq",
	  "Ireland",
	  "Israel",
	  "Italy",
	  "Jamaica",
	  "Japan",
	  "Jordan",
	  "Kazakhstan",
	  "Kenya",
	  "Kuwait",
	  "Kyrgyzstan",
	  "Laos",
	  "Latvia",
	  "Lebanon",
	  "Lesotho",
	  "Liberia",
	  "Libya",
	  "Lithuania",
	  "Luxembourg",
	  "Macau",
	  "Macedonia",
	  "Malagasy",
	  "Malawi",
	  "Malaysia",
	  "Maldives",
	  "Malta",
	  "Mauritania",
	  "Mauritius",
	  "Mexico",
	  "Moldova",
	  "Mongolia",
	  "Morocco",
	  "Mozambique",
	  "Myanmar",
	  "Namibia",
	  "Nepal",
	  "Netherlands",
	  "New Zealand",
	  "Nicaragua",
	  "Nigeria",
	  "North Korea",
	  "Norway",
	  "Oman",
	  "Pakistan",
	  "Panama",
	  "Papua New Guinea",
	  "Paraguay",
	  "Peru",
	  "Philippines",
	  "Poland",
	  "Portugal",
	  "Qatar",
	  "Romania",
	  "Russia",
	  "Rwanda",
	  "Samoa",
	  "Sao Tome/Principe",
	  "Saudi Arabia",
	  "Serbia",
	  "Seychelles",
	  "Sierra Leone",
	  "Singapore",
	  "Slovakia",
	  "Slovenia",
	  "Solomon Islands",
	  "Somalia",
	  "South Africa",
	  "South Korea",
	  "Spain",
	  "Sri Lanka",
	  "St Helena",
	  "Sudan",
	  "Suriname",
	  "Swaziland",
	  "Sweden",
	  "Switzerland",
	  "Syria",
	  "Taiwan",
	  "Tanzania",
	  "Thailand",
	  "Tonga",
	  "Trinidad/Tobago",
	  "Tunisia",
	  "Turkey",
	  "Turkmenistan",
	  "USA",
	  "Uganda",
	  "Ukraine",
	  "Uruguay",
	  "United Arab Emirates",
	  "Vanuatu",
	  "Venezuela",
	  "Vietnam",
	  "Yemen",
	  "Zambia",
	  "Zimbabwe"
]

	
	for(var i=0; i<array.length; i++){
		let country = array[i]
		let newElement = document.createElement("li")
		newElement.setAttribute("class","currency-list-item")
		
		newElement.innerHTML = country
		
		newElement.addEventListener("click",()=>{
			
			selectedCountry = country
			
			newElement.style.color = "#b88b45"
			
			setTimeout(()=>{
				countryBtn.innerHTML = country
				setTimeout(()=>{
					closeCurrencySelector()
				},300)
			},200)
			
		})
		
		currencyList.appendChild(newElement)
	}
	
}

function processDateString(date){
	let output = null
	
	let monthActual = date.month+1
	
	output = `${date.date}/${monthActual}/${date.year}`
	
	return output
}

function openCurrencySelector(){
	currencyWindowOpen = true
	currencySelectHeader.innerHTML = "Select Currency"
	currencySelectorWindow.style.display = "block"
	setTimeout(()=>{
		dialogBackgroundHandler(true)
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				currencySelectorWindow.style["margin-top"] = "13%"
			}else{
				currencySelectorWindow.style["margin-top"] = "10%"
			}
			setTimeout(()=>{
				currencySelectorWindow.style["opacity"] = "1"
				
				setTimeout(()=>{
					loadCurrencies()
				},100)
				
			},200)
		},20)
	},10)
	
}
function openCountrySelector(){
	currencySelectHeader.innerHTML = "Select Country"
	currencyWindowOpen = true
	currencySelectorWindow.style.display = "block"
	setTimeout(()=>{		
		dialogBackgroundHandler(true)
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				currencySelectorWindow.style["margin-top"] = "18%"
			}else{
				currencySelectorWindow.style["margin-top"] = "10%"
			}
			setTimeout(()=>{
				currencySelectorWindow.style["opacity"] = "1"
				
				setTimeout(()=>{
					loadCountries()
				},100)
				
			},200)
		},20)
	},30)
}

function loadDates(){
	
	currencyList.innerHTML = null
	
	let datesArray = []
	
	let targetMonth = monthsArray[selectedMonth]
	
	let limit = monthMap[targetMonth]
	
	let datesArrayx = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,25,27,28,29,30,31]
	
	for(var i=0; i<datesArrayx.length; i++ ){
		let x = datesArrayx[i]
		datesArray.push(x)
		if(x == limit){
			datesArray.push(x)
			break
		}
	}
	for(var i=1; i<datesArray.length; i++){
		
		let datex = datesArray[i]
		
		let newElement = document.createElement("li")
		newElement.setAttribute("class","currency-list-item")
		
		newElement.innerHTML = datex
		
		newElement.addEventListener("click",()=>{
			
			selectedDate = datex
			
			newElement.style.color = "#b88b45"
			
			setTimeout(()=>{
				dateText.innerHTML = datex
				setTimeout(()=>{
					closeCurrencySelector()
				},300)
			},200)
			
		})
		currencyList.appendChild(newElement)
	}
	
}

function loadMonths(){
	currencyList.replaceChildren()
	currencyList.innerHTML = null
	
	for(var i=0; i<monthsArray.length; i++){
		
		let month = monthsArray[i]
		
		let newElement = document.createElement("li")
		newElement.setAttribute("class","currency-list-item")
		
		newElement.innerHTML = month
		
		newElement.addEventListener("click",()=>{
			
			selectedMonth = i
			
			newElement.style.color = "#b88b45"
			
			setTimeout(()=>{
				monthText.innerHTML = month
				setTimeout(()=>{
					closeCurrencySelector()
				},300)
			},200)
			
		})
		currencyList.appendChild(newElement)
	}
	
}

function loadYears(){
	
	currencyList.replaceChildren()
	
	let yearsArray = []
	
	let lowerLimit = selectedYear-100
	
	for(var i=lowerLimit; i<selectedYear;i++){
		yearsArray.push(i)
	}
	
	for(var i=0; i<yearsArray.length; i++){
		
		let year = yearsArray[i]
		
		let newElement = document.createElement("li")
		newElement.setAttribute("class","currency-list-item")
		
		newElement.innerHTML = year
		
		newElement.addEventListener("click",()=>{
			
			selectedYear = year
			
			newElement.style.color = "#b88b45"
			
			setTimeout(()=>{
				yearText.innerHTML = year
				setTimeout(()=>{
					closeCurrencySelector()
				},300)
			},200)
			
		})
		currencyList.appendChild(newElement)
	}
	
}

function openDateActualSelector(){
	currencyWindowOpen = true
	currencySelectorWindow.style.display = "block"
	setTimeout(()=>{
		dialogBackgroundHandler(true)
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				currencySelectorWindow.style["margin-top"] = "13%"
			}else{
				currencySelectorWindow.style["margin-top"] = "10%"
			}
			setTimeout(()=>{
				currencySelectorWindow.style["opacity"] = "1"
				setTimeout(()=>{
					loadDates()
				},100)
				
			},200)
		},20)
	},10)
	
}
function openMonthActualSelector(){
	currencyWindowOpen = true
	currencySelectorWindow.style.display = "block"
	setTimeout(()=>{
		dialogBackgroundHandler(true)
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				currencySelectorWindow.style["margin-top"] = "13%"
			}else{
				currencySelectorWindow.style["margin-top"] = "10%"
			}
			setTimeout(()=>{
				currencySelectorWindow.style["opacity"] = "1"
				
				setTimeout(()=>{
					loadMonths()
				},100)
				
			},200)
		},20)
	},10)
	
}
function openYearActualSelector(){
	currencyWindowOpen = true
	currencySelectorWindow.style.display = "block"
	setTimeout(()=>{
		dialogBackgroundHandler(true)
		setTimeout(()=>{
			if(window.innerWidth <= 1000){
				currencySelectorWindow.style["margin-top"] = "13%"
			}else{
				currencySelectorWindow.style["margin-top"] = "10%"
			}
			setTimeout(()=>{
				currencySelectorWindow.style["opacity"] = "1"
				
				setTimeout(()=>{
					loadYears()
				},100)
				
			},200)
		},20)
	},10)
	
}
//Menu Openers and Closers

function openMainMenu(){
	mainMenuOpen = true
	mainMenu.style.display = "block"
	setTimeout(()=>{
		mainMenu.style.opacity = "1"
		setTimeout(()=>{		
			mainMenu.style["margin-left"] = "-1%"
		},100)		
	},30)
}

function closeMainMenu(){
	mainMenuOpen = false
	if(window.innerWidth <= 1000){		
		mainMenu.style["margin-left"] = "-100%"
	}else{
		mainMenu.style["margin-left"] = "-100%"
	}
	setTimeout(()=>{		
		mainMenu.style.opacity = "0"
		setTimeout(()=>{
			mainMenu.style.display = "none"
			setTimeout(()=>{
				//Remove all menus 
				nonUserMenu.style.opacity = "0"
				nonUserMenu.style.display = "none"
				userPresentMenu.style.opacity = "0"
				userPresentMenu.style.display = "none"
				profileMenu.style.opacity = "0"
				profileMenu.style.display = "none"
			},10)
		},400)
	},200)
}

function openCustomMenu(){
	
	customMenu.style.display = "block"
	setTimeout(()=>{		
		customMenu.style.opacity = "1"
		setTimeout(()=>{		
			if(window.innerWidth <= 1000){		
				customMenu.style["margin-left"] = "-100%"
			}else{
				customMenu.style["margin-left"] = "-100%"
			}
		},200)
	},10)
}

function closeCustomMenu(){
	
	if(window.innerWidth <= 1000){		
		customMenu.style["margin-left"] = "-63%"
	}else{
		customMenu.style["margin-left"] = "-23%"
	}
	setTimeout(()=>{		
		customMenu.style.opacity = "0"
		setTimeout(()=>{
			customMenu.style.display = "none"
			setTimeout(()=>{
			//Remove all menus 
			producerTrackMenu.style.opacity = "0"
			producerTrackMenu.style.display = "none"
			},10)
		},300)
	},200)
	
	
}

function loadVibes(list,view){
	view.innerHTML = null
	for(var i=0; i<list.length; i++){
		let item = list[i]
		//elements 
		let container = document.createElement("div")
		let circle = document.createElement("div")
		let text = document.createElement("p")
		//assign text 
		text.innerHTML = item
		//assign attributes
		container.setAttribute("class","vibeInsObj") 
		circle.setAttribute("class","vibeInsRemove") 
		text.setAttribute("class","vibeInsText") 
		container.appendChild(circle)
		container.appendChild(text)
		view.appendChild(container)
	}
}

function loadSingleContentValues(){
	
	
	let content = null 
	
	if(eventSaleMode == true){
		if(selectedEvent){
			
			previewTrackBtn.style.display = "none"
			linkText.innerHTML = `https://timveka.site/${selectedEvent.id}`
			specificContentPriceValue.innerHTML = `${selectedEvent.price} ${selectedEvent.currency}`
			specificContentTrackName.innerHTML = selectedEvent.name
			specificContentGenre.innerHTML = "None"
			specificContentProducer.innerHTML = getUserName(selectedEvent.ownerId)
			specificContentVibesList.style.display = "none"
			let vlh = document.getElementById("vlh1")
			vlh.style.display = "none"
			specificContentInstrumentsList.style.display = "none"
			let vlhtwo = document.getElementById("vlh2")
			vlhtwo.style.display = "none"
			
		}
	}else{
		if(selectedTrack){
			
			if(selectedTrack.beat == false){
				spBuyNow.style.display = "none"
			}else{
				spBuyNow.style.display = "block"
			}
			previewTrackBtn.style.display = "block"
			linkText.innerHTML = `https://timveka.site/${selectedTrack.id}`
			specificContentPriceValue.innerHTML = `${selectedTrack.value} ${selectedTrack.currency}`
			specificContentTrackName.innerHTML = selectedTrack.title
			specificContentGenre.innerHTML = selectedTrack.genre
			specificContentProducer.innerHTML = selectedTrack.producers
			loadVibes(selectedTrack.vibes,specificContentVibesList)
			loadVibes(selectedTrack.instruments,specificContentInstrumentsList)
			
			
		}
	}
	
}

async function getUserData(userId){
	let output = null 
	
	let getSecureUserData = await fetch("/get-secure-user-data/"+userId)
	let res = await getSecureUserData.json()
	let status = res.status 
	if(status === "success"){
		output = res.data
	}
	
	return output
}

async function getUserName(userId){
	let output = null 
	
	let getSecureUserData = await fetch("/get-secure-user-data/"+userId)
	let res = await getSecureUserData.json()
	let status = res.status 
	if(status === "success"){
		output = `${res.data.firstName} ${res.data.lastName}`
	}
	
	return output
}


async function loadProducerProfile(user){
	manageConvergence(user)
	//set profile image
	if(user.currentProfileImage){
		let getProfileImage = await fetch("/get-profile-image/"+user.currentProfileImage)
		let res = await getProfileImage.blob() 
		let url = URL.createObjectURL(res)
		profileImage.src = url
	}else{
		let gender = user.gender
		if(gender === "Male"){
			profileImage.src = "Images/man.png"
		}else{
			profileImage.src = "Images/woman.png"
		}
	}
	producerName.innerHTML = user.producerName
	copyProdLinkText.innerHTML = `https://timveka.site?${user.pageCode}`
	
	//set metrics 
	
	let catalogue = user.catalogue 
	let songs = user.songs 
	
	let plays = 0 
	let likes = 0
	
	for(var i=0; i<catalogue.length; i++){
		let track = catalogue[i]
		plays = plays+track.plays
		likes = track.likes.length
	}
	for(var i=0; i<songs.length; i++){
		let track = songs[i]
		plays = plays+track.plays
		likes = track.likes.length
	}
	playsCount.innerHTML = plays
	votesCount.innerHTML = likes
	
	if(userData){
		if(xx.userId != userData.userId){
			producerOptOneText.innerHTML = "Catalogue"
			producerOptFourText.innerHTML = "Tracks"
			orderBeatEngaged = true
		}else{
			producerOptOneText.innerHTML = "My Catalogue"
			producerOptFourText.innerHTML = "My Tracks"
			orderSct.style.opacity = "0"
			orderBeatEngaged = false
		}
	}
}
async function loadClientProfile(user){
	
	manageConvergence(user)
	
	//set profile image
	if(user.currentProfileImage){
		let getProfileImage = await fetch("/get-profile-image/"+user.currentProfileImage)
		let res = await getProfileImage.blob()
		let url = URL.createObjectURL(res)
		profileImage.src = url
	}else{
		let gender = user.gender
		if(gender === "Male"){
			clientProfileImage.src = "Images/man.png"
		}else{
			clientProfileImage.src = "Images/woman.png"
		}
	}
	clientName.innerHTML = `${user.firstName} ${user.lastName}`
	copyClientLinkText.innerHTML = `https://timveka.site?${user.pageCode}`
	if(userData){
		if(xx.userId === userData.userId){
			clientOptThreeText.innerHTML = "My Tracks"
		}else{
			clientOptThreeText.innerHTML = "Tracks"
			clientNewTrackBtn.style.display = "none"
			clientNewTrackText.style.display = "none"
			clientOptTwo.style.display = "none"
		}
	}else{
		clientNewTrackBtn.style.display = "none"
		clientNewTrackText.style.display = "none"
		clientOptionsBar.style.display = "none"
	}   
}

async function checkLeapYear(){
	let output = false 
	try{
		let getData = await fetch("/check-leap-year")
		let res = await getData.json()
		let status = res.status 
		if(status != "server-error"){
			output = status
		}
	}catch(error){
		console.log(error)
	}
	return output
}

function swapPages(index){
	lastIndex = currentIndex
	currentIndex = index
	if(index == 0){
		displayShopCartBtn(true)
		eventSaleMode = false
		//Landing Page
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					mainPage.style.display = "block"
					setTimeout(()=>{
						mainPage.style.opacity = "1"
						setTimeout(()=>{							
							currentPage = mainPage
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
		},30)
	}
	if(index == 1){
		displayShopCartBtn(true)
		//Custom Beat Store
		eventSaleMode = false
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					customBeatStore.style.display = "block"
					setTimeout(()=>{
						customBeatStore.style.opacity = "1"
						setTimeout(()=>{							
							currentPage = customBeatStore
							currentPage.style["z-index"] = "13"
							setTimeout(()=>{
								producerOptOne.click()
							},200)
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 2){
		displayShopCartBtn(true)
		//Custom Orders Input
		eventSaleMode = false
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					customOrdersInput.style.display = "block"
					setTimeout(()=>{
						customOrdersInput.style.opacity = "1"
						setTimeout(()=>{
							currentPage = customOrdersInput
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 3){
		displayShopCartBtn(true)
		//Client History
		eventSaleMode = false
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					clientHistory.style.display = "block"
					setTimeout(()=>{
						clientHistory.style.opacity = "1"
						setTimeout(()=>{
							currentPage = clientHistory
							currentPage.style["z-index"] = "13"
							setTimeout(()=>{
								clientOptThree.click()
							},200)
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	
	if(index == 6){
		//Set Values first 
		displayShopCartBtn(false)
		loadSingleContentValues()
		setTimeout(()=>{			
			//Specific Beat
			currentPage.style["z-index"] = "12"
			setTimeout(()=>{			
				currentPage.style.opacity = "0"
				setTimeout(()=>{
					currentPage.style.display = "none"
					setTimeout(()=>{
						specificBeatWindow.style.display = "block"
						setTimeout(()=>{
							specificBeatWindow.style.opacity = "1"
							setTimeout(()=>{
								currentPage = specificBeatWindow
								currentPage.style["z-index"] = "13"
							},300)
						},30)
					},30)
				},200)
			},30)
		},100)
	}
	if(index == 7){
		//Custom Order Collect
		displayShopCartBtn(false)
		eventSaleMode = false
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					customOrdersCollect.style.display = "block"
					setTimeout(()=>{
						customOrdersCollect.style.opacity = "1"
						setTimeout(()=>{
							currentPage = customOrdersCollect
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 8){
		//Shopping Cart
		displayShopCartBtn(false)
		eventSaleMode = false
		selectedEvent = null
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					shopCartSection.style.display = "block"
					setTimeout(()=>{
						shopCartSection.style.opacity = "1"
						setTimeout(()=>{
							currentPage = shopCartSection
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 9){
		//Event Page
		displayShopCartBtn(false)
		eventSaleMode = true
		prepareEventPage()
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					eventMarketerPage.style.display = "block"
					prepareEventViewer()
					setTimeout(()=>{
						eventMarketerPage.style.opacity = "1"
						setTimeout(()=>{
							currentPage = eventMarketerPage
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 10){
		//Find My Ticket
		displayShopCartBtn(false)
		eventSaleMode = false
		refreshFindMyTicket()
		
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					findMyTicketx.style.display = "block"
					setTimeout(()=>{
						findMyTicketx.style.opacity = "1"
						setTimeout(()=>{
							currentPage = findMyTicketx
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	if(index == 11){
		displayShopCartBtn(false)
		//Event Management Section
		eventSaleMode = false
		eventMgtPageOne.style.opacity = "0"
		eventMgtPageTwo.style.opacity = "0"
		eventMgtPageThree.style.opacity = "0"
		currentPage.style["z-index"] = "12"
		setTimeout(()=>{			
			currentPage.style.opacity = "0"
			setTimeout(()=>{
				currentPage.style.display = "none"
				setTimeout(()=>{
					eventMgtMain.style.display = "block"
					setTimeout(()=>{
						eventMgtMain.style.opacity = "1"
						setTimeout(()=>{
							currentPage = eventMgtMain
							currentPage.style["z-index"] = "13"
						},300)
					},30)
				},30)
			},200)
			
		},30)
	}
	
}

async function filterEvents(events,mode){
	
	let output = []
	
	let serverTime = await getServerTime()
	
	let d1 = serverTime.date
	let m1 = serverTime.month
	let y1 = serverTime.year
	
	if(events.length > 0){
		for(var i=0; i<events.length; i++){
			let event = events[i]
			
			let date = event.date 
			let d2 = date.date
			let m2 = date.month
			let y2 = date.year
			
			if(mode == 1){
				//Current Events
				if(y2 >= y1){
					if(y2 > y1){
						output.push(event)
					}else{
						if(m2 < m1){
							output.push(event)
						}else{
							if(m2 == m1){
								if(d2 <= d1){
									output.push(event)
								}
							}
						}
					}
				}
			}else{
				if(y2 < y1){
					output.push(event)
				}else{
					if(y2 == y1){
						if(m2 < m1){
							output.push(event)
						}else{
							if(m2 == m1){
								if(d2 > d1){
									output.push(event)
								}
							}
						}
					}
				}
			}
		}
	}
	
	
	return output
	
}

async function refreshEventsList(mode){
	
	let events = userData.events 
	let filteredEvents = await filteredEvents(events,mode)
	if(filteredEvents.length > 0){
		loadEventsList(filteredEvents,eventListDsp)
		noEventsHeader.style.display = "none"
	}else{
		noEventsHeader.style.display = "block"
	}
	
}

async function currencyConversion(to,from,value){
	
	let output = value
	
	try{
		
		let request = await fetch("/convert-currency-rates",{
			"method":"POST",
			"body":{"to":to,"from":from,"value":value},
			"headers":{"Content-Type":"application/json"}
		})
		
		let response = await request.json()
		
		let status = response.status 
		
		if(status === "success"){
			
			output = response.value
			
		}else{
			console.log(`currency conversion from ${from} to ${to} failed`)
		}
		
	}catch(error){
		console.log(error)
	}
	
	return output
}

async function getTotalEventRevenue(events){
	
	let output = ""
	let totalValue = 0.0
	let preferredCurrency = userData.preferredCurrency
	
	events.forEach(async(event)=>{
		
		let ticketsSold = event.ticketsSold
		for(var i=0; i<ticketsSold.length; i++){
			let ticket = ticketsSold[i]
			let value = ticket.value
			let currency = ticket.currency
			if(currency === preferredCurrency){
				totalValue = totalValue+value
			}else{
				let newValue = await currencyConversion(preferredCurrency,currency,value)
				totalValue = totalValue+newValue
			}
		}
		
	})
	
	output = `${totalValue} ${preferredCurrency}`
	
	return output
	
}

async function prepareEventsOverview(){
	
	let events = userData.events 
	
	let filteredEvents = await filterEvents(events,0)
	
	if(filteredEvents.length > 0){		
		noEventsHeader.style.display = "none"
		loadEventsList(filteredEvents,eventListDsp)
	}else{
		noEventsHeader.style.display = "block"
	}
	
	let filtered_events = await filterEvents(events,1)
	
	eventAnnualRevenue.innerHTML = await getTotalEventRevenue(events)
	activeEventsHeader.innerHTML = `${filtered_events.length} Events`
	
}

async function prepareTicketList(){
	
	let tickets = selectedEvent.ticketsSold 
	
	if(tickets.length > 0){		
		noTicketsHeader.style.display = "block"
		loadTicketList(tickets,eventTicketListDsp)
	}else{
		noTicketsHeader.style.display = "none"
	}

	evtPageTwoName.innerHTML = selectedEvent.name
	evtPageTwoLocation.innerHTML = selectedEvent.location
	evtPageTwoDesc.innerHTML = selectedEvent.description
	evtPageTwoTicketsSold.innerHTML = selectedEvent.ticketsSold.length
	
	let ticketPrices = selectedEvent.ticketPrices
	
	if(ticketPrices.vvip == null && ticketPrices.vip == null && ticketPrices.ordinary != null){
		evtPageTwoVVIP.style.opacity = "0"
		evtPageTwoVIP.style.opacity = "0"
		evtPageTwoOrdinary.style.opacity = "1"
	}else if(ticketPrices.vvip == null && ticketPrices.vip != null && ticketPrices.ordinary != null){
		evtPageTwoVVIP.style.opacity = "0"
		evtPageTwoVIP.style.opacity = "1"
		evtPageTwoOrdinary.style.opacity = "1"
	}else{
		evtPageTwoVVIP.style.opacity = "1"
		evtPageTwoVIP.style.opacity = "1"
		evtPageTwoOrdinary.style.opacity = "1"
	}
	
	//get event artwork 
	let req = await fetch("/get-artwork",{
		"method":"POST",
		"body":JSON.stringify({"id":selectedEvent.thumbnail}),
		"headers":{"Content-Type":"application/json"}
	})
	let blob = await req.blob()
	let url = URL.createObjectURL(blob)
	evtPageTwoArtwork.src = url
	
}

function changeEvtPage(index){
	
	//reset all 
	eventMgtPageOne.style.opacity = "0"
	eventMgtPageTwo.style.opacity = "0"
	eventMgtPageThree.style.opacity = "0"
	setTimeout(()=>{
		eventMgtPageOne.style.display = "none"
		eventMgtPageTwo.style.display = "none"
		eventMgtPageThree.style.display = "none"
		//set new page 
		if(index == 0){
			eventMgtPageOne.style.display = "block"
			setTimeout(()=>{
				eventMgtPageOne.style.opacity = "1"
			},30)
			prepareEventsOverview()
		}
		if(index == 1){
			eventMgtPageTwo.style.display = "block"
			setTimeout(()=>{
				eventMgtPageTwo.style.opacity = "1"
			},30)
			prepareTicketList()
		}
		if(index == 2){
			eventMgtPageThree.style.display = "block"
			setTimeout(()=>{
				eventMgtPageThree.style.opacity = "1"
			},30)
			ticketClassPriceCurrency.innerHTML = userData.preferredCurrency
		}
	},300)
	
}

function dialogBackgroundHandler(show){
	if(show == true){
		if(dialogActive == false){					
			dialogActive = true
			dialogBackground.style.display = "block"
			setTimeout(()=>{
				dialogBackground.style.opacity = "1"
			},10)
		}
	}else{
		if(dialogActive == true){					
			dialogActive = false
			dialogBackground.style.opacity = "0"
			setTimeout(()=>{
				dialogBackground.style.display = "none"
			},130)
		}
	}
}

function dialogBackgroundHandlerTwo(show){
	if(show == true){
		if(dialogActiveTwo == false){					
			dialogActiveTwo = true
			dialogBackgroundTwo.style.display = "block"
			setTimeout(()=>{
				dialogBackgroundTwo.style.opacity = "1"
			},10)
		}
	}else{
		if(dialogActiveTwo == true){	

			if(
				beatUploadActive == false &&
				paymentWindowActive == false &&
				termsAndConditionsActive == false &&
				processCompleteActive == false &&
				loginActive == false &&
				credActive == false &&
				aboutUsActive == false &&
				dateSelectorActive == false 
			){				
				
				dialogActiveTwo = false
				dialogBackgroundTwo.style.opacity = "0"
				setTimeout(()=>{
					dialogBackgroundTwo.style.display = "none"
				},130)
			}
		}
	}
}

function alert(message){
	closeBtn.style.display = "none"
	if(message){
		if(alertActive == false){			
			dialogBackgroundHandler(true,false)
			setTimeout(()=>{				
				messages.push(message)
				alertWindow.style["margin-top"] = "5%"
				setTimeout(()=>{		
					alertWindow.style["opacity"] = "1"
				},150)
				alertMessage.innerHTML = message
				alertActive = true
			},150)
		}else{
			messages.push(message)
			alertMessage.innerHTML = message
		}
	}
}

function closeAlertWindow(){
	
	if(messages.length == 1){		
		alertMessage.innerHTML = null
		messages.length = 0
		alertActive = false
		alertWindow.style["margin-top"] = "300%"
		setTimeout(()=>{		
			alertWindow.style["opacity"] = "0"
			setTimeout(()=>{
				if(ignoreAdTrackers == true){					
					closeBtn.style.display = "block"
					dialogBackgroundHandler(false)
				}
			},450)
		},150)
	}else{
		let lastIndex = messages.length-1
		messages.splice(lastIndex,1)
		alertMessage.innerHTML = messages[messages.length-1]
		return
	}
}

function prompt(message,func){
	closeBtn.style.display = "none"
	promptActive = true
	promptMessage.innerHTML = message
	yesBtn.addEventListener("click",()=>{
		closePrompt()
		setTimeout(()=>{			
			func()
		},800)
	})
	dialogBackgroundHandler(true,false)
	setTimeout(()=>{
		promptWindow.style["margin-top"] = "5%"
		setTimeout(()=>{
			promptWindow.style["opacity"] = "1"
		},150)
	},150)
}

function closePrompt(){
	promptMessage.innerHTML = null
	promptActive = false
	promptWindow.style["margin-top"] = "300%"
	setTimeout(()=>{
		promptWindow.style["opacity"] = "0"
		setTimeout(()=>{
			dialogBackgroundHandler(false)
			closeBtn.style.display = "block"
		},450)
	},150)
}

function openLoader(message){
	loaderActive = true
	closeBtn.style.display = "none"
	if(message){
		loadingMessage.innerHTML = message
	}else{
		loadingMessage.innerHTML = "Please wait..."
	}
	dialogBackgroundHandler(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			loadingWindow.style["margin-top"] = "10%"
		}else{			
			loadingWindow.style["margin-top"] = "5%"
		}
		setTimeout(()=>{			
			loadingWindow.style["opacity"] = "1"
		},150)
	},150)
	
	
}

function closeLoader(){
	loadingMessage.innerHTML = "Please wait..."
	setTimeout(()=>{		
		loadingWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			loadingWindow.style["opacity"] = "0"
			setTimeout(()=>{
				closeBtn.style.display = "block"
				loaderActive = false
				if(alertActive == false && promptActive == false && vibeSelectorActive == false){				
					dialogBackgroundHandler(false)
				}
			},450)
		},150)
	},30)
}

async function setSelectorDate(){
	let date = globalServerTime
	dateText.innerHTML = date.date
	monthText.innerHTML = monthsArray[date.month]
	yearText.innerHTML = date.year
	selectedDate = date.date
	selectedMonth = date.month
	selectedYear = date.year
}

function openDateSelector(){
	currencySelectHeader.innerHTML = "Select Date"
	dateSelectorActive = true
	
	setSelectorDate()
	
	dialogBackgroundHandler(true)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			dateSelectorSection.style["margin-top"] = "10%"
		}else{			
			dateSelectorSection.style["margin-top"] = "5%"
		}
		setTimeout(()=>{			
			dateSelectorSection.style["opacity"] = "1"
		},150)
	},150)
	
	
}

function openMusicMarketing(){
	
	musicMarketingActive = true
	musicMarketingWindow.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			musicMarketingWindow.style["margin-top"] = "18%"
		}else{			
			musicMarketingWindow.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			musicMarketingWindow.style["opacity"] = "1"
		},150)
	},150)
	
	
}

function openMessagingWindow(mode){
	mwMode = mode
	messagingActive = true
	messagingWindow.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			messagingWindow.style["margin-top"] = "18%"
		}else{			
			messagingWindow.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			messagingWindow.style["opacity"] = "1"
			setTimeout(async()=>{
				//set view defaults 
				if(mode == 0){
					//Any sender to System
					if(!userData){
						mwUserEngaged = false
						mwContactNumInput.style.display = "none"
						mwEmailAddressInput.style.display = "none"
					}else{
						mwUserEngaged = true
						mwContactNumInput.style.display = "block"
						mwEmailAddressInput.style.display = "block"
						let getBlob = await fetch("/get-profile-image/"+userData.currentProfileImage)
						let blob = await getBlob.blob()
						let url = URL.createObjectURL(blob)
						mwSender.src = url
					}
					mwReciever.src = "Images/logo.jpg"
					
				}else if(mode == 1){
					//User to user
					mwUserEngaged = true
					mwContactNumInput.style.display = "none"
					mwEmailAddressInput.style.display = "none"
					let sender = await getUserData(messagingSenderId)
					let getBlob = await fetch("/get-profile-image/"+sender.currentProfileImage)
					let blob = await getBlob.blob()
					let url = URL.createObjectURL(blob)
					mwSender.src = url
					let reciever = await getUserData(messagingRecieverId)
					let getBlob2 = await fetch("/get-profile-image/"+reciever.currentProfileImage)
					let blob2 = await getBlob2.blob() 
					let url2 = URL.createObjectURL(blob2)
					mwReciever.src = url2
				}else{
					//system to user
					mwUserEngaged = true
					mwContactNumInput.style.display = "none"
					mwEmailAddressInput.style.display = "none"
					let reciever = await getUserData(messagingRecieverId)
					let getBlob = await fetch("/get-profile-image/"+reciever.currentProfileImage)
					let blob = await getBlob.blob()
					let url = URL.createObjectURL(blob)
					mwReciever.src = url
					mwSender.src = "Images/logo.jpg"
				}
			},300)
		},150)
	},150)
	
	
}

function openWithdrawalInput(mode){
	
	if(mode == 0){	
		addFundsEngaged = false
		withdrawalHeaderLogo.src = "Images/withdrawal_active.png"
		withdrawalHeaderText.innerHTML = "Withdraw Funds"
		if(!adminData && adminEngaged == false){			
			withdrawalCurrencyHeader.innerHTML == userData.preferredCurrency
			withdrawalInputActive = true
			withdrawalInputWindow.style.display = "block"
			dialogBackgroundHandlerTwo(true,false)
			setTimeout(()=>{	
				if(window.innerWidth <= 1000){
					withdrawalInputWindow.style["margin-top"] = "18%"
				}else{			
					withdrawalInputWindow.style["margin-top"] = "10%"
				}
				setTimeout(()=>{			
					withdrawalInputWindow.style["opacity"] = "1"
				},150)
			},150)
		}else{
			withdrawalCurrencyHeader.innerHTML == adminData.preferredCurrency
			withdrawalInputActive = true
			withdrawalInputWindow.style.display = "block"
			dialogBackgroundHandlerTwo(true,false)
			setTimeout(()=>{	
				if(window.innerWidth <= 1000){
					withdrawalInputWindow.style["margin-top"] = "18%"
				}else{			
					withdrawalInputWindow.style["margin-top"] = "10%"
				}
				setTimeout(()=>{			
					withdrawalInputWindow.style["opacity"] = "1"
				},150)
			},150)
		}
		
	}else if(mode == 1){
		addFundsEngaged = true
		withdrawalHeaderLogo.src = "Images/cashtransfer.png"
		withdrawalHeaderText.innerHTML = "Add Funds"
		
		if(!adminData && adminEngaged == false){			
			withdrawalCurrencyHeader.innerHTML == userData.preferredCurrency
			withdrawalInputActive = true
			withdrawalInputWindow.style.display = "block"
			dialogBackgroundHandlerTwo(true,false)
			setTimeout(()=>{	
				if(window.innerWidth <= 1000){
					withdrawalInputWindow.style["margin-top"] = "18%"
				}else{			
					withdrawalInputWindow.style["margin-top"] = "10%"
				}
				setTimeout(()=>{			
					withdrawalInputWindow.style["opacity"] = "1"
				},150)
			},150)
		}else{
			withdrawalCurrencyHeader.innerHTML == adminData.preferredCurrency
			withdrawalInputActive = true
			withdrawalInputWindow.style.display = "block"
			dialogBackgroundHandlerTwo(true,false)
			setTimeout(()=>{	
				if(window.innerWidth <= 1000){
					withdrawalInputWindow.style["margin-top"] = "18%"
				}else{			
					withdrawalInputWindow.style["margin-top"] = "10%"
				}
				setTimeout(()=>{			
					withdrawalInputWindow.style["opacity"] = "1"
				},150)
			},150)
		}
	}else{
		addFundsEngaged = false
		withdrawalHeaderLogo.src = "Images/cashtransfer.png"
		withdrawalHeaderText.innerHTML = "Change Custom Job Price"
		withdrawalAmountValue.value = `${userData.customBeatPrice}`
		changeUserPriceEngaged = true
		withdrawalCurrencyHeader.innerHeight = userData.preferredCurrency
	}
	
}

function openByPassInput(mode){
	
	eByPasssInputsActive = true
	byPassCodeInputWindow.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			byPassCodeInputWindow.style["margin-top"] = "18%"
		}else{			
			byPassCodeInputWindow.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			byPassCodeInputWindow.style["opacity"] = "1"
			
			if(mode == 0){
				
				if(!adminData && adminEngaged == false){
					byPassCodeHeaderx.innerHTML = `Type in your By-Pass Code to proceed`
				}else{
					byPassCodeHeaderx.innerHTML = `Type in Security Code to proceed`
				}
				
				//withdrawals
				initByPassProceed.addEventListener("click",()=>{
					
					if(byPassCodeInputx.value != null && byPassCodeInputx.value != ""){						
						
						closeByPassInput()
						
						setTimeoutU(async()=>{							
							if(adminEngaged == false && !adminData){
								let checkServer = await checkUserSecurityCode(0)
								if(checkServer == true){
									cashMovementEngaged = false
									alert("Your withdrawal request has been made successfully. You will have confirmation of the transfer soon.")
									setTimeout(()=>{closeLoader()},400)
								}
							}else{
								let checkServer = await checkServerSecurityCode(0)
								if(checkServer == true){
									cashMovementEngaged = false
									alert("Your withdrawal request has been made successfully. You will have confirmation of the transfer soon.")
									setTimeout(()=>{closeLoader()},400)
								}
							}
						},1000)
						
					}else{
						alert("Code input cannot be empty")
					}
					
				})
			}else{
				if(!adminData && adminEngaged == false){
					byPassCodeHeaderx.innerHTML = `Type in your By-Pass Code to proceed`
				}else{
					byPassCodeHeaderx.innerHTML = `Type in Security Code to proceed`
				}
				
				//withdrawals
				initByPassProceed.addEventListener("click",()=>{
					
					if(byPassCodeInputx.value != null && byPassCodeInputx.value != ""){						
						
						closeByPassInput()
						
						setTimeoutU(async()=>{							
							if(adminEngaged == false && !adminData){
								let checkServer = await checkUserSecurityCode(1)
								if(checkServer == true){
									cashMovementEngaged = false
									alert("Your withdrawal request has been made successfully. You will have confirmation of the transfer soon.")
									setTimeout(()=>{closeLoader()},400)
								}
							}else{
								let checkServer = await checkServerSecurityCode(1)
								if(checkServer == true){
									cashMovementEngaged = false
									alert("Your withdrawal request has been made successfully. You will have confirmation of the transfer soon.")
									setTimeout(()=>{closeLoader()},400)
								}
							}
						},1000)
						
					}else{
						alert("Code input cannot be empty")
					}
					
				})
			}
			
		},150)
	},150)
	
	
}
function openChangePaymentDetails(){
	
	changePaymentDetailsActive = true
	changePaymentDetailsWindow.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			changePaymentDetailsWindow.style["margin-top"] = "18%"
		}else{			
			changePaymentDetailsWindow.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			changePaymentDetailsWindow.style["opacity"] = "1"
		},150)
	},150)
	
	
}
function openPerformanceConsole(){
	
	performanceConsoleActive = true
	multiPurposePerformanceConsole.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			multiPurposePerformanceConsole.style["margin-top"] = "18%"
		}else{			
			multiPurposePerformanceConsole.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			multiPurposePerformanceConsole.style["opacity"] = "1"
			loadPerformanceConsole()
		},150)
	},150)
	
	
}

function openMPTSList(){
	
	mptsActive = true
	multiPurposeTrackList.style.display = "block"
	dialogBackgroundHandlerTwo(true,false)
	setTimeout(()=>{	
		if(window.innerWidth <= 1000){
			multiPurposeTrackList.style["margin-top"] = "18%"
		}else{			
			multiPurposeTrackList.style["margin-top"] = "10%"
		}
		setTimeout(()=>{			
			multiPurposeTrackList.style["opacity"] = "1"
		},150)
	},150)
	
	
}

function closeDateSelector(){
	setTimeout(()=>{		
		dateSelectorSection.style["margin-top"] = "300%"
		setTimeout(()=>{			
			dateSelectorSection.style["opacity"] = "0"
			setTimeout(()=>{
				dateSelectorActive = false
				dialogBackgroundHandler(false)
			},450)
		},150)
	},30)
}

function closeMusicMarketing(){
	setTimeout(()=>{		
		musicMarketingWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			musicMarketingWindow.style["opacity"] = "0"
			setTimeout(()=>{
				musicMarketingActive = false
				musicMarketingWindow.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}
function closeMessagingWindow(){
	setTimeout(()=>{		
		messagingWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			messagingWindow.style["opacity"] = "0"
			setTimeout(()=>{
				messagingActive = false
				messagingWindow.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}
function closeWithdrawalInput(){
	setTimeout(()=>{		
		withdrawalInputWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			withdrawalInputWindow.style["opacity"] = "0"
			setTimeout(()=>{
				withdrawalInputActive = false
				withdrawalInputWindow.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}
function closeChangePaymentDetails(){
	setTimeout(()=>{		
		changePaymentDetailsWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			changePaymentDetailsWindow.style["opacity"] = "0"
			setTimeout(()=>{
				changePaymentDetailsActive = false
				changePaymentDetailsWindow.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}
function closeByPassInput(){
	setTimeout(()=>{		
		byPassCodeInputWindow.style["margin-top"] = "300%"
		setTimeout(()=>{			
			byPassCodeInputWindow.style["opacity"] = "0"
			setTimeout(()=>{
				eByPasssInputsActive = false
				byPassCodeInputWindow.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}

function closePerformanceConsole(){
	setTimeout(()=>{		
		multiPurposePerformanceConsole.style["margin-top"] = "300%"
		setTimeout(()=>{			
			multiPurposePerformanceConsole.style["opacity"] = "0"
			setTimeout(()=>{
				performanceConsoleActive = false
				multiPurposePerformanceConsole.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}

function closeMPTSList(){
	setTimeout(()=>{		
		multiPurposeTrackList.style["margin-top"] = "300%"
		setTimeout(()=>{			
			multiPurposeTrackList.style["opacity"] = "0"
			setTimeout(()=>{
				mptsActive = false
				multiPurposeTrackList.style.display = "none"
				dialogBackgroundHandlerTwo(false)
			},450)
		},150)
	},30)
}

function showCartMenu(){
	cartMenu.style.display = "block"
	setTimeout(()=>{		
		cartMenu.style.opacity = "1"
	},200)
}

function showProducerTrackMenu(){
	producerTrackMenu.style.display = "block"
	setTimeout(()=>{		
		producerTrackMenu.style.opacity = "1"
	},200)
}

function showNonUserMenu(){
	nonUserMenu.style.display = "block"
	setTimeout(()=>{		
		nonUserMenu.style.opacity = "1"
	},200)
}

function showUserMenu(){
	userPresentMenu.style.display = "block"
	setTimeout(()=>{		
		userPresentMenu.style.opacity = "1"
	},200)
}

function showProfileMenu(){
	profileMenu.style.display = "block"
	setTimeout(()=>{		
		profileMenu.style.opacity = "1"
	},200)
}


function openAboutSection(){
	aboutUsSection.style.display = "block"
	aboutUsActive = true
	setTimeout(()=>{
		dialogBackgroundHandlerTwo(true)
		setTimeout(()=>{
			aboutUsSection.style.opacity = "1"
			setTimeout(()=>{
				if(window.innerWidth <= 1000){
					aboutUsSection.style["margin-top"] = "10%"
				}else{			
					aboutUsSection.style["margin-top"] = "5%"
				}
			},100)
		},10)
	},300)
}

function closeAboutSection(){
	
	aboutUsSection.style.opacity = "0"
	setTimeout(()=>{
		aboutUsSection.style["margin-top"] = "300%"
		setTimeout(()=>{
			aboutUsActive = false
			aboutUsSection.style.display = "none"
			dialogBackgroundHandlerTwo(false)
		},300)
	},100)
	
}

function resetPaymentSelectors(index){
	if(index == 0){		
		mtnHolder.style.background = "none"
		airtelHolder.style.background = "none"
	}
	if(index == 1){		
		atmHolder.style.background = "none"
		mtnHolder.style.background = "none"
	}
	if(index == 2){		
		atmHolder.style.background = "none"
		airtelHolder.style.background = "none"
	}
	
}

function openTermsConditions(){
	termsAndConditionsActive = true
	termsAndConditions.style["display"] = "block"
	setTimeout(()=>{		
		dialogBackgroundHandlerTwo(true)
		setTimeout(()=>{
			termsAndConditions.style["opacity"] = "1"
			setTimeout(()=>{
				if(window.innerWidth <= 1000){
					termsAndConditions.style["margin-top"] = "10%"
				}else{			
					termsAndConditions.style["margin-top"] = "5%"
				}
			},100)
		},300)
	},20)
}

function closeTermsConditions(){
	termsAndConditions.style["opacity"] = "0"
	setTimeout(()=>{
		termsAndConditions.style["margin-top"] = "300%"
		setTimeout(()=>{
			termsAndConditions.style["display"] = "none"
			termsAndConditionsActive = false
		},300)
	},100)
}

async function setDefaults(){
	document.body.style.height = `${window.innerHeight}px`
	document.body.style.width = `${window.innerWidth}px`
	prodNameInput.style.display = "none"
	xr.src = "Images/producer-ad.png"
	if(window.innerWidth <= 1000){
		xr.src = "Images/producer-ad-2.png"			
	}
	changeDescription(0)
	resultIndicator.style.display = "block"
	resultIndicator.style.opacity = "1"
	resultIndicator.innerHTML = "No Tracks Available"
	clearView(beatListSection)
	//set date limits 
	globalServerTime = await getServerTime()
	leapYear = await checkLeapYear()
	if (!leapYear) {

        monthMap["January"] = 31
        monthMap["February"] = 28
        monthMap["March"] = 31
        monthMap["April"] = 30
        monthMap["May"] = 31
        monthMap["June"] = 30
        monthMap["July"] = 31
        monthMap["August"] = 31
        monthMap["September"] = 30
        monthMap["October"] = 31
        monthMap["November"] = 30
        monthMap["December"] = 31

    } else {

        monthMap["January"] = 31
        monthMap["February"] = 29
        monthMap["March"] = 31
        monthMap["April"] = 30
        monthMap["May"] = 31
        monthMap["June"] = 30
        monthMap["July"] = 31
        monthMap["August"] = 31
        monthMap["September"] = 30
        monthMap["October"] = 31
        monthMap["November"] = 30
        monthMap["December"] = 31
    }
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    console.log('Text copied to clipboard');
  } catch (err) {
    console.error('Failed to copy text: ', err);
  }
}

async function loadSpecificTrack(){
	
	try{
		
		let getTrack = await fetch("/get-specific-track-data",{
			"method":"POST",
			"body":JSON.stringify({"trackId":contentId}),
			"headers":{"Content-Type":"application/json"}
		})
		
		let response = await getTrack.json()
		
		let status = response.status 
		
		console.log(status)
		
		if(status === "success"){
			selectedTrack = response.data
			swapPages(6)
		}else{
			alert("Oops! Something went wrong while locating your track. Please try again later.")
		}
		
	}catch(error){
		console.log(error)
	}
	
}
async function loadSpecificEvent(){
	prevTrackEngaged = false
	nextTrackEngaged = false
	prevTrack.style.opacity = "0"
	nextTrack.style.opacity = "0"
	try{
		let getTrack = await fetch("/get-specific-event-data",{
			"method":"POST",
			"body":JSON.stringify({"trackId":contentId}),
			"headers":{"Content-Type":"application/json"}
		})
		
		let response = await getTrack.json()
		
		let status = response.status 
		
		if(status === "success"){
			selectedEvent = response.data
			swapPages(9)
		}else{
			alert("Oops! Something went wrong while locating your event. Please try again later.")
		}
	}catch(error){
		console.log(error)
	}
}

function evaluateContent(){
	let eventRegex = /E/
	let beatRegex = /B/
	let trackRegex = /T/
	if(eventRegex.test(contentId)){loadSpecificEvent()}
	if(beatRegex.test(contentId)){loadSpecificTrack()}
	if(trackRegex.test(contentId)){loadSpecificTrack()}
}

function runOpeningAnimation(){
	
	mainx.style.opacity = "0"
	setTimeout(()=>{
		slideOne.style.opacity = "1"
		setTimeout(()=>{
			c1.style.opacity = "1"
			setTimeout(()=>{
				c2.style.opacity = "1"
				setTimeout(()=>{
					c3.style.opacity = "1"
					setTimeout(()=>{
						setTimeout(()=>{
							
							launchWindowDsp.style.opacity = "0"
							mainx.style.opacity = "1"
							setTimeout(()=>{
								launchWindowDsp.style.display = "none"
								setTimeout(()=>{
									evaluateContent()									
									setTimeout(()=>{									
										dialogBackgroundHandler(true,false)
										setTimeout(()=>{
											setInterval(()=>{
												if(seconds > 0){			
													seconds = seconds-1
													adMobSecondCount.innerHTML = `${seconds} seconds`
													if(seconds == 0){
														nextAdBtn.style.display = "block"
														admobCountSection.style.display = "none"
														getItNowBtn.style.display = "block"
														adShown = true
													}
												}
											},1000)
										},600)
									},300)
								},10)
								
							},300)
						},1000)
						
					},3000)
				},1000)
			},1000)
		},1000)
	},2000)
}

function changeDescription(index) {
    const metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) return; // Exit early if the element isn't found

    // Map your index directly to the desired content strings
    const descriptions = [
        'Timveka',
        'Pay Now',
        'Producer Package',
        'Artist Package',
        'Check Out'
    ];

    // Check if the index exists in our array before setting it
    if (descriptions[index] !== undefined) {
        metaDescription.setAttribute('content', descriptions[index]);
    }
}

async function loadShoppingCartData(){
	
	//generate adjustment objects 
	
	let adjustments = []
	
	for(var i=0; i<shoppingCart.length; i++){
		
		let track = shoppingCart[i]
		
		let newObject = {
			"name": track.title,
			"description": track.producers,
			"value":await currencyConversion(userData.prefferedCurrency,track.value,track.currency),
			"currency":userData.currency
		}
		
		adjustments.push(newObject)
		
	}
	
	
	
}

async function getServerTime(){
	let output = null 
	
	let getTime = await fetch("/get-server-time")
	let response = await getTime.json()
	let status = response.status
	if(status == "success"){
		output = response.data
	}
	
	return output
}

function generateRequestId(){
	let output = "TMVR-"
	for(var i=0; i<6; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	return output
}

function generateWithdrawalId(){
	let output = "TMVW-"
	for(var i=0; i<6; i++){
		let digit = getRandomInt(9)
		output += digit
	}
	return output
}

function generateProducerPaymentRequest(){
	let serverTime = getServerTime()
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"type":0,
		"userId":null,
		"description": "Being a purchase of 1 year subscription for Timveka distribution and payment gateway service.",
		"value":200,
		"currency":"ZMW",
		"recieverId":"System",
		"adjustments":[],
		"confirmed":false,
		"started":false,
		"failed":false,
		"type": 0
	}
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}

function generateArtistPaymentRequest(){
	let serverTime = getServerTime()
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"userId":null,
		"description": "Being a purchase of 1 year subscription for Timveka distribution and payment gateway service.",
		"value":50.0,
		"currency":"ZMW",
		"recieverId":"System",
		"adjustments":[],
		"confirmed":false,
		"started":false,
		"failed":false,
		"type": 1
	}
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}

async function generateSingleBeatOrder(){
	let serverTime = getServerTime()
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"userId":null,
		"description": `Being a purchase of <b>${selectedTrack.title}</b> by <b>${selectedTrack.producers}</> - No changes requested`,
		"value":await currencyConversion(userData.prefferedCurrency,selectedTrack.currency,selectedTrack.value),
		"currency":selectedTrack.currency,
		"recieverId":xx.userId,
		"adjustments":[],
		"confirmed":false,
		"started":false,
		"failed":false,
		"type": 2,
		"trackId":selectedTrack.id
	}
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}

async function generateCustomBeatOrder(){
	let serverTime = getServerTime()
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"userId":null,
		"description": `Being a payment towards custom beat production from ${xx.producerName}`,
		"value":await currencyConversion(userData.preferredCurrency,xx.customOrderCurrency,xx.customOrderPrice),
		"currency":userData.preferredCurrency,
		"recieverId":xx.userId,
		"adjustments":[],
		"confirmed":false,
		"started":false,
		"failed":false,
		"type": 3
	}
	
	let convertedValue = currentPaymentRequest.value
	
	currentPaymentRequest.adjustments.push({
		"name":"Cash Transfer - Service Charge",
		"value": convertedValue * 0.15,
		"currency":userData.preferredCurrency,
		"description":"15% service charge for cash transfer"
	})
	
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}
async function generateTicketOrder(){
	let serverTime = getServerTime()
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"userId":null,
		"description": `Being a ticket purchase for event - ${selectedEvent.id} - ${selectedEvent.title} `,
		"value":await currencyConversion(userData.prefferedCurrency,selectedEvent.currency,selectedTicketPrice),
		"currency":userData.prefferedCurrency,
		"recieverId":null,
		"eventId":selectedEvent.id,
		"adjustments":[],
		"confirmed":false,
		"started":false,
		"failed":false,
		"type": 4
	}
	
	let convertedValue = currentPaymentRequest.value
	
	currentPaymentRequest.adjustments.push({
		"name":"Cash Transfer - Service Charge",
		"value": convertedValue * 0.15,
		"currency":userData.preferredCurrency,
		"description":"15% service charge for cash transfer"
	})
	
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}

async function generateShoppingCartOrder(){
	let serverTime = getServerTime()
	
	let totalShopCartValue = 0.0
	
	for(var i=0; i<shoppingCart.length; i++){
		
		let track = shoppingCart[i]
		let currency = track.currency 
		if(currency != userData.preferredCurrency){
			let convertedValue = await currencyConversion(userData.preferredCurrency,track.currency,track.value)
			totalShopCartValue = totalShopCartValue + convertedValue
		}else{
			totalShopCartValue = totalShopCartValue + track.value
		}
		
	}
	
	currentPaymentRequest = {
		"id":generateRequestId(),
		"date":serverTime,
		"userId":null,
		"description": `None`,
		"value":totalShopCartValue,
		"currency":userData.prefferedCurrency,
		"recieverId":"multiple",
		"adjustments":[],
		"confirmed":false,
		"failed":false,
		"started":false,
		"type": 5
	}
	
	for(var i=0; i<shoppingCart.length; i++){
		
		let track = shoppingCart[i]
		let currency = track.currency 
		if(currency != userData.preferredCurrency){
			let convertedValue = await currencyConversion(userData.preferredCurrency,track.currency,track.value)
			currentPaymentRequest.adjustments.push({
				"name":track.title,
				"value": convertedValue,
				"currency":userData.preferredCurrency,
				"description":track.producers
			})
		}else{
			totalShopCartValue = totalShopCartValue + track.value
		}
		
	}
	if(userData){
		currentPaymentRequest.userid = userData.userId
	}
}

function getEventTickets(ticket){
	let output = null
	
	if(ticket.level == 1){
		output = "Ordinary"
	}else if(ticket.level == 2){
		output = "VIP,Ordinary"
	}else{
		output = "VVIP,VIP,Ordinary"
	}
	
	return output
}

async function runConfirmTicket(ticket){
	let output = false 
	
	let body = {
		"method":"POST",
		"body":JSON.stringify(ticket),
		"headers":{"Content-Type":"application/json"}
	}
	let sendData = await fetch("/confirm-sold-ticket",body)
	
	let res = await sendData.json()
	
	let status = res.status 
	
	if(status === "success"){
		output = true
	}else{
		alert("Something went wrong while confirming your ticket. Please try again later.")
	}
	
	return output
}

async function loadTicketList(tickets,view){
	
	view.innerHTML = null
	view.replaceChildren()
	
	let listingContainer = document.createElement("div")
	listingContainer.setAttribute("id","custom-listing-container")
	for(var i=0; i<tickets.length; i++){
		let ticket = tickets[i]
		
		let mainTicketItemContainer = document.createElement("div")
		mainTicketItemContainer.setAttribute("class","ticket-list-object-container")
		
		let tapIns = document.createElement("p")
		tapIns.setAttribute("class","fmt-tap-ins-alert")
		
		let container = document.createElement("div")
		container.setAttribute("class","ticket-list-object")
		let artwork = document.createElement("img")
		artwork.setAttribute("class","ticket-artwork")
		artwork.src = "Images/logo.jpg"
		loadEventArtwork(ticket.eventId,artwork)
		let detailsSection = document.createElement("div")
		detailsSection.setAttribute("class","details-section")
		let profileImage = document.createElement("img")
		profileImage.setAttribute("class","fmt-profile-image")
		//get client profile image 
	
		let clientData = await getUserData(ticket.userId)
		if(clientData.currentProfileImage){			
			let getClientImage = await fetch("/get-profile-image/"+clientData.currentProfileImage)
			let image = await getClientImage.blob()
			let url = URL.createObjectURL(image)
			profileImage.src = url
		}else{
			if(clientData.gender == "Male"){
				profileImage.src = "Images/man.png"
			}else{
				profileImage.src = "Images/woman.png"
			}
		}
		
		let textDetailsSection = document.createElement("div")
		textDetailsSection.setAttribute("class","fmt-text-details")
		let eventName= document.createElement("p")
		eventName.setAttribute("class","fmt-list-event-name")
		eventName.innerHTML = getEventName(ticket)
		let clientName= document.createElement("p")
		clientName.setAttribute("class","fmt-list-name")
		clientName.innerHTML = getUserName(ticket.userId)
		let eventDate= document.createElement("p")
		eventDate.setAttribute("class","fmt-list-date")
		eventDate.innerHTML = processDateString(ticket.dateExpiring)
		let ticketID= document.createElement("p")
		ticketID.setAttribute("class","fmt-list-identifier")
		ticketID.innerHTML = ticket.id
		let level = document.createElement("p")
		level.setAttribute("class","fmt-list-price-level")
		level.innerHTML = getEventTickets(ticket)
		let price = document.createElement("p")
		price.setAttribute("class","fmt-list-price-value")
		price.innerHTML = `${ticket.value} ${ticket.currency}`
		let confirmedIndicator = document.createElement("p")
		confirmedIndicator.setAttribute("class","fmt-confirmed-indicator")
		confirmedIndicator.innerHTML = "CONFIRMED"
		if(ticket.confirmed == true){
			confirmedIndicator.style.opacity = "1"
		}else{
			confirmedIndicator.style.opacity = "0"
		}
		
		//assemble elements 
		textDetailsSection.appendChild(eventName)
		textDetailsSection.appendChild(clientName)
		textDetailsSection.appendChild(eventDate)
		textDetailsSection.appendChild(price)
		textDetailsSection.appendChild(level)
		textDetailsSection.appendChild(confirmedIndicator)
		detailsSection.appendChild(profileImage)
		detailsSection.appendChild(textDetailsSection)
		container.appendChild(artwork)
		container.appendChild(detailsSection)
		
		container.addEventListener("mousedown",()=>{
			container.style["box-shadow"] = "0px 0px 0px black"
		})
		container.addEventListener("mousedown",()=>{
			container.style["box-shadow"] = "0px 2px 5px black"
		})
		container.addEventListener("click",async()=>{
			if(ticket.confirmed == false){	
				if(confirmModeActive == true){					
					let confirmation = await runConfirmTicket(ticket)
					if(confirmation == true){
						ticket.confirmed = true
						confirmedIndicator.style.opacity = "1"
					}else{
						confirmedIndicator.style.opacity = "0"
					}
				}
			}else{
				alert("Ticket already confirmed.")
			}
		})
		
		mainTicketItemContainer.appendChild(container)
		
		if(confirmModeActive == true){			
			mainTicketItemContainer.appendChild(tapIns)
		}
		
		listingContainer.appendChild(mainTicketItemContainer)
		
	}
	if(view.children.length >0){
		view.replaceChildren()
		view.appendChild(listingContainer)
	}else{
		view.appendChild(listingContainer)
	}
}

async function loadCustomPurchases(customSales,view){
	let listingContainer = document.createElement("div")
	listingContainer.setAttribute("id","custom-listing-container")
	for(var i=0; i<customSales.length; i++){
		let sale = customSales[i]
		
		let container = document.createElement("div")
		container.setAttribute("class","ticket-list-object")
		let artwork = document.createElement("img")
		artwork.setAttribute("class","ticket-artwork")
		artwork.src = "Images/logo.jpg"
		let detailsSection = document.createElement("div")
		detailsSection.setAttribute("class","details-section")
		let profileImage = document.createElement("img")
		profileImage.setAttribute("class","fmt-profile-image")
		let confirmedIndicator = document.createElement("p")
		confirmedIndicator.setAttribute("class","fmt-confirmed-indicator")
	    confirmedIndicator.style.opacity = "0"
		confirmedIndicator.innerHTML = "CONFIRMED"
		
		//get client profile image 
		let clientData = await getUserData(sale.clientId)
		if(clientData.currentProfileImage){			
			let getClientImage = await fetch("/get-profile-image/"+clientData.currentProfileImage)
			let image = await getClientImage.blob()
			let url = URL.createObjectURL(image)
			profileImage.src = url
		}else{
			if(clientData.gender == "Male"){
				profileImage.src = "Images/man.png"
			}else{
				profileImage.src = "Images/woman.png"
			}
		}
		
		//get producer profile image 
	
		let prodData = await getUserData(sale.producerId)
		if(prodData.currentProfileImage){			
			let getClientImage = await fetch("/get-profile-image/"+prodData.currentProfileImage)
			let image = await getClientImage.blob()
			let url = URL.createObjectURL(image)
			artwork.src = url
		}else{
			if(clientData.gender == "Male"){
				artwork.src = "Images/man.png"
			}else{
				artwork.src = "Images/woman.png"
			}
		}
		
		let textDetailsSection = document.createElement("div")
		textDetailsSection.setAttribute("class","fmt-text-details")
		let clientName= document.createElement("p")
		clientName.setAttribute("class","fmt-list-event-name")
		clientName.innerHTML = await getUserName(sale.clientId)
		let jobId= document.createElement("p")
		jobId.setAttribute("class","fmt-list-name")
		jobId.innerHTML = sale.id
		let jobDate= document.createElement("p")
		jobDate.setAttribute("class","fmt-list-date")
		jobDate.innerHTML = processDateString(sale.dateStarted)
		let subsCount= document.createElement("p")
		subsCount.setAttribute("class","fmt-list-identifier")
		subsCount.innerHTML = sale.submissions.length + " Submissions"
		let statusText = document.createElement("p")
		statusText.setAttribute("class","fmt-list-price-level")
		statusText.innerHTML = "Status: "+sale.jobStatus
		let price = document.createElement("p")
		price.setAttribute("class","fmt-list-price-value")
		price.innerHTML = `${sale.value} ${sale.currency}`
		let priceHeader = document.createElement("p")
		priceHeader.setAttribute("class","fmt-list-price-header")
		priceHeader.innerHTML = `Price:`
		
		
		//assemble elements 
		textDetailsSection.appendChild(clientName)
		textDetailsSection.appendChild(jobId)
		textDetailsSection.appendChild(jobDate)
		textDetailsSection.appendChild(subsCount)
		textDetailsSection.appendChild(statusText)
		textDetailsSection.appendChild(price)
		textDetailsSection.appendChild(confirmedIndicator)
		detailsSection.appendChild(profileImage)
		detailsSection.appendChild(textDetailsSection)
		container.appendChild(artwork)
		container.appendChild(detailsSection)
		
		container.addEventListener("mousedown",()=>{
			container.style["box-shadow"] = "0px 0px 0px black"
		})
		container.addEventListener("mouseup",()=>{
			container.style["box-shadow"] = "0px 2px 5px black"
		})
		container.addEventListener("click",async()=>{
			selectedOrder = sale
			let x = await getUserData(sale.producerId)
			manageConvergence(x)
			loadCollectionPage()
			swapPages(7)
		})
		listingContainer.appendChild(container)
		
	}
	
	if(view.children.length > 0){
		view.replaceChildren()
		view.appendChild(listingContainer)
	}else{
		view.appendChild(listingContainer)
	}
}

async function updateVisualPlayistData(track){
	
}

async function update_plays(){

	try{
		
		if(eventPlayerMode == false){			
			let x = selectedTrack.id 
			let findTrack = generalPlaylist.find((generalPlaylist)=>{
				return generalPlaylist.id === x
			})
			let usrx = null 
			if(userData){
				usrx = userData.userId
			}
			//to update playlist object count elements
			updateVisualPlayistData(findTrack)
			let sendUpdate = await fetch("/send-track-update-data",{
				"method":"POST",
				"body":JSON.stringify({"track":findTrack,"userId":usrx}),
				"headers":{"Content-Type":"application/json"}
			})
			let res = await sendUpdate.json()
			
			let status = res.status 
			
			if(status === "success"){
				console.log("Track Updated-"+findTrack.title)
			}
			
		}else{
			let x = selectedEvent.id 
			let findEvent = generalPlaylist.find((generalPlaylist)=>{
				return generalPlaylist.id === x
			})
			let sendUpdate = await fetch("/send-event-update-data",{
				"method":"POST",
				"body":JSON.stringify({"event":findEvent,"userId":usrx}),
				"headers":{"Content-Type":"application/json"}
			})
			let res = await sendUpdate.json()
			
			let status = res.status 
			
			if(status === "success"){
				console.log("Event Updated-"+findEvent.name)
			}
		}
	}catch(error){
		console.log(error)
	}
}

async function updateEventViews(){
	let reqBody = {
		"userId":userData.userId,
		"event":selectedEvent
	}
	try{
		let req = await fetch("/send-event-views-update-data",{
			"method":"POST",
			"body":JSON.stringify(reqBody),
			"headers":{"Content-Type":"application/json"}
		})
		let res = await req.json()
		
		let status = res.status 
		
		if(status === "success"){
			console.log(`${selectedEvent.id} - views updated`)
		}
		
	}catch(error){
		console.log(error)
	}
}

async function loadTrack(track){
	try{
		let getTrack;
		if(track.beat == true){			
			getTrack= await fetch("/get-track/"+track.id)
		}else{
			getTrack= await fetch("/get-song/"+track.id)
		}
		
		if(getTrack.status == 200){			
			let response = await getTrack.blob()
			
			let conversion = URL.createObjectURL(response)
			
			audioPlayer.src = conversion
			
			trackName.innerHTML = track.title
			prodName.innerHTML = track.producers
			if(currentIndex != 1 && currentIndex != 3 && currentIndex != 6){				
				playerBuyValue.innerHTML = `${track.value} ${track.currency}`
				playerBuySection.style.opacity = "1"
			}
			
			playPauseBtn.src = "Images/pause.png"
			
			audioPlayer.loop = true
			audioPlayer.play()
			
			selectedTrack = track
			
		}else{
			graphics.alert("Something went wrong while loading track")
		}
		
	}catch(error){
		console.log(error)
	}
}

async function adjustTrackLikes(trackId,userId){
	try{
		let body = {
			"userId":userId,
			"id":trackId
		}
		let sendLike = await fetch("/track-like-unlike",{
			"method":"POST",
			"body":JSON.stringify(body),
			"headers":{"Content-Type":"application/json"}
		})
		let res = await sendLike.json()
		
		let status = res.status 
		if(status === "success"){
			console.log("track liked/unliked-"+trackId)
		}
	}
	catch(error){
		console.log(error)
	}
}

function getRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

function getSmartLink(index){
	let links = [
		"https://araplhn.org/4/57882191ba0bd523134ce2867722ab96",
		"https://ardance.org/4/f0139372cb532558973d3c8db96ded82"
	]
	return links[index]
}

async function loadTracks(tracks,mode,mainListContainer,playAudio){
	
	//clearView(mainListContainer)
	
	let listingContainer = document.createElement("div")
	listingContainer.setAttribute("id","custom-listing-container")
	
	if(mode == 0){
		
		for(var i=0; i<tracks.length; i++){
			
			let track = tracks[i]
			if(track.beat == true){
				//create list object
				let listObject = document.createElement("div")
				listObject.setAttribute("class","listObject")
				let artworkHolder = document.createElement("div")
				artworkHolder.setAttribute("class","artworkHolder")
				let artworkImage = document.createElement("img")
				artworkImage.setAttribute("class","artworkImage")
				
				let getImage = await fetch("/get-artwork",{
					"method":"POST",
					"body":JSON.stringify({"id":track.artworkId}),
					"headers":{"Content-Type":"application/json"}
				})
				if(getImage.status == 200){
					let blob = await getImage.blob()
					let image = URL.createObjectURL(blob)
					artworkImage.src = image
				}else{
					artworkImage.src = "Images/logo.jpg"
				}
				
				artworkImage.addEventListener("click",async()=>{
					if(currentIndex != 1){
						swapPages(1)
						let user = await getUserData(track.ownerId)
						loadProducerProfile(user)
					}
				})
				
				let detailsSection = document.createElement("div")
				detailsSection.setAttribute("class","detailsSection")
				let trackTitle = document.createElement("p")
				//metrics
				let playsCountIcon = document.createElement("img")
				let playsCountText = document.createElement("p")
				let likesCountIcon = document.createElement("img")
				let likesCountText = document.createElement("p")
				let linkBtn = document.createElement("img")
				let linkText = document.createElement("p")
				playsCountIcon.setAttribute("class","playsIndicator")
				playsCountText.setAttribute("class","playsCount")
				likesCountIcon.setAttribute("class","likesIndicator")
				likesCountText.setAttribute("class","likesCount")
				linkBtn.setAttribute("class","linkBtn")
				linkText.setAttribute("class","getLink")
				
				playsCountIcon.src = "Images/playscount.png"
				likesCountIcon.src = "Images/track_like_inactive.png"
				linkBtn.src = "Images/link.png"
				
				playsCountText.innerHTML = track.likes.length
				likesCountText.innerHTML = track.likes.length
				linkText.innerHTML = "Get Link"
				
				if(userData){
					let a = track.likes
					let searchLikes = a.find((a)=>{
						return a.id === userData.userId
					})
					if(searchLikes){
						likesCountIcon.src = "Images/track_like_active.png"
					}
					likesCountIcon.addEventListener("click",async()=>{
						let newLike = {
							"id":userData.userId,
							"date":localTime
						}
						
						let x = track.likes
						let search = x.find((x)=>{
							return x.id === userData.userId
						}) 
						if(search){
							let index = x.findIndex((x)=>{
								return x.id === userData.userId
							}) 
							x.splice(index,1)
							likesCountText.innerHTML = x.length
							removeTrackLike(userData.userId)
						}else{
							x.push(newLike)
							likesCountText.innerHTML = x.length
							addTrackLike(newLike)
						}
					})
				}
				
				linkBtn.addEventListener("click",()=>{
					selectedTrack = track
					if(track.freeBeat == false && track.beat == true){
						generateProducerPaymentRequest()
					}
					loadSingleContentValues()
					swapPages(6)
				})
				linkText.addEventListener("click",()=>{
					selectedTrack = track
					if(track.freeBeat == false && track.beat == true){
						generateProducerPaymentRequest()
					}
					loadSingleContentValues()
					swapPages(6)
				})
				trackTitle.setAttribute("class","list-track-title")
				trackTitle.innerHTML = track.title
				let trackProducers = document.createElement("p")
				trackProducers.setAttribute("class","list-track-producers")
				trackProducers.innerHTML = track.producers
				let vibesContainer = document.createElement("div")
				vibesContainer.setAttribute("class","list-vibes-container")
				let trackInstruments = document.createElement("p")
				trackInstruments.setAttribute("class","list-instruments")
				let instruments = track.instruments
				let insString = ""
				for(var x=0; x< instruments.length; x++){
					let ins = instruments[x]
					if(x != 0){					
						insString = `${insString},${ins}`
					}else{
						insString = `${ins}`
					}
				}
				trackInstruments.innerHTML = insString
				
				let commandButtons = document.createElement("div")
				commandButtons.setAttribute("class","list-command-buttons")
				
				commandButtons.appendChild(playsCountIcon)
				commandButtons.appendChild(playsCountText)
				commandButtons.appendChild(likesCountIcon)
				commandButtons.appendChild(likesCountText)
				if(track.freeBeat == false){				
					commandButtons.appendChild(linkBtn)
					commandButtons.appendChild(linkText)
				}
				
				let requestChangesBtn = null 
				
				
				let buySection = null 
				let beatPrice2 = null 
				let buyNowBtn2 = null 
				let menuBtn = null 
				
				if(currentIndex != 1 && currentIndex != 3){
					requestChangesBtn = document.createElement("button")
					requestChangesBtn.setAttribute("class","request-changes-btn")
					
					if(track.freeBeat == false){				
						requestChangesBtn.innerHTML = "&nbsp;Request Changes&nbsp;"
					}else{
						requestChangesBtn.innerHTML = "&nbsp;Order Beat&nbsp;"
					}
					
					requestChangesBtn.addEventListener("mousedown",()=>{
						requestChangesBtn.style.background = "darkgreen"
						requestChangesBtn.style.color = "white"
					})
					requestChangesBtn.addEventListener("mouseup",()=>{
						requestChangesBtn.style.background = "none"
						requestChangesBtn.style.color = "darkgreen"
					})
					requestChangesBtn.addEventListener("click",async()=>{
						if(currentIndex != 1 && currentIndex != 3){
							if(userData){								
								let x = await getUserData(track.ownerId)
								manageConvergence(x)
								swapPages(2)
								loadCustomSalePage()
							}else{
								let x = await getUserData(track.ownerId)
								manageConvergence(x)
								signUpMode = true
								orderBeatMode = true
								openPaymentWindow(2)
								setTimeout(()=>{
									alert("You need an account to buy beats. Registration is free")
								},400)
							}
						}
					})
					
					buySection = document.createElement("div")
					buySection.setAttribute("class","buySection")
					buySection.setAttribute("id","bty")
					
					beatPrice2 = document.createElement("p")
					beatPrice2.setAttribute("class","beatPrice2")
					if(track.freeBeat == false){				
						if(track.clientId){
							beatPrice2.innerHTML = `Sold`
						}else{
							
							if(!userData){								
								beatPrice2.innerHTML = `${track.value} ${track.currency}`
							}else{
								let convertedValue = await currencyConversion(userData.preferredCurrency,track.currency,track.value)
								beatPrice2.innerHTML = `${convertedValue} ${userData.preferredCurrency}`
							}
							
						}
					}else{
						beatPrice2.innerHTML = `Free Beat`
					}
					
					buyNowBtn2 = document.createElement("button")
					buyNowBtn2.setAttribute("class","buyNowBtn2")
					if(track.freeBeat == false){				
						if(!track.clientId){					
							buyNowBtn2.innerHTML = "Add to Cart"
						}else{
							buyNowBtn2.innerHTML = "Order Beat"
						}
					}else{
						buyNowBtn2.innerHTML = "Download Now"
					}
					
					buyNowBtn2.addEventListener("mouseup", ()=>{
						buyNowBtn2.style.background = "none"
						buyNowBtn2.style.color = "black"
					})
					buyNowBtn2.addEventListener("mousedown", ()=>{
						buyNowBtn2.style.background = "black"
						buyNowBtn2.style.color = "white"
					})
					buyNowBtn2.addEventListener("click",async()=>{
						if(buyNowBtn2.innerHTML === "Download Now"){
							
							//download beat
							let getTrack = await fetch("/get-track/"+track.id)
							const a = document.createElement("a");
							let response = await getTrack.blob()
							let url = URL.createObjectURL(response)
							a.href = url;
							a.download = `${track.producers} - ${track.title} - timveka.site`;
							document.body.appendChild(a);
							a.click();
							a.remove();
							
							alert("Your download will start shortly. Please wait")
							
							setTimeout(()=>URL.revokeObjectURL(url),4000);
							setTimeout(()=>{	
								//open ad
								let mode = getRandomInt(1)
								let link = getSmartLink(mode)
								window.open(link,"_blank")
							},2000)
						}
						if(buyNowBtn2.innerHTML === "Add to Cart"){	
							if(userData){									
								if(!track.clientId){							
									let search = shoppingCart.find((shoppingCart)=>{
										return shoppingCart.id === track.id
									})
									if(!search){
										shoppingCart.push(track)
									}else{
										alert("Already added to cart")
									}
								}
							}else{
								signUpMode = true
								openPaymentWindow(2)
								setTimeout(()=>{
									alert("You need an account to buy beats. Registration is free")
								},400)
							}
						}
						if(buyNowBtn2.innerHTML === "Order Beat"){
							if(currentIndex != 1 && currentIndex != 3){
								if(userData){								
									let x = await getUserData(track.ownerId)
									manageConvergence(x)
									swapPages(2)
									loadCustomSalePage()
								}else{
									let x = await getUserData(track.ownerId)
									manageConvergence(x)
									signUpMode = true
									orderBeatMode = true
									openPaymentWindow(2)
									setTimeout(()=>{
										alert("You need an account to buy beats. Registration is free")
									},400)
								}
							}
						}
						
					})
					//Load vibes container 
					let vibes = track.vibes
					for(var x=0; x<vibes.length; x++){
						let vibe = vibes[x]
						let vibeContainer = document.createElement("div")
						vibeContainer.setAttribute("class","vibeInsObj2")
						let vibeDot = document.createElement("div")
						vibeDot.setAttribute("class", "vibeInsRemove2")
						let vibeText = document.createElement("p")
						vibeText.setAttribute("class","vibeInsText2")
						vibeText.innerHTML = vibe
						vibeContainer.appendChild(vibeDot)
						vibeContainer.appendChild(vibeText)
						vibesContainer.appendChild(vibeContainer)
					}
					
					//Assemble the rest of the object 
					artworkHolder.appendChild(artworkImage)
					listObject.appendChild(artworkHolder)
					detailsSection.appendChild(trackTitle)
					detailsSection.appendChild(trackProducers)
					detailsSection.appendChild(vibesContainer)
					detailsSection.appendChild(trackInstruments)
					if(currentIndex != 2){						
						commandButtons.appendChild(requestChangesBtn)
					}
					buySection.appendChild(beatPrice2)
					buySection.appendChild(buyNowBtn2)
					
					detailsSection.appendChild(commandButtons)
					if(playAudio == true){				
						detailsSection.addEventListener("click",()=>{loadTrack(track)})
					}
					listObject.appendChild(detailsSection)
					if(i == tracks.length-1){
						if(currentIndex != 2){							
							listObject.style["margin-bottom"] = "12%"
						}
					}
					listObject.addEventListener("mouseup",()=>{
						listObject.style["box-shadow"] = "0px 2px 7px black"
					})
					listObject.addEventListener("mousedown",()=>{
						listObject.style["box-shadow"] = "0px 0px 1px black"
					})
					
					listObject.appendChild(buySection)
					listingContainer.appendChild(listObject)
				}
				else{
					menuBtn = document.createElement("img")
					menuBtn.setAttribute("class","listMenuBtn")
					menuBtn.src="Images/menuinactive.png"
					
					menuBtn.addEventListener("click",()=>{
						if(currentIndex == 1 || currentIndex == 3){
							if(customMenuOpen == false){
								openCustomMenu()
								setTimeout(()=>{
									showProducerTrackMenu()							
								},300)
							}else{
								closeCustomMenu()
								setTimeout(()=>{							
									producerTrackMenu,style.display = "none"
									producerTrackMenu.style.opacity = "0"
								},300)
							}
						}
						if(currentIndex == 8){
							if(customMenuOpen == false){
								openCustomMenu()
								setTimeout(()=>{
									showCartMenu()							
								},300)
							}else{
								closeCustomMenu()
								setTimeout(()=>{							
									cartMenu,style.display = "none"
									cartMenu.style.opacity = "0"
								},300)
							}
						}
					})
					
					//Load vibes container 
					let vibes = track.vibes
					for(var x=0; x<vibes.length; x++){
						let vibe = vibes[x]
						let vibeContainer = document.createElement("div")
						vibeContainer.setAttribute("class","vibeInsObj2")
						let vibeDot = document.createElement("div")
						vibeDot.setAttribute("class", "vibeInsRemove2")
						let vibeText = document.createElement("p")
						vibeText.setAttribute("class","vibeInsText2")
						vibeText.innerHTML = vibe
						vibeContainer.appendChild(vibeDot)
						vibeContainer.appendChild(vibeText)
						vibesContainer.appendChild(vibeContainer)
					}
					
					//Assemble the rest of the object 
					artworkHolder.appendChild(artworkImage)
					listObject.appendChild(artworkHolder)
					detailsSection.appendChild(trackTitle)
					detailsSection.appendChild(trackProducers)
					detailsSection.appendChild(vibesContainer)
					detailsSection.appendChild(trackInstruments)
					
					detailsSection.appendChild(commandButtons)
					if(playAudio == true){				
						detailsSection.addEventListener("click",()=>{loadTrack(track)})
					}
					listObject.appendChild(detailsSection)
					if(i == tracks.length-1){
						listObject.style["margin-bottom"] = "12%"
					}
					listObject.addEventListener("mouseup",()=>{
						listObject.style["box-shadow"] = "0px 2px 7px black"
					})
					listObject.addEventListener("mousedown",()=>{
						listObject.style["box-shadow"] = "0px 0px 1px black"
					})
					
					listingContainer.appendChild(listObject)
					listObject.appendChild(menuBtn)
					
				}
				
			}
			
		}
		
	}else{
		
		for(var i=0; i<tracks.length; i++){
			
			let track = tracks[i]
			if(track.beat == false){
				//create list object
				let listObject = document.createElement("div")
				listObject.setAttribute("class","listObject2")
				let artworkHolder = document.createElement("div")
				if(track.beat == true){				
					artworkHolder.setAttribute("class","artworkHolder2")
				}else{
					artworkHolder.setAttribute("class","artworkHolderTrack")
				}
				let artworkImage = document.createElement("img")
				artworkImage.setAttribute("class","artworkImage")
				
				let getImage = await fetch("/get-artwork",{
					"method":"POST",
					"body":JSON.stringify({"id":track.artworkId}),
					"headers":{"Content-Type":"application/json"}
				})
				if(getImage.status == 200){
					let blob = await getImage.blob()
					let image = URL.createObjectURL(blob)
					artworkImage.src = image
				}
				
				artworkImage.addEventListener("click",async()=>{
					if(currentIndex != 1){
						swapPages(1)
						let user = await getUserData(track.ownerId)
						loadProducerProfile(user)
					}
				})
				
				let detailsSection = document.createElement("div")
				detailsSection.setAttribute("class","detailsSection2")
				//metrics
				let playsCountIcon = document.createElement("img")
				let playsCountText = document.createElement("p")
				let likesCountIcon = document.createElement("img")
				let likesCountText = document.createElement("p")
				let linkBtn = document.createElement("img")
				let linkText = document.createElement("p")
				
				playsCountIcon.setAttribute("class","playsIndicator")
				playsCountText.setAttribute("class","playsCount")
				likesCountIcon.setAttribute("class","likesIndicator")
				likesCountText.setAttribute("class","likesCount")
				linkBtn.setAttribute("class","linkBtn")
				linkText.setAttribute("class","getLink")
				
				playsCountIcon.src = "Images/playscount.png"
				likesCountIcon.src = "Images/track_like_inactive.png"
				linkBtn.src = "Images/link.png"
				
				playsCountText.innerHTML = track.likes.length
				likesCountText.innerHTML = track.likes.length
				linkText.innerHTML = "Get Link"
				
				if(userData){
					let a = track.likes
					let searchLikes = a.find((a)=>{
						return a.id === userData.userId
					})
					if(searchLikes){
						likesCountIcon.src = "Images/track_like_active.png"
					}
					likesCountIcon.addEventListener("click",async()=>{
						let newLike = {
							"id":userData.userId,
							"date":localTime
						}
						
						let x = track.likes
						let search = x.find((x)=>{
							return x.id === userData.userId
						}) 
						if(search){
							let index = x.findIndex((x)=>{
								return x.id === userData.userId
							}) 
							x.splice(index,1)
							likesCountText.innerHTML = x.length
							adjustTrackLikes(track.id,userData.userId)
						}else{
							x.push(newLike)
							likesCountText.innerHTML = x.length
							adjustTrackLikes(track.id,userData.userId)
						}
					})
				}
				
				linkBtn.addEventListener("click",()=>{
					selectedTrack = track
					if(track.freeBeat == false && track.beat == true){
						generateProducerPaymentRequest()
					}
					loadSingleContentValues()
					swapPages(6)
				})
				linkText.addEventListener("click",()=>{
					selectedTrack = track
					if(track.freeBeat == false && track.beat == true){
						generateProducerPaymentRequest()
					}
					loadSingleContentValues()
					swapPages(6)
				})
				
				let trackTitle = document.createElement("p")
				trackTitle.setAttribute("class","list-track-title")
				trackTitle.innerHTML = track.title
				let trackProducers = document.createElement("p")
				trackProducers.setAttribute("class","list-track-producers")
				trackProducers.innerHTML = track.producers
				let vibesContainer = document.createElement("div")
				vibesContainer.setAttribute("class","list-vibes-container")
				let trackInstruments = document.createElement("p")
				trackInstruments.setAttribute("class","list-instruments")
				let instruments = track.instruments
				let insString = ""
				for(var x=0; x< instruments.length; x++){
					let ins = instruments[x]
					if(x != 0){					
						insString = `${insString},${ins}`
					}else{
						insString = `${ins}`
					}
				}
				trackInstruments.innerHTML = insString
				let menuBtn = document.createElement("img")
				menuBtn.setAttribute("class","listMenuBtn")
				menuBtn.src="Images/menuinactive.png"
				
				menuBtn.addEventListener("click",()=>{
					if(currentIndex == 1 || currentIndex == 3){
						if(customMenuOpen == false){
							openCustomMenu()
							setTimeout(()=>{
								showProducerTrackMenu()							
							},300)
						}else{
							closeCustomMenu()
							setTimeout(()=>{							
								producerTrackMenu,style.display = "none"
								producerTrackMenu.style.opacity = "0"
							},300)
						}
					}
					if(currentIndex == 8){
						if(customMenuOpen == false){
							openCustomMenu()
							setTimeout(()=>{
								showCartMenu()							
							},300)
						}else{
							closeCustomMenu()
							setTimeout(()=>{							
								cartMenu,style.display = "none"
								cartMenu.style.opacity = "0"
							},300)
						}
					}
				})
				
				//Load vibes container 
				let vibes = track.vibes
				for(var x=0; x<vibes.length; x++){
					let vibe = vibes[x]
					let vibeContainer = document.createElement("div")
					vibeContainer.setAttribute("class","vibeInsObj2")
					let vibeDot = document.createElement("div")
					vibeDot.setAttribute("class", "vibeInsRemove2")
					let vibeText = document.createElement("p")
					vibeText.setAttribute("class","vibeInsText2")
					vibeText.innerHTML = vibe
					vibeContainer.appendChild(vibeDot)
					vibeContainer.appendChild(vibeText)
					vibesContainer.appendChild(vibeContainer)
				}
				let commandButtons = document.createElement("div")
				commandButtons.setAttribute("class","list-command-buttons")
				
				commandButtons.appendChild(playsCountIcon)
				commandButtons.appendChild(playsCountText)
				commandButtons.appendChild(likesCountIcon)
				commandButtons.appendChild(likesCountText)
				if(track.freeBeat == false){				
					commandButtons.appendChild(linkBtn)
					commandButtons.appendChild(linkText)
				}
				//Assemble the rest of the object 
				artworkHolder.appendChild(artworkImage)
				listObject.appendChild(artworkHolder)
				listObject.appendChild(menuBtn)
				detailsSection.appendChild(trackTitle)
				detailsSection.appendChild(trackProducers)
				detailsSection.appendChild(vibesContainer)
				detailsSection.appendChild(trackInstruments)
				detailsSection.appendChild(commandButtons)
				listObject.appendChild(detailsSection)
				if(i == tracks.length-1){
					listObject.style["margin-bottom"] = "5%"
				}
				listObject.addEventListener("mouseup",()=>{
					listObject.style["box-shadow"] = "0px 2px 7px black"
				})
				listObject.addEventListener("mousedown",()=>{
					listObject.style["box-shadow"] = "0px 0px 1px black"
				})
				if(playAudio == true){				
					listObject.addEventListener("click",()=>{loadTrack(track)})
				}
				listingContainer.appendChild(listObject)
			}
			
		}
		
	}
	if(mainListContainer.children.length > 0){		
		mainListContainer.replaceChildren()
		mainListContainer.appendChild(listingContainer)
	}else{
		mainListContainer.appendChild(listingContainer)
	}
}

async function loadEventsPlaylist(){
	try{
		
		generalPlaylist.length = 0
		
		let userId = null 
		
		if(userData){
			userId = userData.userId
		}
		
		let getEvents = await fetch("/get-all-events", {
			"method":"POST",
			"body":JSON.stringify({"userId":userId}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await getEvents.json()
		let status = response.status 
		if(status === "success"){
			
			let events = response.events
			
			events.forEach((event)=>{
				generalPlaylist.push(event)
			})
			
		}else{			
			alert("Something went wrong while loading events")
		}
		
	}catch(error){
		console.log(error)
		alert("Something went wrong while loading events")
	}
}

function loadMainPlaylist(closeSequence,mode){
	//Modes: 1 -> Beats 2->Tracks
	clearView(beatListSection)
	
	try{
		if(closeSequence == true && proceedToProducerPack == false){openLoader()}
		setTimeout(async()=>{			
			let getAllTracks = await fetch("/get-all-tracks",{
				"method":"POST",
				"body":JSON.stringify({
					"mode":mode
				}),
				"headers":{"Content-Type":"application/json"}
			})
			let response = await getAllTracks.json()
			let tracks = response.tracks 
			if(tracks.length > 0){
				for(var i=0; i<tracks.length; i++){
					let search = generalPlaylist.find((generalPlaylist)=>{
						return generalPlaylist.id === tracks[i].id
					})
					if(!search){						
						generalPlaylist.push(tracks[i])
					}
				}
				loadTracks(tracks,0,beatListSection,true)
				resultIndicator.style.display = "none"
				resultIndicator.innerHTML = "No Tracks Available"
				setTimeout(()=>{					
					resultIndicator.style.opacity = "0"
					if(closeSequence == true && proceedToProducerPack == false){			
						setTimeout(()=>{							
							closeLoader()
						},300)
					}				
				},10)
			}else{
				resultIndicator.style.display = "block"
				resultIndicator.innerHTML = "No Tracks Available"
				setTimeout(()=>{					
					resultIndicator.style.opacity = "1"
					if(closeSequence == true && proceedToProducerPack == false){			
						setTimeout(()=>{							
							closeLoader()
						},300)
					}	
				},30)
			}
		},500)
		
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please reload page")
		closeLoader()
	}
	
}

function loginUser(){
	if(idInput.value != null && idInput.value != ""){
		if(passwordInput.value != null && passwordInput != ""){			
			closeLoginWindow()
			setTimeout(()=>{
				openLoader()
				setTimeout(async()=>{
					try{
						let body = null
						if(adminEngaged == false){							
							body = {
								"id":idInput.value,
								"password": passwordInput.value,
								"mode":1
							}
						}else{
							body = {
								"id":idInput.value,
								"password": passwordInput.value,
								"mode":0
							}
						}
						let request = await fetch("/login-user",{
							"method":"POST",
							"body":JSON.stringify(body),
							"headers":{"Content-Type":"application/json"}
						})
						let response = await request.json()
						
						let status = response.status 
						console.log(status)
						
						if(status == "success"){
							//process data
							if(adminEngaged == false){								
								userData = response.data
								userData.password = "none"
								closeLoader()
								setTimeout(()=>{		
									alert(`Welcome,${userData.firstName} ${userData.lastName}. Kindly use menu button to access your user options.`)
								},400)
							}else{
								adminData = response.data
								adminData.password = "none"
								closeLoader()
								setTimeout(()=>{		
									alert(`Welcome,${adminData.firstName} ${adminData.lastName}. Kindly use menu button to access your user options.`)
									setTimeout(()=>{
										openPerformanceConsole()
									},400)
								},400)
							}
						}else if(status === "invalid-data"){
							closeLoader()
							setTimeout(()=>{							
								alert("Failed: Please enter a valid Email Address/Phone Number and password to login.")
							},400)
						}else{
							closeLoader()
							setTimeout(()=>{							
								alert("Something went wrong. Please try again later")
							},400)
						}
					}
					catch(error){
						console.log(error)
					}
				},400)
			},400)
		}
	}else{
		alert("Email Address/Phone Number is required.")
	}
	
	
}

async function uploadAudioTrack(file, title, genre, producers){
	
	openLoader()
	
	const formData = new FormData();
	formData.append('file', file);
	formData.append('title', title);
	formData.append('genre', genre);
	formData.append('producers', producers);
	
	try {
		const req = await fetch('/upload-audio', {
			method: 'POST',
			body: formData 
		});
	
		let response = await req.json()
	
		if (response.status === "success") {
			alert("Upload complete")
			setTimeout(()=>{
				closeLoader()
			},400)
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{
				closeLoader()
			},400)
		}
		
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{
			closeLoader()
		},400)
	}
}

async function loadClientSongs(){
	
	if(xx){
		let tracks = xx.songs
		console.log(tracks)
		if(tracks.length > 0){
			clientTrackListRes.style.display = "none"			
			loadTracks(tracks,1,clientTrackList,true)
		}else{
			clientTrackListRes.style.display = "block"
			clientTrackListRes.innerHTML = "No Tracks Available"
		}
	}
	
}

async function loadClientPurchases(reverse){
	if(xx){
		let cataloguePurchases = []
		let customPurchases = []
		let purchases = xx.purchases
		//organise purchases 
		for(var i=0; i<purchases.length; i++){
			let purchase = purchases[i]
			let type = purchase.objectType
			if(type == 1){
				cataloguePurchases.push(purchase)
			}
			if(type == 0){
				customPurchases.push(purchase)
			}
		}
		//load catalogue list
		if(cataloguePurchases.length > 0){			
			if(reverse == true){
				let reversedArray = cataloguePurchases.toReversed()
				loadTracks(reversedArray,0,clientPurchaseHistory2,true)
			}else{
				loadTracks(cataloguePurchases,0,clientPurchaseHistory2,true)
			}
		}else{
			noCataloguePurchases.style.display = "block"
		}
		if(customPurchases.length > 0){			
			if(reverse == true){
				let reversedArray = customPurchases.toReversed()
				loadCustomPurchases(reversedArray,clientPurchaseHistory)
			}else{
				loadCustomPurchases(customPurchases,clientPurchaseHistory)
			}
		}else{
			noCustomPurchases.style.display = "none"
		}
	}
}

async function swapClientPages(index){
	clientHistoryList.style.display = "none"
	clientHistoryList.style.opacity = "0"
	cataloguePanel.style.display = "none"
	cataloguePanel.style.opacity = "0"
	if(index == 0){
		loadClientPurchases(false)
		clientHistoryList.style.display = "block"
		setTimeout(()=>{
			clientHistoryList.style.opacity = "1"
		},30)
	}
	if(index == 1){
		loadClientSongs(false)
		cataloguePanel.style.display = "block"
		setTimeout(()=>{
			cataloguePanel.style.opacity = "1"
		},30)
	}
}

async function loadProducersBeats(reversed){
	
	openLoader()
	
	let catalogue = xx.catalogue 
	
	if(reversed == false){		
		if(catalogue.length > 0){		
			loadTracks(catalogue,0,producersBeatList,true)
			noProducersBeats.style.display = "none"
		}else{
			producersBeatList.innerHTML = null 
			noProducersBeats.style.display = "block"
		}
	}else{
		if(catalogue.length > 0){		
			loadTracks(catalogue.toReversed(),0,producersBeatList,true)
			noProducersBeats.style.display = "none"
		}else{
			producersBeatList.innerHTML = null 
			noProducersBeats.style.display = "block"
		}
	}
	
	closeLoader()
	
}

async function loadProducersTracks(reversed){
	
	openLoader()
	
	let songs = xx.songs 
	
	if(reversed == false){		
		if(songs.length > 0){		
			loadTracks(songs,1,producersTrackList,true)
			noProducersTracks.style.display = "none"
		}else{
			producersTrackList.innerHTML = null 
			noProducersTracks.style.display = "block"
		}
	}else{
		if(songs.length > 0){		
			loadTracks(songs.toReversed(),1,producersTrackList,true)
			noProducersTracks.style.display = "none"
		}else{
			producersTrackList.innerHTML = null 
			noProducersTracks.style.display = "block"
		}
	}
	
	closeLoader()
	
}

async function loadProducerSales(reversed){
	openLoader()
	
	let sales = xx.customBeatSales 
	
	if(reversed == false){		
		if(sales.length > 0){
			loadCustomPurchases(sales,producersSalesList)
			noProducersSales.style.display = "none"
		}else{
			producersSalesList.innerHTML = null
			noProducersSales.style.display = "block"
		}
	}else{
		if(sales.length > 0){
			loadCustomPurchases(sales.toReversed(),producersSalesList)
			noProducersSales.style.display = "none"
		}else{
			producersSalesList.innerHTML = null
			noProducersSales.style.display = "block"
		}
	}
	
	closeLoader()
}

async function swapProducerPages(index){
	customBeatsList.style.display = "none"
	customBeatsList.style.opacity = "0"
	producerTrackListSection.style.display = "none"
	producerTrackListSection.style.opacity = "0"
	producerUploadedBeatListSection.style.display = "none"
	producerUploadedBeatListSection.style.opacity = "0"
	if(index == 0){
		customBeatsList.style.display = "block"
		setTimeout(()=>{
			customBeatsList.style.opacity = "1"
		},30)
		loadProducerSales()
	}
	if(index == 1){
		producerTrackListSection.style.display = "block"
		setTimeout(()=>{
			producerTrackListSection.style.opacity = "1"
		},30)
		loadProducersTracks(false)
	}
	if(index == 2){
		producerUploadedBeatListSection.style.display = "block"
		setTimeout(()=>{
			producerUploadedBeatListSection.style.opacity = "1"
		},30)
		loadProducersBeats(false)
	}
}

function resetAudioPlayer(){
	audioPlayer.currentTime = 0
	if(audioPlayer.paused == false){
		audioPlayer.pause()
	}
	audioPlayer.src = null 
	trackName.innerHTML = "Track Name"
	prodName.innerHTML = "Producer Name"
	playPauseBtn.src = "Images/play.png"
	setTimeout(()=>{
		playerBuySection.style.opacity = "0"
	},30)
	
}

async function confirmUserEmailAddress(email){
	let output = false
	try{
		
		let sendEmail = await fetch("/check-user-email-address",{
			"method":"POST",
			"body":JSON.stringify({"emailAddress":email}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = response.exists 
			
			if(response.exists == false){
				alert("Please type in a valid email address and try again")
				setTimeout(()=>{	
					closeLoader()
				},1000)
			}else{
				credentialsEmail = email
			}
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{				
				closeLoader()
			},1000)
		}
		
	}catch(error){
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{				
			closeLoader()
		},1000)
		console.log(error)
	}
	return output
}

async function confirmUserCode(code){
	let output = false
	try{
		
		let sendEmail = await fetch("/check-user-by-pass-code",{
			"method":"POST",
			"body":JSON.stringify({"code":code,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = response.exists 
			if(response.exists == false){
				alert("Please type in a valid by-pass code and try again")
				setTimeout(()=>{					
					closeLoader()
				},1000)
			}
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{					
			closeLoader()
		},1000)
	}
	return output
}

async function confirmUserPassword(password){
	let output = false
	try{
		
		let sendEmail = await fetch("/check-user-password",{
			"method":"POST",
			"body":JSON.stringify({"password":password,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = response.exists 
			if(response.exists == false){
				alert("Please type in a valid password and try again")
				setTimeout(()=>{										
					closeLoader()
				},1000)
			}
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{					
			closeLoader()
		},1000)
	}
	return output
}
async function changeUserPassword(password){
	let output = false
	try{
		
		let sendEmail = await fetch("/change-user-password",{
			"method":"POST",
			"body":JSON.stringify({"password":password,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = true
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{					
			closeLoader()
		},1000)
		console.log(error)
	}
	return output
}

async function changeUserEmail(newEmailAddress){
	let output = false
	try{
		
		let sendEmail = await fetch("/change-email-address",{
			"method":"POST",
			"body":JSON.stringify({"newEmailAddress":newEmailAddress,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = true
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		console.log(error)
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{					
			closeLoader()
		},1000)
	}
	return output
}

async function changeUserName(newName){
	let output = false
	try{
		
		let sendEmail = await fetch("/change-producer-name",{
			"method":"POST",
			"body":JSON.stringify({"newName":newName,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = true
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{					
			closeLoader()
		},1000)
		console.log(error)
	}
	return output
}

async function changeUserMobile(newNumber){
	let output = false
	try{
		
		let sendEmail = await fetch("/change-contact-number",{
			"method":"POST",
			"body":JSON.stringify({"newNumber":newNumber,"emailAddress":credentialsEmail}),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendEmail.json()
		
		let status = response.status 
		
		if(status == "success"){
			
			output = true
			
		}else{
			alert("Something went wrong. Please try again later")
			setTimeout(()=>{					
				closeLoader()
			},1000)
		}
		
	}catch(error){
		console.log(error)
	}
	return output
}

function resetCredFields(){
	firstField.innerHTML = null
	secondField.innerHTML = null
}

function displayShopCartBtn(show){
	if(show == true){
		shoppingCartHolder.style.display = "block"
		setTimeout(()=>{			
			shoppingCartHolder.style.opacity = "1"
		},30)
	}else{
		shoppingCartHolder.style.opacity = "0"
		setTimeout(()=>{
			shoppingCartHolder.style.display = "none"
		},300)
	}
}

async function credentialsProcessor() {
    openLoader();

    if (credentialsMode == 0) {
        // Change Password after by-pass confirmation
        if (credentialsStage == 1) {
            let emailInput = firstField.value;
            let confirmation = await confirmUserEmailAddress(emailInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your By-Pass Code";
                firstField.value = ""; // Clear previous input
                firstField.setAttribute("placeholder", "XXXX");
                firstField.setAttribute("type", "password");
                credentialsStage = 2;
                closeLoader();
            }
			resetCredFields()
            return; // Stop function here so Stage 2 doesn't run immediately
        }

        if (credentialsStage == 2) {
            let codeInput = firstField.value;
            let confirmation = await confirmUserCode(codeInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your new password in the fields below";
                firstField.value = ""; // Clear previous input
                firstField.setAttribute("placeholder", "Password");
                firstField.setAttribute("type", "password");
                secondField.style.display = "block";
                secondField.value = "";
                secondField.setAttribute("placeholder", "Confirm Password");
                secondField.setAttribute("type", "password");
                credentialsStage = 3;
                closeLoader();
            }
			resetCredFields()
            return; // Stop function here so Stage 3 doesn't run immediately
        }

        if (credentialsStage == 3) {
            if (firstField.value === secondField.value) {
                let regex = new RegExp("[A-Za-z*#/-][0-9]{1,}");
                if (regex.test(firstField.value) && firstField.value.length >= 8) {
                    let changes = await changeUserPassword(firstField.value);
                    if (changes == true) {
                        alert("Your password has been changed successfully. Kindly login to your account to confirm your changes");
                        setTimeout(() => {
                            closeLoader();
                            setTimeout(() => {
                                closeCredentialsWindow();
                            }, 700);
                            resetCredentialsWindow();
                        }, 1000);
                    }
                } else {
                    alert("Password must contain 8 characters and can only contain letters, atleast 1 number and these special characters: *#/-");
                    setTimeout(() => {
                        closeLoader();
                    }, 1000);
                }
            } else {
                alert("Passwords do not match");
                setTimeout(() => {
                    closeLoader();
                }, 1000);
            }
			resetCredFields()
            return;
        }
    }

    if (credentialsMode == 1) {
        // Change Password
        if (credentialsStage == 1) {
            let passwordInput = firstField.value;
            let confirmation = await confirmUserPassword(passwordInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your new password in the fields below";
                firstField.value = "";
                firstField.setAttribute("placeholder", "Password");
                firstField.setAttribute("type", "password");
                secondField.style.display = "block";
                secondField.value = "";
                secondField.setAttribute("placeholder", "Confirm Password");
                secondField.setAttribute("type", "password");
                credentialsStage = 2; // Added missing stage update
                closeLoader();
            }
			resetCredFields()
            return;
        }

        if (credentialsStage == 2) {
            if (firstField.value === secondField.value) {
                let regex = new RegExp("[A-Za-z*#/-][0-9]{1,}");
                if (regex.test(firstField.value) && firstField.value.length >= 8) {
                    let changes = await changeUserPassword(firstField.value);
                    if (changes == true) {
                        alert("Your password has been changed successfuly");
                        setTimeout(() => {
                            closeCredentialsWindow();
                            setTimeout(() => {
								closeLoader();
                            }, 700);
                            resetCredentialsWindow();
                        }, 700);
                    }
                } else {
                    alert("Password must contain 8 characters and can only contain letters, atleast 1 number and these special characters: *#/-");
                    setTimeout(() => {
                        closeLoader();
                    }, 1000);
                }
            } else {
                alert("Passwords do not match");
                setTimeout(() => {
                    closeLoader();
                }, 1000);
            }
			resetCredFields()
            return;
        }
    }

    if (credentialsMode == 2) {
        // Change Email
        if (credentialsStage == 1) {
            let passwordInput = firstField.value;
            let confirmation = await confirmUserPassword(passwordInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your new email address in the field below";
                firstField.value = "";
                firstField.setAttribute("placeholder", "New Email Address");
                firstField.setAttribute("type", "text");
                credentialsStage = 2;
                closeLoader();
            }
			resetCredFields()
            return;
        }

        if (credentialsStage == 2) {
            if (mtp_email_regex.test(firstField.value)) {
                let changes = await changeUserEmail(firstField.value);
                if (changes == true) {
                    alert("Your email address has been changed successfuly");
                    setTimeout(()=>{						
						closeLoader();
						setTimeout(() => {
							closeCredentialsWindow();
						}, 1000);
						resetCredentialsWindow();
					},1000)
                }
            } else {
                alert("Invalid email address input");
                setTimeout(() => {
                    closeLoader();
                }, 1000);
            }
			resetCredFields()
            return;
        }
    }

    if (credentialsMode == 3) {
        // Change Mobile
        if (credentialsStage == 1) {
            let passwordInput = firstField.value;
            let confirmation = await confirmUserPassword(passwordInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your new Mobile Number in the field below";
                firstField.value = "";
                firstField.setAttribute("placeholder", "+260 XXX XXXXXX");
                firstField.setAttribute("type", "text");
                credentialsStage = 2;
                closeLoader();
            }
			resetCredFields()
            return;
        }

        if (credentialsStage == 2) {
            let regex = new RegExp("[+0-9]");
            if (regex.test(firstField.value)) {
                let changes = await changeUserMobile(firstField.value);
                if (changes == true) {
                    
					alert("Your contact number has been changed successfuly");
                    setTimeout(() => {
						closeLoader();
						setTimeout(() => {
							closeCredentialsWindow();
						}, 1000);
						resetCredentialsWindow();
					},1000)
                }
            } else {
                alert("Invalid mobile number");
                setTimeout(() => {
                    closeLoader();
                }, 1000);
            }
			resetCredFields()
            return;
        }
    }

    if (credentialsMode == 4) {
        // Change Name
        if (credentialsStage == 1) {
            let passwordInput = firstField.value;
            let confirmation = await confirmUserPassword(passwordInput);
            if (confirmation == true) {
                credIns.innerHTML = "Type in your new Producer Name in the field below";
                firstField.value = "";
                firstField.setAttribute("placeholder", "New Name");
                firstField.setAttribute("type", "text");
                credentialsStage = 2;
                closeLoader();
            }
			resetCredFields()
            return;
        }

        if (credentialsStage == 2) {
            let regex = new RegExp("[A-Za-z0-9]");
            if (regex.test(firstField.value)) {
                let changes = await changeUserName(firstField.value);
                if (changes == true) {
                    alert("Your producer name has been changed successfuly");
					setTimeout(() => {
						closeLoader();
						setTimeout(() => {
							closeCredentialsWindow();
						}, 1000);
						resetCredentialsWindow();
					},1000)
                }
            } else {
                alert("Producer name can only contain letters and numbers");
                setTimeout(() => {
                    closeLoader();
                }, 1000);
            }
			resetCredFields()
            return;
        }
    }
}

/*Peformance Console helper functions*/

async function getAdminWithdrawalData(){
	let output = null
	try{
		if(adminData && adminEngaged == true){			
			let requestBody = {
				"method":"POST",
				"body":JSON.stringify({"userId":adminData.adminId}),
				"headers":{"Content-Type":"application/json"}
			}
			
			let req = await fetch("/get-admin-withdrawals-data",requestBody)
			let res = await req.json()
			let status = res.status
			if(status === "success"){
				output = res.data
			}
		}
	}catch(error){
		console.log(error)
	}
	return output
}

async function getIncompleteTransactions(){
	let output = null
	try{
		if(adminData && adminEngaged == true){			
			let requestBody = {
				"method":"POST",
				"body":JSON.stringify({"userId":adminData.adminId}),
				"headers":{"Content-Type":"application/json"}
			}
			
			let req = await fetch("/get-incomplete-transaction-data",requestBody)
			let res = await req.json()
			let status = res.status
			if(status === "success"){
				output = res.data
			}
		}
	}catch(error){
		console.log(error)
	}
	return output
}

async function getCommissionIncome(){
	let output = null
	try{
		if(adminData && adminEngaged == true){			
			let requestBody = {
				"method":"POST",
				"body":JSON.stringify({"userId":adminData.adminId}),
				"headers":{"Content-Type":"application/json"}
			}
			
			let req = await fetch("/get-admin-commission-income-data",requestBody)
			let res = await req.json()
			let status = res.status
			if(status === "success"){
				output = res.data
			}
		}
	}catch(error){
		console.log(error)
	}
	return output
}

async function getPlattformIncome(){
	let output = null
	try{
		if(adminData && adminEngaged == true){			
			let requestBody = {
				"method":"POST",
				"body":JSON.stringify({"userId":adminData.adminId}),
				"headers":{"Content-Type":"application/json"}
			}
			
			let req = await fetch("/get-admin-plattform-income-data",requestBody)
			let res = await req.json()
			let status = res.status
			if(status === "success"){
				output = res.data
			}
		}
	}catch(error){
		console.log(error)
	}
	return output
}

async function getAllDisbursals(){
	let output = null
	try{
		if(adminData && adminEngaged == true){			
			let requestBody = {
				"method":"POST",
				"body":JSON.stringify({"userId":adminData.adminId}),
				"headers":{"Content-Type":"application/json"}
			}
			
			let req = await fetch("/get-disburssals-master-data",requestBody)
			let res = await req.json()
			let status = res.status
			if(status === "success"){
				output = res.data
			}
		}
	}catch(error){
		console.log(error)
	}
	return output
}

function setPerfomanceConsoleDate(){
	_yearText.innerHTML = selectedTransactionDate.year
	_monthText.innerHTML = monthsArray[selectedTransactionDate.month]
}

let currentWithdrawalAmount = 0.0

async function withdrawFunds(){
	
	let checkServer = await CheckWithdrawalPermit()
	
	if(checkServer == false){
		
		let depositValue = 0.0
		let salesValue = 0.0
		let purchasesValue = 0.0
		let withdrawalsValue = 0.0
		if(adminEngaged == false && !adminData){

			openLoader("checking your data...")
				
			let user = await getFreshData()
			
			if(user){
				
				//deposits
				let deposits = await filterTransactionsByDate(user.deposits)
				deposits.forEach(async(deposit)=>{
					if(deposit.currency === user.preferredCurrency){					
						depositValue = depositValue + deposit.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
						depositValue = depositValue + conversion
					}
				})
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.currency === user.preferredCurrency){					
						salesValue = salesValue + sale.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
						salesValue = salesValue + conversion
					}
				})
				//purchases
				let purchases = await filterTransactionsByDate(user.purchases)
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				//Withdrawals
				let withdrawals = await filterTransactionsByDate(user.withdrawals)
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.internallyFunded == true){
						if(withdrawal.currency === user.preferredCurrency){					
							withdrawalsValue = withdrawalsValue + withdrawal.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
							withdrawalsValue = withdrawalsValue + conversion
						}
					}
				})
				
				let inputsValue = depositValue + salesValue
				let difference = inputsValue - purchasesValue - withdrawalsValue
				
				if(difference < 100){
					alert("You need a minimum of 100 ZMW to make a withdrawal")
					setTimeout(()=>{
						closeLoader()
					},400)
				}else{
					closeLoader()
					setTimeout(()=>{
						openWithdrawalInput(0)
					},1000)
				}
				
			}
			
		}else{
			
			let openingBalance = await getOpeningBalance()
			let plattformSales = await getPlattformIncome()
			let commissionsx = await getCommissionIncome()
			let withdrawalsx = await getWithdrawalsRecord()
			
			let commissionsValue = 0.0
			let withdrawalsValue = 0.0
			let salesValue = 0.0
			
			//deposits
			let deposits = await filterTransactionsByDate(user.deposits)
			deposits.forEach(async(deposit)=>{
				if(deposit.currency === user.preferredCurrency){					
					depositValue = depositValue + deposit.value
				}else{
					let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
					depositValue = depositValue + conversion
				}
			})
			//sales
			let commissions = await filterTransactionsByDate(commissionsx) 
			commissions.forEach(async(commission)=>{
				if(commission.currency === adminData.preferredCurrency){					
					commissionsValue = commissionsValue + commission.value
				}else{
					let conversion = await currencyConversion(user.preferredCurrency,commission.currency,commission.value)
					commissionsValue = commissionsValue + conversion
				}
			})
			//purchases
			let withdrawals = await filterTransactionsByDate(withdrawalsx)
			withdrawals.forEach(async(withdrawal)=>{
				if(purchase.currency === adminData.preferredCurrency){					
					withdrawalsValue = withdrawalsValue + withdrawal.value
				}else{
					let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
					withdrawalsValue = withdrawalsValue + conversion
				}
			})
			
			let sales = await filterTransactionsByDate(plattformSales) 
			sales.forEach(async(sale)=>{
				if(sale.currency === user.preferredCurrency){					
					salesValue = salesValue + sale.value
				}else{
					let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
					salesValue = salesValue + conversion
				}
			})
			
			let inputsValue = commissionsValue + salesValue + openingBalance
			let difference = inputsValue - withdrawals 
			
			if(difference < 100){
				alert("You need a minimum of 100 ZMW to make a withdrawal")
				setTimeout(()=>{
					closeLoader()
				},400)
			}else{
				closeLoader()
				setTimeout(()=>{
					openWithdrawalInput(0)
				},1000)
			}
		}
	
	}else{
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{			
			closeLoader()
		},400)
	}
	
}

let withdrawalBody;

async function launchWithdrawal(){
	if(changeUserPriceEngaged == false){
		cashMovementEngaged = true
		if(withdrawalAmountValue.value === "" || withdrawalAmountValue.value == null){
			alert("Withdrawal amount cannot be empty")
		}else{
			closeWithdrawalInput()
			setTimeout(async()=>{
				openLoader("Processing your withdrawal")
				
				let serverTime = await getServerTime()
				
				let userId;
				let pfcx;
				let rcvr = "System"
				if(adminData && adminEngaged == true){				
					userId = adminData.adminId
					pfcx = adminData.preferredCurrency
				}else{
					userId = userData.userId
					rcvr = userId
					pfcx = userData.preferredCurrency
				}
				
				let deduction = withdrawalAmountValue.value * 0.15
				
				let transaction = {
					"id":generateWithdrawalId(),
					"date":serverTime,
					"userId":null,
					"description": `Timveka - Income - Disbursal (${userId})`,
					"value":withdrawalAmountValue.value - deduction,
					"currency":pfcx,
					"recieverId":rcvr,
					"adjustments":[],
					"confirmed":false,
					"started":false,
					"failed":false,
					"type": 1
				}
				transaction.adjustments.push({
					"name":"Cash Transfer - Service Charge",
					"value": transaction.value * 0.15,
					"currency":userData.preferredCurrency,
					"description":"15% service charge for cash transfer"
				})
				withdrawalBody = {
					"userId":userId,
					"transaction":transaction
				}
				
				currentTransaction = transaction
				
				closeWithdrawalInput()
				
				setTimeout(()=>{
					openPaymentWindow(1)
				},1000)
				
			},1000)
		}
		
	}else{
		if(withdrawalAmountValue.value === "" || withdrawalAmountValue.value == null){
			alert("Price Input cannot be empty")
		}else{
			closeWithdrawalInput()
			setTimeout(()=>{				
				userData.customBeatPrice = withdrawalAmountValue.value
				openLoader()
				let status = await updateUserData(userData)
				if(status == true){
					alert("Custom Production Price has been changed successfully")
					setTimeout(()=>{
						closeLoader()						
					},400)
				}else{
					alert("Something went wrong. Please try again later")
					setTimeout(()=>{
						closeLoader()						
					},400)
				}
			},400)
		}
	}
}

async function refreshReportPanel(){
	
	const serverTime = await getServerTime()
	
	if(adminEngaged == false && !adminData){
		let depositValue = 0.0
		let annualSalesValue = 0.0
		let monthlySalesValue = 0.0
		if(userData.accountType === "Producer"){

			openLoader("checking your data...")
					
			let user = await getUserData(userData.userId)
			
			if(user){
				
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == serverTime.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == serverTime.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
				})
				prodAnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				prodMonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				
				closeLoader()
			}
		}else{
			openLoader("checking your data...")
					
			let user = await getUserData(userData.userId)
			let openingBalance = user.openingBalance
			let depositValue = 0.0
			let withdrawalsValue = 0.0
			let purchasesValue = 0.0
			let annualSalesValue = 0.0
			let monthlySalesValue = 0.0
			if(user){
				
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == serverTime.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == serverTime.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
				})
				let deposits = user.deposits 
				deposits.forEach(async(deposit)=>{
					if(deposit.month == serverTime.month && deposit.date == serverTime.year){
						if(deposit.currency === deposituser.preferredCurrency){					
							depositValue = depositValue + deposit.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
							depositValue = depositValue + conversion
						}
					}
				})
				//purchases
				let purchases = await filterTransactionsByDate(user.purchases)
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				//Withdrawals
				let withdrawals = await filterTransactionsByDate(user.withdrawals)
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.internallyFunded == true){
						if(withdrawal.currency === user.preferredCurrency){					
							withdrawalsValue = withdrawalsValue + withdrawal.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
							withdrawalsValue = withdrawalsValue + conversion
						}
					}
				})
				
				let inputsValue = depositValue + monthlySalesValue + user.openingBalance
				let difference = inputsValue - purchasesValue - withdrawalsValue
				
				mtdsp_availFunds.innerHTML = `${difference} ${user.preferredCurrency}`
				mtdsp_availFundsValue.innerHTML = `${difference} ${user.preferredCurrency}`
				mtdsp_AnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				mtdsp_MonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				
				closeLoader()
			}
		}
	}else{
		
	}
}

async function loadReportConsole(){
	openLoader("Preparing your data...")
	
	let currentDate = null
	
	currentDate = await getServerTime()
	
	if(adminEngaged == false && !adminData){
		if(userData){
			if(userData.accountType === "Artist"){				
				let user = await getUserData(userData.userId)
				let totalSalesValue = 0.0
				let annualSalesValue = 0.0
				let monthlySalesValue = 0.0
				let depositValue = 0.0
				let withdrawalsValue = 0.0
				let purchasesValue = 0.0
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == currentDate.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == currentDate.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
					if(sale.currency === user.preferredCurrency){					
						totalSalesValue = totalSalesValue + sale.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
						totalSalesValue = totalSalesValue + conversion
					}
				})
				let withdrawals = user.withdrawals 
				let deposits = user.deposits
				let purchases = user.purchases
				
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.currency === user.preferredCurrency){					
						withdrawalsValue = withdrawalsValue + withdrawal.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
						withdrawalsValue = withdrawalsValue + conversion
					}
				})
				
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				
				deposits.forEach(async(deposit)=>{
					if(deposit.currency === user.preferredCurrency){					
						depositValue = depositValue + deposit.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
						depositValue = depositValue + conversion
					}
				})
				
				let inputsValue = depositValue + totalSalesValue
				let outputsValue = purchasesValue + withdrawalsValue
				let difference = inputsValue - outputsValue
				
				clientAnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				clientMonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				clientFundsAvailable = `${difference} ${user.preferredCurrency}`
				
			}else if(userData.accountType === "Producer"){
				let user = await getUserData(userData.userId)
				let totalSalesValue = 0.0
				let annualSalesValue = 0.0
				let monthlySalesValue = 0.0
				let depositValue = 0.0
				let withdrawalsValue = 0.0
				let purchasesValue = 0.0
				
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == currentDate.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == currentDate.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
					if(sale.currency === user.preferredCurrency){					
						totalSalesValue = totalSalesValue + sale.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
						totalSalesValue = totalSalesValue + conversion
					}
				})
				
				let withdrawals = user.withdrawals 
				let deposits = user.deposits
				let purchases = user.purchases
				
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.currency === user.preferredCurrency){					
						withdrawalsValue = withdrawalsValue + withdrawal.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
						withdrawalsValue = withdrawalsValue + conversion
					}
				})
				
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				
				deposits.forEach(async(deposit)=>{
					if(deposit.currency === user.preferredCurrency){					
						depositValue = depositValue + deposit.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
						depositValue = depositValue + conversion
					}
				})
				
				let inputsValue = depositValue + totalSalesValue
				let outputsValue = purchasesValue + withdrawalsValue
				let difference = inputsValue - outputsValue
				
				prodAnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				prodMonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				prodFundsAvailable = `${difference} ${user.preferredCurrency}`
			}else{
				clientReportPanel.style.display = "none"
			}
		}
	}
	setTimeout(()=>{		
		closeLoader()
	},400)
}

async function loadPerformanceConsole(){
	openLoader("Preparing your data...")
	
	let currentDate = null
	
	currentDate = await getServerTime()
	
	selectedTransactionDate.date = currentDate.date
	selectedTransactionDate.month = currentDate.month 
	selectedTransactionDate.year = currentDate.year
	
	setPerfomanceConsoleDate()
	
	if(adminEngaged == false && !adminData){
		if(userData){
			
			
			if(userData.accountType === "Artist"){		
			
				mtdsp_client_options.style.display = "block"
				mtdsp_prod_options.style.display = "none"
				mtdsp_admin_options.style.display = "none"
				
				let user = await getUserData(userData.userId)
				let openingBalance = user.openingBalance
				let annualSalesValue = 0.0
				let monthlySalesValue = 0.0
				let totalSalesValue = 0.0
				let depositValue = 0.0
				let withdrawalsValue = 0.0
				let purchasesValue = 0.0
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == currentDate.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == currentDate.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
					if(sale.currency === user.preferredCurrency){					
						totalSalesValue = totalSalesValue + sale.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
						totalSalesValue = totalSalesValue + conversion
					}
				})
				mtdsp_AnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				mtdsp_MonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				
				let totalFundsValue = 0.0 
				
				let outFlows = []
				
				let withdrawals = user.withdrawals 
				let deposits = user.deposits
				let purchases = user.purchases
				
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.currency === user.preferredCurrency){					
						withdrawalsValue = withdrawalsValue + withdrawal.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
						withdrawalsValue = withdrawalsValue + conversion
					}
				})
				
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				
				deposits.forEach(async(deposit)=>{
					if(deposit.currency === user.preferredCurrency){					
						depositValue = depositValue + deposit.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
						depositValue = depositValue + conversion
					}
				})
				
				let inputsValue = depositValue + totalSalesValue
				let outputsValue = purchasesValue + withdrawalsValue
				let difference = inputsValue - outputsValue
				
				mtdsp_availFunds.innerHTML = `${difference} ${user.preferredCurrency}`
				mtdsp_availFundsValue.innerHTML = `${difference} ${user.preferredCurrency}`
				
				mtdspClientOptOneBtn.click()
			}
			else if(userData.accountType === "Producer"){
				mtdsp_client_options.style.display = "none"
				mtdsp_prod_options.style.display = "block"
				mtdsp_admin_options.style.display = "none"
				let user = await getUserData(userData.userId)
				let openingBalance = user.openingBalance
				let annualSalesValue = 0.0
				let monthlySalesValue = 0.0
				let totalSalesValue = 0.0
				let depositValue = 0.0
				let withdrawalsValue = 0.0
				let purchasesValue = 0.0
				//sales
				let sales = await filterTransactionsByDate(user.sales) 
				sales.forEach(async(sale)=>{
					if(sale.year == currentDate.year){						
						if(sale.currency === user.preferredCurrency){					
							annualSalesValue = annualSalesValue + sale.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
							annualSalesValue = annualSalesValue + conversion
						}
						if(sale.month == currentDate.month){
							if(sale.currency === user.preferredCurrency){					
								monthlySalesValue = monthlySalesValue + sale.value
							}else{
								let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
								monthlySalesValue = monthlySalesValue + conversion
							}
						}
					}
					if(sale.currency === user.preferredCurrency){					
						totalSalesValue = totalSalesValue + sale.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,sale.currency,sale.value)
						totalSalesValue = totalSalesValue + conversion
					}
				})
				mtdsp_AnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
				mtdsp_MonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
				
				let totalFundsValue = 0.0 
				
				let outFlows = []
				
				let withdrawals = user.withdrawals 
				let deposits = user.deposits
				let purchases = user.purchases
				
				withdrawals.forEach(async(withdrawal)=>{
					if(withdrawal.currency === user.preferredCurrency){					
						withdrawalsValue = withdrawalsValue + withdrawal.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,withdrawal.currency,withdrawal.value)
						withdrawalsValue = withdrawalsValue + conversion
					}
				})
				
				purchases.forEach(async(purchase)=>{
					if(purchase.internallyFunded == true){
						if(purchase.currency === user.preferredCurrency){					
							purchasesValue = purchasesValue + purchase.value
						}else{
							let conversion = await currencyConversion(user.preferredCurrency,purchase.currency,purchase.value)
							purchasesValue = purchasesValue + conversion
						}
					}
				})
				
				deposits.forEach(async(deposit)=>{
					if(deposit.currency === user.preferredCurrency){					
						depositValue = depositValue + deposit.value
					}else{
						let conversion = await currencyConversion(user.preferredCurrency,deposit.currency,deposit.value)
						depositValue = depositValue + conversion
					}
				})
				
				let inputsValue = depositValue + totalSalesValue
				let outputsValue = purchasesValue + withdrawalsValue
				let difference = inputsValue - outputsValue
				
				mtdsp_availFunds.innerHTML = `${difference} ${user.preferredCurrency}`
				mtdsp_availFundsValue.innerHTML = `${difference} ${user.preferredCurrency}`
				
				mtdspProdOptOneBtn.click()
				
			}else{
				//Empty
			}
		}
	}
	else{
		
		mtdsp_client_options.style.display = "none"
		mtdsp_prod_options.style.display = "none"
		mtdsp_admin_options.style.display = "block"
		
		let annualSalesValue = 0.0
		let monthlySalesValue = 0.0
		let totalSalesValue = 0.0
		let withdrawalsValue = 0.0
		
		let plattformIncome = await getPlattformIncome()
		let saleCommissions = await getCommissionIncome()
		
		let process_array = []
		
		plattformIncome.forEach((transaction)=>{
			sales.push(transaction)
		})
		saleCommissions.forEach((transaction)=>{
			sales.push(transaction)
		})
		
		
		//sales
		let sales = await filterTransactionsByDate(process_array) 
		sales.forEach(async(sale)=>{
			if(sale.year == currentDate.year){						
				if(sale.currency === adminData.preferredCurrency){					
					annualSalesValue = annualSalesValue + sale.value
				}else{
					let conversion = await currencyConversion(adminData.preferredCurrency,sale.currency,sale.value)
					annualSalesValue = annualSalesValue + conversion
				}
				if(sale.month == currentDate.month){
					if(sale.currency === adminData.preferredCurrency){					
						monthlySalesValue = monthlySalesValue + sale.value
					}else{
						let conversion = await currencyConversion(adminData.preferredCurrency,sale.currency,sale.value)
						monthlySalesValue = monthlySalesValue + conversion
					}
				}
			}
			if(sale.currency === adminData.preferredCurrency){					
				totalSalesValue = totalSalesValue + sale.value
			}else{
				let conversion = await currencyConversion(adminData.preferredCurrency,sale.currency,sale.value)
				totalSalesValue = totalSalesValue + conversion
			}
		})
		mtdsp_AnnualRevenue.innerHTML = `${annualSalesValue} ${user.preferredCurrency}`
		mtdsp_MonthlyRevenue.innerHTML = `${monthlySalesValue} ${user.preferredCurrency}`
		
		withdrawals.forEach(async(withdrawal)=>{
			if(withdrawal.currency === adminData.preferredCurrency){					
				withdrawalsValue = withdrawalsValue + withdrawal.value
			}else{
				let conversion = await currencyConversion(adminData.preferredCurrency,withdrawal.currency,withdrawal.value)
				withdrawalsValue = withdrawalsValue + conversion
			}
		})
		
		let inputsValue = totalSalesValue
		let outputsValue = withdrawalsValue
		let difference = inputsValue - outputsValue
		
		mtdsp_availFunds.innerHTML = `${difference} ${adminData.preferredCurrency}`
		mtdsp_availFundsValue.innerHTML = `${difference} ${adminData.preferredCurrency}`
			
		mtdspAdminOptOneBtn.click()
		
	}
	setTimeout(()=>{		
		closeLoader()
	},400)
}

async function prepareEventViewer(){
	try{
		
		let event = selectedEvent 
		
		await loadEventVideo(videoPlayer,event.id)
		
		eventNameText.innerHTML = event.name
		eventDescriptionText.innerHTMP = event.description 
		eventTicketPrice.innerHTML = `0.0 ${event.currency}`
		eventLocationText.innerHTML = event.location
		
	}catch(error){
		console.log(error)
	}
}

function checkUploadForm(){
	
	let output = false
	
	if(beatUploadMode == true){		
		let fields = [
			beatnameInput,
			genreInput,
			descriptionInput,
			prodNameInputx,
			coProdNameInput,
			beatPriceInput
		]
		
		let filled = 0 
		let correctFields = 0
		
		for(var i=0; i<fields.length; i++){
			let field = fields[i]
			let input = field.value 
			if(field != coProdNameInput){
				if(input != null && input != ""){
					filled = filled+1
				}
			}else{
				filled = filled+1
			}
			console.log(field,filled)
		}
		
		if(fields.length == filled){		
			
			console.log("fields filled")
			for(var i=0; i<fields.length; i++){
				let field = fields[i]
				
				let input = field.value
				
				if(field == beatnameInput){
					let regex = new RegExp("[A-Za-z0-9_/#*-]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Instrumental name can only contain letters, numbers and these special characters: _-/#*")
					}			
				}
				if(field == genreInput){
					let regex = new RegExp("[A-Za-z0-9]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Genre input can only contain letters and numbers")
					}			
				}
				if(field == descriptionInput){
					let regex = new RegExp("[A-Za-z]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Description input can only contain letters and numbers")
					}
					
				}
				if(field == prodNameInputx){
					let regex = new RegExp("[A-Za-z0-9_/#*-]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Producer name can only contain letters, numbers and these special characters: _-/#*")
					}
				}
				if(field == coProdNameInput){
					if(coProdNameInput.value != null && coProdNameInput.value != ""){				
						let regex = new RegExp("[A-Za-z0-9_/#*-]")
						let test = regex.test(input)
						if(test == true){
							correctFields = correctFields+1
						}else{
							alert("Co Producer name can only contain letters, numbers and these special characters: _-/#*")
						}			
					}else{
						correctFields = correctFields+1
					}
				}
				if(field == beatPriceInput){
					let regex = new RegExp("[0-9][.]{0,1}")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Invalid price input")
					}
				}
				console.log(field,correctFields)
			}
		
			if(correctFields == fields.length){
				console.log("step last")
				if(selectedVibes.length > 0 && selectedInstruments.length > 0){					
					//check instrumental inputs 
					if(!untaggedFile.files[0]){
						alert("Please select untagged instrumental file")
					}else{
						if(!taggedFile.files[0]){
							alert("Please select untagged instrumental file")						
						}else{
							if(selectedArtworkInput.files[0]){								
								output = true
							}else{
								alert("Please select artwork")
							}
						}
					}
				}else{
					alert("Please select vibes and instruments which best describe the feel of your track")
				}
			}
		}
	}
	else{
		let fields = [
			beatnameInput,
			genreInput,
			descriptionInput,
			prodNameInputx
		]
		
		let filled = 0
		let correctFields = 0 
		
		for(var i=0; i<fields.length; i++){
			let field = fields[i]
			let input = field.value 
			if(input != "" && input != null){				
				filled = filled+1
			}
		}
		if(filled == fields.length){
			
			
			fields.forEach((field)=>{
				let input = field.value
				if(field == beatnameInput){
					let regex = new RegExp("[A-Za-z0-9_/#*-]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Track name can only contain letters, numbers and these special characters: _-/#*")
					}	
				}
				if(field == genreInput){
					let regex = new RegExp("[A-Za-z0-9]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Genre input can only contain letters and numbers")
					}	
				}
				if(field == descriptionInput){
					let regex = new RegExp("[A-Za-z]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Description input can only contain letters and numbers")
					}
				}
				if(field == prodNameInputx){
					let regex = new RegExp("[A-Za-z0-9_/#*-]")
					let test = regex.test(input)
					if(test == true){
						correctFields = correctFields+1
					}else{
						alert("Artist name can only contain letters, numbers and these special characters: _-/#*")
					}
				}
			})
			
			if(correctFields == fields.length){
				if(selectedVibes.length > 0 && selectedInstruments.length > 0){
					if(!taggedFile.files[0]){
						alert("Please select the track to upload")
					}else{
						output = true
					}
				}else{
					alert("Please select the vibes and instruments which best describe the feel of your track")
				}
			}
			
		}else{
			alert("Please fill all fields with the relevant information.")
		}
		
	}
	
	return output
}

async function launchAddFunds(){
	openWithdrawalInput(2)
}


loginInit.addEventListener("click",loginUser)

shoppingCartBtn.addEventListener("mouseup", ()=>{
	shoppingCartHolder.style.background = "white"
	shoppingCartBtn.src = "Images/cart_logo_inactive.png"
})

shoppingCartBtn.addEventListener("mousedown", ()=>{
	shoppingCartHolder.style.background = "#b88b45"
	shoppingCartBtn.src = "Images/cart_logo_active.png"
})

shoppingCartBtn.addEventListener("click", ()=>{
	setTimeout(()=>{
		loadShoppingCartData()
		swapPages(8)
	},300)
})

previousPage.addEventListener("click",()=>{
	swapPages(lastIndex)
})
previousPageTwo.addEventListener("click",()=>{
	swapPages(lastIndex)
})
previousPageThree.addEventListener("click",()=>{
	swapPages(lastIndex)
})
previousPageFour.addEventListener("click",()=>{
	swapPages(lastIndex)
})
previousPageFive.addEventListener("click",()=>{
	swapPages(lastIndex)
})
previousPageSix.addEventListener("click",()=>{
	if(pxx){
		xx = pxx
		pxx = null
	}
	swapPages(lastIndex)
})
previousPageSeven.addEventListener("click",()=>{
	xx = pxx
	orderBeatMode = false
	swapPages(lastIndex)
})
previousPageEight.addEventListener("click",()=>{
	swapPages(lastIndex)
})

evtPrevPageOne.addEventListener("click",()=>{
	if(userData.accountType === "Producer"){
		swapPages(1)
	}else{
		swapPages(3)
	}
})
evtPrevPageTwo.addEventListener("click",()=>{
	changeEvtPage(0)
})
evtPrevPageThree.addEventListener("click",()=>{
	changeEvtPage(1)
})



pSwitch.addEventListener("click",()=>{
	if(producerSignUp == false){
		producerSignUp = true
		if(artistSignUp == true){
			artistSignUp = false
			customBeatTransSection.style.display = "block"
			setTimeout(()=>{			
				zIndicator.style["color"] = "grey"
				setTimeout(()=>{
					zSwitch.style["background"] = "grey"
					setTimeout(()=>{		
						zActuator.style["margin-left"] = "0px"
					},100)
				},100)
			},30)
		}
		prodNameInput.style.display = "block"
		setTimeout(()=>{			
			pIndicator.style["color"] = "#b88b45"
			setTimeout(()=>{
				pSwitch.style["background"] = "#b88b45"
				setTimeout(()=>{		
					pActuator.style["margin-left"] = "30px"
				},100)
			},100)
		},30)
	}else{
		producerSignUp = false
		customBeatTransSection.style.display = "none"
		prodNameInput.style.display = "none"
		setTimeout(()=>{			
			pIndicator.style["color"] = "grey"
			setTimeout(()=>{
				pSwitch.style["background"] = "grey"
				setTimeout(()=>{		
					pActuator.style["margin-left"] = "0px"
				},100)
			},100)
		},30)
	}
})

zSwitch.addEventListener("click",()=>{
	if(artistSignUp == false){
		artistSignUp = true
		if(producerSignUp == true){
			producerSignUp = false
			prodNameInput.style.display = "none"
			customBeatTransSection.style.display = "none"
			setTimeout(()=>{			
				pIndicator.style["color"] = "grey"
				setTimeout(()=>{
					pSwitch.style["background"] = "grey"
					setTimeout(()=>{		
						pActuator.style["margin-left"] = "0px"
					},100)
				},100)
			},30)
		}
		setTimeout(()=>{			
			zIndicator.style["color"] = "#b88b45"
			setTimeout(()=>{
				zSwitch.style["background"] = "#b88b45"
				setTimeout(()=>{		
					zActuator.style["margin-left"] = "30px"
				},100)
			},100)
		},30)
	}else{
		artistSignUp = false
		setTimeout(()=>{			
			zIndicator.style["color"] = "grey"
			setTimeout(()=>{
				zSwitch.style["background"] = "grey"
				setTimeout(()=>{		
					zActuator.style["margin-left"] = "0px"
				},100)
			},100)
		},30)
	}
})

tsSwitch.addEventListener("click",()=>{
	let eligibilityCheck = evaluateTicketSearchEligibility()
	if(eligibilityCheck == true){
		if(confirmModeActive == false){
			confirmModeActive = true
			setTimeout(()=>{			
				tsIndicator.style["color"] = "#b88b45"
				setTimeout(()=>{
					tsSwitch.style["background"] = "#b88b45"
					setTimeout(()=>{		
						tsActuator.style["margin-left"] = "30px"
					},100)
				},100)
			},30)
		}else{
			confirmModeActive = false
			setTimeout(()=>{			
				tsIndicator.style["color"] = "grey"
				setTimeout(()=>{
					tsSwitch.style["background"] = "grey"
					setTimeout(()=>{		
						tsActuator.style["margin-left"] = "0px"
					},100)
				},100)
			},30)
		}
	}
})

agreeSwitch.addEventListener("click",()=>{
	if(tcAgreed == false){
		tcAgreed = true
		setTimeout(()=>{			
			agreeIndicator.style["color"] = "#b88b45"
			setTimeout(()=>{
				agreeSwitch.style["background"] = "#b88b45"
				setTimeout(()=>{		
					agreeActuator.style["margin-left"] = "30px"
				},100)
			},100)
		},30)
	}else{
		tcAgreed = false
		setTimeout(()=>{			
			agreeIndicator.style["color"] = "grey"
			setTimeout(()=>{
				agreeSwitch.style["background"] = "grey"
				setTimeout(()=>{		
					agreeActuator.style["margin-left"] = "0px"
				},100)
			},100)
		},30)
	}
})

freeBeatSwitch.addEventListener("click",()=>{
	if(freeBeatUpload == false){
		freeBeatUpload = true
		actualPriceSection.style.display = "none"
		untaggedInputSection.style.display = "none"
		taggedHeader.innerHTML = "Select Free Beat MP3"
		setTimeout(()=>{			
			freeBeatIndicator.style["color"] = "#b88b45"
			setTimeout(()=>{
				freeBeatSwitch.style["background"] = "#b88b45"
				setTimeout(()=>{		
					freeBeatActuator.style["margin-left"] = "30px"
				},100)
			},100)
		},30)
	}else{
		freeBeatUpload = false
		actualPriceSection.style.display = "none"
		untaggedInputSection.style.display = "none"
		taggedHeader.innerHTML = "Select Tagged Instrumental"
		setTimeout(()=>{			
			freeBeatIndicator.style["color"] = "grey"
			setTimeout(()=>{
				freeBeatSwitch.style["background"] = "grey"
				setTimeout(()=>{		
					freeBeatActuator.style["margin-left"] = "0px"
				},100)
			},100)
		},30)
	}
})

addStemsSwitch.addEventListener("click",()=>{
	if(addStemsToOrder == false){
		addStemsToOrder = true
		setTimeout(()=>{			
			addStemsIndicator.style["color"] = "#b88b45"
			setTimeout(()=>{
				addStemsSwitch.style["background"] = "#b88b45"
				setTimeout(()=>{		
					addStemsActuator.style["margin-left"] = "30px"
				},100)
			},100)
		},30)
	}else{
		addStemsToOrder = false
		setTimeout(()=>{			
			addStemsIndicator.style["color"] = "grey"
			setTimeout(()=>{
				addStemsSwitch.style["background"] = "grey"
				setTimeout(()=>{		
					addStemsActuator.style["margin-left"] = "0px"
				},100)
			},100)
		},30)
	}
})

processDoneBtn.addEventListener("click", ()=>{
	closeProcessCompleteWindow()
})

closeBtn.addEventListener("click",()=>{
	
	if(adShown == true && ignoreAdTrackers == false){		
		
		ignoreAdTrackers = true
		adMobSection.style.display = "none"
		admobCountSection.style.display = "none"
		adMobSecondCount.style.display = "none"
		setTimeout(()=>{		
			dialogBackgroundHandler(false)
			setTimeout(()=>{
				if(proceedToProducerPack == false){
					if(!contentId){						
						openLoader()
					}
				}else{
					if(adPosition == 1){						
						generateProducerPaymentRequest()
					}else{
						generateArtistPaymentRequest()
					}
					setTimeout(()=>{						
						openPaymentWindow(1)
					},120)
				}
				loadMainPlaylist(true,1)

			},1000)
		},30)
		
	}else{
		if(currencyWindowOpen == true){
			closeCurrencySelector()
		}
		if(vibeSelectorActive == true){
			closeVibeSelector()
		}
		if(alertActive == true){	
			if(ignoreAdTrackers == false){
				closeAlertWindow()
			}
		}else{
			closeDateSelector()
			closeLoader()
			closePaymentWindow()
			dialogBackgroundHandler(false)
		}
	}
	
})

closeBtnTwo.addEventListener("click",()=>{
	if(paymentWindowActive == true){
		if(termsAndConditionsActive == true){
			closeTermsConditions()
		}else{	
			if(paymentDetailsActive == true && signUpMode == false){
				paymentSelectorSection.style.display = "block"
				paymentDetailsSection.style.display = "none"
				paymentDetailsActive = false
				paymentSelectorActive = true
			}else{			
				closePaymentWindow()
			}
		}
	}else{
		
		if(credActive == true){
			closeCredentialsWindow()
			return
		}			
		if(loginActive == true){
			closeLoginWindow()
			return
		}
		if(aboutUsActive == true){
			closeAboutSection()
			return
		}				
		if(beatUploadActive == true){
			closeUploadWindow()
			return 
		}
		if(processCompleteActive == true){
			closeProcessCompleteWindow()
			return
		}
		if(musicMarketingActive == true){
			closeMusicMarketing()
			return
		}	
		if(performanceConsoleActive == true){
			closePerformanceConsole()
			return
		}	
	}
})

let adPosition = 1

nextAdBtn.addEventListener("click",()=>{
	
	console.log(xr)
	adPosition = adPosition+1
	if(adPosition == 2){
		xr.src = "Images/artist-ad.png"
		console.log(window.innerWidth)
		if(window.innerWidth <= 1000){
			xr.src = "Images/artist-ad-2.png"			
		}
		
	}
	if(adPosition == 3){
		xr.src = "Images/events-ad-one.png"
		console.log(window.innerWidth)
		if(window.innerWidth <= 1000){
			xr.src = "Images/events-ad-two.png"			
		}
		closeBtn.style.display = "block"
		nextAdBtn.style.display = "none"
		getItNowBtn.innerHTML = "View Events"
	}
})

closeAlert.addEventListener("click",()=>{
	closeAlertWindow()
})
noBtn.addEventListener("click",closePrompt)
menuBtn.addEventListener("mouseup", ()=>{
	menuBtn.src = "Images/menuinactive.png"
})
menuBtn.addEventListener("mousedown", ()=>{
	menuBtn.src = "Images/menuactive.png"
})
prodMenuBtn.addEventListener("mouseup", ()=>{
	menuBtn.src = "Images/menuinactive.png"
})
prodMenuBtn.addEventListener("mousedown", ()=>{
	menuBtn.src = "Images/menuactive.png"
})
menuBtn.addEventListener("click",()=>{
	if(mainMenuOpen == true){
		closeMainMenu()
	}else{
		openMainMenu()
		setTimeout(()=>{			
			if(userData){
				showUserMenu()
			}else{
				showNonUserMenu()
			}
		},300)
	}
})
findMyTicket.addEventListener("click",()=>{
	swapPages(10)
	setTimeout(()=>{closeMainMenu()},1000)
})
findMyTicket2.addEventListener("click",()=>{
	swapPages(10)
	setTimeout(()=>{closeMainMenu()},1000)
})
prodMenuBtn.addEventListener("click",()=>{
	if(mainMenuOpen == true){
		closeMainMenu()
	}else{
		openMainMenu()
		setTimeout(()=>{			
			showProfileMenu()
		},300)
	}
})

clientMenuBtn.addEventListener("click",()=>{
	if(mainMenuOpen == true){
		closeMainMenu()
	}else{
		openMainMenu()
		setTimeout(()=>{
			showProfileMenu()
		},300)
	}
})

//Non User Menu Events 

homeBtnOne.addEventListener("click",()=>{
	swapPages(0)
	setTimeout(()=>{
		closeMainMenu()
	},100)
})
signUpOne.addEventListener("click",()=>{
	selectedCountry = null
	selectedCurrency = null
	signUpMode = true
	openPaymentWindow(2)
	setTimeout(()=>{		
		paymentSelectorSection.style.display = "none"
		paymentDetailsSection.style.display = "block"
		//set values 
		setTimeout(()=>{		
			paymentSelectorSection.style.opacity = "0"
			paymentDetailsSection.style.opacity = "1"
			setTimeout(()=>{
				closeMainMenu()
			},100)
		},10)
	},300)
})
loginOne.addEventListener("click",()=>{
	openLoginWindow()
	setTimeout(()=>{
		closeMainMenu()
	},100)
})
aboutUsOne.addEventListener("click",()=>{
	openAboutSection()
	setTimeout(()=>{
		closeMainMenu()
	},100)
})

//User Menu Events
homeBtnTwo.addEventListener("click",()=>{
	swapPages(0)
	setTimeout(()=>{
		closeMainMenu()
	},100)
})
logOutBtn.addEventListener("click",()=>{
	
	userData = null 
	setTimeout(()=>{
		alert("You have been logged out")
		setTimeout(()=>{
			closeMainMenu()
		},100)
	},30)
	
})
profileBtn.addEventListener("click",()=>{
	if(userData.accountType === "User" || userData.accountType === "Artist"){		
		swapPages(3)
		loadClientProfile(userData)
	}else{
		swapPages(1)
		loadProducerProfile(userData)
	}
	setTimeout(()=>{
		closeMainMenu()
	},100)
})
aboutUsTwo.addEventListener("click",()=>{
	openAboutSection()
	setTimeout(()=>{
		closeMainMenu()
	},100)
})

mtnBtn.addEventListener("click",()=>{
	selectedPaymentMethod = 2
	walletInputSection.style.display = "block"
	mtnHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(2)
	},70)
})
mtnHolder.addEventListener("click",()=>{
	selectedPaymentMethod = 2
	walletInputSection.style.display = "block"
	mtnHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(2)
	},70)
})
airtelBtn.addEventListener("click",()=>{
	selectedPaymentMethod = 1
	walletInputSection.style.display = "block"
	airtelHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(1)
	},70)
})
airtelHolder.addEventListener("click",()=>{
	selectedPaymentMethod = 1
	walletInputSection.style.display = "block"
	airtelHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(1)
	},70)
})
atmBtn.addEventListener("click",()=>{
	selectedPaymentMethod = 0
	walletInputSection.style.display = "none"
	atmHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(0)
	},70)
})
atmHolder.addEventListener("click",()=>{
	selectedPaymentMethod = 0
	walletInputSection.style.display = "none"
	atmHolder.style.background = "#d2b384"
	setTimeout(()=>{		
		resetPaymentSelectors(0)
	},70)
})

countryBtnHolder.addEventListener("click",()=>{
	openCountrySelector()
})
countryBtn.addEventListener("click",()=>{
	openCountrySelector()
})
prefCurrencyDropDown.addEventListener("click",()=>{
	openCurrencySelector()
})
prefCurrencyText.addEventListener("click",()=>{
	openCurrencySelector()
})
tcBtn.addEventListener("click",()=>{
	openTermsConditions()
})
getItNowBtn.addEventListener("click",()=>{
	proceedToPay = true
	proceedToProducerPack = true
	closeBtn.click()
})

playerBuyNowBtn.addEventListener("click",()=>{
	generateSingleBeatOrder()
	openPaymentWindow(1)
})
			


//Window Events

window.addEventListener("load",()=>{
	setDefaults()
	runOpeningAnimation()
})

audioPlayer.addEventListener("timeupdate", (event)=>{
			
	if(playPauseBtn.src === "Images/pause.png"){
		playPauseBtn.src = "Images/play.png"
	}		
	seekbar.value = (audioPlayer.currentTime/audioPlayer.duration) * 100;
	var time_display = document.getElementById("timeDisplay");
	
	var durmin = Math.floor(audioPlayer.duration/60);
	var dursec = Math.floor(audioPlayer.duration - (durmin * 60));
	var curmin = Math.floor(audioPlayer.currentTime/60);
	var cursec = Math.floor(audioPlayer.currentTime - (curmin *60));
	
	if(cursec > 9){		
		playerTime.innerHTML = "0"+curmin + ":"+ cursec + "/" + "0" + durmin + ":"+ dursec;
	}else{
		playerTime.innerHTML = "0"+curmin + ":"+ "0"+cursec + "/" + "0" + durmin + ":"+ dursec;
	}
	
	if(Math.floor(audioPlayer.currentTime) == 30){
	
		update_plays()
	
	}
	
});

videoPlayer.addEventListener("timeupdate", () => {
	const currentTime = videoPlayer.currentTime();
	const duration = videoPlayer.duration();
	
	// Wait until valid duration metadata is loaded to avoid NaN
	if (!duration || Number.isNaN(duration)) return;
	
	if (playPauseBtn.src.endsWith("Images/pause.png")) {
		playPauseBtn.src = "Images/play.png";
	}
	
	seekbar.value = (currentTime / duration) * 100;
	
	const durmin = String(Math.floor(duration / 60)).padStart(2, "0");
	const dursec = String(Math.floor(duration % 60)).padStart(2, "0");
	const curmin = String(Math.floor(currentTime / 60)).padStart(2, "0");
	const cursec = String(Math.floor(currentTime % 60)).padStart(2, "0");
	
	playerTime.innerHTML = `${curmin}:${cursec}/${durmin}:${dursec}`;
	
	if (Math.floor(currentTime) === 30 && !playCounted) {
		playCounted = true;
		update_plays();
	}
});

playPauseBtn.addEventListener("click",()=>{
	if(eventPlayerMode == false){		
		if(audioPlayer.paused == true){
			if(audioPlayer.src != null){			
				playPauseBtn.src = "Images/pause.png"
				audioPlayer.play()
			}
		}else{
			playPauseBtn.src = "Images/play.png"
			audioPlayer.pause()
		}
	}else{
		if(videoPlayer.paused == true){
			if(videoPlayer.src != null){			
				playPauseBtn.src = "Images/pause.png"
				audioPlayer.play()
			}
		}else{
			playPauseBtn.src = "Images/play.png"
			videoPlayer.pause()
		}
	}
})
const seekControl = ()=>{
			
	var seekbarPercentage = seekbar.value/100;

	if(seekbarPercentage<0.99){
		
		audioPlayer.currentTime = seekbarPercentage * audioPlayer.duration
		
	}else{
		
		audioPlayer.pause();
		playPauseBtn.src = "Images/play.png";
		audioPlayer.currentTime = 0
		seekbar.value = 0
		
		
	}	
};
seekbar.addEventListener("change",()=>{	
	if(audioPlayer.paused == false){
		seekControl()
	}

})
/*Playlist Button Management*/

tplOne.addEventListener("click", ()=>{
	beatListActive = true
	trackListActive = false
	resetAudioPlayer()
	//set primary
	tplOne.style.background = "#b78b44"
	tplOneBtn.src = "Images/beats_active.png"
	tplOneText.style.color = "white"
	//reset others
	tplTwo.style.background = "none"
	tplTwoBtn.src = "Images/tracks_inactive.png"
	tplTwoText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,1)
		closeLoader()
	},300)
	
})
tplOneBtn.addEventListener("click", ()=>{
	beatListActive = true
	trackListActive = false
	resetAudioPlayer()
	//set primary
	tplOne.style.background = "#b78b44"
	tplOneBtn.src = "Images/beats_active.png"
	tplOneText.style.color = "white"
	//reset others
	tplTwo.style.background = "none"
	tplTwoBtn.src = "Images/tracks_inactive.png"
	tplTwoText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,1)
		closeLoader()
	},300)
})
tplOneText.addEventListener("click", ()=>{
	beatListActive = true
	trackListActive = false
	resetAudioPlayer()
	//set primary
	tplOne.style.background = "#b78b44"
	tplOneBtn.src = "Images/beats_active.png"
	tplOneText.style.color = "white"
	//reset others
	tplTwo.style.background = "none"
	tplTwoBtn.src = "Images/tracks_inactive.png"
	tplTwoText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,1)
		closeLoader()
	},300)
})
tplTwo.addEventListener("click", ()=>{
	beatListActive = false
	trackListActive = true
	resetAudioPlayer()
	//set primary
	tplTwo.style.background = "#b78b44"
	tplTwoBtn.src = "Images/tracks_active.png"
	tplTwoText.style.color = "white"
	//reset others
	tplOne.style.background = "none"
	tplOneBtn.src = "Images/beats_inactive.png"
	tplOneText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,2)
		closeLoader()
	},300)
})
tplTwoBtn.addEventListener("click", ()=>{
	beatListActive = false
	trackListActive = true
	resetAudioPlayer()
	//set primary
	tplTwo.style.background = "#b78b44"
	tplTwoBtn.src = "Images/tracks_active.png"
	tplTwoText.style.color = "white"
	//reset others
	tplOne.style.background = "none"
	tplOneBtn.src = "Images/beats_inactive.png"
	tplOneText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,2)
		closeLoader()
	},300)
})
tplTwoText.addEventListener("click", ()=>{
	beatListActive = false
	trackListActive = true
	resetAudioPlayer()
	//set primary
	tplTwo.style.background = "#b78b44"
	tplTwoBtn.src = "Images/tracks_active.png"
	tplTwoText.style.color = "white"
	//reset others
	tplOne.style.background = "none"
	tplOneBtn.src = "Images/beats_inactive.png"
	tplOneText.style.color = "#b78b44"
	openLoader()
	setTimeout(()=>{
		loadMainPlaylist(false,2)
		closeLoader()
	},300)
})
/*Client Button Management*/

clientOptOne.addEventListener("click",()=>{
	//set primary
	clientOptOne.style.background = "#b78b44"
	clientOptOneBtn.src = "Images/purchases_active.png"
	clientOptOneText.style.color = "white"
	//reset others
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	clientOptThree.style.background = "none"
	clientOptThreeBtn.src = "Images/tracks_inactive.png"
	clientOptThreeText.style.color = "#b78b44"
	swapClientPages(0)
})
clientOptOneBtn.addEventListener("click",()=>{
	//set primary
	clientOptOne.style.background = "#b78b44"
	clientOptOneBtn.src = "Images/purchases_active.png"
	clientOptOneText.style.color = "white"
	//reset others
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	clientOptThree.style.background = "none"
	clientOptThreeBtn.src = "Images/tracks_inactive.png"
	clientOptThreeText.style.color = "#b78b44"
	swapClientPages(0)
})
clientOptOneText.addEventListener("click",()=>{
	//set primary
	clientOptOne.style.background = "#b78b44"
	clientOptOneBtn.src = "Images/purchases_active.png"
	clientOptOneText.style.color = "white"
	//reset others
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	clientOptThree.style.background = "none"
	clientOptThreeBtn.src = "Images/tracks_inactive.png"
	clientOptThreeText.style.color = "#b78b44"
	swapClientPages(0)
})
clientOptTwo.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		//set primary
		clientOptTwo.style.background = "#b78b44"
		clientOptTwoBtn.src = "Images/events_active.png"
		clientOptTwoText.style.color = "white"
		//reset others
		clientOptOne.style.background = "none"
		clientOptOneBtn.src = "Images/purchases_inactive.png"
		clientOptOneText.style.color = "#b78b44"
		clientOptThree.style.background = "none"
		clientOptThreeBtn.src = "Images/tracks_inactive.png"
		clientOptThreeText.style.color = "#b78b44"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
clientOptTwoBtn.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		//set primary
		clientOptTwo.style.background = "#b78b44"
		clientOptTwoBtn.src = "Images/events_active.png"
		clientOptTwoText.style.color = "white"
		//reset others
		clientOptOne.style.background = "none"
		clientOptOneBtn.src = "Images/purchases_inactive.png"
		clientOptOneText.style.color = "#b78b44"
		clientOptThree.style.background = "none"
		clientOptThreeBtn.src = "Images/tracks_inactive.png"
		clientOptThreeText.style.color = "#b78b44"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
clientOptTwoText.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		//set primary
		clientOptTwo.style.background = "#b78b44"
		clientOptTwoBtn.src = "Images/events_active.png"
		clientOptTwoText.style.color = "white"
		//reset others
		clientOptOne.style.background = "none"
		clientOptOneBtn.src = "Images/purchases_inactive.png"
		clientOptOneText.style.color = "#b78b44"
		clientOptThree.style.background = "none"
		clientOptThreeBtn.src = "Images/tracks_inactive.png"
		clientOptThreeText.style.color = "#b78b44"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
clientOptThree.addEventListener("click",()=>{
	//set primary
	clientOptThree.style.background = "#b78b44"
	clientOptThreeBtn.src = "Images/tracks_active.png"
	clientOptThreeText.style.color = "white"
	//reset others
	clientOptOne.style.background = "none"
	clientOptOneBtn.src = "Images/purchases_inactive.png"
	clientOptOneText.style.color = "#b78b44"
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	swapClientPages(1)
})
clientOptThreeBtn.addEventListener("click",()=>{
	//set primary
	clientOptThree.style.background = "#b78b44"
	clientOptThreeBtn.src = "Images/tracks_active.png"
	clientOptThreeText.style.color = "white"
	//reset others
	clientOptOne.style.background = "none"
	clientOptOneBtn.src = "Images/purchases_inactive.png"
	clientOptOneText.style.color = "#b78b44"
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	swapClientPages(1)
})
clientOptThreeText.addEventListener("click",()=>{
	//set primary
	clientOptThree.style.background = "#b78b44"
	clientOptThreeBtn.src = "Images/tracks_active.png"
	clientOptThreeText.style.color = "white"
	//reset others
	clientOptOne.style.background = "none"
	clientOptOneBtn.src = "Images/purchases_inactive.png"
	clientOptOneText.style.color = "#b78b44"
	clientOptTwo.style.background = "none"
	clientOptTwoBtn.src = "Images/events_inactive.png"
	clientOptTwoText.style.color = "#b78b44"
	swapClientPages(1)
})


producerOptOne.addEventListener("click",()=>{
	prodBeatListActive = true
	prodTrackListActive = false
	producerOptOne.style.background = "#b78b44"
	producerOptOneBtn.src = "Images/catalogue_active.png"
	producerOptOneText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(2)
})
producerOptOneBtn.addEventListener("click",()=>{
	prodBeatListActive = true
	prodTrackListActive = false
	producerOptOne.style.background = "#b78b44"
	producerOptOneBtn.src = "Images/catalogue_active.png"
	producerOptOneText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(2)
})
producerOptOneText.addEventListener("click",()=>{
	prodBeatListActive = true
	prodTrackListActive = false
	producerOptOne.style.background = "#b78b44"
	producerOptOneBtn.src = "Images/catalogue_active.png"
	producerOptOneText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(2)
})
producerOptTwo.addEventListener("click",()=>{
	producerOptTwo.style.background = "#b78b44"
	producerOptTwoBtn.src = "Images/purchases_active.png"
	producerOptTwoText.style.color = "white"
	//reset others
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(0)
})
producerOptTwoBtn.addEventListener("click",()=>{
	producerOptTwo.style.background = "#b78b44"
	producerOptTwoBtn.src = "Images/purchases_active.png"
	producerOptTwoText.style.color = "white"
	//reset others
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(0)
})
producerOptTwoText.addEventListener("click",()=>{
	producerOptTwo.style.background = "#b78b44"
	producerOptTwoBtn.src = "Images/purchases_active.png"
	producerOptTwoText.style.color = "white"
	//reset others
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	producerOptFour.style.background = "none"
	producerOptFourBtn.src = "Images/tracks_inactive.png"
	producerOptFourText.style.color = "white"
	swapProducerPages(0)
})
producerOptThree.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		producerOptThree.style.background = "#b78b44"
		producerOptThreeBtn.src = "Images/events_active.png"
		producerOptThreeText.style.color = "white"
		//reset others
		producerOptTwo.style.background = "none"
		producerOptTwoBtn.src = "Images/purchases_inactive.png"
		producerOptTwoText.style.color = "white"
		producerOptOne.style.background = "none"
		producerOptOneBtn.src = "Images/catalogue_inactive.png"
		producerOptOneText.style.color = "white"
		producerOptFour.style.background = "none"
		producerOptFourBtn.src = "Images/tracks_inactive.png"
		producerOptFourText.style.color = "white"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
producerOptThreeBtn.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		producerOptThree.style.background = "#b78b44"
		producerOptThreeBtn.src = "Images/events_active.png"
		producerOptThreeText.style.color = "white"
		//reset others
		producerOptTwo.style.background = "none"
		producerOptTwoBtn.src = "Images/purchases_inactive.png"
		producerOptTwoText.style.color = "white"
		producerOptOne.style.background = "none"
		producerOptOneBtn.src = "Images/catalogue_inactive.png"
		producerOptOneText.style.color = "white"
		producerOptFour.style.background = "none"
		producerOptFourBtn.src = "Images/tracks_inactive.png"
		producerOptFourText.style.color = "white"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
producerOptThreeText.addEventListener("click",()=>{
	if(userData.subscribed == true){		
		producerOptThree.style.background = "#b78b44"
		producerOptThreeBtn.src = "Images/events_active.png"
		producerOptThreeText.style.color = "white"
		//reset others
		producerOptTwo.style.background = "none"
		producerOptTwoBtn.src = "Images/purchases_inactive.png"
		producerOptTwoText.style.color = "white"
		producerOptOne.style.background = "none"
		producerOptOneBtn.src = "Images/catalogue_inactive.png"
		producerOptOneText.style.color = "white"
		producerOptFour.style.background = "none"
		producerOptFourBtn.src = "Images/tracks_inactive.png"
		producerOptFourText.style.color = "white"
		setTimeout(()=>{
			swapPages(11)
			setTimeout(()=>{
				changeEvtPage(0)
			},800)
		},400)
	}else{
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})
producerOptFour.addEventListener("click",()=>{
	prodBeatListActive = false
	prodTrackListActive = true
	producerOptFour.style.background = "#b78b44"
	producerOptFourBtn.src = "Images/tracks_active.png"
	producerOptFourText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	swapProducerPages(1)
})
producerOptFourBtn.addEventListener("click",()=>{
	prodBeatListActive = false
	prodTrackListActive = true
	producerOptFour.style.background = "#b78b44"
	producerOptFourBtn.src = "Images/tracks_active.png"
	producerOptFourText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	swapProducerPages(1)
})
producerOptFourText.addEventListener("click",()=>{
	prodBeatListActive = false
	prodTrackListActive = true
	producerOptFour.style.background = "#b78b44"
	producerOptFourBtn.src = "Images/tracks_active.png"
	producerOptFourText.style.color = "white"
	//reset others
	producerOptTwo.style.background = "none"
	producerOptTwoBtn.src = "Images/purchases_inactive.png"
	producerOptTwoText.style.color = "white"
	producerOptOne.style.background = "none"
	producerOptOneBtn.src = "Images/catalogue_inactive.png"
	producerOptOneText.style.color = "white"
	producerOptThree.style.background = "none"
	producerOptThreeBtn.src = "Images/events_inactive.png"
	producerOptThreeText.style.color = "white"
	swapProducerPages(1)
})

ticketOptOneBtn.addEventListener("click",()=>{
	ticketOptOne.style.background = "#b78b44"
	ticketOptOneBtn.src = "Images/events_active.png"
	ticketOptOneText.style.color = "white"
	//reset others
	ticketOptTwo.style.background = "none"
	ticketOptTwoBtn.src = "Images/events_inactive.png"
	ticketOptTwoText.style.color = "#b78b44"
	searchPassedEvents = true
})
ticketOptOne.addEventListener("click",()=>{
	ticketOptOne.style.background = "#b78b44"
	ticketOptOneBtn.src = "Images/events_active.png"
	ticketOptOneText.style.color = "white"
	//reset others
	ticketOptTwo.style.background = "none"
	ticketOptTwoBtn.src = "Images/events_inactive.png"
	ticketOptTwoText.style.color = "#b78b44"
	searchPassedEvents = true
})
ticketOptOneText.addEventListener("click",()=>{
	ticketOptOne.style.background = "#b78b44"
	ticketOptOneBtn.src = "Images/events_active.png"
	ticketOptOneText.style.color = "white"
	//reset others
	ticketOptTwo.style.background = "none"
	ticketOptTwoBtn.src = "Images/events_inactive.png"
	ticketOptTwoText.style.color = "#b78b44"
	searchPassedEvents = true
})
ticketOptTwo.addEventListener("click",()=>{
	ticketOptTwo.style.background = "#b78b44"
	ticketOptTwoBtn.src = "Images/events_active.png"
	ticketOptTwoText.style.color = "white"
	//reset others
	ticketOptOne.style.background = "none"
	ticketOptOneBtn.src = "Images/events_inactive.png"
	ticketOptOneText.style.color = "#b78b44"
	searchPassedEvents = false
})
ticketOptTwoBtn.addEventListener("click",()=>{
	ticketOptTwo.style.background = "#b78b44"
	ticketOptTwoBtn.src = "Images/events_active.png"
	ticketOptTwoText.style.color = "white"
	//reset others
	ticketOptOne.style.background = "none"
	ticketOptOneBtn.src = "Images/events_inactive.png"
	ticketOptOneText.style.color = "#b78b44"
	searchPassedEvents = false
})
ticketOptTwoText.addEventListener("click",()=>{
	ticketOptTwo.style.background = "#b78b44"
	ticketOptTwoBtn.src = "Images/events_active.png"
	ticketOptTwoText.style.color = "white"
	//reset others
	ticketOptOne.style.background = "none"
	ticketOptOneBtn.src = "Images/events_inactive.png"
	ticketOptOneText.style.color = "#b78b44"
	searchPassedEvents = false
})


fmtSearch.addEventListener("click",async()=>{
	
	if(fmtInput.value != null && fmtInput.value != ""){
		
		openLoader()
		
		let searchBody = {
			"searchInput": fmtInput.value,
			"passedEvents":searchPassedEvents
		}
		
		let sendSearchTicket = await fetch("/search-tickets",{
			"method":"POST",
			"body":JSON.stringify(searchBody),
			"headers":{"Content-Type":"application/json"}
		})
		let response = await sendSearchTicket.json()
		let status = response.status 
		if(status === "success"){
			let tickets = response.data
			if(tickets.length > 0){
				fmtTicketAlert.style.display = "none"
				if(confirmModeActive == true){
					fmtTicketAlert.style.display = "block"
					fmtTicketAlert.innerHTML = "Tap to confirm ticket"
				}else{
					fmtTicketAlert.style.display = "block"
					fmtTicketAlert.innerHTML = "Showing results for search:" + fmtInput.value
				}
				loadTicketList(tickets,ticketListView)
			}else{
				fmtTicketAlert.style.display = "block"
				fmtTicketAlert.innerHTML = "No results found"
			}
		}else{
			alert("Something went wrong. Please try again later")
		}
		
	}else{
		alert("Search input cannot be empty")
	}
	
})

newEventBtn.addEventListener("click",()=>{
	uploadEventActive = true
	changeEvtPage(2)
})
newEventText.addEventListener("click",()=>{
	uploadEventActive = true
	changeEvtPage(2)
})
logoImage.addEventListener("click",()=>{
	openAboutSection()
})
newEventMenuBtn.addEventListener("click",()=>{
	if(eventMgtActive == true){		
		swapPages(11)
		setTimeout(()=>{
			
			uploadEventActive = true
			
			changeEvtPage(2)
			
			setTimeout(()=>{closeMainMenu()},100)
		},800)
	}else{
		setTimeout(()=>{closeMainMenu()},100)
		prompt("You need to have an active subscription to use this feature. </br>Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){				
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){				
				generateProducerPaymentRequest()
			}
			openPaymentWindow(1)
		})
	}
})

changePasswordBtn.addEventListener("click",()=>{
	credentialsEmail = userData.emailAddress
	credIns.innerHTML = "Type in your password in the field below";
	firstField.setAttribute("type","password")
	firstField.setAttribute("placeholder","Password")
	credentialsMode = 1
	openCredentialsWindow()
	setTimeout(()=>{closeMainMenu()},1000)
})
changeEmailAddressBtn.addEventListener("click",()=>{
	credentialsEmail = userData.emailAddress
	credIns.innerHTML = "Type in your password in the field below";
	firstField.setAttribute("type","password")
	firstField.setAttribute("placeholder","Password")
	credentialsMode = 2
	openCredentialsWindow()
	setTimeout(()=>{closeMainMenu()},1000)
})
changeMobileBtn.addEventListener("click",()=>{
	credentialsEmail = userData.emailAddress
	credIns.innerHTML = "Type in your password in the field below";
	firstField.setAttribute("type","password")
	firstField.setAttribute("placeholder","Password")
	credentialsMode = 3
	openCredentialsWindow()
	setTimeout(()=>{closeMainMenu()},1000)
})
changeNameBtn.addEventListener("click",()=>{
	credentialsEmail = userData.emailAddress
	credIns.innerHTML = "Type in your password in the field below";
	firstField.setAttribute("type","password")
	firstField.setAttribute("placeholder","Password")
	credentialsMode = 4
	openCredentialsWindow()
	setTimeout(()=>{closeMainMenu()},1000)
})
changeUserBeatPriceBtn.addEventListener("click",()=>{
	credentialsEmail = userData.emailAddress
	credIns.innerHTML = "Type in your custom production service charge";
	changeUserPriceEngaged = true
	openWithdrawalInput()
	setTimeout(()=>{closeMainMenu()},1000)
})
uploadTrackMenuBtn.addEventListener("click",()=>{
	beatUploadMode = false
	openUploadWindow(1)
	setTimeout(()=>{closeMainMenu()},1000)
})
uploadInsMenuBtn.addEventListener("click",()=>{
	beatUploadMode = true
	openUploadWindow(0)
	setTimeout(()=>{closeMainMenu()},1000)
})
playAllIcon.addEventListener("click",()=>{
	if(userData){
		generalPlaylist = []
		let catalogue = userData.catalogue
		let songs = userData.songs
		//load generat playlist 
		for(var i=0; i<catalogue.length;i++){
			let track = catalogue[i]
			generalPlaylist.push(track)
		}
		for(var i=0; i<songs.length;i++){
			let track = songs[i]
			generalPlaylist.push(track)
		}
		if(generalPlaylist.length > 0){
			selectedTrack = generalPlaylist[0]
			loadTrack(selectedTrack)
		}
	}
})
playAllBtn.addEventListener("click",()=>{
	if(userData){
		generalPlaylist = []
		let catalogue = userData.catalogue
		let songs = userData.songs
		//load generat playlist 
		for(var i=0; i<catalogue.length;i++){
			let track = catalogue[i]
			generalPlaylist.push(track)
		}
		for(var i=0; i<songs.length;i++){
			let track = songs[i]
			generalPlaylist.push(track)
		}
		if(generalPlaylist.length > 0){
			selectedTrack = generalPlaylist[0]
			loadTrack(selectedTrack)
		}
	}
})

orderIcon.addEventListener("click",()=>{
	if(orderBeatEngaged == true){		
		if(userData){		
			swapPages(2)
			loadCustomSalePage()
		}else{
			openPaymentWindow(2)
			setTimeout(()=>{
				alert("You need an account to buy beats. Registration is free")
			},400)
		}
	}
})
orderBtn.addEventListener("click",()=>{
	if(orderBeatEngaged == true){		
		if(userData){		
			swapPages(2)
			loadCustomSalePage()
		}else{
			openPaymentWindow(2)
			setTimeout(()=>{
				alert("You need an account to buy beats. Registration is free")
			},400)
		}
	}
})

clientNewTrackBtn.addEventListener("click",()=>{
	let songs = xx.songs
	if(songs.length < 9 && eventMgtActive == false){
		prompt("You have reached your track upload limit.</br> To upload more tracks you need an active subscription. Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){
				generateProducerPaymentRequest()			
			}
			setTimeout(()=>{
				openPaymentWindow(1)
			},300)
		})
	}else{
		openUploadWindow(1)
	}
})

clientNewTrackText.addEventListener("click",()=>{
	let songs = xx.songs
	if(songs.length < 9 && eventMgtActive == false){
		prompt("You have reached your track upload limit.</br> To upload more tracks you need an active subscription. Would you like to purchase your subscription now?",()=>{
			if(userData.accountType === "Artist"){
				generateArtistPaymentRequest()
			}
			if(userData.accountType === "Producer"){
				generateProducerPaymentRequest()
			}
			setTimeout(()=>{
				openPaymentWindow(1)
			},300)
		})
	}else{
		openUploadWindow(1)
	}
})


clientTrackListDropDown.addEventListener("click",()=>{
	openLoader()
	if(clientTrackListMode == 0){
		clientTrackListMode = 1
		let songs = xx.songs 
		let newArray = songs.toReversed()
		loadTracks(newArray,1,clientTrackList,true)
		clientTrackListDropDownText.innerHTML = "Newest to Oldest"
	}else{
		clientTrackListMode = 0
		let songs = xx.songs 
		loadTracks(songs,1,clientTrackList,true)
		clientTrackListDropDownText.innerHTML = "Oldest to Newest"
	}
	closeLoader()
})
clientTrackListDropDownText.addEventListener("click",()=>{
	openLoader()
	if(clientTrackListMode == 0){
		clientTrackListMode = 1
		let songs = xx.songs 
		let newArray = songs.toReversed()
		loadTracks(newArray,1,clientTrackList,true)
		clientTrackListDropDownText.innerHTML = "Oldest to Newest"
	}else{
		clientTrackListMode = 0
		let songs = xx.songs 
		loadTracks(songs,1,clientTrackList,true)
		clientTrackListDropDownText.innerHTML = "Newest to Oldest"
	}
	closeLoader()
})
clientTrackListDropDown2.addEventListener("click",()=>{
	openLoader()
	if(clientCustomPurchasesMode == 0){
		clientCustomPurchasesMode = 1
		loadClientPurchases(true)
		clientTrackListDropDownText2.innerHTML = "Newest to Oldest"
	}else{
		clientCustomPurchasesMode = 0
		loadClientPurchases(false)
		clientTrackListDropDownText2.innerHTML = "Oldest to Newest"
	}
	closeLoader()
})
clientTrackListDropDownText2.addEventListener("click",()=>{
	openLoader()
	if(clientCustomPurchasesMode == 0){
		clientCustomPurchasesMode = 1
		loadClientPurchases(true)
		clientTrackListDropDownText2.innerHTML = "Newest to Oldest"
	}else{
		clientCustomPurchasesMode = 0
		loadClientPurchases(false)
		clientTrackListDropDownText2.innerHTML = "Oldest to Newest"
	}
	closeLoader()
})
orderDownloadButton.addEventListener("click",()=>{downloadSelectedOrder()})
orderDownloadText.addEventListener("click",()=>{downloadSelectedOrder()})

forgotBtn.addEventListener("click",()=>{
	firstField.setAttribute("type","")
	firstField.setAttribute("placeholder","Email Address/Phone Number")
	openCredentialsWindow()
	setTimeout(()=>{		
		closeLoginWindow()
	},300)
})

credentialsProceedBtn.addEventListener("click",()=>{
	credentialsProcessor()
})

paymentProfileImage.addEventListener("click",()=>{
	profileImageInput.click()
})
profileImageInput.addEventListener("change",()=>{
	let url = URL.createObjectURL(profileImageInput.files[0])
	paymentProfileImage.src = url
})

signUpBtn.addEventListener("click",()=>{
	createNewUser()
})
buyBeatsRightNow.addEventListener("click",()=>{
	swapPages(0)
	setTimeout(()=>{
		tplOne.click()
	},1000)
})
buyTicketsRightNow.addEventListener("click",()=>{
	swapPages(9)
})

dateText.addEventListener("click",openDateActualSelector)
dateDropDown.addEventListener("click",openDateActualSelector)
monthText.addEventListener("click",openMonthActualSelector)
monthDropDown.addEventListener("click",openMonthActualSelector)
yearText.addEventListener("click",openYearActualSelector)
yearDropDown.addEventListener("click",openYearActualSelector)
completeSelectDate.addEventListener("click",()=>{
	if(signUpMode == true){		
		selectedDob.date = selectedDate,
		selectedDob.month = selectedMonth
		selectedDob.year = selectedYear
		mainDateText.innerHTML = `${selectedDate}/${selectedMonth}/${selectedYear}`
		closeDateSelector()
	}
	if(uploadEventActive == true){
		selectedEventDate.date = selectedDate,
		selectedEventDate.month = selectedMonth
		selectedEventDate.year = selectedYear
		eventDateValue.innerHTML = `${selectedDate}/${selectedMonth}/${selectedYear}`
		closeDateSelector()
	}
	if(performanceConsoleActive == true){
		selectedTransactionDate.date = selectedDate,
		selectedTransactionDate.month = selectedMonth
		selectedTransactionDate.year = selectedYear
		
		
		
		closeDateSelector()
	}
})
mainDateText.addEventListener("click",openDateSelector)
mainDateIns.addEventListener("click",openDateSelector)
eventDateValue.addEventListener("click",openDateSelector)
eventDateIns.addEventListener("click",openDateSelector)

fmtSearch.addEventListener("click",async()=>{
	
	noTicketResults.style.display = "block"
	
	openLoader()
	//run search ticket algorithm
	let input = fmtInput.value 
	
	let reqBody = {
		"ticketId":input
	}
	
	let request = await fetch("/search-for-ticket",{
		"method":"POST",
		"body":JSON.stringify(reqBody),
		"headers":{"Content-Type":"application'json"}
	})
	
	let response = await request.json()
	
	let status = response.status
	
	if(status === "success"){
		
		noTicketResults.style.display = "none"
		
		let tickets = response.data
		
		loadTicketList(tickets,ticketListView)
		
		closeLoader()
		
	}
	else{
		
		noTicketResults.style.display = "block"
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{
			closeLoader()
		},800)
		
	}
	
})

mainPoolSearch.addEventListener("click",searchGeneralPool)
producerPoolSearch.addEventListener("click", searchProducerPool)

profileHomeMenuBtn.addEventListener("click",()=>{
	swapPages(0)
	setTimeout(()=>{
		closeMainMenu()
	},100)
})

linkCopyBtn.addEventListener("click",()=>{
	linkCopyBtn.src = "Images/checked.png"
	setTimeout(()=>{
		linkCopyBtn.src = "Images/copy.png"		
	},3000)
	copyToClipboard(linkText.innerHTML)
})
copyProdLinkBtn.addEventListener("click",()=>{
	copyProdLinkBtn.src = "Images/checked.png"
	setTimeout(()=>{
		copyProdLinkBtn.src = "Images/copy.png"		
	},3000)
	copyToClipboard(copyProdLinkText.innerHTML)
})
copyClientLinkBtn.addEventListener("click",()=>{
	copyClientLinkBtn.src = "Images/checked.png"
	setTimeout(()=>{
		copyClientLinkBtn.src = "Images/copy.png"		
	},3000)
	copyToClipboard(copyClientLinkText.innerHTML)
})

previewTrackBtn.addEventListener("click",()=>{
	loadTrack(selectedTrack)
})

spBuyNow.addEventListener("click",()=>{
	if(spBeatEvent == false){
		generateSingleBeatOrder()
	}else{
		generateTicketOrder()
	}
	openPaymentWindow(1)
})
openVibeSel.addEventListener("click",()=>{openVibeSelector(0)})
openInsSel.addEventListener("click",()=>{openVibeSelector(1)})

selectGenderText.addEventListener("click",()=>{
	if(selectedGender === "Male"){
		selectedGender = "Female"
		selectGenderText.innerHTML = selectedGender
	}else{
		selectedGender = "Male"
		selectGenderText.innerHTML = selectedGender
	}
})
selectGenderDropDown.addEventListener("click",()=>{
	if(selectedGender === "Male"){
		selectedGender = "Female"
		selectGenderText.innerHTML = selectedGender
	}else{
		selectedGender = "Male"
		selectGenderText.innerHTML = selectedGender
	}
})
editProfileImage.addEventListener("click",()=>{
	newProfileImage.click()
})

newProfileImage.addEventListener("change", async()=>{
	
	let url = URL.createObjectURL(newProfileImage.files[0])
	profileImage.src = url
	
	openLoader()
	
	let requestBody = new FormData()
	
	requestBody.append("file",newProfileImage.files[0])
	
	let sendData = await fetch("/upload-profile-image/"+userData.userId,{
		"method":"POST",
		"body":requestBody
	})
	
	let response = await sendData.json()
	
	let status = response.status 
	
	if(status === "success"){
		userData.currentProfileImage = response.currentId
		alert("Profile image changed successfully")
		setTimeout(()=>{
			closeLoader()
		},400)
	}else{
		alert("Something went wrong. Please try again later")
		setTimeout(()=>{
			closeLoader()
		},400)
	}
	
})

addNewBeat.addEventListener("click",()=>{
	openUploadWindow(1)
})

addNewBeatText.addEventListener("click",()=>{
	openUploadWindow(1)
})

addNewBeat2.addEventListener("click",()=>{
	openUploadWindow(0)
})

addNewBeatText2.addEventListener("click",()=>{
	openUploadWindow(0)
})

addNewBeat3.addEventListener("click",()=>{
	openUploadWindow(1)
})

addNewBeatText3.addEventListener("click",()=>{
	openUploadWindow(1)
})

producerOldestNewestDropDown.addEventListener("click",()=>{
	
	if(producerOldestNewestText.innerHTML === "Oldest to Newest"){
		producerOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducersBeats(true)
	}else{
		producerOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducersBeats(false)
	}
	
})

producerOldestNewestText.addEventListener("click",()=>{
	
	if(producerOldestNewestText.innerHTML === "Oldest to Newest"){
		producerOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducersBeats(true)
	}else{
		producerOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducersBeats(false)
	}
	
})

producerTracksOldestNewestDropDown.addEventListener("click",()=>{
	
	if(producerTracksOldestNewestText.innerHTML === "Oldest to Newest"){
		producerTracksOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducersTracks(true)
	}else{
		producerTracksOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducersTracks(false)
	}
	
})

producerTracksOldestNewestText.addEventListener("click",()=>{
	
	if(producerTracksOldestNewestText.innerHTML === "Oldest to Newest"){
		producerTracksOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducersTracks(true)
	}else{
		producerTracksOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducersTracks(false)
	}
	
})

producerSalesOldestNewestDropDown.addEventListener("click",()=>{
	
	if(producerSalesOldestNewestText.innerHTML === "Oldest to Newest"){
		producerSalesOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducerSales(true)
	}else{
		producerSalesOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducerSales(false)
	}
	
})

producerSalesOldestNewestText.addEventListener("click",()=>{
	
	if(producerSalesOldestNewestText.innerHTML === "Oldest to Newest"){
		producerSalesOldestNewestText.innerHTML = "Newest to Oldest"
		loadProducerSales(true)
	}else{
		producerSalesOldestNewestText.innerHTML = "Oldest to Newest"
		loadProducerSales(false)
	}
	
})

browseTagged.addEventListener("click",()=>{
	taggedFile.click()
})

taggedFile.addEventListener("change",()=>{
	taggedFileName.innerHTML = taggedFile.files[0].name
})

browseUntagged.addEventListener("click",()=>{
	untaggedFile.click()
})
untaggedFile.addEventListener("change",()=>{
	untaggedFileName.innerHTML = untaggedFile.files[0].name
})
fileUploadBtn.addEventListener("click",()=>{
	if(checkUploadForm() == true){		
		closeUploadWindow()
		setTimeout(()=>{
			openLoader()
			setTimeout(async()=>{
				try{
					
					let serverTime = await getServerTime()
					
					if(freeBeatUpload == true){
						
						let newTrack = {
							"id":null,
							"title":beatnameInput.value,
							"ownerId":userData.userId,
							"producers":prodNameInputx.value,
							"instruments":[],
							"vibes":[],
							"likes":[],
							"plays":0,
							"value":null,
							"currency":null,
							"freeBeat":true,
							"link":null,
							"beat":true,
							"genre":genreInput.value,
							"datePurchased":serverTime,
							"clientId":null,
							"objectType":1,
							"artworkId":null
						}
						
						let request = await fetch("/upload-track-data/"+userData.userId,{
							"method":"POST",
							"body":JSON.stringify(newTrack),
							"headers":{"Content-Type":"application/json"}
						})
						
						let response = await request.json() 
						
						let status = response.status 
						
						if(status === "success"){
							
							let trackId = response.track.id
							
							userData = response.user
							
							if(await uploadBeatArtwork(trackId) == true){
								
								let form = new FormData()
								form.append("file",taggedFile.files[0])
								form.append("userData",JSON.stringify(userData))
								form.append("fileName",`${trackId}.mp3`)
								
								let sendBeat = await fetch("/upload-tagged-instrumental/"+userData.userId,{
									"method":"POST",
									"body":form
								})
								
								let sendBeatRes = await sendBeat.json()
								
								let status = sendBeatRes.status
								
								if(status === "success"){
									
									//upload artwork 
									if(await uploadBeatArtwork(trackId) == true){

										beatUploadActive = false
										openProcessCompleteWindow("Your beat has been uploaded successfully.</br>Below is your unique track link. Use this link whenever you want to promote your track", response.track.link)
										setTimeout(()=>{
											closeLoader()
										},400)
										
									}else{
										await deleteTrackInfo(trackId)
										alert("Something went wrong while uploading your beat. Please try again later")
										setTimeout(()=>{
											closeLoader()
										},400)
									}
									
									
								}else{
									await deleteTrackInfo(trackId)
									alert("Something went wrong while uploading your beat. Please try again later")
									setTimeout(()=>{
										closeLoader()
									},400)
								}
								
							}
							else{
								alert("Something went wrong. Please try again later")
								setTimeout(()=>{
									closeLoader()
								},400)
							}
							
						}
						else{
							alert("Something went wrong. Please try again later")
							setTimeout(()=>{
								closeLoader()
							},400)
						}
							
							
					}
					else{
							
						if(beatUploadMode == true){
							
							let form = new FormData()
							form.append("file",taggedFile.files[0])
							form.append("userData",JSON.stringify(userData))
									
							
							let newTrack = {
								"id":null,
								"title":beatnameInput.value,
								"ownerId":userData.userId,
								"producers":prodNameInputx.value,
								"instruments":selectedInstruments,
								"vibes":selectedVibes,
								"likes":[],
								"plays":0,
								"value":beatPriceInput.value,
								"currency":selectedCurrency,
								"freeBeat":true,
								"link":null,
								"beat":true,
								"genre":genreInput.value,
								"datePurchased":serverTime,
								"clientId":null,
								"objectType":1,
								"artworkId":null
							}
							
							let request = await fetch("/upload-track-data/"+userData.userId,{
								"method":"POST",
								"body":JSON.stringify(newTrack),
								"headers":{"Content-Type":"application/json"}
							})
							
							let response = await request.json() 
							
							let status = response.status 
							
							if(status === "success"){
								
								let trackId = response.track.id 
								form.append("fileName",`${trackId}.mp3`)
								
								
								if(await uploadBeatArtwork(trackId) == true){
									
									userData = response.user
									//Upload tagged instrumental first
									let sendBeat = await fetch("/upload-tagged-instrumental",{
										"method":"POST",
										"body":form
									})
									
									let sendBeatRes = await sendBeat.json()
									
									if(sendBeatRes.status === "success"){
										
										let formTwo = new FormData()
										
										formTwo.append("file",untaggedFile.files[0])
										formTwo.append("userData",JSON.stringify(userData))
										formTwo.append("fileName",`${trackId}.wav`)
										
										let sendUntagged = await fetch("/upload-untagged-instrumental",{
											"method":"POST",
											"body":formTwo
										})
										
										let sendUntaggedRes = await sendUntagged.json()
										
										if(sendUntaggedRes.status === "success"){
											beatUploadActive = false
											openProcessCompleteWindow("Your beat has been uploaded successfully.</br>Below is your unique beat link. Use it whenever you want to promote your beat." ,response.track.link)
											setTimeout(()=>{
												closeLoader()
												setTimeout(async()=>{
													
													if(currentIndex == 1){
														let newUserData = await getUserData(userData.userId)
														loadProducerProfile(newUserData)
													}else{
														let newUserData = await getUserData(userData.userId)
														loadClientProfile(newUserData)
													}
													
												},700)
											},400)
										
										}else{
											
											alert("Something went wrong. Please try again later")
											setTimeout(()=>{
												closeLoader()
											},400)
											
										}
										
									}else{
										await deleteTrackInfo(trackId)
										alert("Something went wrong. Please try again later")
										setTimeout(()=>{
											closeLoader()
										},400)
									}
									
									
								}
								else{
									alert("Something went wrong. Please try again later")
									setTimeout(()=>{
										closeLoader()
									},400)
								}
								
							}else{
								alert("Something went wrong. Please try again later")
								setTimeout(()=>{
									closeLoader()
								},400)
							}
							
						}
						else{
							
							let form = new FormData()
							form.append("file",taggedFile.files[0])
							form.append("userData".JSON.stringify(userData))
							
							
							
							let newTrack = {
								"id":null,
								"title":beatnameInput.value,
								"ownerId":userData.userId,
								"producers":prodNameInputx.value,
								"instruments":selectedInstruments,
								"vibes":selectedVibes,
								"likes":[],
								"plays":0,
								"value":null,
								"currency":null,
								"freeBeat":true,
								"link":null,
								"beat":false,
								"genre":genreInput.value,
								"datePurchased":serverTime,
								"clientId":null,
								"objectType":1,
								"artworkId":null
							}
							
							let request = await fetch("/upload-track-data/"+userData.userId,{
								"method":"POST",
								"body":JSON.stringify(newTrack),
								"headers":{"Content-Type":"application/json"}
							})
							
							let response = await request.json() 
							
							let status = response.status 
							
							if(status === "success"){
								
								let trackId = response.track.id 
								form.append("fileName",`${trackId}.mp3`)
								userData = response.user
								//Upload tagged instrumental first
								if(await uploadBeatArtwork(trackId) == true){
									
									let sendBeat = await fetch("/upload-user-song",{
										"method":"POST",
										"body":form
									})
									
									let sendBeatRes = await sendBeat.json()
									
									let status = sendBeatRes.status
									
									if(status === "success"){
										
										beatUploadActive = false
										openProcessCompleteWindow("Your track has been uploaded successfully.</br>Below is your unique track link. Use it whenever you want to promote your track.", response.track.link)
										setTimeout(()=>{
											closeLoader()
											setTimeout(()=>{
												
												if(currentIndex == 1){
													if(beatUploadActive == true){
														producerOptOne.click()
													}else{
														producerOptFour.click()
													}
												}else{
													clientOptThree.click()
												}
												
											},700)
										},400)
										
									}else{
										await deleteTrackInfo(trackId)
										alert("Something went wrong. Please try again later")
										setTimeout(()=>{
											closeLoader()
										},400)
									}
								}else{
									await deleteTrackInfo(trackId)
									alert("Something went wrong. Please try again")
									setTimeout(()=>{
										closeLoader()
									},400)
								}
								
								
							}else{
								alert("Something went wrong. Please try again later")
								setTimeout(()=>{
									closeLoader()
								},400)
							}
							
						}
							
					}
				}catch(error){
					console.log(error)
					alert("Something went wrong. Please try again later")
					setTimeout(()=>{
						closeLoader()
					},400)
				}
			},400)
			
		},500)
	}
})

uploadCurrencyDropDown.addEventListener("click",()=>{
	openCurrencySelector()
})
uploadCurrencyText.addEventListener("click",()=>{
	openCurrencySelector()
})

evtOne.addEventListener("click",()=>{
	
	evtOne.style.background = "#be9047"
	evtOneBtn.src = "Images/events_active.png"
	evtOneText.style.color = "white"
	evtTwo.style.background = "none"
	evtTwoBtn.src = "Images/events_inactive.png"
	evtTwoText.style.color = "#be9047"
	refreshEventsList(1)
})
evtOneBtn.addEventListener("click",()=>{
	
	evtOne.style.background = "#be9047"
	evtOneBtn.src = "Images/events_active.png"
	evtOneText.style.color = "white"
	evtTwo.style.background = "none"
	evtTwoBtn.src = "Images/events_inactive.png"
	evtTwoText.style.color = "#be9047"
	refreshEventsList(1)
	
})
evtOneText.addEventListener("click",()=>{
	
	evtOne.style.background = "#be9047"
	evtOneBtn.src = "Images/events_active.png"
	evtOneText.style.color = "white"
	evtTwo.style.background = "none"
	evtTwoBtn.src = "Images/events_inactive.png"
	evtTwoText.style.color = "#be9047"
	refreshEventsList(1)
	
})

evtTwo.addEventListener("click",()=>{
	
	evtTwo.style.background = "#be9047"
	evtTwoBtn.src = "Images/events_active.png"
	evtTwoText.style.color = "white"
	evtOne.style.background = "none"
	evtOneBtn.src = "Images/events_inactive.png"
	evtOneText.style.color = "#be9047"
	refreshEventsList(0)
	
})
evtTwoBtn.addEventListener("click",()=>{
	
	evtTwo.style.background = "#be9047"
	evtTwoBtn.src = "Images/events_active.png"
	evtTwoText.style.color = "white"
	evtOne.style.background = "none"
	evtOneBtn.src = "Images/events_inactive.png"
	evtOneText.style.color = "#be9047"
	refreshEventsList(0)
	
})
evtTwoText.addEventListener("click",()=>{
	
	evtTwo.style.background = "#be9047"
	evtTwoBtn.src = "Images/events_active.png"
	evtTwoText.style.color = "white"
	evtOne.style.background = "none"
	evtOneBtn.src = "Images/events_inactive.png"
	evtOneText.style.color = "#be9047"
	refreshEventsList(0)
	
})

evmOnex.addEventListener("click",()=>{
	if(vvipActive == false){
		vvipActive = true
		evmOnex.style.background = "#be9047"
		evmOneBtnx.src = "Images/diamond_vip_active.png"
		evmOneTextx.style.color = "white"
		globalTicketPrices.vvip = 0.0
		ticketClassCategoryText.innerHTML = "VVIP"
		ticketCatMode = 2
	}else{
		vvipActive = false
		evmOnex.style.background = "none"
		evmOneBtnx.src = "Images/diamond_vip_inactive.png"
		evmOneTextx.style.color = "#be9047"
		globalTicketPrices.vvip = null
	}
})
evmOneBtnx.addEventListener("click",()=>{
	if(vvipActive == false){
		vvipActive = true
		evmOnex.style.background = "#be9047"
		evmOneBtnx.src = "Images/diamond_vip_active.png"
		evmOneTextx.style.color = "white"
		globalTicketPrices.vvip = 0.0
		ticketClassCategoryText.innerHTML = "VVIP"
		ticketCatMode = 2
	}else{
		vvipActive = false
		evmOnex.style.background = "none"
		evmOneBtnx.src = "Images/diamond_vip_inactive.png"
		evmOneTextx.style.color = "#be9047"
		globalTicketPrices.vvip = null
	}
})
evmOneTextx.addEventListener("click",()=>{
	if(vvipActive == false){
		vvipActive = true
		evmOnex.style.background = "#be9047"
		evmOneBtnx.src = "Images/diamond_vip_active.png"
		evmOneTextx.style.color = "white"
		globalTicketPrices.vvip = 0.0
		ticketClassCategoryText.innerHTML = "VVIP"
		ticketCatMode = 2
	}else{
		vvipActive = false
		evmOnex.style.background = "none"
		evmOneBtnx.src = "Images/diamond_vip_inactive.png"
		evmOneTextx.style.color = "#be9047"
		globalTicketPrices.vvip = 0.0
	}
})

evmTwox.addEventListener("click",()=>{
	if(vipActive == false){
		vipActive = true
		evmOnex.style.background = "#be9047"
		evmOneBtnx.src = "Images/vip_active.png"
		evmOneTextx.style.color = "white"
		globalTicketPrices.vip = 0.0
		ticketClassCategoryText.innerHTML = "VIP"
		ticketCatMode = 1
	}else{
		vipActive = false
		evmOnex.style.background = "none"
		evmOneBtnx.src = "Images/diamond_vip_inactive.png"
		evmOneTextx.style.color = "#be9047"
		globalTicketPrices.vip = null
	}
})
evmTwoBtnx.addEventListener("click",()=>{
	if(vipActive == false){
		vipActive = true
		evmOnex.style.background = "#be9047"
		evmOneBtnx.src = "Images/vip_active.png"
		evmOneTextx.style.color = "white"
		globalTicketPrices.vip = 0.0
		ticketClassCategoryText.innerHTML = "VIP"
		ticketCatMode = 1
	}else{
		vipActive = false
		evmOnex.style.background = "none"
		evmOneBtnx.src = "Images/diamond_vip_inactive.png"
		evmOneTextx.style.color = "#be9047"
		globalTicketPrices.vip = null
	}
})
evmTwoTextx.addEventListener("click",()=>{
	if(vipActive == false){
		vipActive = true
		evmTwox.style.background = "#be9047"
		evmTwoBtnx.src = "Images/vip_active.png"
		evmTwoTextx.style.color = "white"
		globalTicketPrices.vip = 0.0
		ticketClassCategoryText.innerHTML = "VIP"
		ticketCatMode = 1
	}else{
		vipActive = false
		evmTwox.style.background = "none"
		evmTwoBtnx.src = "Images/vip_inactive.png"
		evmTwoTextx.style.color = "#be9047"
		globalTicketPrices.vip = null
	}
})

evmThreex.addEventListener("click",()=>{
	if(vvipActive == false){
		ordinaryActive = true
		evmThreex.style.background = "#be9047"
		evmThreeBtnx.src = "Images/oridnary_active.png"
		evmThreeTextx.style.color = "white"
		globalTicketPrices.ordinary = 0.0
		ticketClassCategoryText.innerHTML = "Ordinary"
		ticketCatMode = 0
	}else{
		ordinaryActive = false
		evmThreex.style.background = "none"
		evmThreeBtnx.src = "Images/oridnary_inactive.png"
		evmThreeTextx.style.color = "#be9047"
		globalTicketPrices.ordinary = null
	}
})
evmThreeBtnx.addEventListener("click",()=>{
	if(vipActive == false){
		ordinaryActive = true
		evmThreex.style.background = "#be9047"
		evmThreeBtnx.src = "Images/oridnary_active.png"
		evmThreeTextx.style.color = "white"
		globalTicketPrices.ordinary = 0.0
		ticketClassCategoryText.innerHTML = "Ordinary"
		ticketCatMode = 0
	}else{
		ordinaryActive = false
		evmThreex.style.background = "none"
		evmThreeBtnx.src = "Images/oridnary_inactive.png"
		evmThreeTextx.style.color = "#be9047"
		globalTicketPrices.ordinary = null
	}
})
evmThreeTextx.addEventListener("click",()=>{
	if(vipActive == false){
		ordinaryActive = true
		evmThreex.style.background = "#be9047"
		evmThreeBtnx.src = "Images/oridnary_active.png"
		evmThreeTextx.style.color = "white"
		globalTicketPrices.ordinary = 0.0
		ticketClassPriceInputx.value = 0.0
		ticketClassCategoryText.innerHTML = "Ordinary"
		ticketCatMode = 0
	}else{
		ordinaryActive = false
		evmThreex.style.background = "none"
		evmThreeBtnx.src = "Images/oridnary_inactive.png"
		evmThreeTextx.style.color = "#be9047"
		globalTicketPrices.ordinary = null
		ticketClassPriceInputx.value = null
	}
}) 

ticketClassCategoryDropDown.addEventListener("click",()=>{
	
	if(ticketCatMode == 0){
		if(globalTicketPrices.vip != null){
			ticketCatMode = 1
			ticketClassCategoryText.innerHTML = "VIP"
			ticketClassPriceInputx.value = globalTicketPrices.vip
		}else if(globalTicketPrices.vvip != null){
			ticketCatMode = 2
			ticketClassCategoryText.innerHTML = "VVIP"
			ticketClassPriceInputx.value = globalTicketPrices.vvip
		}else{
			alert("Activate ticket classes to add prices")
		}
	}
	if(ticketCatMode == 1){
		if(globalTicketPrices.vvip != null){
			ticketCatMode = 2
			ticketClassCategoryText.innerHTML = "VVIP"
			ticketClassPriceInputx.value = globalTicketPrices.vvip
		}else if(globalTicketPrices.ordinary != null){
			ticketCatMode = 0
			ticketClassCategoryText.innerHTML = "Ordinary"
			ticketClassPriceInputx.value = globalTicketPrices.ordinary
		}else{
			alert("Activate ticket classes to add prices")
		}
	}
	if(ticketCatMode == 2){
		if(globalTicketPrices.vvip != null){
			ticketCatMode = 1
			ticketClassCategoryText.innerHTML = "VIP"
			ticketClassPriceInputx.value = globalTicketPrices.vip
		}else if(globalTicketPrices.ordinary != null){
			ticketCatMode = 0
			ticketClassCategoryText.innerHTML = "Ordinary"
			ticketClassPriceInputx.value = globalTicketPrices.ordinary
		}else{
			alert("Activate ticket classes to add prices")
		}
	}
})

function openAdminConsole(){
	if(adminEngaged = true && adminData){		
		openPerformanceConsole()
	}
}

const agreeSection = document.getElementById("agreeSection")

function engageAdmin(login){
	if(login == false){		
		adminEngaged = true 
		zSect.style.display = "none"
		pSect.style.display = "none"
		agreeSection.style.display = "none"
		openPaymentWindow(2)
	}else{
		openLoginWindow()
	}
}

ticketClassPriceInputx.addEventListener("change",()=>{
	let regex = new RegExp("[0-9][.]{0,1}")
	let test = regex.test(ticketClassPriceInputx.value)
	if(test == true){		
		if(ticketCatMode == 0){
			globalTicketPrices.ordinary = ticketClassPriceInputx.value
		}else if(ticketCatMode == 1){
			globalTicketPrices.vip = ticketClassPriceInputx.value
		}else{
			globalTicketPrices.vvip = ticketClassPriceInputx.value
		}
	}else{
		alert("Ticket price value can only contain numbers and a single (1) decimal point e.g 20.24")
	}
})

eventVideoInput.addEventListener("change",()=>{
	
	if(eventVideoInput.files[0]){
		vidFileName.innerHTML = `${eventVideoInput.files[0].name}`
		// Convert bytes to MB (binary standard)
		const sizeInMB = (file.size / (1024 * 1024)).toFixed(2);
		vidSize.innerHTML = `${sizeInMB} MB`
		uploadedVideoSection.style.display = "block"
	}else{
		uploadedVideoSection.style.display = "none"
	}
	
})

submitEventBtn.addEventListener("click",async()=>{
	if(checkEvtInputFields()){
		openLoader()
		
		let uploadEventArtworkSmall = await UploadEventArtwork(0)
		let uploadEventArtworkLarge = await UploadEventArtwork(1)
		let uploadEventVideo = await UploadEventVideo()
		
		if(uploadEventArtworkSmall != "server-error" && uploadEventArtworkLarge != "server-error" && uploadEventVideo != "server-error"){
		
			let serverTime = await getServerTime()
		
			let newEvent = {
				"id":null,
				"name":eventName.value,
				"ownerId":userData.userId,
				"date":selectedEventDate,
				"dateCreated":serverTime,
				"currency":selectedCurrency,
				"location":eventLocation.value,
				"description":eventDesc.value,
				"videoId":uploadEventVideo,
				"thumbnailId":uploadEventArtworkLarge,
				"artworkId":uploadEventArtworkSmall,
				"plays":0,
				"views":0,
				"confirmedTickets":[],
				"ticketsSold":[],
				"ticketPrices":globalTicketPrices,
				"link":null
			}
			
			let request = await fetch("/upload-event-info/"+userData.userId,{
				"method":"POST",
				"body":JSON.stringify(newEvent),
				"headers":{"Content-Type":"application/json"}
			})
			
			let response = await request.json()
			
			let status = response.status 
			
			if(status === "success"){
				uploadEventActive = false
				userData = response.user
				evtPrevPageThree.click()
				openProcessCompleteWindow("Your event has been published successfully",null)
				
			}else{
				alert("Something went wrong uploading event data. Please try again later")
			}
		
		}
		
	}
})


addEventVideoBtn.addEventListener("click",()=>{eventVideoInput.click()})
addEventVideoText.addEventListener("click",()=>{eventVideoInput.click()})

prevTrack.addEventListener("click",()=>{
	if(prevTrackEngaged == true){
		if(eventPlayerMode == false){
			playPreviousEvent()
		}else{
			playPreviousTrack()
		}
	}
})
nextTrack.addEventListener("click",()=>{
	if(nextTrackEngaged == true){
		if(eventPlayerMode == false){
			playNextEvent()
		}else{
			playNextTrack()
		}
	}
})

evmOnex.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_active.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(0)
})
evmOneBtnx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_active.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(0)
})
evmOneTextx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_active.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(0)
})

evmTwox.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_active.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(1)
})
evmTwoBtnx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_active.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(1)
})
evmTwoTextx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_active.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_inactive.png"
	evmThreeTextx.style.color = "#be9047"
	setEventPrice(1)
})

evmThreex.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_active.png"
	evmThreeTextx.style.color = "#be9047"
	
	setEventPrice(2)
})
evmThreeBtnx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_active.png"
	evmThreeTextx.style.color = "#be9047"
	
	setEventPrice(2)
})
evmThreeTextx.addEventListener("click",()=>{
	evmOnex.style.background = "#be9047"
	evmOneBtnx.src = "Images/diamond_vip_inactive.png"
	evmOneTextx.style.color = "white"
	
	evmTwox.style.background = "white"
	evmTwoBtnx.src = "Images/vip_inactive.png"
	evmTwoTextx.style.color = "#be9047"
	evmThreex.style.background = "white"
	evmThreeBtnx.src = "Images/ordinary_active.png"
	evmThreeTextx.style.color = "#be9047"
	
	setEventPrice(2)
})

buyTicketNowIcon.addEventListener("click",loadTicketSale)
buyTicketNowContainer.addEventListener("click",loadTicketSale)
buyTicketNowText.addEventListener("click",loadTicketSale)

startEventVideo.addEventListener("click",()=>{
	startEventVideo.style.display = "none"
	eventThumnail.style.display = "none"
	videoPlayer.play()
})

closeMainMenuBtn.addEventListener("click",closeMainMenu)

completeCustomOrder.addEventListener("click",()=>{
	generateSingleBeatOrder()
	openPaymentWindow(1)
})

initPaymentProcess.addEventListener("click",()=>{
	if(adPosition == 1){
		pSwitch.click()
	}
	if(adPosition == 2){
		zSwitch.click()
	}
	if(proceedToPay == true){
		signUpMode = true
		openPaymentWindow(2)
		alert("You need to sign up before we can process your payment. Registration is free.")
	}else{
		if(cashMovementEngaged == false){			
			runPaymentProcess()
		}else{
			openByPassInput(0)
		}
	}
	
})

startMarketingIcon.addEventListener("click",()=>{
	closeMusicMarketing()
	setTimeout(()=>{
		openLoader()
		if(userData.subscribed == true){			
			generateMusicMarketingOrder()
			openPaymentWindow(1)
		}else{
			prompt("You need an active subscription to access this feature",()=>{
				if(userData.accountType == "Producer"){
					generateProducerPaymentRequest()
					openPaymentWindow(1)
				}else{
					generateArtistPaymentRequest()
					openPaymentWindow(1)
				}
			})
			setTimeout(()=>{
				closeLoader()
			},400)
		}
	},1000)
})
_nextYearBtn.addEventListener("click",()=>{YearSelectorHandler(true)})
_prevYearBtn.addEventListener("click",()=>{YearSelectorHandler(false)})
_prevPerfCategoryBtn.addEventListener("click",()=>{
	if(categorySelectorEngaged == true){		
		CategorySelectorHandler(false)
	}
})
_nextPerfCategoryBtn.addEventListener("click",()=>{
	if(categorySelectorEngaged == true){		
		CategorySelectorHandler(true)
	}
})

contactUsBtn.addEventListener("click",()=>{
	messagingRecieverId = "System"
	messagingSenderId = null
	openMessagingWindow(0)
})
contactUsBtn2.addEventListener("click",()=>{
	messagingRecieverId = "System"
	messagingSenderId = null
	openMessagingWindow(0)
})
mwSendBtn.addEventListener("click",sendMessageProcess) 


mtdspClientOptOneBtn.addEventListener("click",()=>{swapAdminOptions(1,1)})
mtdspClientOptTwoBtn.addEventListener("click",()=>{swapAdminOptions(1,2)})
mtdspClientOptFourBtn.addEventListener("click",()=>{swapAdminOptions(1,3)})
mtdspClientOptThreeBtn.addEventListener("click",()=>{swapAdminOptions(1,4)})
mtdspClientOptFiveBtn.addEventListener("click",()=>{swapAdminOptions(1,5)})
mtdspClientIconOneHolder.addEventListener("click",()=>{swapAdminOptions(1,1)})
mtdspClientIconTwoHolder.addEventListener("click",()=>{swapAdminOptions(1,2)})
mtdspClientIconThreeHolder.addEventListener("click",()=>{swapAdminOptions(1,3)})
mtdspClientIconFourHolder.addEventListener("click",()=>{swapAdminOptions(1,4)})
mtdspClientIconFiveHolder.addEventListener("click",()=>{swapAdminOptions(1,5)})
mtdspClientIconOne.addEventListener("click",()=>{swapAdminOptions(1,1)})
mtdspClientIconTwo.addEventListener("click",()=>{swapAdminOptions(1,2)})
mtdspClientIconThree.addEventListener("click",()=>{swapAdminOptions(1,3)})
mtdspClientIconFour.addEventListener("click",()=>{swapAdminOptions(1,4)})
mtdspClientIconFive.addEventListener("click",()=>{swapAdminOptions(1,5)})
mtdspClientTextOne.addEventListener("click",()=>{swapAdminOptions(1,1)})
mtdspClientTextTwo.addEventListener("click",()=>{swapAdminOptions(1,2)})
mtdspClientTextThree.addEventListener("click",()=>{swapAdminOptions(1,3)})
mtdspClientTextFour.addEventListener("click",()=>{swapAdminOptions(1,4)})
mtdspClientTextFive.addEventListener("click",()=>{swapAdminOptions(1,5)})

mtdspProdOptOneBtn.addEventListener("click",()=>{swapAdminOptions(2,1)})
mtdspProdOptTwoBtn.addEventListener("click",()=>{swapAdminOptions(2,2)})
mtdspProdOptThreeBtn.addEventListener("click",()=>{swapAdminOptions(2,3)})
mtdspProdOptFourBtn.addEventListener("click",()=>{swapAdminOptions(2,4)})
mtdspProdOptFiveBtn.addEventListener("click",()=>{swapAdminOptions(2,5)})
mtdspProdOptSixBtn.addEventListener("click",()=>{swapAdminOptions(2,6)})
mtdspProdIconOneHolder.addEventListener("click",()=>{swapAdminOptions(2,1)})
mtdspProdIconTwoHolder.addEventListener("click",()=>{swapAdminOptions(2,2)})
mtdspProdIconFourHolder.addEventListener("click",()=>{swapAdminOptions(2,3)})
mtdspProdIconThreeHolder.addEventListener("click",()=>{swapAdminOptions(2,4)})
mtdspProdIconFiveHolder.addEventListener("click",()=>{swapAdminOptions(2,5)})
mtdspProdIconSixHolder.addEventListener("click",()=>{swapAdminOptions(2,6)})
mtdspProdIconOne.addEventListener("click",()=>{swapAdminOptions(2,1)})
mtdspProdIconTwo.addEventListener("click",()=>{swapAdminOptions(2,2)})
mtdspProdIconThree.addEventListener("click",()=>{swapAdminOptions(2,3)})
mtdspProdIconFour.addEventListener("click",()=>{swapAdminOptions(2,4)})
mtdspProdIconFive.addEventListener("click",()=>{swapAdminOptions(2,5)})
mtdspProdIconSix.addEventListener("click",()=>{swapAdminOptions(2,6)})
mtdspProdTextOne.addEventListener("click",()=>{swapAdminOptions(2,1)})
mtdspProdTextTwo.addEventListener("click",()=>{swapAdminOptions(2,2)})
mtdspProdTextThree.addEventListener("click",()=>{swapAdminOptions(2,3)})
mtdspProdTextFour.addEventListener("click",()=>{swapAdminOptions(2,4)})
mtdspProdTextFour.addEventListener("click",()=>{swapAdminOptions(2,5)})
mtdspProdTextSix.addEventListener("click",()=>{swapAdminOptions(2,6)})

mtdspAdminOptOneBtn.addEventListener("click",()=>{swapAdminOptions(3,1)})
mtdspAdminOptTwoBtn.addEventListener("click",()=>{swapAdminOptions(3,2)})
mtdspAdminOptFourBtn.addEventListener("click",()=>{swapAdminOptions(3,4)})
mtdspAdminOptThreeBtn.addEventListener("click",()=>{swapAdminOptions(3,3)})
mtdspAdminOptFiveBtn.addEventListener("click",()=>{swapAdminOptions(3,5)})
mtdspAdminOptSixBtn.addEventListener("click",()=>{swapAdminOptions(3,6)})
mtdspAdminIconOneHolder.addEventListener("click",()=>{swapAdminOptions(3,1)})
mtdspAdminIconTwoHolder.addEventListener("click",()=>{swapAdminOptions(3,2)})
mtdspAdminIconThreeHolder.addEventListener("click",()=>{swapAdminOptions(3,4)})
mtdspAdminIconFourHolder.addEventListener("click",()=>{swapAdminOptions(3,3)})
mtdspAdminIconFiveHolder.addEventListener("click",()=>{swapAdminOptions(3,5)})
mtdspAdminIconSixHolder.addEventListener("click",()=>{swapAdminOptions(3,6)})
mtdspAdminIconOne.addEventListener("click",()=>{swapAdminOptions(3,1)})
mtdspAdminIconTwo.addEventListener("click",()=>{swapAdminOptions(3,2)})
mtdspAdminIconThree.addEventListener("click",()=>{swapAdminOptions(3,4)})
mtdspAdminIconFour.addEventListener("click",()=>{swapAdminOptions(3,3)})
mtdspAdminIconFive.addEventListener("click",()=>{swapAdminOptions(3,5)})
mtdspAdminIconSix.addEventListener("click",()=>{swapAdminOptions(3,6)})
mtdspAdminTextOne.addEventListener("click",()=>{swapAdminOptions(3,1)})
mtdspAdminTextTwo.addEventListener("click",()=>{swapAdminOptions(3,2)})
mtdspAdminTextThree.addEventListener("click",()=>{swapAdminOptions(3,3)})
mtdspAdminTextFour.addEventListener("click",()=>{swapAdminOptions(3,4)})
mtdspAdminTextFour.addEventListener("click",()=>{swapAdminOptions(3,5)})
mtdspAdminTextSix.addEventListener("click",()=>{swapAdminOptions(3,6)})

selectedArtworkInput.addEventListener("change",()=>{
	let url = URL.createObjectURL(selectedArtworkInput.files[0])
	uploadArtworkDsp.src = url
})

uploadArtworkDsp.addEventListener("click",()=>{
	selectedArtworkInput.click()
})
uploadArtworkHdr.addEventListener("click",()=>{
	selectedArtworkInput.click()
})

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
function sendOnExit() {
	fetch("/user-disconnected", {
	  method: "POST",
	  headers: { "Content-Type": "application/json" },
	  body: JSON.stringify({ userId: "TMV-84907" }),
	  keepalive: true, // Prevents the browser from canceling the request on close
	})
}

// Fires reliably on desktop and mobile when switching tabs, minimizing, or closing
document.addEventListener("visibilitychange", () => {
	if (document.visibilityState === "hidden") {
		sendOnExit();
	}
});




// Fallback for desktop tab/window close
window.addEventListener("pagehide", sendOnExit);



