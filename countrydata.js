// =================================================================
// 0. API KEY SETUP
// =================================================================
// ⚠️ IMPORTANT: Replace 'YOUR_OPENWEATHER_API_KEY' with your actual key
const WEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; 
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

let timeUpdateInterval; // Global variable to store the interval reference

// =================================================================
// 1. EXPANDED COUNTRY DATA (countrydata)
// (Using your existing comprehensive dataset)
// =================================================================
const countrydata = [
    // --- Africa (10) ---
    {
        image: "https://flagcdn.com/dz.svg",
        countryname: "Algeria",
        countrypulation: "Population:",
        populationnumber: "44,700,000",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Algiers",
        nativeName: "Al-Jazā'ir",
        subRegion: "Northern Africa",
        topLevelDomain: ".dz",
        currencies: "Algerian Dinar",
        languages: "Arabic",
        borderCountries: ["TUN", "LBY", "NER", "MLI", "MRT", "ESH", "MAR"],
        timezones: ["Africa/Algiers"] // Added timezone for better time lookup
    },
    {
        image: "https://flagcdn.com/ng.svg",
        countryname: "Nigeria",
        countrypulation: "Population:",
        populationnumber: "211,400,000",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Abuja",
        nativeName: "Nigeria",
        subRegion: "Western Africa",
        topLevelDomain: ".ng",
        currencies: "Nigerian Naira",
        languages: "English",
        borderCountries: ["BEN", "NER", "CMR", "TCD"],
        timezones: ["Africa/Lagos"] 
    },
    {
        image: "https://flagcdn.com/za.svg",
        countryname: "South Africa",
        countrypulation: "Population:",
        populationnumber: "59,308,690",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Pretoria",
        nativeName: "South Africa",
        subRegion: "Southern Africa",
        topLevelDomain: ".za",
        currencies: "South African Rand",
        languages: "Zulu, Xhosa, Afrikaans, English",
        borderCountries: ["BWA", "LSO", "MOZ", "NAM", "SWZ", "ZWE"],
        timezones: ["Africa/Johannesburg"] 
    },
    {
        image: "https://flagcdn.com/ke.svg",
        countryname: "Kenya",
        countrypulation: "Population:",
        populationnumber: "53,771,300",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Nairobi",
        nativeName: "Kenya",
        subRegion: "Eastern Africa",
        topLevelDomain: ".ke",
        currencies: "Kenyan Shilling",
        languages: "Swahili, English",
        borderCountries: ["ETH", "SOM", "SSD", "TZA", "UGA"],
        timezones: ["Africa/Nairobi"] 
    },
    {
        image: "https://flagcdn.com/eg.svg",
        countryname: "Egypt",
        countrypulation: "Population:",
        populationnumber: "102,334,403",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Cairo",
        nativeName: "Miṣr",
        subRegion: "Northern Africa",
        topLevelDomain: ".eg",
        currencies: "Egyptian Pound",
        languages: "Arabic",
        borderCountries: ["ISR", "LBY", "SDN"],
        timezones: ["Africa/Cairo"] 
    },
    {
        image: "https://flagcdn.com/gh.svg",
        countryname: "Ghana",
        countrypulation: "Population:",
        populationnumber: "31,072,940",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Accra",
        nativeName: "Ghana",
        subRegion: "Western Africa",
        topLevelDomain: ".gh",
        currencies: "Ghana Cedi",
        languages: "English",
        borderCountries: ["BFA", "CIV", "TGO"],
        timezones: ["Africa/Accra"] 
    },
    {
        image: "https://flagcdn.com/ma.svg",
        countryname: "Morocco",
        countrypulation: "Population:",
        populationnumber: "36,910,558",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Rabat",
        nativeName: "Al-Maġrib",
        subRegion: "Northern Africa",
        topLevelDomain: ".ma",
        currencies: "Moroccan Dirham",
        languages: "Arabic, Berber",
        borderCountries: ["DZA", "ESH", "ESP"],
        timezones: ["Africa/Casablanca"] 
    },
    {
        image: "https://flagcdn.com/sd.svg",
        countryname: "Sudan",
        countrypulation: "Population:",
        populationnumber: "43,849,266",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Khartoum",
        nativeName: "As-Sūdān",
        subRegion: "Northern Africa",
        topLevelDomain: ".sd",
        currencies: "Sudanese Pound",
        languages: "Arabic, English",
        borderCountries: ["CAF", "TCD", "EGY", "ERI", "ETH", "LBY", "SSD"],
        timezones: ["Africa/Khartoum"] 
    },
    {
        image: "https://flagcdn.com/mg.svg",
        countryname: "Madagascar",
        countrypulation: "Population:",
        populationnumber: "27,691,019",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Antananarivo",
        nativeName: "Madagasikara",
        subRegion: "Eastern Africa",
        topLevelDomain: ".mg",
        currencies: "Malagasy Ariary",
        languages: "Malagasy, French",
        borderCountries: [],
        timezones: ["Indian/Antananarivo"] 
    },
    {
        image: "https://flagcdn.com/zm.svg",
        countryname: "Zambia",
        countrypulation: "Population:",
        populationnumber: "18,383,956",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Lusaka",
        nativeName: "Zambia",
        subRegion: "Eastern Africa",
        topLevelDomain: ".zm",
        currencies: "Zambian Kwacha",
        languages: "English",
        borderCountries: ["AGO", "BWA", "COD", "MWI", "MOZ", "NAM", "TZA", "ZWE"],
        timezones: ["Africa/Lusaka"] 
    },

    // --- Americas (10) ---
    {
        image: "https://flagcdn.com/us.svg",
        countryname: "United States",
        countrypulation: "Population:",
        populationnumber: "331,002,651",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Washington D.C.",
        nativeName: "United States",
        subRegion: "North America",
        topLevelDomain: ".us",
        currencies: "United States Dollar",
        languages: "English",
        borderCountries: ["CAN", "MEX"],
        timezones: ["America/New_York"]
    },
    {
        image: "https://flagcdn.com/ca.svg",
        countryname: "Canada",
        countrypulation: "Population:",
        populationnumber: "37,742,154",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Ottawa",
        nativeName: "Canada",
        subRegion: "North America",
        topLevelDomain: ".ca",
        currencies: "Canadian Dollar",
        languages: "English, French",
        borderCountries: ["USA"],
        timezones: ["America/Toronto"]
    },
    {
        image: "https://flagcdn.com/mx.svg",
        countryname: "Mexico",
        countrypulation: "Population:",
        populationnumber: "128,932,753",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Mexico City",
        nativeName: "México",
        subRegion: "North America",
        topLevelDomain: ".mx",
        currencies: "Mexican Peso",
        languages: "Spanish",
        borderCountries: ["BLZ", "GTM", "USA"],
        timezones: ["America/Mexico_City"]
    },
    {
        image: "https://flagcdn.com/br.svg",
        countryname: "Brazil",
        countrypulation: "Population:",
        populationnumber: "212,559,417",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Brasília",
        nativeName: "Brasil",
        subRegion: "South America",
        topLevelDomain: ".br",
        currencies: "Brazilian Real",
        languages: "Portuguese",
        borderCountries: ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
        timezones: ["America/Sao_Paulo"]
    },
    {
        image: "https://flagcdn.com/ar.svg",
        countryname: "Argentina",
        countrypulation: "Population:",
        populationnumber: "45,195,774",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Buenos Aires",
        nativeName: "Argentina",
        subRegion: "South America",
        topLevelDomain: ".ar",
        currencies: "Argentine Peso",
        languages: "Spanish",
        borderCountries: ["BOL", "BRA", "CHL", "PRY", "URY"],
        timezones: ["America/Argentina/Buenos_Aires"]
    },
    {
        image: "https://flagcdn.com/cl.svg",
        countryname: "Chile",
        countrypulation: "Population:",
        populationnumber: "19,107,216",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Santiago",
        nativeName: "Chile",
        subRegion: "South America",
        topLevelDomain: ".cl",
        currencies: "Chilean Peso",
        languages: "Spanish",
        borderCountries: ["ARG", "BOL", "PER"],
        timezones: ["America/Santiago"]
    },
    {
        image: "https://flagcdn.com/co.svg",
        countryname: "Colombia",
        countrypulation: "Population:",
        populationnumber: "50,882,891",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Bogotá",
        nativeName: "Colombia",
        subRegion: "South America",
        topLevelDomain: ".co",
        currencies: "Colombian Peso",
        languages: "Spanish",
        borderCountries: ["BRA", "ECU", "PAN", "PER", "VEN"],
        timezones: ["America/Bogota"]
    },
    {
        image: "https://flagcdn.com/cu.svg",
        countryname: "Cuba",
        countrypulation: "Population:",
        populationnumber: "11,326,616",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Havana",
        nativeName: "Cuba",
        subRegion: "Caribbean",
        topLevelDomain: ".cu",
        currencies: "Cuban Peso",
        languages: "Spanish",
        borderCountries: [],
        timezones: ["America/Havana"]
    },
    {
        image: "https://flagcdn.com/jm.svg",
        countryname: "Jamaica",
        countrypulation: "Population:",
        populationnumber: "2,961,167",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Kingston",
        nativeName: "Jamaica",
        subRegion: "Caribbean",
        topLevelDomain: ".jm",
        currencies: "Jamaican Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["America/Jamaica"]
    },
    {
        image: "https://flagcdn.com/pe.svg",
        countryname: "Peru",
        countrypulation: "Population:",
        populationnumber: "32,971,854",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Lima",
        nativeName: "Perú",
        subRegion: "South America",
        topLevelDomain: ".pe",
        currencies: "Peruvian Sol",
        languages: "Spanish",
        borderCountries: ["BOL", "BRA", "CHL", "COL", "ECU"],
        timezones: ["America/Lima"]
    },

    // --- Asia (10) ---
    {
        image: "https://flagcdn.com/cn.svg",
        countryname: "China",
        countrypulation: "Population:",
        populationnumber: "1,444,216,107",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Beijing",
        nativeName: "Zhōngguó",
        subRegion: "Eastern Asia",
        topLevelDomain: ".cn",
        currencies: "Chinese Yuan",
        languages: "Mandarin",
        borderCountries: ["AFG", "BTN", "MMR", "HKG", "IND", "KAZ", "PRK", "KGZ", "LAO", "MAC", "MNG", "PAK", "RUS", "TJK", "VNM"],
        timezones: ["Asia/Shanghai"]
    },
    {
        image: "https://flagcdn.com/in.svg",
        countryname: "India",
        countrypulation: "Population:",
        populationnumber: "1,380,004,385",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "New Delhi",
        nativeName: "Bhārat",
        subRegion: "Southern Asia",
        topLevelDomain: ".in",
        currencies: "Indian Rupee",
        languages: "Hindi, English",
        borderCountries: ["BGD", "BTN", "MMR", "CHN", "NPL", "PAK"],
        timezones: ["Asia/Kolkata"]
    },
    {
        image: "https://flagcdn.com/jp.svg",
        countryname: "Japan",
        countrypulation: "Population:",
        populationnumber: "126,476,461",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Tokyo",
        nativeName: "Nippon",
        subRegion: "Eastern Asia",
        topLevelDomain: ".jp",
        currencies: "Japanese Yen",
        languages: "Japanese",
        borderCountries: [],
        timezones: ["Asia/Tokyo"]
    },
    {
        image: "https://flagcdn.com/kr.svg",
        countryname: "South Korea",
        countrypulation: "Population:",
        populationnumber: "51,780,579",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Seoul",
        nativeName: "Daehan Minguk",
        subRegion: "Eastern Asia",
        topLevelDomain: ".kr",
        currencies: "South Korean Won",
        languages: "Korean",
        borderCountries: ["PRK"],
        timezones: ["Asia/Seoul"]
    },
    {
        image: "https://flagcdn.com/id.svg",
        countryname: "Indonesia",
        countrypulation: "Population:",
        populationnumber: "273,523,621",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Jakarta",
        nativeName: "Indonesia",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".id",
        currencies: "Indonesian Rupiah",
        languages: "Indonesian",
        borderCountries: ["TLS", "MYS", "PNG"],
        timezones: ["Asia/Jakarta"]
    },
    {
        image: "https://flagcdn.com/sa.svg",
        countryname: "Saudi Arabia",
        countrypulation: "Population:",
        populationnumber: "34,813,871",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Riyadh",
        nativeName: "Al-Arabiyyah as-Saʻūdiyyah",
        subRegion: "Western Asia",
        topLevelDomain: ".sa",
        currencies: "Saudi Riyal",
        languages: "Arabic",
        borderCountries: ["IRQ", "JOR", "KWT", "OMN", "QAT", "ARE", "YEM"],
        timezones: ["Asia/Riyadh"]
    },
    {
        image: "https://flagcdn.com/ir.svg",
        countryname: "Iran",
        countrypulation: "Population:",
        populationnumber: "83,992,949",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Tehran",
        nativeName: "Īrān",
        subRegion: "Southern Asia",
        topLevelDomain: ".ir",
        currencies: "Iranian Rial",
        languages: "Persian",
        borderCountries: ["AFG", "ARM", "AZE", "IRQ", "PAK", "TUR", "TKM"],
        timezones: ["Asia/Tehran"]
    },
    {
        image: "https://flagcdn.com/ph.svg",
        countryname: "Philippines",
        countrypulation: "Population:",
        populationnumber: "109,581,078",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Manila",
        nativeName: "Pilipinas",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".ph",
        currencies: "Philippine Peso",
        languages: "Filipino, English",
        borderCountries: [],
        timezones: ["Asia/Manila"]
    },
    {
        image: "https://flagcdn.com/th.svg",
        countryname: "Thailand",
        countrypulation: "Population:",
        populationnumber: "69,799,978",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Bangkok",
        nativeName: "Prathet Thai",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".th",
        currencies: "Thai Baht",
        languages: "Thai",
        borderCountries: ["MMR", "KHM", "LAO", "MYS"],
        timezones: ["Asia/Bangkok"]
    },
    {
        image: "https://flagcdn.com/vn.svg",
        countryname: "Vietnam",
        countrypulation: "Population:",
        populationnumber: "97,338,579",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Hanoi",
        nativeName: "Việt Nam",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".vn",
        currencies: "Vietnamese Đồng",
        languages: "Vietnamese",
        borderCountries: ["KHM", "CHN", "LAO"],
        timezones: ["Asia/Ho_Chi_Minh"]
    },

    // --- Europe (10) ---
    {
        image: "https://flagcdn.com/de.svg",
        countryname: "Germany",
        countrypulation: "Population:",
        populationnumber: "83,783,942",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Berlin",
        nativeName: "Deutschland",
        subRegion: "Western Europe",
        topLevelDomain: ".de",
        currencies: "Euro",
        languages: "German",
        borderCountries: ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
        timezones: ["Europe/Berlin"]
    },
    {
        image: "https://flagcdn.com/gb.svg",
        countryname: "United Kingdom",
        countrypulation: "Population:",
        populationnumber: "67,215,293",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "London",
        nativeName: "United Kingdom",
        subRegion: "Northern Europe",
        topLevelDomain: ".uk",
        currencies: "British Pound",
        languages: "English",
        borderCountries: ["IRL"],
        timezones: ["Europe/London"]
    },
    {
        image: "https://flagcdn.com/fr.svg",
        countryname: "France",
        countrypulation: "Population:",
        populationnumber: "67,391,582",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Paris",
        nativeName: "France",
        subRegion: "Western Europe",
        topLevelDomain: ".fr",
        currencies: "Euro",
        languages: "French",
        borderCountries: ["AND", "BEL", "DEU", "ITA", "LUX", "MCO", "ESP", "CHE"],
        timezones: ["Europe/Paris"]
    },
    {
        image: "https://flagcdn.com/it.svg",
        countryname: "Italy",
        countrypulation: "Population:",
        populationnumber: "59,554,023",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Rome",
        nativeName: "Italia",
        subRegion: "Southern Europe",
        topLevelDomain: ".it",
        currencies: "Euro",
        languages: "Italian",
        borderCountries: ["AUT", "FRA", "SMR", "SVN", "CHE", "VAT"],
        timezones: ["Europe/Rome"]
    },
    {
        image: "https://flagcdn.com/es.svg",
        countryname: "Spain",
        countrypulation: "Population:",
        populationnumber: "46,754,778",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Madrid",
        nativeName: "España",
        subRegion: "Southern Europe",
        topLevelDomain: ".es",
        currencies: "Euro",
        languages: "Spanish",
        borderCountries: ["AND", "FRA", "GIB", "PRT", "MAR"],
        timezones: ["Europe/Madrid"]
    },
    {
        image: "https://flagcdn.com/pl.svg",
        countryname: "Poland",
        countrypulation: "Population:",
        populationnumber: "37,945,000",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Warsaw",
        nativeName: "Polska",
        subRegion: "Central Europe",
        topLevelDomain: ".pl",
        currencies: "Polish złoty",
        languages: "Polish",
        borderCountries: ["BLR", "CZE", "DEU", "LTU", "RUS", "SVK", "UKR"],
        timezones: ["Europe/Warsaw"]
    },
    {
        image: "https://flagcdn.com/ua.svg",
        countryname: "Ukraine",
        countrypulation: "Population:",
        populationnumber: "44,134,640",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Kyiv",
        nativeName: "Ukraína",
        subRegion: "Eastern Europe",
        topLevelDomain: ".ua",
        currencies: "Ukrainian Hryvnia",
        languages: "Ukrainian",
        borderCountries: ["BLR", "HUN", "MDA", "POL", "ROU", "RUS", "SVK"],
        timezones: ["Europe/Kyiv"]
    },
    {
        image: "https://flagcdn.com/se.svg",
        countryname: "Sweden",
        countrypulation: "Population:",
        populationnumber: "10,353,442",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Stockholm",
        nativeName: "Sverige",
        subRegion: "Northern Europe",
        topLevelDomain: ".se",
        currencies: "Swedish Krona",
        languages: "Swedish",
        borderCountries: ["FIN", "NOR"],
        timezones: ["Europe/Stockholm"]
    },
    {
        image: "https://flagcdn.com/gr.svg",
        countryname: "Greece",
        countrypulation: "Population:",
        populationnumber: "10,715,500",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Athens",
        nativeName: "Elláda",
        subRegion: "Southern Europe",
        topLevelDomain: ".gr",
        currencies: "Euro",
        languages: "Greek",
        borderCountries: ["ALB", "BGR", "TUR", "MKD"],
        timezones: ["Europe/Athens"]
    },
    {
        image: "https://flagcdn.com/ie.svg",
        countryname: "Ireland",
        countrypulation: "Population:",
        populationnumber: "4,994,724",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Dublin",
        nativeName: "Éire",
        subRegion: "Northern Europe",
        topLevelDomain: ".ie",
        currencies: "Euro",
        languages: "Irish, English",
        borderCountries: ["GBR"],
        timezones: ["Europe/Dublin"]
    },

    // --- Oceania (5) ---
    {
        image: "https://flagcdn.com/au.svg",
        countryname: "Australia",
        countrypulation: "Population:",
        populationnumber: "25,499,884",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Canberra",
        nativeName: "Australia",
        subRegion: "Australia and New Zealand",
        topLevelDomain: ".au",
        currencies: "Australian Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["Australia/Sydney"]
    },
    {
        image: "https://flagcdn.com/nz.svg",
        countryname: "New Zealand",
        countrypulation: "Population:",
        populationnumber: "5,084,300",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Wellington",
        nativeName: "Aotearoa",
        subRegion: "Australia and New Zealand",
        topLevelDomain: ".nz",
        currencies: "New Zealand Dollar",
        languages: "English, Māori",
        borderCountries: [],
        timezones: ["Pacific/Auckland"]
    },
    {
        image: "https://flagcdn.com/pg.svg",
        countryname: "Papua New Guinea",
        countrypulation: "Population:",
        populationnumber: "8,947,024",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Port Moresby",
        nativeName: "Papua Niugini",
        subRegion: "Melanesia",
        topLevelDomain: ".pg",
        currencies: "Papua New Guinean Kina",
        languages: "Hiri Motu, Tok Pisin, English",
        borderCountries: ["IDN"],
        timezones: ["Pacific/Port_Moresby"]
    },
    {
        image: "https://flagcdn.com/fj.svg",
        countryname: "Fiji",
        countrypulation: "Population:",
        populationnumber: "896,444",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Suva",
        nativeName: "Viti",
        subRegion: "Melanesia",
        topLevelDomain: ".fj",
        currencies: "Fijian Dollar",
        languages: "English, Fijian, Fiji Hindi",
        borderCountries: [],
        timezones: ["Pacific/Fiji"]
    },
    {
        image: "https://flagcdn.com/ws.svg",
        countryname: "Samoa",
        countrypulation: "Population:",
        populationnumber: "198,410",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Apia",
        nativeName: "Sāmoa",
        subRegion: "Polynesia",
        topLevelDomain: ".ws",
        currencies: "Samoan Tālā",
        languages: "Samoan, English",
        borderCountries: [],
        timezones: ["Pacific/Apia"]
    }
];

// =================================================================
// 2. CORE RENDERING AND FILTERING LOGIC
// =================================================================

function renderCountries(data) {
    let countryHTML = '';
    const countryFlagBox = document.querySelector('.countryflagbox');

    if (data.length === 0) {
        countryFlagBox.innerHTML = '<p style="text-align: center; color: white; padding: 50px; width: 100%;">No countries match your criteria. Try adjusting your search or filter.</p>';
        return;
    }

    data.forEach((country) => {
        countryHTML+=`
            <div class="country-card" data-country-name="${country.countryname}">
                <div class="card-img-container">
                    <img src="${country.image}" alt="Flag of ${country.countryname}" class="germanimg">
                </div>
                <div class="card-info">
                    <h4>${country.countryname}</h4>
                    <h5>${country.countrypulation}<span>${country.populationnumber}</span></h5>
                    <h5>${country.Region}<span>${country.Regionname}</span></h5>
                    <h5>${country.capital}<span>${country.capitalname}</span></h5>
                </div>
            </div>
        `;
    });

    countryFlagBox.innerHTML = countryHTML;

    // Attach Click Listeners
    document.querySelectorAll('.country-card').forEach(card => {
        const countryName = card.getAttribute('data-country-name');
        card.addEventListener('click', () => navigateToDetail(countryName));
    });

    // Re-apply theme colors to newly rendered cards
    const body = document.body;
    const isLightMode = body.classList.contains('light-mode');
    document.querySelectorAll('.country-card').forEach(card => {
        if (isLightMode) {
            card.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
            card.style.color = 'hsl(200, 15%, 8%)'; 
            card.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        } else {
            card.style.backgroundColor = 'darkslategrey'; 
            card.style.color = 'white'; 
            card.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.5)';
        }
    });
}


function filterCountries() {
    const searchInput = document.querySelector('.search-input');
    const regionSelect = document.querySelector('.region-select');

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedRegion = regionSelect.value.toLowerCase(); 

    let filteredData = countrydata.filter(country => {
        const matchesSearch = country.countryname.toLowerCase().includes(searchTerm);
        const regionMatch = country.Regionname.toLowerCase();
        
        const matchesRegion = (selectedRegion === '' || selectedRegion === 'filter by region') 
                              || (regionMatch.includes(selectedRegion));

        return matchesSearch && matchesRegion;
    });

    renderCountries(filteredData);
}

function showAllCountries() {
    // 1. Clear the search input
    document.querySelector('.search-input').value = ''; 
    
    // 2. Reset the region filter dropdown to the default option
    const regionSelect = document.querySelector('.region-select');
    regionSelect.value = ''; 
    regionSelect.querySelector('option[disabled]').selected = true;

    // 3. Render the entire, unfiltered dataset
    renderCountries(countrydata);
}


// =================================================================
// 3. DETAIL VIEW AND REAL-TIME DATA LOGIC
// =================================================================

function navigateToDetail(countryName) {
    const country = countrydata.find(c => c.countryname === countryName);
    if (!country) return;

    // Clear any existing time update interval
    if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
    }

    // Hide main list and search bar
    document.querySelector('.serchselect').style.display = 'none';
    document.querySelector('.countryflagbox').style.display = 'none';

    renderDetailPage(country);
}

function renderDetailPage(country) {
    const detailView = document.querySelector('.detail-view');
    detailView.style.display = 'block';

    // Populate static details
    document.querySelector('.detail-flag-container img').src = country.image;
    document.querySelector('.detail-flag-container img').alt = `Flag of ${country.countryname}`;
    document.querySelector('.detail-info h2').textContent = country.countryname;
    document.querySelector('.detail-native-name').textContent = country.nativeName || 'N/A';
    document.querySelector('.detail-population').textContent = country.populationnumber;
    document.querySelector('.detail-region').textContent = country.Regionname;
    document.querySelector('.detail-sub-region').textContent = country.subRegion || 'N/A';
    document.querySelector('.detail-capital').textContent = country.capitalname || 'N/A';
    document.querySelector('.detail-tld').textContent = country.topLevelDomain || 'N/A';
    document.querySelector('.detail-currencies').textContent = country.currencies || 'N/A';
    document.querySelector('.detail-languages').textContent = country.languages || 'N/A';

    // Border Countries
    const borderTagsContainer = document.querySelector('.border-tags');
    const borderTags = country.borderCountries && country.borderCountries.length > 0
        ? country.borderCountries.map(border => `<span class="border-tag" data-country-code="${border}">${border}</span>`).join('')
        : '<span style="font-weight: 300;">None</span>';
    borderTagsContainer.innerHTML = borderTags;
    
    // NEW: Fetch and display time and weather data
    const capital = country.capitalname;
    const timezone = country.timezones?.[0];

    if (capital && timezone) {
        fetchWeatherAndTime(capital, timezone);
    } else {
        document.querySelector('.detail-current-time').textContent = 'N/A';
        document.querySelector('.detail-weather-temp').textContent = 'N/A';
    }

    applyThemeToDetailView();
}


async function fetchWeatherAndTime(capital, timezone) {
    // 1. Fetch Weather (using OpenWeatherMap by City Name)
    try {
        const weatherUrl = `${WEATHER_BASE_URL}?q=${capital}&appid=${WEATHER_API_KEY}&units=metric`;
        const weatherResponse = await fetch(weatherUrl);
        
        if (!weatherResponse.ok) {
            document.querySelector('.detail-weather-temp').textContent = 'Weather Unavailable';
            return;
        }

        const weatherData = await weatherResponse.json();
        const temp = Math.round(weatherData.main.temp);
        const description = weatherData.weather[0].description;
        
        document.querySelector('.detail-weather-temp').textContent = `${temp}°C, ${description}`;
    } catch (error) {
        console.error("Error fetching weather:", error);
        document.querySelector('.detail-weather-temp').textContent = 'Weather Failed';
    }

    // 2. Update Local Time (using country's primary timezone)
    function updateLocalTime() {
        try {
            const localTime = new Date().toLocaleTimeString('en-US', {
                timeZone: timezone,
                hour: '2-digit',
                minute: '2-digit',
                timeZoneName: 'short'
            });
            document.querySelector('.detail-current-time').textContent = localTime;
        } catch (e) {
            document.querySelector('.detail-current-time').textContent = 'Time N/A';
        }
    }
    
    // Initial time update
    updateLocalTime();
    
    // Set up a refresh interval to keep the time updated every minute
    // Clear any previous interval first
    if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
    }
    timeUpdateInterval = setInterval(updateLocalTime, 60000); // Update every 60 seconds
}

// Function to go back to the list view (Must be window scope for 'onclick' in HTML)
window.goBack = function() {
    // Clear the time update interval when leaving the detail page
    if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
        timeUpdateInterval = null;
    }

    document.querySelector('.serchselect').style.display = 'flex';
    document.querySelector('.countryflagbox').style.display = 'flex';
    document.querySelector('.detail-view').style.display = 'none';
    
    // Reset loading state for next view
    document.querySelector('.detail-current-time').textContent = 'Loading...';
    document.querySelector('.detail-weather-temp').textContent = 'Loading...';
}

function applyThemeToDetailView() {
    // ... (Your existing theme logic for detail elements) ...
    const body = document.body;
    const isLightMode = body.classList.contains('light-mode');
    
    const elementsToStyle = [
        document.querySelector('.back-button'),
        ...document.querySelectorAll('.border-tag')
    ];
    
    const detailView = document.querySelector('.detail-view');

    if (detailView) {
        detailView.style.color = isLightMode ? 'hsl(200, 15%, 8%)' : 'white';
    }
    
    elementsToStyle.forEach(el => {
        if (!el) return;
        if (isLightMode) {
            el.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
            el.style.color = 'hsl(200, 15%, 8%)'; 
            el.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.08)';
        } else {
            el.style.backgroundColor = 'darkslategrey'; 
            el.style.color = 'white'; 
            el.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.4)';
        }
    });
}

// =================================================================
// 4. DOM CONTENT LOADED AND EVENT LISTENERS
// =================================================================

document.addEventListener('DOMContentLoaded', () => {
    // Initial Render of all countries
    renderCountries(countrydata);

    // Get all necessary DOM elements
    const toggleButton = document.querySelector('.darkmode-toggle');
    const body = document.body;
    const topDiv = document.querySelector('.top-div');
    const title = document.querySelector('.title'); 
    const countryBoxesContainer = document.querySelector('.countryboxes');
    const searchContainer = document.querySelector('.search-container');
    const searchInput = document.querySelector('.search-input');
    const regionSelect = document.querySelector('.region-select'); 
    const allCountriesBtn = document.getElementById('all-countries-btn');
    const searchIcon = document.querySelector('.search-icon');
    const darkModeText = document.querySelector('.Darkmode-text');
    
    // Event Listeners for Filtering and Reset
    searchInput.addEventListener('input', filterCountries);
    regionSelect.addEventListener('change', filterCountries); 
    allCountriesBtn.addEventListener('click', showAllCountries);

    // 1. Check for saved theme preference on load
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light-mode') {
        enableLightMode();
    } else {
        enableDarkMode();
    }

    // 2. Add click listener to the theme toggle button
    toggleButton.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            disableLightMode();
        } else {
            enableLightMode();
        }
    });

    // --- Helper Functions to Apply/Remove Styles ---
    
    function enableLightMode() {
        body.classList.add('light-mode');
        localStorage.setItem('theme', 'light-mode');
        
        // Apply Light Mode Styles
        body.style.backgroundColor = 'hsl(0, 0%, 98%)'; 
        body.style.color = 'hsl(200, 15%, 8%)'; 
        topDiv.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
        topDiv.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        if (title) title.style.color = 'hsl(200, 15%, 8%)'; 
        
        countryBoxesContainer.style.backgroundColor = 'hsl(0, 0%, 98%)';
        searchContainer.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
        searchInput.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
        searchInput.style.color = 'hsl(200, 15%, 8%)'; 
        searchIcon.style.color = 'hsl(200, 15%, 8%)'; 
        regionSelect.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
        regionSelect.style.color = 'hsl(200, 15%, 8%)'; 
        allCountriesBtn.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
        allCountriesBtn.style.color = 'hsl(200, 15%, 8%)'; 
        
        document.querySelectorAll('.country-card').forEach(card => {
            card.style.backgroundColor = 'hsl(0, 0%, 100%)'; 
            card.style.color = 'hsl(200, 15%, 8%)'; 
            card.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.1)';
        });

        toggleButton.querySelector('i').className = 'fas fa-sun';
        darkModeText.textContent = 'Light Mode';
        
        applyThemeToDetailView();
    }

    function disableLightMode() {
        body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark-mode');
        enableDarkMode();
    }
    
    function enableDarkMode() {
        
        // Apply Dark Mode Styles
        body.style.backgroundColor = 'rgb(21, 35, 35)'; 
        body.style.color = 'rgb(165, 165, 165)';
        topDiv.style.backgroundColor = 'darkslategrey'; 
        topDiv.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.4)';
        if (title) title.style.color = 'white'; 
        
        countryBoxesContainer.style.backgroundColor = 'rgb(21, 35, 35)';
        searchContainer.style.backgroundColor = 'rgb(35, 50, 50)'; 
        searchInput.style.backgroundColor = 'rgb(35, 50, 50)';
        searchInput.style.color = 'rgb(165, 165, 165)';
        searchIcon.style.color = 'rgb(165, 165, 165)';
        regionSelect.style.backgroundColor = 'rgb(35, 50, 50)';
        regionSelect.style.color = 'rgb(165, 165, 165)';
        allCountriesBtn.style.backgroundColor = 'rgb(35, 50, 50)'; 
        allCountriesBtn.style.color = 'rgb(165, 165, 165)';
        
        document.querySelectorAll('.country-card').forEach(card => {
            card.style.backgroundColor = 'darkslategrey'; 
            card.style.color = 'white'; 
            card.style.boxShadow = '0 2px 5px rgba(0, 0, 0, 0.5)';
        });
        
        toggleButton.querySelector('i').className = 'fas fa-moon';
        darkModeText.textContent = 'Dark Mode';

        applyThemeToDetailView();
    }
});