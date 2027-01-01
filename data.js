// EDIT THIS FILE to change what the map says. Save it, then refresh the page.
// Every figure has a source: the short name after "source" points to the list below. null means no published figure was found.
// The map author's first figures are in the folder "disaster-map-original-figures", with a list of every change.

const SOURCES = {
  dmc11: ["Disaster Management Centre, Sri Lanka, 11 Dec 2025, 6 am", "https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_0600hrs_on_2025__1765414348.pdf"],
  dmc5: ["Disaster Management Centre, Sri Lanka, 5 Dec 2025, 6 pm", "https://www.dmc.gov.lk/images/dmcreports/Situation_Report_at_1800hrs_on_2025__1764939507.pdf"],
  dm: ["Daily Mirror (Department of Agriculture and FAO), 19 Dec 2025", "https://www.dailymirror.lk/breaking-news/175-000-hectares-of-croplands-destroyed-will-there-be-a-food-security-crisis/108-328289"],
  st: ["Sunday Times, Sri Lanka, 30 Nov 2025", "https://www.sundaytimes.lk/251130/news/ditwah-leaves-carnage-and-catastrophe-in-its-wake-20-districts-badly-hit-622570.html"],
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
  shel: ["Siasat, shelters in Warangal and Hanamkonda", "https://www.siasat.com/2000-shifted-to-shelters-as-heavy-rains-lash-warangal-hanamkonda-3289528/"]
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
    warning: "Most figures are from the Disaster Management Centre report of 11 December 2025. People and families affected in Gampaha are from its 5 December report. The totals add up these districts, so they mix the two dates. Later reports changed some numbers. Paddy land is from the Department of Agriculture and FAO. \"None listed\" means the report has no number there. \"No data\" means no published figure was found.",
    empty: "No figures for this district.",
    start: "Kandy",
    legendTitle: "District Impact",
    metrics: ["people", "deaths", "missing", "housesFull", "crops"],
    totals: ["people", "deaths", "missing"],
    hover: ["people", "deaths", "missing"],
    card: ["people", "deaths"],
    rows: ["people", "families", "deaths", "missing", "housesFull", "housesPart", "centres", "centreFamilies", "centrePeople", "crops"],
    classes: ["Very Low", "Low", "Medium", "High", "Very High"],
    breaks: {"people": [1, 10000, 30000, 70000, 150000], "deaths": [1, 5, 15, 50, 100], "missing": [1, 5, 10, 30, 50], "housesFull": [1, 50, 200, 400, 1000], "crops": [1, 12000, 15000, 20000, 30000]},
    unit: {"crops": "hectares"},
    labels: {"crops": "Paddy land flooded"},
    nil: {"families": "None listed", "people": "None listed", "deaths": "None listed", "missing": "None listed", "housesFull": "None listed", "housesPart": "None listed", "centres": "None listed", "centreFamilies": "None listed", "centrePeople": "None listed"},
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
        notes: {people: "From the report of 5 December. The 11 December report shows only 888 people here."},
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
    warning: "Every figure has a link to where it was published. Most are early news reports of district estimates, so final numbers may differ. Many districts published little, so \"No data\" does not mean there was no damage, and these totals are lower than the real ones. Districts are drawn with their 2011 boundaries. \"At least\" means the source gave a minimum or covered only part of the old district. Andhra Pradesh counted three deaths on 29 October, but local reports describe the four shown here.",
    empty: "No data for this area.",
    start: "East Godavari",
    marker: {"lat": 16.35, "lng": 81.7, "label": "Landfall"},
    legendTitle: "District Impact",
    metrics: ["evacuated", "crops", "deaths", "animals", "houses"],
    totals: ["evacuated", "crops", "deaths", "animals"],
    hover: ["evacuated", "deaths", "crops"],
    card: ["evacuated", "deaths"],
    rows: ["people", "evacuated", "deaths", "injuries", "animals", "crops", "horti", "houses", "roads", "power", "camps", "medical", "rain", "loss"],
    classes: ["Very Low", "Low", "Medium", "High", "Very High"],
    breaks: {"evacuated": [1, 1000, 5000, 10000, 30000], "crops": [1, 1000, 10000, 25000, 50000], "deaths": [1, 2, 3, 4, 5], "animals": [1, 10, 50, 100, 500], "houses": [1, 25, 50, 100, 200]},
    unit: {"crops": "hectares", "horti": "hectares", "roads": "km", "rain": "mm", "loss": "crore rupees"},
    labels: {"houses": "Houses damaged", "evacuated": "Evacuated or sheltered"},
    // EDIT FIGURES HERE
    states: {
      "Chittoor": {
        place: "Andhra Pradesh. The figures are for today's Tirupati district, which was partly in old Chittoor.",
        people: { n: 2000, text: "Nearly 2,000" }, evacuated: 1698, deaths: 0, injuries: null, animals: 73, crops: 94, horti: 1.6, houses: 21, roads: 267, power: "Yes", camps: 38, medical: null, rain: null, loss: 38.21,
        notes: {deaths: "The district reported no deaths.", animals: "21 large and 52 small animals.", crops: "92 hectares were paddy.", roads: "138 km of village roads and 129 km of main roads.", power: "85 substations and 93 high-tension poles."},
        source: {animals: "tir", crops: "tir", evacuated: "tir", houses: "tir", horti: "tir", people: "tir", deaths: "tir", loss: "tir", roads: "tir", camps: "tir", power: "tir"}
      },
      "East Godavari": {
        place: "Andhra Pradesh. Old district area, including today's Kakinada and Konaseema.",
        people: null, evacuated: { n: 35115, text: "At least 35,115" }, deaths: 3, injuries: 2, animals: null, crops: { n: 46493, text: "At least 46,493" }, horti: { n: 668, text: "At least 668" }, houses: { n: 61, text: "At least 61" }, roads: null, power: "Yes", camps: { n: 76, text: "At least 76" }, medical: null, rain: null, loss: null,
        notes: {evacuated: "Kakinada only. Reports for Konaseema and today's East Godavari disagree, so they are not added.", camps: "Kakinada only.", deaths: "A woman in Mamidikuduru was killed by a falling tree. A fisherman drowned and a youth was swept out to sea in Kakinada.", injuries: "In Antarvedi, Konaseema.", crops: "Kakinada 21,711 (at least) and Konaseema 24,782. No figure found for today's East Godavari.", horti: "Banana and papaya in Kakinada only. This is also counted in crops.", houses: "Kakinada only.", power: "70 poles were damaged in Antarvedi."},
        source: {crops: ["kak", "crop115"], evacuated: "hindu", houses: "kak", injuries: "exc", deaths: "dead4", horti: "kak", camps: "hindu", power: "exc"}
      },
      "Guntur": {
        place: "Andhra Pradesh. Old district area, including today's Palnadu and Bapatla.",
        people: null, evacuated: { n: 9451, text: "At least 9,451" }, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: { n: 153, text: "At least 153" }, medical: null, rain: null, loss: null,
        notes: {evacuated: "People in shelters in today's Guntur only. No figures found for Palnadu or Bapatla.", camps: "Today's Guntur only."},
        source: {camps: "gun", evacuated: "gun"}
      },
      "Krishna": {
        place: "Andhra Pradesh. Old district area, including today's NTR district.",
        people: null, evacuated: { n: 13000, text: "More than 13,000" }, deaths: 1, injuries: { n: 1, text: "At least 1" }, animals: null, crops: 59479, horti: null, houses: null, roads: null, power: "Yes", camps: 232, medical: null, rain: null, loss: null,
        notes: {evacuated: "Krishna only, before landfall. No figure found for NTR.", camps: "Krishna only.", deaths: "Koya Subba Rao, when a tree fell in Kruthivennu.", injuries: "A woman in Mangalapuram, also hit by a tree.", crops: "Krishna 46,000 and NTR 13,479, from early reports.", power: "446 poles and 30 transformers.", loss: "No district figure found. The first estimate for the whole of Andhra Pradesh was ₹5,244 crore."},
        source: {crops: ["crop138", "crop115"], evacuated: "hindu", deaths: "np", loss: "loss", camps: "hindu", injuries: "np", power: "np"}
      },
      "Nellore": {
        place: "Andhra Pradesh",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {deaths: "K. Jayamma was washed away near Gotlapalem, Manubolu. The report said the body had not been found."},
        source: {deaths: "dead4"}
      },
      "Prakasam": {
        place: "Andhra Pradesh",
        people: null, evacuated: 5393, deaths: 0, injuries: null, animals: 27, crops: 12570, horti: null, houses: 215, roads: null, power: null, camps: 112, medical: null, rain: null, loss: null,
        notes: {deaths: "The district reported no deaths.", crops: "Given to the central government team in November. The first estimate was 10,274."},
        source: {animals: "pra", deaths: "pra", crops: "pra2", evacuated: "pra", houses: "pra", camps: "pra"}
      },
      "Srikakulam": {
        place: "Andhra Pradesh",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {},
        source: {}
      },
      "Visakhapatnam": {
        place: "Andhra Pradesh. Old district area, including today's Anakapalli.",
        people: null, evacuated: 7092, deaths: null, injuries: null, animals: null, crops: 1488.7, horti: 64.2, houses: 247, roads: 366.92, power: null, camps: 554, medical: null, rain: null, loss: null,
        notes: {evacuated: "Visakhapatnam 1,516 and Anakapalli 5,576.", camps: "Visakhapatnam 16 and Anakapalli 538.", crops: "Paddy. Visakhapatnam 107.7 and Anakapalli 1,381.", horti: "Anakapalli. None reported in Visakhapatnam.", houses: "Visakhapatnam 22 and Anakapalli 225.", roads: "Anakapalli only."},
        source: {crops: "north", evacuated: "north", houses: "north", horti: "north", roads: "north", camps: "north"}
      },
      "West Godavari": {
        place: "Andhra Pradesh. Old district area, including today's Eluru.",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: { n: 16, text: "At least 16" }, medical: null, rain: null, loss: null,
        notes: {camps: "Opened in today's West Godavari before landfall.", evacuated: "The plan was to move 10,000 people in today's West Godavari. No report of the final number was found."},
        source: {camps: "evac50", evacuated: "evac50"}
      },
      "Gajapati": {
        place: "Odisha",
        people: null, evacuated: { n: 10000, text: "Over 10,000" }, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: "Yes", camps: null, medical: null, rain: 150.5, loss: null,
        notes: {evacuated: "The most of any district in Odisha.", rain: "Goshani block.", camps: "No district figure found. Odisha opened 2,048 centres in eight districts."},
        source: {rain: "dte", evacuated: "dte", camps: "opost", power: "trib"}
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
      "Malkangiri": {
        place: "Odisha",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {},
        source: {}
      },
      "Chennai": {
        place: "Tamil Nadu",
        people: null, evacuated: null, deaths: null, injuries: null, animals: null, crops: null, horti: null, houses: null, roads: null, power: null, camps: 215, medical: 574, rain: 8.8, loss: null,
        notes: {camps: "Set up by Greater Chennai Corporation.", rain: "Nungambakkam and Meenambakkam, in the 12 hours to 5:30 pm on 28 October."},
        source: {rain: "chr", medical: "chen", camps: "chen"}
      },
      "Khammam": {
        place: "Telangana. Old district area, including today's Bhadradri Kothagudem.",
        people: null, evacuated: { n: 520, text: "Over 520" }, deaths: null, injuries: null, animals: null, crops: 25840, horti: null, houses: null, roads: null, power: null, camps: 6, medical: null, rain: null, loss: null,
        notes: {evacuated: "People in six centres, by 31 October.", deaths: "No confirmed death found. Truck driver Arepalli Murali was swept away at Jannaram on 29 October and was still missing that night.", crops: "Khammam 62,400 acres and Bhadradri Kothagudem 1,452 acres. Early figures."},
        source: {deaths: "truck", crops: "tel", evacuated: "etv", camps: "etv"}
      },
      "Nalgonda": {
        place: "Telangana. Old district area, including today's Suryapet.",
        people: null, evacuated: { n: 500, text: "At least 500" }, deaths: 1, injuries: null, animals: 30, crops: 43868, horti: null, houses: 50, roads: null, power: null, camps: null, medical: null, rain: null, loss: null,
        notes: {evacuated: "Students rescued from a residential school in Kommepally, Devarakonda.", deaths: "A man hit by a falling tree at Chandupatla, in today's Suryapet.", animals: "Cattle, in today's Nalgonda.", crops: "Nalgonda 52,071 acres and Suryapet 56,330 acres. Early figures.", houses: "20 destroyed and 30 partly damaged, in today's Nalgonda."},
        source: {animals: "etv", crops: "tel", evacuated: "stud", houses: "etv", deaths: "sury"}
      },
      "Warangal": {
        place: "Telangana. Old district area, including today's Hanamkonda, Mahabubabad and Jangaon.",
        people: null, evacuated: { n: 2000, text: "About 2,000" }, deaths: 5, injuries: null, animals: { n: 145, text: "At least 145" }, crops: 87401, horti: null, houses: null, roads: null, power: "Yes", camps: 13, medical: null, rain: 419, loss: null,
        notes: {evacuated: "Warangal and Hanamkonda.", camps: "Warangal 9 and Hanamkonda 4.", deaths: "Three in Mahabubabad, one in Hanamkonda and one in Warangal. A student was also missing.", animals: "One shepherd lost 30 sheep and another lost 110 animals, including sheep and poultry. Five cattle were lost in Hanamkonda.", crops: "Warangal 1,30,200 acres, Hanamkonda 34,718, Mahabubabad 26,029 and Jangaon 25,025. Early figures.", rain: "Bheemadevarapalle, Hanamkonda.", power: "Two transformers and 26 poles in Hanamkonda."},
        source: {animals: ["war5", "fringe"], crops: "tel", rain: "stud", evacuated: "shel", deaths: "war5", camps: "shel", power: "fringe"}
      }
    }
  }
];
