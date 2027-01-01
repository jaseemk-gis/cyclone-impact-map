// EDIT THIS FILE to change what the map says. Save it, then refresh the page.
// Every figure has a source: the short name after "source" points to the list below. null means no published figure was found.

const SOURCES = {
  dmc11: ["Disaster Management Centre, Sri Lanka, 11 Dec 2025, 6 am", "https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf"],
  dmc5: ["Disaster Management Centre, Sri Lanka, 5 Dec 2025, 6 pm", "https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf"],
  dm: ["Daily Mirror (Department of Agriculture and FAO), 19 Dec 2025", "https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289"],
  st: ["Sunday Times, Sri Lanka, 30 Nov 2025", "https://www.sundaytimes.lk/251130/news/ditwah-leaves-carnage-and-catastrophe-in-its-wake-20-districts-badly-hit-622570.html"],
  pdna: ["Post-Disaster Needs Assessment, Disaster Management Centre, Sri Lanka", "http://www.dmc.gov.lk/images/pdfs/PDNA_Executive%20Summary_Final_Published_on_%2021_May.pdf"],
  tir: ["Deccan Chronicle, Tirupati damage", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/cyclone-montha-causes-3821-crore-damage-in-tirupati-district-1913691"],
  hindu: ["The Hindu, Vijayawada, 29 Oct 2025", "https://cmsrkv.rgukt.in/storage/notices/files/th.th_vijayawada.29_10_2025_1761740741.pdf"],
  dead4: ["Deccan Chronicle, deaths on the coast", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/cyclone-montha-batters-ap-coastline-kills-4-1913251"],
  kak: ["Deccan Chronicle, Kakinada damage", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/pawan-says-justice-will-be-done-to-all-cyclone-affected-in-kakinada-district-1913911"],
  crop115: ["Deccan Chronicle, crop damage in Andhra Pradesh", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-suffers-crops-damage-in-115-lakh-hectares-due-to-montha-1913501"],
  crop138: ["Deccan Chronicle, crop damage in Krishna", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/montha-crop-damage-in-138-lakh-hectares-across-andhra-pradesh-says-deputy-cm-1913733"],
  exc: ["Daily Excelsior, damage in Andhra", "https://www.dailyexcelsior.com/montha-leaves-one-dead-roads-inundated-trees-uprooted-crops-damaged-in-andhra/"],
  gun: ["Deccan Chronicle, relief camps in Guntur", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/government-giving-ration-kits-to-cyclone-affected-people-in-relief-camps-1913684"],
  loss: ["Deccan Chronicle, state loss of ₹5,244 crore", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/ap-suffers-5244-core-loss-due-to-cyclone-montha-cs-report-1913930"],
  hort: ["Deccan Herald, state loss and horticulture", "https://www.deccanherald.com/india/andhra-pradesh/andhra-pradesh-revises-cyclone-montha-damage-to-rs-6384-cr-seeks-urgent-aid-of-rs-900-cr-3792990"],
  np: ["Native Planet, Krishna district damage", "https://www.nativeplanet.com/news/devastating-impact-of-cyclone-montha-100-kmph-winds-cause-fatalities-and-widespread-damage-in-vijay-017699.html"],
  pra: ["The Hans India, Prakasam relief", "https://www.thehansindia.com/amp/andhra-pradesh/prakasam-dist-administration-lauded-for-effective-response-1019175"],
  pra2: ["Deccan Chronicle, central team in Prakasam", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/centre-team-assesses-cyclone-montha-damage-in-prakasam-district-1916138"],
  north: ["Deccan Chronicle, north Andhra", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/north-andhra-returns-to-normalcy-after-cyclone-montha-1913739"],
  evac50: ["Deccan Chronicle, evacuation plans, 28 Oct 2025", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/cyclone-montha-likely-to-cross-kakinada-coast-tonight-1913021"],
  dte: ["Down To Earth, damage in Andhra and Odisha", "https://www.downtoearth.org.in/climate-change/cyclone-montha-causes-severe-damage-to-standing-crops-infrastructure-and-houses-in-andhra-south-odisha"],
  dte2: ["Down To Earth, evacuation in Odisha", "https://www.downtoearth.org.in/climate-change/cyclone-montha-odisha-evacuates-people-in-eight-districts-near-path-of-storm"],
  trib: ["The Tribune, damage in Odisha", "https://www.tribuneindia.com/news/india/cyclone-montha-rain-landslides-damage-roads-bridge-and-houses-in-odisha"],
  opost: ["Orissa Post, relief centres", "https://www.orissapost.com/cyclone-montha-odisha-opens-over-2000-disaster-relief-centers/"],
  potato: ["Orissa Post, Koraput potatoes", "https://www.orissapost.com/montha-rain-dampens-potato-farmers-hopes/"],
  kor: ["OTV, damage in Koraput", "https://odishatv.in/odisha/partial-impact-of-cyclone-montha-causes-significant-damage-in-koraput-10607774"],
  chen: ["DD India, Chennai relief, 28 Oct 2025", "https://ddindia.co.in/2025/10/cyclone-montha-chennai-sets-up-relief-centres-medical-camps-field-teams-on-high-alert/"],
  chr: ["Deccan Herald, Chennai rainfall", "https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fcyclone-montha-chennai-experiences-widespread-rainfall-3778176"],
  tel: ["Telangana Today, crop loss by district", "https://telanganatoday.com/cyclone-montha-ravages-4-47-lakh-acres-of-crops-over-2-5-lakh-farmers-hit-in-telangana"],
  etv: ["ETV Bharat, Telangana floods, 31 Oct 2025", "https://www.etvbharat.com/en/bharat/floods-ravage-telangana-post-montha-112-dead-4-missing-4-lakh-acres-of-crops-damaged-enn25103102068"],
  truck: ["Telangana Today, goods truck in Khammam", "https://telanganatoday.com/goods-truck-washed-away-along-with-driver-in-a-stream-in-khammam"],
  sury: ["Telangana Today, floods, 29 Oct 2025", "https://telanganatoday.com/cyclone-montha-batters-telangana-one-killed-another-missing-as-floods-disrupt-life-across-districts"],
  stud: ["Mangalorean (IANS), Telangana floods", "https://www.mangalorean.com/cyclone-montha-triggers-deluge-in-parts-of-telangana-hits-road-and-rail-traffic/"],
  fringe: ["Telangana Today, damage in 16 districts", "https://telanganatoday.com/cyclone-monthas-fringe-effect-wreaks-havoc-across-16-telangana-districts"],
  war5: ["Deccan Chronicle, deaths in Warangal area", "https://www.deccanchronicle.com/southern-states/telangana/5-killed-livestock-perish-due-to-cyclone-montha-in-warangal-1913809"],
  shel: ["Siasat, shelters in Warangal and Hanamkonda", "https://www.siasat.com/2000-shifted-to-shelters-as-heavy-rains-lash-warangal-hanamkonda-3289528/"],
  nan: ["The Hans India, Nandyal damage", "https://www.thehansindia.com/andhra-pradesh/ministers-assure-full-support-to-farmers-affected-by-montha-cyclone-1019836"],
  chit: ["The Hans India, Chittoor and Tirupati", "https://www.thehansindia.com/andhra-pradesh/cyclone-montha-spares-major-damage-in-chittoor-tirupati-1018784"],
  pti6: ["The Assam Tribune (PTI), deaths in Telangana", "https://assamtribune.com/national/six-dead-in-telangana-as-cyclone-montha-brings-heavy-rain-and-flooding-1596408"],
  imdm: ["India Meteorological Department, 30 Oct 2025", "https://internal.imd.gov.in/press_release/20251030_pr_4431.pdf"],
  obus: ["Outlook Business, rain in Odisha", "https://www.outlookbusiness.com/news/cyclone-montha-andhra-pradesh-crop-damage-2025"],
  imdd: ["India Meteorological Department, 30 Nov 2025", "https://rsmcnewdelhi.imd.gov.in/uploads/archive/1/1_ebe712_40.National_Bulletin_No_40-30Nov2025_1430IST.pdf"],
  dh3: ["Deccan Herald, minister's report, 30 Nov 2025", "https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fthree-killed-in-rain-related-incidents-in-tamil-nadu-57000-hectares-of-farmland-affected-says-minister-3814834"],
  uni: ["Webindia123 (UNI), deaths, camps and crops", "https://news.webindia123.com/news/Articles/India/20251130/4389312.html"],
  uni2: ["Webindia123 (UNI), 1 Dec 2025", "https://news.webindia123.com/news/Articles/India/20251201/4389565.html"],
  rep: ["Republic, deaths by place", "https://www.republicworld.com/india/cyclone-ditwah-three-killed-in-rain-related-incidents-farmlands-damaged-across-tamil-nadu-says-kkssr-ramachandran"],
  jag: ["The Daily Jagran, minister's report, 2 Dec 2025", "https://www.thedailyjagran.com/india/cyclone-ditwah-4-killed-in-rainrelated-incidents-in-tamil-nadu-as-storm-lashes-coast-cyclone-ditwah-latest-news-10283529"],
  dtn: ["DT Next, live updates", "https://www.dtnext.in/amp/news/tamilnadu/cyclone-ditwah-highlights-red-alert-for-chennai-tiruvallur-till-10-pm-as-deep-depression-brings-heavy-rain-854926"],
  cpi: ["DT Next, party statements", "https://www.dtnext.in/news/tamilnadu/ditwah-disaster-manmade-eps-slams-tn-govt-855149"],
  ram: ["Social News XYZ (IANS), Ramanathapuram", "https://www.socialnews.xyz/2025/11/29/cyclone-ditwah-disrupts-life-in-tns-ramanathapuram-rail-services-suspended/"],
  dhc: ["Deccan Herald, Chennai rainfall, 2 Dec 2025", "https://www.deccanherald.com/amp/story/india%2Ftamil-nadu%2Fcyclone-ditwah-deep-depression-continues-to-drench-chennai-154-cm-rainfall-in-24-hours-3816747"],
  tric: ["The Tribune, rain in Chennai", "https://www.tribuneindia.com/news/india/cyclone-ditwah-heavy-rain-inundates-roads-highways-in-chennai-neighbourhood/amp"],
  air: ["All India Radio News, Puducherry and Karaikal", "https://www.newsonair.gov.in/cyclone-ditwah-brings-heavy-rain-rough-seas-to-puducherry-karaikal/"],
  nel: ["Deccan Chronicle, Nellore and Tirupati rain", "https://www.deccanchronicle.com/southern-states/andhra-pradesh/relentless-rains-in-nellore-tirupati-districts-turn-national-highway-into-river-1921463"],
  fed: ["The Federal, relief camps in Tamil Nadu", "https://thefederal.com/category/news/cyclone-ditwah-devastates-sri-lanka-triggers-emergency-as-rains-batter-tamil-nadu-218412/buzz-page-number-2"],
  dina: ["Dinasuvadu (Tamil), minister's report, 2 Dec 2025", "https://www.dinasuvadu.com/news/tamilnadu/4-deaths-due-to-cyclone-titva-minister-k-k-s-s-r-ramachandran-informs-975567"],
  pamban: ["Tamil Janam (Tamil), homes in Pamban, 28 Nov 2025", "https://tamiljanam.com/91438867/"],
  hansn: ["The Hans India, Nellore rehabilitation centres", "https://www.thehansindia.com/andhra-pradesh/nellore-witnessing-widespread-rains-1018289"],
  etvap: ["ETV Bharat, Andhra Pradesh, 29 Oct 2025", "https://www.etvbharat.com/en/state/swollen-rivers-blocked-roads-cyclone-montha-hits-andhra-pradesh-cm-naidu-reviews-situation-enn25102903959"],
  ndrum: ["NewsDrum, damage in Odisha", "https://www.newsdrum.in/national/cyclone-montha-heavy-rain-causes-landslides-in-odisha-normal-life-affected-10601790"],
  camp54: ["Dinamaalai (Tamil), minister's report, 3 Dec 2025", "https://www.dinamaalai.com/news/211-lakh-acres-of-crops-have-been-submerged-says-minister/cid17895625.htm"],
  thanj: ["Lokal (Tamil), Thanjavur paddy, 30 Nov 2025", "https://tamil.getlokalapp.com/tamilnadu-news/thanjavur/papanasam/11250-acres-of-paddy-crops-in-thanjavur-submerged-in-rain-15843951"],
  thanj2: ["DT Next, Nagapattinam and Thanjavur", "https://www.dtnext.in/news/tamilnadu/nagai-thanjai-bear-brunt-of-cyclone-ditwah-three-killed-855052"],
  chid: ["Tamil Janam (Tamil), paddy near Chidambaram, 2 Dec 2025", "https://tamiljanam.com/91439724/"],
  kara: ["Thanthi TV (Tamil), Karaikal paddy, 30 Nov 2025", "https://www.thanthitv.com/news/india/cyclone-ditwah-karaikal-farmers-we-took-loans-and-planted-crops-our-livelihood-is-gone-375761"],
  nel2: ["Big TV (Telugu), Nellore, 5 Dec 2025", "https://www.bigtvlive.com/andhra-pradesh/ditva-cyclone-effect-heavy-rains-in-nellore-crop-damage-thousands-of-acres.html"],
  tel27: ["Mana Telangana (Telugu), crop loss in 27 districts, 12 Nov 2025", "https://www.manatelangana.news/telangana-breaking-news/cyclone-montha-crop-damage-1539183"],
  yad: ["V6 Velugu (Telugu), Nalgonda, Suryapet and Yadadri", "https://www.v6velugu.com/cyclone-montha-caused-severe-damage-to-food-producers-in-nalgonda-and-suryapet-districts"],
  gun2: ["ETV Bharat (Telugu), Guntur and Palnadu crops, 31 Oct 2025", "https://www.etvbharat.com/te/state/minister-nadendla-manohar-visits-cyclone-montha-effect-to-crop-loss-in-joint-guntur-district-andhra-pradesh-news-aps25103100830"],
  sri: ["NTV (Telugu), crop damage in Andhra Pradesh", "https://ntvtelugu.com/story-board/montha-cyclone-devastates-andhra-pradesh-crops-homes-and-villages-submerged-886820.html"],
  raya: ["Sambad (Odia), Rayagada, 28 Oct 2025", "https://sambad.in/leading/effect-of-cyclone-montha-rain-at-rayagada-administration-help-people-10600356"],
  mausam: ["Mausam, India Meteorological Department journal", "https://mausamjournal.imd.gov.in/index.php/MAUSAM/article/download/7775/5949/34928"],
  wmo: ["World Meteorological Organization", "https://wmo.int/media/news/devastating-rainfall-asia-claims-hundreds-of-lives"],
  imdlast: ["India Meteorological Department, 2 Dec 2025", "https://rsmcnewdelhi.imd.gov.in/uploads/archive/2/2_d4c06c_Special_Tropical_Weather_Outlook_based_1800_UTC_of_02.12.2025.pdf"],
  ruk: ["Daily Mirror, Rambuk-ela", "https://www.dailymirror.lk/news-features/The-earth-swallowed-the-sleeping-The-disaster-that-haunts-Rambuk-ela-village/131-326917"],
  nelu: ["Sunday Times, Nelummala, 1 Mar 2026", "https://www.sundaytimes.lk/260301/news/nelummala-village-still-picking-up-the-pieces-633167.html"],
  hada: ["Arab News, Hadabima, 4 Dec 2025", "https://www.arabnews.com/node/2625009/world"],
  hada2: ["The Morning, Hadabima and Sarasavigama", "https://www.themorning.lk/articles/kNU9i0UpRVw2V2peSqlT"],
  gang: ["Ada Derana, 27 Nov 2025", "https://www.adaderana.lk/news.php?nid=115235"],
  mawa: ["The Tribune, Mawathura", "https://www.tribuneindia.com/news/cycloneditwah/sri-lankans-sift-mud-to-unearth-victims-four-days-after-deadly-cyclone-toll-now-474"],
  bad: ["News 1st, Badulla, 27 Nov 2025", "https://www.newsfirst.lk/2025/11/27/11-missing-2-dead-badulla-hit-by-deadly-landslides"]
};

const EVENTS = [
  {
    id: "ditwah",
    map: "districts",
    name: "Sri Lanka: Ditwah",
    short: "Cyclone Ditwah",
    country: "Sri Lanka",
    dates: "26 November to 2 December 2025",
    at: [7.9, 81.3],
    side: "down",
    lineName: "Province boundaries",
    title: "Cyclone Ditwah, Sri Lanka",
    intro: "The storm moved up Sri Lanka's east side from 27 to 29 November 2025.",
    path: "The green line shows the storm's centre. Rain, floods and landslides reached much further.",
    pathSource: "pdna",
    warning: "Sri Lankan figures as of 11 December 2025, from the Disaster Management Centre. People and families affected in Gampaha are as of 5 December. Paddy land is from the Department of Agriculture and FAO.\n\"None listed\" means the report gives no number. \"No data\" means no published figure was found.\nCyclone path: 21 positions from India Meteorological Department bulletins and its journal, Mausam.",
    empty: "No figures for this district.",
    start: "Kandy",
    legendTitle: "District Impact",
    metrics: ["people", "deaths", "sheltered", "camps", "homes", "crops"],
    totals: ["people", "deaths", "missing"],
    hover: ["people", "deaths"],
    card: ["people", "deaths"],
    rows: ["people", "families", "deaths", "missing", "housesFull", "housesPart", "centres", "centreFamilies", "centrePeople", "crops"],
    classes: ["Very Low", "Low", "Medium", "High", "Very High"],
    breaks: {"people": [1, 10000, 30000, 70000, 150000], "deaths": [1, 5, 15, 50, 100], "missing": [1, 5, 10, 30, 50], "housesFull": [1, 50, 200, 400, 1000], "crops": [1, 5000, 10000, 20000, 30000], "sheltered": [1, 250, 1000, 5000, 15000], "camps": [1, 5, 10, 50, 150], "homes": [1, 500, 1500, 4000, 8000]},
    unit: {"crops": "hectares"},
    labels: {"crops": "Paddy land flooded"},
    // The shared measures, made from the rows above.
    sums: {"sheltered": ["centrePeople"], "camps": ["centres"], "homes": ["housesFull", "housesPart"]},
    nil: {"sheltered": "None listed", "camps": "None listed", "homes": "None listed", "families": "None listed", "people": "None listed", "deaths": "None listed", "missing": "None listed", "housesFull": "None listed", "housesPart": "None listed", "centres": "None listed", "centreFamilies": "None listed", "centrePeople": "None listed"},
    // EDIT FIGURES HERE
    states: {
      "Ampara": {
        place: "Eastern",
        what: "A car fell into a flooded canal in Sainthamaruthu, killing three members of one family.",
        families: 6942, people: 23781, deaths: 8, missing: null, housesFull: 111, housesPart: 509, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Anuradhapura": {
        place: "North-Central",
        what: "An Air Force helicopter rescued a man stranded for over 24 hours in a coconut tree.",
        families: 22188, people: 73401, deaths: 13, missing: null, housesFull: 231, housesPart: 2405, centres: 3, centreFamilies: 34, centrePeople: 118, crops: 15237,
        notes: {crops: "Approximate. Flooded paddy land, not all of it destroyed."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Badulla": {
        place: "Uva",
        what: "In the first days about 200 residents of Kalanwatte hill were moved because of landslide risk. A landslide damaged the Uva Paranagama bus station.",
        families: 28002, people: 91256, deaths: 90, missing: 11, housesFull: 404, housesPart: 7291, centres: 139, centreFamilies: 5873, centrePeople: 17310, crops: null,
        notes: {crops: "No paddy figure found. About 930 hectares of vegetables were affected."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Batticaloa": {
        place: "Eastern",
        what: "Vallaveli and Kaththankudy were under water.",
        families: 12469, people: 37389, deaths: 4, missing: null, housesFull: 11, housesPart: 946, centres: null, centreFamilies: null, centrePeople: null, crops: 36188,
        notes: {crops: "Approximate. Flooded paddy land, not all of it destroyed."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Colombo": {
        place: "Western",
        what: "Kolonnawa had severe flooding.",
        families: 85946, people: 329600, deaths: 9, missing: 1, housesFull: 76, housesPart: 4027, centres: 5, centreFamilies: 73, centrePeople: 242, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Galle": {
        place: "Southern",
        families: 518, people: 1795, deaths: 1, missing: null, housesFull: null, housesPart: 492, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Gampaha": {
        place: "Western",
        what: "Gampaha hospital was flooded and patients were moved to upper floors.",
        families: 88738, people: 362664, deaths: 17, missing: 1, housesFull: 211, housesPart: 6501, centres: 4, centreFamilies: 58, centrePeople: 242, crops: null,
        notes: {people: "As of 5 December. The 11 December report lists 888 people here."},
        source: {families: "dmc5", people: "dmc5", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Hambantota": {
        place: "Southern",
        families: 2066, people: 7466, deaths: 1, missing: null, housesFull: 5, housesPart: 285, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Jaffna": {
        place: "Northern",
        families: 18155, people: 57959, deaths: 3, missing: null, housesFull: 2, housesPart: 441, centres: 4, centreFamilies: 54, centrePeople: 181, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Kalutara": {
        place: "Western",
        families: 2013, people: 7093, deaths: null, missing: null, housesFull: 1, housesPart: 953, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Kandy": {
        place: "Central",
        what: "Landslides hit Gangoda in Ududumbara, Rambuk-ela in Alawathugoda, Hasalaka and Nawalapitiya.",
        families: 54716, people: 171127, deaths: 234, missing: 82, housesFull: 1568, housesPart: 14111, centres: 279, centreFamilies: 7952, centrePeople: 27227, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Kegalle": {
        place: "Sabaragamuwa",
        what: "A landslide at Monroviyawatte, Thulhiriya, killed at least nine people.",
        families: 22254, people: 79784, deaths: 32, missing: 39, housesFull: 284, housesPart: 11996, centres: 113, centreFamilies: 3106, centrePeople: 9163, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Kilinochchi": {
        place: "Northern",
        families: 8933, people: 28246, deaths: null, missing: null, housesFull: 2, housesPart: 427, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Kurunegala": {
        place: "North-Western",
        what: "The Air Force rescued people in Nikaweratiya, Galgamuwa and Giribawa.",
        families: 26383, people: 88714, deaths: 61, missing: 11, housesFull: 613, housesPart: 4494, centres: 35, centreFamilies: 1031, centrePeople: 3404, crops: 10775,
        notes: {crops: "Approximate. Flooded paddy land, not all of it destroyed."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Mannar": {
        place: "Northern",
        families: 23704, people: 77694, deaths: 3, missing: null, housesFull: 46, housesPart: 477, centres: 2, centreFamilies: 220, centrePeople: 628, crops: 11570,
        notes: {crops: "Approximate. Flooded paddy land, not all of it destroyed."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm"}
      },
      "Matale": {
        place: "Central",
        what: "Three bridges were washed away. Gammaduwa recorded 540.6 mm of rain.",
        families: 7288, people: 25813, deaths: 29, missing: 8, housesFull: 217, housesPart: 2864, centres: 48, centreFamilies: 1214, centrePeople: 3752, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Matara": {
        place: "Southern",
        families: 448, people: 1671, deaths: null, missing: null, housesFull: 1, housesPart: 437, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Monaragala": {
        place: "Uva",
        what: "One person fell from a bridge at Uru Oya, and another died crossing Kuda Oya.",
        families: 1533, people: 5290, deaths: 4, missing: null, housesFull: 38, housesPart: 500, centres: 1, centreFamilies: 47, centrePeople: 100, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Mullaitivu": {
        place: "Northern",
        families: 22918, people: 67340, deaths: 2, missing: null, housesFull: 5, housesPart: 907, centres: null, centreFamilies: null, centrePeople: null, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Nuwara Eliya": {
        place: "Central",
        what: "Landslides hit Munwatta in Walapane and an area near Rambadagama in Kotmale.",
        families: 19780, people: 63121, deaths: 89, missing: 37, housesFull: 767, housesPart: 3742, centres: 211, centreFamilies: 6652, centrePeople: 20825, crops: null,
        notes: {crops: "No paddy figure found. About 1,046 hectares of vegetables were affected."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Polonnaruwa": {
        place: "North-Central",
        what: "Flooding closed the Manampitiya road to Batticaloa.",
        families: 11570, people: 41128, deaths: 2, missing: null, housesFull: 225, housesPart: 3588, centres: 5, centreFamilies: 282, centrePeople: 1372, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", what: "st"}
      },
      "Puttalam": {
        place: "North-Western",
        what: "The Navy rescued all 67 people from a bus caught in floods near Kala Oya bridge in Eluwankulama.",
        families: 95225, people: 352297, deaths: 36, missing: 3, housesFull: 521, housesPart: 5539, centres: 14, centreFamilies: 106, centrePeople: 330, crops: null,
        notes: {crops: "No paddy figure found. About 430 hectares of vegetables were affected."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm", what: "st"}
      },
      "Ratnapura": {
        place: "Sabaragamuwa",
        families: 19042, people: 74098, deaths: 1, missing: null, housesFull: 6, housesPart: 8451, centres: 7, centreFamilies: 60, centrePeople: 225, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      },
      "Trincomalee": {
        place: "Eastern",
        families: 26009, people: 86685, deaths: null, missing: null, housesFull: null, housesPart: 727, centres: null, centreFamilies: null, centrePeople: null, crops: 22155,
        notes: {crops: "Approximate. Flooded paddy land, not all of it destroyed."},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11", crops: "dm"}
      },
      "Vavuniya": {
        place: "Northern",
        families: 6320, people: 20785, deaths: null, missing: null, housesFull: 1, housesPart: 4135, centres: 3, centreFamilies: 79, centrePeople: 232, crops: null,
        notes: {},
        source: {families: "dmc11", people: "dmc11", deaths: "dmc11", missing: "dmc11", housesFull: "dmc11", housesPart: "dmc11", centres: "dmc11", centreFamilies: "dmc11", centrePeople: "dmc11"}
      }
    }
  },
  {
    id: "ditwah-india",
    track: "ditwah",
    map: "india",
    locale: "en-IN",
    labelZoom: 6.3,
    name: "India: Ditwah",
    short: "Cyclone Ditwah",
    country: "India",
    dates: "28 November to 3 December 2025",
    at: [11.3, 78.6],
    side: "left",
    lineName: "State boundaries",
    theme: "red",
    title: "Cyclone Ditwah, India",
    intro: "After Sri Lanka, the storm moved up along the Tamil Nadu coast and brought very heavy rain.",
    path: "The green line shows the storm's centre. Heavy rain reached well inland.",
    pathSource: "imdd",
    warning: "These figures are for India only. They are not added to Sri Lanka's totals.\nRainfall is mostly from the India Meteorological Department. It is the wettest place reported in each district, not the district average. Other figures are from news reports, mostly quoting Tamil Nadu's disaster management minister on 30 November and 2 December 2025. Each one links to its source.\n\"No data\" means no published figure was found, not that there was no damage.\nOn 30 November the minister said about 57,000 hectares of farmland were affected in the delta districts. Only the districts named in the reports have a figure here, so the total is lower. By 2 December the figure for the whole state was about 85,500 hectares.\nNo count of people affected in India was found, for a district or a state. People in relief camps are people who were sheltered, not everyone affected. That figure, homes damaged and cattle were reported for the whole of Tamil Nadu, not by district.\nThe camp total is from 2 December. The number of camps in each district is from 30 November, when there were 38.\nSome crop areas were published in acres and are converted here. Those for Thanjavur, Cuddalore, Karaikal and Nellore are early news reports, not official counts.\nOnly districts with a published impact figure are shown. Rainfall alone is not counted as impact.\nDistricts are drawn with their 2011 boundaries. For districts that have since been split, the notes say which part a figure covers.",
    empty: "No data for this area.",
    start: "Nagappattinam",
    legendTitle: "District Impact",
    metrics: ["people", "deaths", "sheltered", "camps", "homes", "crops"],
    totals: ["deaths", "crops"],
    // Published only for the whole state, so the map shows one figure for all of Tamil Nadu.
    whole: {
      name: "Tamil Nadu",
      at: [10.95, 78.25],
      districts: ["Ariyalur", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kancheepuram", "Kanniyakumari", "Karur", "Krishnagiri", "Madurai", "Nagappattinam", "Namakkal", "Perambalur", "Pudukkottai", "Ramanathapuram", "Salem", "Sivaganga", "Thanjavur", "The Nilgiris", "Theni", "Thiruvallur", "Thiruvarur", "Thoothukkudi", "Tiruchirappalli", "Tirunelveli", "Tiruppur", "Tiruvannamalai", "Vellore", "Viluppuram", "Virudunagar"],
      figures: {"sheltered": 3534, "homes": 1601},
      source: {"sheltered": "camp54", "homes": "jag"}
    },
    facts: [["3,534", "People in 54 relief camps, whole of Tamil Nadu", "camp54"], ["582", "Cattle lost, whole of Tamil Nadu", "jag"], ["1,601", "Homes damaged, whole of Tamil Nadu", "jag"]],
    hover: ["people", "deaths"],
    card: ["deaths", "crops"],
    rows: ["people", "deaths", "sheltered", "camps", "homes", "crops", "rain", "evacuated", "fed", "cut"],
    rare: ["evacuated", "fed", "cut"],
    classes: ["Very Low", "Low", "Medium", "High", "Very High"],
    breaks: {"rain": [1, 100, 150, 200, 250], "crops": [1, 1000, 10000, 25000, 50000], "deaths": [1, 2, 3, 4, 5], "camps": [1, 3, 6, 9, 12]},
    unit: {"crops": "hectares", "rain": "mm"},
    labels: {"crops": "Farmland flooded", "rain": "Highest rainfall", "evacuated": "Evacuated", "fed": "People given food", "cut": "Villages cut off"},
    // EDIT FIGURES HERE
    states: {
      "Cuddalore": {
        place: "Tamil Nadu",
        evacuated: null, deaths: null, crops: { n: 2023, text: "About 2,023" }, rain: { n: 120, text: "About 120" }, camps: null,
        notes: {crops: "5,000 acres of paddy under water near Chidambaram only.", rain: "Sethiathope, 24 hours to 8:30 am on 30 November."},
        source: {crops: "chid", rain: "imdd"}
      },
      "Puducherry": {
        place: "Union territory. Puducherry, Karaikal, Mahe and Yanam are drawn as one area.",
        what: "Waves over 10 feet high eroded the coast at Nallavadu. Fishermen moved more than 500 boats away from the shore.",
        evacuated: null, deaths: null, crops: { n: 6070, text: "About 6,070" }, rain: { n: 190, text: "About 190" }, camps: null,
        notes: {crops: "15,000 acres of paddy under water in Karaikal.", rain: "Karaikal, 24 hours to 8:30 am on 30 November. Puducherry town had about 70 mm.", camps: "91 relief centres were kept ready. No report of how many were used was found."},
        source: {crops: "kara", camps: "air", what: "air", rain: "imdd"}
      },
      "Nagappattinam": {
        place: "Tamil Nadu. Old district area, including today's Mayiladuthurai.",
        what: "About 9,000 acres of salt pans were damaged around Vedaranyam.",
        evacuated: null, deaths: 1, crops: 32000, rain: { n: 250, text: "About 250" }, camps: 12,
        notes: {rain: "Kodiyakarai, 24 hours to 8:30 am on 29 November. The next day Thiruvengadu in Mayiladuthurai had about 230 mm.", deaths: "R. Prathap, 19, was electrocuted in Sirkazhi, Mayiladuthurai.", crops: "Farmland flooded: Nagapattinam 24,000 and Mayiladuthurai 8,000.", camps: "Nagapattinam 10 and Mayiladuthurai 2."},
        source: {rain: ["dtn", "imdd"], deaths: "rep", crops: "uni", camps: "uni", what: "uni2"}
      },
      "Thiruvarur": {
        place: "Tamil Nadu",
        evacuated: null, deaths: null, crops: 15000, rain: { n: 140, text: "About 140" }, camps: 4,
        notes: {crops: "Farmland flooded.", rain: "Tiruvarur, 24 hours to 8:30 am on 30 November."},
        source: {crops: "uni", camps: "uni", rain: "imdd"}
      },
      "Thanjavur": {
        place: "Tamil Nadu",
        what: "More than 100 homes in Sundaram Meenangar stood in knee-deep water.",
        evacuated: null, deaths: 1, crops: { n: 4553, text: "About 4,553" }, rain: { n: 120, text: "About 120" }, camps: 2,
        notes: {deaths: "M. Renuka, 20, was killed when a wall collapsed near Kumbakonam.", crops: "11,250 acres of paddy under water, in a news report. A political party (CPI) said 13,100 acres.", rain: "Kurungulam, 24 hours to 8:30 am on 30 November."},
        source: {deaths: "rep", camps: "uni", crops: ["thanj", "cpi"], what: "thanj2", rain: "imdd"}
      },
      "Pudukkottai": {
        place: "Tamil Nadu",
        evacuated: null, deaths: null, crops: null, rain: { n: 100, text: "About 100" }, camps: 9,
        notes: {rain: "Mimisal, 24 hours to 8:30 am on 30 November."},
        source: {camps: "uni", rain: "imdd"}
      },
      "Ramanathapuram": {
        place: "Tamil Nadu",
        what: "Train services were suspended. A fishing boat broke loose at Rameswaram and was pushed ashore.",
        evacuated: { n: 40, text: "About 40" }, homes: { n: 10, text: "More than 10" }, deaths: null, crops: null, rain: { n: 130, text: "About 130" }, camps: 2,
        notes: {homes: "On the coast at Pamban, in rough seas.", evacuated: "From the Dhanushkodi fishing settlement to a school in Rameswaram.", rain: "Tondi and Thangachimadam, 24 hours to 8:30 am on 30 November."},
        source: {homes: "pamban", evacuated: "ram", camps: "uni", what: "ram", rain: "imdd"}
      },
      "Viluppuram": {
        place: "Tamil Nadu",
        evacuated: null, deaths: 1, crops: null, rain: null, camps: 7,
        notes: {deaths: "An accident with electricity, reported by the minister on 2 December."},
        source: {deaths: "jag", camps: "uni"}
      },
      "Thoothukkudi": {
        place: "Tamil Nadu",
        evacuated: null, deaths: 1, crops: null, rain: null, camps: null,
        notes: {deaths: "Palavesam, 80, a farmer in Srivaikuntam, was killed when a wall of the house collapsed."},
        source: {deaths: "rep"}
      },
      "Chennai": {
        place: "Tamil Nadu",
        fed: { n: 83600, text: "83,600 on 1 December" }, evacuated: null, deaths: null, crops: null, rain: { n: 260, text: "About 260" }, camps: null,
        notes: {fed: "By the city corporation. It was 32,500 on 30 November.", rain: "Parrys Corner and Ennore, 24 hours to 8:30 am on 2 December. The city average was 154 mm."},
        source: {rain: "dhc", fed: "tric"}
      },
      "Kancheepuram": {
        place: "Tamil Nadu. Old district area. The figures are for today's Chengalpattu.",
        evacuated: null, deaths: null, crops: null, rain: { n: 70, text: "About 70" }, camps: 1,
        notes: {rain: "Mahabalipuram, 24 hours to 8:30 am on 30 November."},
        source: {camps: "uni", rain: "imdd"}
      },
      "Vellore": {
        place: "Tamil Nadu. Old district area. The figure is for today's Ranipet.",
        evacuated: null, deaths: null, crops: null, rain: null, camps: 1,
        notes: {},
        source: {camps: "uni"}
      },
      "Nellore": {
        place: "Andhra Pradesh. Old district area, including parts of today's Tirupati district.",
        cut: { n: 20, text: "About 20 to 30" }, evacuated: null, deaths: 1, crops: { n: 3000, text: "About 3,000" }, rain: { n: 214, text: "About 214" }, camps: null,
        notes: {cut: "In Sullurpeta and Doravarichatram, now in Tirupati district.", rain: "Venkatachalam, from 8:30 am on 2 December to 6 am on 3 December.", deaths: "A young man was swept away at the Pottepalem culvert.", crops: "Paddy and other crops under water. Nearly 80% of paddy nurseries in several parts of Nellore were under water."},
        source: {rain: "nel", deaths: "nel2", crops: ["nel2", "nel"], cut: "nel"}
      }
    }
  },
  {
    id: "montha",
    map: "india",
    locale: "en-IN",
    labelZoom: 5.9,
    name: "India: Montha",
    short: "Cyclone Montha",
    country: "India",
    dates: "26 to 29 October 2025",
    at: [16.35, 81.7],
    side: "up",
    lineName: "State boundaries",
    theme: "red",
    title: "Cyclone Montha, India",
    intro: "The cyclone came ashore near Narasapuram, Andhra Pradesh, around midnight on 29 October 2025.",
    path: "The green line shows the storm's centre. Heavy rain reached much further, as far as north Telangana.",
    pathSource: "imdm",
    warning: "Figures are from news reports, mostly early district estimates from October and November 2025. Each one links to its source. Telangana's crop losses are from the state Agriculture Department's list of 12 November 2025, which counts losses above 33%. Only districts with a published impact figure are shown. Rainfall alone is not counted as impact. Coverage is partial, so the totals include only what was published for these districts.\n\"No data\" means no published figure was found, not that there was no damage. \"At least\" means the source gave a minimum or covered only part of the district.\nDistricts are drawn with their 2011 boundaries. For districts that have since been split, the notes say which part a figure covers.\nAndhra Pradesh's state count on 29 October was three deaths. The four shown here are from local reports.\nCyclone path: 12 positions from the map author's track file. The last one is a probable forecast, so it is hollow with a dashed line.\nThe Sri Lanka and India figures come from different kinds of sources, so they are not directly comparable.\nHighest rainfall is the wettest place reported in each district, not the district average.",
    empty: "No data for this area.",
    start: "East Godavari",
    marker: {"lat": 16.35, "lng": 81.7, "label": "Landfall, 29 Oct", "text": "Near Narasapuram, Andhra Pradesh, around midnight on 29 October 2025.", "source": ["imdm"]},
    legendTitle: "District Impact",
    metrics: ["evacuated", "crops", "deaths", "animals", "houses", "rain"],
    totals: ["evacuated", "crops", "deaths", "animals"],
    facts: [["18,00,000", "People affected, whole of Andhra Pradesh, early figure", "etvap"]],
    hover: ["evacuated", "deaths", "crops"],
    card: ["evacuated", "deaths"],
    rows: ["people", "evacuated", "deaths", "injuries", "animals", "crops", "horti", "houses", "roads", "power", "camps", "medical", "rain", "loss"],
    classes: ["Very Low", "Low", "Medium", "High", "Very High"],
    breaks: {"evacuated": [1, 1000, 5000, 10000, 30000], "crops": [1, 1000, 10000, 25000, 50000], "deaths": [1, 2, 3, 4, 5], "animals": [1, 10, 50, 100, 500], "houses": [1, 25, 50, 100, 200], "rain": [1, 50, 100, 200, 300]},
    unit: {"crops": "hectares", "horti": "hectares", "roads": "km", "rain": "mm", "loss": "crore rupees"},
    labels: {"houses": "Houses damaged", "evacuated": "Evacuated or sheltered", "rain": "Highest rainfall"},
    // EDIT FIGURES HERE
    states: {
      "Adilabad": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: 363, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: { n: 100, text: "About 100" }, loss: null,
        notes: {crops: "Loss above 33%, in acres: Mancherial 570, Nirmal 252, Adilabad 62 and Komaram Bheem Asifabad 13.", rain: "Mudhole, in today's Nirmal, 24 hours to 8:30 am on 30 October."},
        source: {crops: "tel27", rain: "imdm"}
      },
      "Nizamabad": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: 101, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: { n: 140, text: "About 140" }, loss: null,
        notes: {crops: "Loss above 33%, in acres: Nizamabad 250. None was listed for Kamareddy.", rain: "Armur and Nandipet, 24 hours to 8:30 am on 30 October."},
        source: {crops: "tel27", rain: "imdm"}
      },
      "Rangareddy": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: 343, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {crops: "Loss above 33%, in acres: Vikarabad 523, Rangareddy 316 and Medchal-Malkajgiri 7."},
        source: {crops: "tel27"}
      },
      "Srikakulam": {
        place: "Andhra Pradesh",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: { n: 350, text: "About 350" }, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {crops: "First estimate."},
        source: {crops: "sri"}
      },
      "Rayagada": {
        place: "Odisha",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: 2, roads: null, power: null, camps: null, medical: null, rain: 119.8, loss: null,
        notes: {houses: "Partly damaged, in Gudari and Ramnaguda.", rain: "Rayagada block, 24 hours to 8 am on 29 October."},
        source: {houses: "raya", rain: "obus"}
      },
      "Chittoor": {
        place: "Andhra Pradesh. The figures are for today's Tirupati district, which was partly in old Chittoor. Crops also include today's Chittoor.",
        people: { n: 2000, text: "Nearly 2,000" }, evacuated: 1698, deaths: 0, injuries: null, animals: 73, crops: { n: 214, text: "About 214" }, horti: 1.6, houses: 21, roads: 267, power: "Yes", camps: 38, medical: null, rain: null, loss: 38.21,
        notes: {deaths: "The district reported no deaths.", animals: "21 large and 52 small animals.", crops: "Tirupati 94 and Chittoor about 120. Most of it was paddy.", roads: "138 km of village roads and 129 km of main roads.", power: "85 substations and 93 high-tension poles."},
        source: {animals: "tir", crops: ["tir", "chit"], evacuated: "tir", houses: "tir", horti: "tir", people: "tir", deaths: "tir", loss: "tir", roads: "tir", camps: "tir", power: "tir"}
      },
      "East Godavari": {
        place: "Andhra Pradesh. Old district area, including today's Kakinada and Konaseema.",
        people: null, evacuated: { n: 35115, text: "At least 35,115" }, deaths: 3, injuries: 2, animals: null, crops: { n: 46493, text: "At least 46,493" }, horti: { n: 668, text: "At least 668" }, houses: { n: 61, text: "At least 61" }, roads: null, power: "Yes", camps: { n: 76, text: "At least 76" }, medical: null, rain: null, loss: null,
        notes: {evacuated: "Kakinada only. Konaseema and today's East Godavari are not included, because published figures vary.", camps: "Kakinada only.", deaths: "A woman in Mamidikuduru was killed by a falling tree. A fisherman drowned and a youth was swept out to sea in Kakinada.", injuries: "In Antarvedi, Konaseema.", crops: "Kakinada 21,711 (at least) and Konaseema 24,782. No figure found for today's East Godavari.", horti: "Banana and papaya in Kakinada only. This is also counted in crops.", houses: "Kakinada only.", power: "70 poles were damaged in Antarvedi."},
        source: {crops: ["kak", "crop115"], evacuated: "hindu", houses: "kak", injuries: "exc", deaths: "dead4", horti: "kak", camps: "hindu", power: "exc"}
      },
      "Guntur": {
        place: "Andhra Pradesh. Old district area, including today's Palnadu and Bapatla.",
        people: null, evacuated: { n: 9451, text: "At least 9,451" }, deaths: null, injuries: null, animals: null, crops: { n: 16859, text: "At least 16,859" }, horti: null, houses: null, roads: null, power: null, camps: { n: 153, text: "At least 153" }, medical: null, rain: null, loss: null,
        notes: {crops: "About 20,000 acres of paddy under water in Guntur and 21,658 acres of cotton in Palnadu. No area found for Bapatla.", evacuated: "People in shelters in today's Guntur only. No figures found for Palnadu or Bapatla.", camps: "Today's Guntur only."},
        source: {crops: "gun2", camps: "gun", evacuated: "gun"}
      },
      "Krishna": {
        place: "Andhra Pradesh. Old district area, including today's NTR district.",
        people: null, evacuated: { n: 13000, text: "More than 13,000" }, deaths: 1, injuries: { n: 1, text: "At least 1" }, animals: null, crops: 59479, horti: null, houses: null, roads: null, power: "Yes", camps: 232, medical: null, rain: null, loss: null,
        notes: {evacuated: "Krishna only, before landfall. No figure found for NTR.", camps: "Krishna only.", deaths: "Koya Subba Rao, when a tree fell in Kruthivennu.", injuries: "A woman in Mangalapuram, also hit by a tree.", crops: "Krishna 46,000 and NTR 13,479, from early reports.", power: "446 poles and 30 transformers.", loss: "No district figure found. The first estimate for the whole of Andhra Pradesh was ₹5,244 crore."},
        source: {crops: ["crop138", "crop115"], evacuated: "hindu", deaths: "np", loss: "loss", camps: "hindu", injuries: "np", power: "np"}
      },
      "Nellore": {
        place: "Andhra Pradesh",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: 144, medical: null, rain: null, loss: null,
        notes: {camps: "Rehabilitation centres open from the night of 26 October, before landfall.", deaths: "K. Jayamma was washed away near Gotlapalem, Manubolu. The report said the body had not been found."},
        source: {camps: "hansn", deaths: "dead4"}
      },
      "Prakasam": {
        place: "Andhra Pradesh",
        people: null, evacuated: 5393, deaths: 0, injuries: null, animals: 27, crops: 12570, horti: null, houses: 215, roads: null, power: null, camps: 112, medical: null, rain: null, loss: null,
        notes: {deaths: "The district reported no deaths.", crops: "Given to the central government team in November. The first estimate was 10,274."},
        source: {animals: "pra", deaths: "pra", crops: "pra2", evacuated: "pra", houses: "pra", camps: "pra"}
      },
      "Visakhapatnam": {
        place: "Andhra Pradesh. Old district area, including today's Anakapalli.",
        what: "Alluri Sitarama Raju, a new district made from parts of old Visakhapatnam and East Godavari, had 891 people evacuated to 19 camps, 290 houses and 150.6 hectares of crops damaged, and 4 cattle and 7 sheep lost. These are not added to the figures here.",
        people: null, evacuated: 7092, deaths: null, injuries: null, animals: null, crops: 1488.7, horti: 64.2, houses: 247, roads: 366.92, power: null, camps: 554, medical: null, rain: null, loss: null,
        notes: {evacuated: "Visakhapatnam 1,516 and Anakapalli 5,576.", camps: "Visakhapatnam 16 and Anakapalli 538.", crops: "Paddy. Visakhapatnam 107.7 and Anakapalli 1,381.", horti: "Anakapalli. None reported in Visakhapatnam.", houses: "Visakhapatnam 22 and Anakapalli 225.", roads: "Anakapalli only."},
        source: {what: "north", crops: "north", evacuated: "north", houses: "north", horti: "north", roads: "north", camps: "north"}
      },
      "West Godavari": {
        place: "Andhra Pradesh. Old district area, including today's Eluru.",
        what: "About 40 families in Kaikaluru, Eluru, were moved to relief camps.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: { n: 1, text: "At least 1" }, roads: null, power: null, camps: { n: 16, text: "At least 16" }, medical: null, rain: { n: 90, text: "About 90" }, loss: null,
        notes: {houses: "A house collapsed in Vadlakutithippa, Eluru.", rain: "Polavaram, in today's Eluru, 24 hours to 8:30 am on 30 October.", camps: "Opened in today's West Godavari before landfall.", evacuated: "The plan was to move 10,000 people in today's West Godavari. No report of the final number was found."},
        source: {houses: "etvap", what: "etvap", rain: "imdm", camps: "evac50", evacuated: "evac50"}
      },
      "Gajapati": {
        place: "Odisha",
        people: null, evacuated: { n: 10000, text: "Over 10,000" }, deaths: null, injuries: 1, animals: null, crops: null, horti: null, houses: { n: 1, text: "At least 1" }, roads: null, power: "Yes", camps: null, medical: null, rain: 150.5, loss: null,
        notes: {injuries: "When a mud house collapsed in Mohana.", houses: "A mud house in Mohana.", evacuated: "The most of any district in Odisha.", rain: "Goshani block.", camps: "No district figure found. Odisha opened 2,048 centres in eight districts."},
        source: {injuries: "ndrum", houses: "ndrum", rain: "dte", evacuated: "dte", camps: "opost", power: "trib"}
      },
      "Ganjam": {
        place: "Odisha",
        people: null, evacuated: { n: 1000, text: "About 1,000" }, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: "Yes", camps: null, medical: null, rain: 117.4, loss: null,
        notes: {evacuated: "From coastal blocks, by 27 October, before landfall.", rain: "Patrapur block."},
        source: {rain: "dte", evacuated: "dte2", power: "trib"}
      },
      "Koraput": {
        place: "Odisha",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: { n: 15, text: "About 15" }, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {houses: "Mud houses in Narayanpatna.", horti: "No damage figure found. About 3,500 hectares of potato were planted, and an official said there was no major crop damage."},
        source: {horti: "potato", houses: "kor"}
      },
      "Khammam": {
        place: "Telangana. Old district area, including today's Bhadradri Kothagudem.",
        people: null, evacuated: { n: 520, text: "Over 520" }, deaths: null, injuries: null, animals: null, crops: 1579, horti: null, houses: null, roads: null, power: null, camps: 6, medical: null, rain: null, loss: null,
        notes: {evacuated: "People in six centres, by 31 October.", deaths: "No confirmed death found. Truck driver Arepalli Murali was swept away at Jannaram on 29 October and was still missing that night.", crops: "Loss above 33%, in acres: Khammam 3,901. The first estimate was 63,852 acres."},
        source: {deaths: "truck", crops: ["tel27", "tel"], evacuated: "etv", camps: "etv"}
      },
      "Nalgonda": {
        place: "Telangana. Old district area, including today's Suryapet and Yadadri Bhuvanagiri.",
        people: null, evacuated: { n: 500, text: "At least 500" }, deaths: 1, injuries: null, animals: 32, crops: 5324, horti: null, houses: 63, roads: null, power: null, camps: null, medical: null, rain: { n: 190, text: "About 190" }, loss: null,
        notes: {rain: "Atmakur, in today's Yadadri Bhuvanagiri, 24 hours to 8:30 am on 30 October.", evacuated: "Students rescued from a residential school in Kommepally, Devarakonda.", deaths: "A man hit by a falling tree at Chandupatla, in today's Suryapet.", animals: "Cattle. Nalgonda 30 and Yadadri Bhuvanagiri 2.", crops: "Loss above 33%, in acres: Suryapet 7,476, Nalgonda 5,259 and Yadadri Bhuvanagiri 421. The first estimate was 1,08,401 acres.", houses: "Nalgonda 20 destroyed and 30 partly damaged, Yadadri Bhuvanagiri 13 partly damaged."},
        source: {rain: "imdm", animals: ["etv", "yad"], crops: ["tel27", "tel"], evacuated: "stud", houses: ["etv", "yad"], deaths: "sury"}
      },
      "Warangal": {
        place: "Telangana. Old district area, including today's Hanamkonda, Mahabubabad and Jangaon.",
        people: null, evacuated: { n: 2000, text: "About 2,000" }, deaths: 5, injuries: null, animals: { n: 145, text: "At least 145" }, crops: 19547, horti: null, houses: null, roads: null, power: "Yes", camps: 13, medical: null, rain: 419, loss: null,
        notes: {evacuated: "Warangal and Hanamkonda.", camps: "Warangal 9 and Hanamkonda 4.", deaths: "Three in Mahabubabad, one in Hanamkonda and one in Warangal. A student was also missing.", animals: "One shepherd lost 30 sheep and another lost 110 animals, including sheep and poultry. Five cattle were lost in Hanamkonda.", crops: "Loss above 33%, in acres: Warangal 19,736, Hanamkonda 11,310, Jangaon 8,457, Mahabubabad 8,318 and Jayashankar Bhupalpally 481. The first estimate was 2,15,972 acres.", rain: "Bheemadevarapalle, Hanamkonda.", power: "Two transformers and 26 poles in Hanamkonda."},
        source: {animals: ["war5", "fringe"], crops: ["tel27", "tel"], rain: "stud", evacuated: "shel", deaths: "war5", camps: "shel", power: "fringe"}
      },
      "Kurnool": {
        place: "Andhra Pradesh. The figures are for today's Nandyal district only.",
        what: "Montha affected 244 villages in 27 of the 30 mandals in Nandyal.",
        people: { n: 17055, text: "About 17,055" }, evacuated: null, deaths: null, injuries: null, animals: null, crops: { n: 36948, text: "At least 36,948" }, horti: { n: 744, text: "At least 744" }, houses: { n: 7000, text: "About 7,000" }, roads: { n: 142.85, text: "About 143" }, power: null, camps: { n: 36, text: "At least 36" }, medical: null, rain: null, loss: { n: 16.86, text: "At least 16.86" },
        notes: {crops: "Includes 744 hectares of fruit and vegetables.", houses: "897 of them badly damaged.", loss: "Does not include farm losses."},
        source: {people: "nan", crops: "nan", horti: "nan", houses: "nan", roads: "nan", camps: "nan", loss: "nan", what: "nan"}
      },
      "Vizianagaram": {
        place: "Andhra Pradesh. The figures are for today's Vizianagaram district.",
        what: "Parvathipuram Manyam, a new district made from parts of old Vizianagaram and Srikakulam, had 904 hectares of crops and 29 houses damaged and no casualties. These are not added to the figures here.",
        people: null, evacuated: 905, deaths: null, injuries: null, animals: null, crops: 2761.6, horti: 4, houses: 90, roads: { n: 99, text: "About 99" }, power: null, camps: 29, medical: null, rain: null, loss: 110.78,
        notes: {horti: "This is also counted in crops.", loss: "Damage to public property."},
        source: {evacuated: "north", crops: "north", horti: "north", houses: "north", roads: "north", camps: "north", loss: "north", what: "north"}
      },
      "Karimnagar": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: 5134, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: { n: 310, text: "About 310" }, loss: null,
        notes: {crops: "Loss above 33%, in acres: Karimnagar 11,473, Jagtial 1,157 and Rajanna Sircilla 55. The first estimate was 23,549 acres.", rain: "Chigurumamidi, 24 hours to 8:30 am on 30 October."},
        source: {crops: ["tel27", "tel"], rain: "imdm"}
      },
      "Mahbubnagar": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: 10468, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {crops: "Loss above 33%, in acres: Nagarkurnool 23,509, Wanaparthy 1,884, Mahabubnagar 463 and Jogulamba Gadwal 12. The first estimate was 34,227 acres."},
        source: {crops: ["tel27", "tel"]}
      },
      "Medak": {
        place: "Telangana. Old district area.",
        people: null, evacuated: null, deaths: { n: 2, text: "At least 2" }, injuries: null, animals: null, crops: 4763, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: { n: 200, text: "About 200" }, loss: null,
        notes: {deaths: "In today's Siddipet. A couple on a two-wheeler were swept away at an overflowing stream.", crops: "Loss above 33%, in acres: Siddipet 5,277, Sangareddy 4,858 and Medak 1,634. The first estimate was 1,863 acres.", rain: "Nanganur, 24 hours to 8:30 am on 30 October."},
        source: {deaths: "pti6", crops: ["tel27", "tel"], rain: "imdm"}
      }
    }
  }
];

// What people choose on the map. "parts" are the ids above. Each country keeps its own totals, measures and sources.
const CYCLONES = [
  {
    id: "ditwah",
    parts: ["ditwah", "ditwah-india"],
    short: "Cyclone Ditwah",
    button: "Ditwah",
    dates: "26 November to 3 December 2025",
    at: [9.6, 80.4],
    side: "down",
    lineName: "State and province boundaries",
    labelZoom: 5.9,
    title: "Cyclone Ditwah",
    intro: "The storm crossed Sri Lanka's east side from 27 to 29 November 2025, then moved up along India's Tamil Nadu coast.",
    path: "The green line shows the storm's centre. Rain, floods and landslides reached much further.",
    pathSource: "pdna",
    start: "Kandy",
    metrics: ["deaths", "people", "crops", "camps", "sheltered", "homes"],
    labels: {"crops": "Farmland flooded", "sheltered": "People in shelters", "camps": "Relief camps", "homes": "Homes damaged"},
    hints: {
      "people": "No count of people affected was published for India.",
      "sheltered": "Sri Lanka on 11 December. India on 2 December, for the whole of Tamil Nadu only.",
      "camps": "Sri Lanka's safety centres on 11 December. India's relief camps on 30 November.",
      "homes": "Destroyed and partly damaged homes. India's figure is for the whole of Tamil Nadu only.",
      "crops": "Paddy land only in Sri Lanka."
    },
    marker: {"lat": 7.2, "lng": 81.8, "label": "Landfall, 27 Nov", "text": "East coast of Sri Lanka, between Pottuvil and Batticaloa, 27 November 2025. The point is the first position the India Meteorological Department gave over the coast, at 2:30 pm. The World Meteorological Organization also gives 27 November. Sri Lanka's needs assessment gives 28 November.", "source": ["mausam", "wmo", "pdna"]},
    markerNote: ["No landfall is marked in India. The storm weakened off the Tamil Nadu coast. On the night of 2 December it was about 25 km out at sea, and by the next morning only a low pressure area was left over the coast.", "imdlast", "mausam"],
    // Main landslides named in published reports. Points are villages or towns from OpenStreetMap and Wikipedia, so they are approximate.
    slides: [
      {"name": "Nelummala", "lat": 7.3521, "lng": 80.9506, "text": "31 people died in this village in Minipe, Kandy, on 27 November.", "near": "Shown at Hasalaka, the nearest town.", "source": ["nelu"]},
      {"name": "Rambuk-ela", "lat": 7.4295, "lng": 80.5889, "text": "29 deaths were confirmed by a local mosque federation. The landslide hit this village near Alawathugoda, Kandy, late on 28 November.", "source": ["ruk"]},
      {"name": "Hadabima", "lat": 7.2241, "lng": 80.6181, "text": "24 people were buried in this village near Peradeniya, Kandy, on 27 November.", "near": "Shown at Sarasavigama, the village just below.", "source": ["hada", "hada2"]},
      {"name": "Gangoda", "side": "left", "lat": 7.3087, "lng": 80.8924, "text": "The village in Ududumbara, Kandy, was buried. Nearly 20 people were reported missing on 27 November.", "source": ["gang", "st"]},
      {"name": "Thulhiriya", "lat": 7.2710, "lng": 80.2205, "text": "At least 9 people died and 21 were missing at Monroviyawatte, Kegalle, by 29 November.", "near": "Shown at Thulhiriya town.", "source": ["st"]},
      {"name": "Munwatta", "lat": 7.1152, "lng": 80.8121, "text": "6 people died and 4 were missing in this part of Walapane, Nuwara Eliya, in the last days of November.", "source": ["st"]},
      {"name": "Nawalapitiya", "side": "left", "lat": 7.0559, "lng": 80.5350, "text": "3 members of one family died on Old Railway Yard Road, in Kandy district.", "near": "Shown at the town centre.", "source": ["st"]},
      {"name": "Mawathura", "side": "bottom", "lat": 7.0883, "lng": 80.5737, "text": "13 homes were flattened in this Kandy village. The report gives no number of deaths.", "source": ["mawa"]},
      {"name": "Kahataruppa", "lat": 7.0261, "lng": 81.1142, "text": "One of several landslides in Badulla district. Together they left 2 dead and 11 missing by 27 November.", "source": ["bad"]}
    ]
  },
  {
    id: "montha",
    parts: ["montha"],
    short: "Cyclone Montha",
    button: "Montha"
  }
];
