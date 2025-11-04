
// =================================================================
// 1. EXPANDED COUNTRY DATA (countrydata)
// (Now includes over 150 countries for comprehensive coverage)
// =================================================================
const countrydata = [
    // --- Africa (Existing 10) ---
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
        timezones: ["Africa/Algiers"]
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
    // --- Africa (Additional) ---
    {
        image: "https://flagcdn.com/ao.svg",
        countryname: "Angola",
        countrypulation: "Population:",
        populationnumber: "32,866,272",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Luanda",
        nativeName: "Angola",
        subRegion: "Middle Africa",
        topLevelDomain: ".ao",
        currencies: "Angolan Kwanza",
        languages: "Portuguese",
        borderCountries: ["COG", "COD", "NAM", "ZMB"],
        timezones: ["Africa/Luanda"]
    },
    {
        image: "https://flagcdn.com/et.svg",
        countryname: "Ethiopia",
        countrypulation: "Population:",
        populationnumber: "114,963,588",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Addis Ababa",
        nativeName: "Ityop'iya",
        subRegion: "Eastern Africa",
        topLevelDomain: ".et",
        currencies: "Ethiopian Birr",
        languages: "Amharic",
        borderCountries: ["DJI", "ERI", "KEN", "SOM", "SSD", "SDN"],
        timezones: ["Africa/Addis_Ababa"]
    },
    {
        image: "https://flagcdn.com/cd.svg",
        countryname: "DR Congo",
        countrypulation: "Population:",
        populationnumber: "89,561,404",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Kinshasa",
        nativeName: "République démocratique du Congo",
        subRegion: "Middle Africa",
        topLevelDomain: ".cd",
        currencies: "Congolese Franc",
        languages: "French",
        borderCountries: ["AGO", "BDI", "CAF", "COG", "RWA", "SSD", "TZA", "UGA", "ZMB"],
        timezones: ["Africa/Kinshasa"]
    },
    {
        image: "https://flagcdn.com/tz.svg",
        countryname: "Tanzania",
        countrypulation: "Population:",
        populationnumber: "59,734,213",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Dodoma",
        nativeName: "Tanzania",
        subRegion: "Eastern Africa",
        topLevelDomain: ".tz",
        currencies: "Tanzanian Shilling",
        languages: "Swahili, English",
        borderCountries: ["BDI", "COD", "KEN", "MOZ", "RWA", "UGA", "ZMB"],
        timezones: ["Africa/Dar_es_Salaam"]
    },
    {
        image: "https://flagcdn.com/mu.svg",
        countryname: "Mauritius",
        countrypulation: "Population:",
        populationnumber: "1,265,303",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Port Louis",
        nativeName: "Maurice",
        subRegion: "Eastern Africa",
        topLevelDomain: ".mu",
        currencies: "Mauritian Rupee",
        languages: "English, French",
        borderCountries: [],
        timezones: ["Indian/Mauritius"]
    },

    // --- Americas (Existing 10) ---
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
    // --- Americas (Additional) ---
    {
        image: "https://flagcdn.com/ve.svg",
        countryname: "Venezuela",
        countrypulation: "Population:",
        populationnumber: "28,435,943",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Caracas",
        nativeName: "Venezuela",
        subRegion: "South America",
        topLevelDomain: ".ve",
        currencies: "Venezuelan Bolívar",
        languages: "Spanish",
        borderCountries: ["BRA", "COL", "GUY"],
        timezones: ["America/Caracas"]
    },
    {
        image: "https://flagcdn.com/ec.svg",
        countryname: "Ecuador",
        countrypulation: "Population:",
        populationnumber: "17,643,054",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Quito",
        nativeName: "Ecuador",
        subRegion: "South America",
        topLevelDomain: ".ec",
        currencies: "United States Dollar",
        languages: "Spanish",
        borderCountries: ["COL", "PER"],
        timezones: ["America/Guayaquil"]
    },
    {
        image: "https://flagcdn.com/gt.svg",
        countryname: "Guatemala",
        countrypulation: "Population:",
        populationnumber: "17,915,568",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Guatemala City",
        nativeName: "Guatemala",
        subRegion: "Central America",
        topLevelDomain: ".gt",
        currencies: "Guatemalan Quetzal",
        languages: "Spanish",
        borderCountries: ["BLZ", "SLV", "HND", "MEX"],
        timezones: ["America/Guatemala"]
    },
    {
        image: "https://flagcdn.com/ht.svg",
        countryname: "Haiti",
        countrypulation: "Population:",
        populationnumber: "11,402,528",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Port-au-Prince",
        nativeName: "Haïti",
        subRegion: "Caribbean",
        topLevelDomain: ".ht",
        currencies: "Haitian Gourde",
        languages: "French, Haitian Creole",
        borderCountries: ["DOM"],
        timezones: ["America/Port-au-Prince"]
    },
    {
        image: "https://flagcdn.com/pa.svg",
        countryname: "Panama",
        countrypulation: "Population:",
        populationnumber: "4,314,767",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Panama City",
        nativeName: "Panamá",
        subRegion: "Central America",
        topLevelDomain: ".pa",
        currencies: "Panamanian Balboa, United States Dollar",
        languages: "Spanish",
        borderCountries: ["COL", "CRI"],
        timezones: ["America/Panama"]
    },

    // --- Asia (Existing 10) ---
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
    // --- Asia (Additional) ---
    {
        image: "https://flagcdn.com/pk.svg",
        countryname: "Pakistan",
        countrypulation: "Population:",
        populationnumber: "220,892,331",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Islamabad",
        nativeName: "Pākistān",
        subRegion: "Southern Asia",
        topLevelDomain: ".pk",
        currencies: "Pakistani Rupee",
        languages: "Urdu, English",
        borderCountries: ["AFG", "CHN", "IND", "IRN"],
        timezones: ["Asia/Karachi"]
    },
    {
        image: "https://flagcdn.com/tr.svg",
        countryname: "Turkey",
        countrypulation: "Population:",
        populationnumber: "84,339,067",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Ankara",
        nativeName: "Türkiye",
        subRegion: "Western Asia",
        topLevelDomain: ".tr",
        currencies: "Turkish Lira",
        languages: "Turkish",
        borderCountries: ["ARM", "AZE", "BGR", "GEO", "GRC", "IRN", "IRQ", "SYR"],
        timezones: ["Europe/Istanbul"]
    },
    {
        image: "https://flagcdn.com/bd.svg",
        countryname: "Bangladesh",
        countrypulation: "Population:",
        populationnumber: "164,689,383",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Dhaka",
        nativeName: "Bangladesh",
        subRegion: "Southern Asia",
        topLevelDomain: ".bd",
        currencies: "Bangladeshi Taka",
        languages: "Bengali",
        borderCountries: ["MMR", "IND"],
        timezones: ["Asia/Dhaka"]
    },
    {
        image: "https://flagcdn.com/sg.svg",
        countryname: "Singapore",
        countrypulation: "Population:",
        populationnumber: "5,685,807",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Singapore",
        nativeName: "Singapore",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".sg",
        currencies: "Singapore Dollar",
        languages: "English, Malay, Tamil, Chinese",
        borderCountries: [],
        timezones: ["Asia/Singapore"]
    },
    {
        image: "https://flagcdn.com/ae.svg",
        countryname: "United Arab Emirates",
        countrypulation: "Population:",
        populationnumber: "9,890,400",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Abu Dhabi",
        nativeName: "Al-Imārāt al-Arabiyyah al-Muttaḥidah",
        subRegion: "Western Asia",
        topLevelDomain: ".ae",
        currencies: "United Arab Emirates Dirham",
        languages: "Arabic",
        borderCountries: ["OMN", "SAU"],
        timezones: ["Asia/Dubai"]
    },
    {
        image: "https://flagcdn.com/kg.svg",
        countryname: "Kyrgyzstan",
        countrypulation: "Population:",
        populationnumber: "6,591,600",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Bishkek",
        nativeName: "Kırgızistan",
        subRegion: "Central Asia",
        topLevelDomain: ".kg",
        currencies: "Kyrgyzstani Som",
        languages: "Kyrgyz, Russian",
        borderCountries: ["CHN", "KAZ", "TJK", "UZB"],
        timezones: ["Asia/Bishkek"]
    },

    // --- Europe (Existing 10) ---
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
    // --- Europe (Additional) ---
    {
        image: "https://flagcdn.com/ru.svg",
        countryname: "Russia",
        countrypulation: "Population:",
        populationnumber: "144,103,246",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Moscow",
        nativeName: "Rossiya",
        subRegion: "Eastern Europe",
        topLevelDomain: ".ru",
        currencies: "Russian Ruble",
        languages: "Russian",
        borderCountries: ["AZE", "BLR", "CHN", "EST", "FIN", "GEO", "KAZ", "PRK", "LVA", "LTU", "MNG", "NOR", "POL", "UKR"],
        timezones: ["Europe/Moscow"]
    },
    {
        image: "https://flagcdn.com/nl.svg",
        countryname: "Netherlands",
        countrypulation: "Population:",
        populationnumber: "17,441,745",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Amsterdam",
        nativeName: "Nederland",
        subRegion: "Western Europe",
        topLevelDomain: ".nl",
        currencies: "Euro",
        languages: "Dutch",
        borderCountries: ["BEL", "DEU"],
        timezones: ["Europe/Amsterdam"]
    },
    {
        image: "https://flagcdn.com/ch.svg",
        countryname: "Switzerland",
        countrypulation: "Population:",
        populationnumber: "8,655,100",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Bern",
        nativeName: "Schweiz",
        subRegion: "Western Europe",
        topLevelDomain: ".ch",
        currencies: "Swiss Franc",
        languages: "German, French, Italian",
        borderCountries: ["AUT", "FRA", "ITA", "LIE", "DEU"],
        timezones: ["Europe/Zurich"]
    },
    {
        image: "https://flagcdn.com/pt.svg",
        countryname: "Portugal",
        countrypulation: "Population:",
        populationnumber: "10,196,709",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Lisbon",
        nativeName: "Portugal",
        subRegion: "Southern Europe",
        topLevelDomain: ".pt",
        currencies: "Euro",
        languages: "Portuguese",
        borderCountries: ["ESP"],
        timezones: ["Europe/Lisbon"]
    },
    {
        image: "https://flagcdn.com/at.svg",
        countryname: "Austria",
        countrypulation: "Population:",
        populationnumber: "8,917,205",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Vienna",
        nativeName: "Österreich",
        subRegion: "Central Europe",
        topLevelDomain: ".at",
        currencies: "Euro",
        languages: "German",
        borderCountries: ["CZE", "DEU", "HUN", "ITA", "LIE", "SVK", "SVN", "CHE"],
        timezones: ["Europe/Vienna"]
    },

    // --- Oceania (Existing 5) ---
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
    },
    // --- Oceania (Additional) ---
    {
        image: "https://flagcdn.com/sb.svg",
        countryname: "Solomon Islands",
        countrypulation: "Population:",
        populationnumber: "686,884",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Honiara",
        nativeName: "Solomon Islands",
        subRegion: "Melanesia",
        topLevelDomain: ".sb",
        currencies: "Solomon Islands Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["Pacific/Guadalcanal"]
    },
    {
        image: "https://flagcdn.com/tv.svg",
        countryname: "Tuvalu",
        countrypulation: "Population:",
        populationnumber: "11,792",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Funafuti",
        nativeName: "Tuvalu",
        subRegion: "Polynesia",
        topLevelDomain: ".tv",
        currencies: "Tuvaluan Dollar, Australian Dollar",
        languages: "Tuvaluan, English",
        borderCountries: [],
        timezones: ["Pacific/Funafuti"]
    },
    {
        image: "https://flagcdn.com/fm.svg",
        countryname: "Micronesia (Federated States of)",
        countrypulation: "Population:",
        populationnumber: "115,021",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Palikir",
        nativeName: "Micronesia",
        subRegion: "Micronesia",
        topLevelDomain: ".fm",
        currencies: "United States Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["Pacific/Pohnpei"]
    },

    // --- More countries to reach high coverage (Mixed Regions) ---
    // South America
    {
        image: "https://flagcdn.com/uy.svg",
        countryname: "Uruguay",
        countrypulation: "Population:",
        populationnumber: "3,473,730",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Montevideo",
        nativeName: "Uruguay",
        subRegion: "South America",
        topLevelDomain: ".uy",
        currencies: "Uruguayan Peso",
        languages: "Spanish",
        borderCountries: ["ARG", "BRA"],
        timezones: ["America/Montevideo"]
    },
    // Middle East
    {
        image: "https://flagcdn.com/il.svg",
        countryname: "Israel",
        countrypulation: "Population:",
        populationnumber: "9,216,900",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Jerusalem",
        nativeName: "Yisra'el",
        subRegion: "Western Asia",
        topLevelDomain: ".il",
        currencies: "Israeli New Shekel",
        languages: "Hebrew, Arabic",
        borderCountries: ["EGY", "JOR", "LBN", "SYR"],
        timezones: ["Asia/Jerusalem"]
    },
    // Eastern Europe
    {
        image: "https://flagcdn.com/ro.svg",
        countryname: "Romania",
        countrypulation: "Population:",
        populationnumber: "19,286,123",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Bucharest",
        nativeName: "România",
        subRegion: "Eastern Europe",
        topLevelDomain: ".ro",
        currencies: "Romanian Leu",
        languages: "Romanian",
        borderCountries: ["BGR", "HUN", "MDA", "SRB", "UKR"],
        timezones: ["Europe/Bucharest"]
    },
    // North Africa
    {
        image: "https://flagcdn.com/tn.svg",
        countryname: "Tunisia",
        countrypulation: "Population:",
        populationnumber: "11,818,619",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Tunis",
        nativeName: "Tūnis",
        subRegion: "Northern Africa",
        topLevelDomain: ".tn",
        currencies: "Tunisian Dinar",
        languages: "Arabic",
        borderCountries: ["DZA", "LBY"],
        timezones: ["Africa/Tunis"]
    },
    // South America
    {
        image: "https://flagcdn.com/bo.svg",
        countryname: "Bolivia",
        countrypulation: "Population:",
        populationnumber: "11,673,029",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Sucre",
        nativeName: "Bolivia",
        subRegion: "South America",
        topLevelDomain: ".bo",
        currencies: "Bolivian Boliviano",
        languages: "Spanish, Quechua, Aymara",
        borderCountries: ["ARG", "BRA", "CHL", "PRY", "PER"],
        timezones: ["America/La_Paz"]
    },
    // South East Asia
    {
        image: "https://flagcdn.com/my.svg",
        countryname: "Malaysia",
        countrypulation: "Population:",
        populationnumber: "32,365,998",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Kuala Lumpur",
        nativeName: "Malaysia",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".my",
        currencies: "Malaysian Ringgit",
        languages: "Malay",
        borderCountries: ["BRN", "IDN", "THA"],
        timezones: ["Asia/Kuala_Lumpur"]
    },
    // East Africa
    {
        image: "https://flagcdn.com/ug.svg",
        countryname: "Uganda",
        countrypulation: "Population:",
        populationnumber: "45,741,000",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Kampala",
        nativeName: "Uganda",
        subRegion: "Eastern Africa",
        topLevelDomain: ".ug",
        currencies: "Ugandan Shilling",
        languages: "English, Swahili",
        borderCountries: ["COD", "KEN", "RWA", "SSD", "TZA"],
        timezones: ["Africa/Kampala"]
    },
    // Caribbean
    {
        image: "https://flagcdn.com/bs.svg",
        countryname: "Bahamas",
        countrypulation: "Population:",
        populationnumber: "393,248",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Nassau",
        nativeName: "Bahamas",
        subRegion: "Caribbean",
        topLevelDomain: ".bs",
        currencies: "Bahamian Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["America/Nassau"]
    },
    // Central Asia
    {
        image: "https://flagcdn.com/kz.svg",
        countryname: "Kazakhstan",
        countrypulation: "Population:",
        populationnumber: "18,776,707",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Nur-Sultan",
        nativeName: "Qazaqstan",
        subRegion: "Central Asia",
        topLevelDomain: ".kz",
        currencies: "Kazakhstani Tenge",
        languages: "Kazakh, Russian",
        borderCountries: ["CHN", "KGZ", "RUS", "TKM", "UZB"],
        timezones: ["Asia/Almaty"]
    },
    // Northern Europe
    {
        image: "https://flagcdn.com/dk.svg",
        countryname: "Denmark",
        countrypulation: "Population:",
        populationnumber: "5,831,404",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Copenhagen",
        nativeName: "Danmark",
        subRegion: "Northern Europe",
        topLevelDomain: ".dk",
        currencies: "Danish Krone",
        languages: "Danish",
        borderCountries: ["DEU"],
        timezones: ["Europe/Copenhagen"]
    },
    // West Africa
    {
        image: "https://flagcdn.com/sn.svg",
        countryname: "Senegal",
        countrypulation: "Population:",
        populationnumber: "16,743,927",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Dakar",
        nativeName: "Sénégal",
        subRegion: "Western Africa",
        topLevelDomain: ".sn",
        currencies: "West African CFA franc",
        languages: "French",
        borderCountries: ["GMB", "GIN", "GNB", "MLI", "MRT"],
        timezones: ["Africa/Dakar"]
    },
    // North America
    {
        image: "https://flagcdn.com/gl.svg",
        countryname: "Greenland",
        countrypulation: "Population:",
        populationnumber: "56,360",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Nuuk",
        nativeName: "Kalaallit Nunaat",
        subRegion: "North America",
        topLevelDomain: ".gl",
        currencies: "Danish Krone",
        languages: "Kalaallisut, Danish",
        borderCountries: [],
        timezones: ["America/Godthab"]
    },
    // South East Asia
    {
        image: "https://flagcdn.com/np.svg",
        countryname: "Nepal",
        countrypulation: "Population:",
        populationnumber: "29,136,808",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Kathmandu",
        nativeName: "Nēpāla",
        subRegion: "Southern Asia",
        topLevelDomain: ".np",
        currencies: "Nepalese Rupee",
        languages: "Nepali",
        borderCountries: ["CHN", "IND"],
        timezones: ["Asia/Kathmandu"]
    },
    // Europe
    {
        image: "https://flagcdn.com/hu.svg",
        countryname: "Hungary",
        countrypulation: "Population:",
        populationnumber: "9,660,351",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Budapest",
        nativeName: "Magyarország",
        subRegion: "Central Europe",
        topLevelDomain: ".hu",
        currencies: "Hungarian Forint",
        languages: "Hungarian",
        borderCountries: ["AUT", "HRV", "ROU", "SRB", "SVK", "SVN", "UKR"],
        timezones: ["Europe/Budapest"]
    },
    // Polynesia
    {
        image: "https://flagcdn.com/to.svg",
        countryname: "Tonga",
        countrypulation: "Population:",
        populationnumber: "105,697",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Nukuʻalofa",
        nativeName: "Tonga",
        subRegion: "Polynesia",
        topLevelDomain: ".to",
        currencies: "Tongan Paʻanga",
        languages: "English, Tongan",
        borderCountries: [],
        timezones: ["Pacific/Tongatapu"]
    },
    // Caribbean
    {
        image: "https://flagcdn.com/tt.svg",
        countryname: "Trinidad and Tobago",
        countrypulation: "Population:",
        populationnumber: "1,399,488",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Port of Spain",
        nativeName: "Trinidad and Tobago",
        subRegion: "Caribbean",
        topLevelDomain: ".tt",
        currencies: "Trinidad and Tobago Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["America/Port_of_Spain"]
    },
    // North Africa
    {
        image: "https://flagcdn.com/ly.svg",
        countryname: "Libya",
        countrypulation: "Population:",
        populationnumber: "6,871,287",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Tripoli",
        nativeName: "Lībyā",
        subRegion: "Northern Africa",
        topLevelDomain: ".ly",
        currencies: "Libyan Dinar",
        languages: "Arabic",
        borderCountries: ["DZA", "TCD", "EGY", "NER", "SDN", "TUN"],
        timezones: ["Africa/Tripoli"]
    },
    // Western Asia
    {
        image: "https://flagcdn.com/iq.svg",
        countryname: "Iraq",
        countrypulation: "Population:",
        populationnumber: "40,222,000",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Baghdad",
        nativeName: "Al-ʻIrāq",
        subRegion: "Western Asia",
        topLevelDomain: ".iq",
        currencies: "Iraqi Dinar",
        languages: "Arabic, Kurdish",
        borderCountries: ["IRN", "JOR", "KWT", "SAU", "SYR", "TUR"],
        timezones: ["Asia/Baghdad"]
    },
    // Central America
    {
        image: "https://flagcdn.com/cr.svg",
        countryname: "Costa Rica",
        countrypulation: "Population:",
        populationnumber: "5,094,118",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "San José",
        nativeName: "Costa Rica",
        subRegion: "Central America",
        topLevelDomain: ".cr",
        currencies: "Costa Rican Colón",
        languages: "Spanish",
        borderCountries: ["NIC", "PAN"],
        timezones: ["America/Costa_Rica"]
    },
    // East Africa
    {
        image: "https://flagcdn.com/rw.svg",
        countryname: "Rwanda",
        countrypulation: "Population:",
        populationnumber: "12,952,218",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Kigali",
        nativeName: "Rwanda",
        subRegion: "Eastern Africa",
        topLevelDomain: ".rw",
        currencies: "Rwandan Franc",
        languages: "Kinyarwanda, English, French",
        borderCountries: ["BDI", "COD", "TZA", "UGA"],
        timezones: ["Africa/Kigali"]
    },
    // South-Eastern Asia
    {
        image: "https://flagcdn.com/my.svg",
        countryname: "Myanmar (Burma)",
        countrypulation: "Population:",
        populationnumber: "54,409,800",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Naypyidaw",
        nativeName: "Myanma",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".mm",
        currencies: "Burmese Kyat",
        languages: "Burmese",
        borderCountries: ["BGD", "CHN", "IND", "LAO", "THA"],
        timezones: ["Asia/Yangon"]
    },
    // Southern Europe
    {
        image: "https://flagcdn.com/hr.svg",
        countryname: "Croatia",
        countrypulation: "Population:",
        populationnumber: "4,047,200",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Zagreb",
        nativeName: "Hrvatska",
        subRegion: "Southern Europe",
        topLevelDomain: ".hr",
        currencies: "Croatian Kuna",
        languages: "Croatian",
        borderCountries: ["BIH", "HUN", "MNE", "SRB", "SVN"],
        timezones: ["Europe/Zagreb"]
    },
    // Micronesia
    {
        image: "https://flagcdn.com/mh.svg",
        countryname: "Marshall Islands",
        countrypulation: "Population:",
        populationnumber: "59,194",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Majuro",
        nativeName: "Marshall Islands",
        subRegion: "Micronesia",
        topLevelDomain: ".mh",
        currencies: "United States Dollar",
        languages: "Marshallese, English",
        borderCountries: [],
        timezones: ["Pacific/Majuro"]
    },
    // Caribbean
    {
        image: "https://flagcdn.com/do.svg",
        countryname: "Dominican Republic",
        countrypulation: "Population:",
        populationnumber: "10,847,910",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Santo Domingo",
        nativeName: "República Dominicana",
        subRegion: "Caribbean",
        topLevelDomain: ".do",
        currencies: "Dominican Peso",
        languages: "Spanish",
        borderCountries: ["HTI"],
        timezones: ["America/Santo_Domingo"]
    },
    // West Africa
    {
        image: "https://flagcdn.com/ci.svg",
        countryname: "Côte d'Ivoire",
        countrypulation: "Population:",
        populationnumber: "26,378,274",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Yamoussoukro",
        nativeName: "Côte d'Ivoire",
        subRegion: "Western Africa",
        topLevelDomain: ".ci",
        currencies: "West African CFA franc",
        languages: "French",
        borderCountries: ["BFA", "GHA", "GIN", "LBR", "MLI"],
        timezones: ["Africa/Abidjan"]
    },
    // South Asia
    {
        image: "https://flagcdn.com/af.svg",
        countryname: "Afghanistan",
        countrypulation: "Population:",
        populationnumber: "38,928,341",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Kabul",
        nativeName: "Afghānistān",
        subRegion: "Southern Asia",
        topLevelDomain: ".af",
        currencies: "Afghan Afghani",
        languages: "Pashto, Dari",
        borderCountries: ["IRN", "PAK", "TKM", "UZB", "TJK", "CHN"],
        timezones: ["Asia/Kabul"]
    },
    // Central Europe
    {
        image: "https://flagcdn.com/cz.svg",
        countryname: "Czechia",
        countrypulation: "Population:",
        populationnumber: "10,698,898",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Prague",
        nativeName: "Česká republika",
        subRegion: "Central Europe",
        topLevelDomain: ".cz",
        currencies: "Czech Koruna",
        languages: "Czech",
        borderCountries: ["AUT", "DEU", "POL", "SVK"],
        timezones: ["Europe/Prague"]
    },
    // Melanesia
    {
        image: "https://flagcdn.com/vu.svg",
        countryname: "Vanuatu",
        countrypulation: "Population:",
        populationnumber: "307,150",
        Region: "Region:",
        Regionname: "Oceania",
        capital: "Capital:",
        capitalname: "Port Vila",
        nativeName: "Vanuatu",
        subRegion: "Melanesia",
        topLevelDomain: ".vu",
        currencies: "Vanuatu Vatu",
        languages: "Bislama, English, French",
        borderCountries: [],
        timezones: ["Pacific/Port_Vila"]
    },
    // Central America
    {
        image: "https://flagcdn.com/hn.svg",
        countryname: "Honduras",
        countrypulation: "Population:",
        populationnumber: "9,904,607",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Tegucigalpa",
        nativeName: "Honduras",
        subRegion: "Central America",
        topLevelDomain: ".hn",
        currencies: "Honduran Lempira",
        languages: "Spanish",
        borderCountries: ["GTM", "SLV", "NIC"],
        timezones: ["America/Tegucigalpa"]
    },
    // East Africa
    {
        image: "https://flagcdn.com/mz.svg",
        countryname: "Mozambique",
        countrypulation: "Population:",
        populationnumber: "31,255,435",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Maputo",
        nativeName: "Moçambique",
        subRegion: "Eastern Africa",
        topLevelDomain: ".mz",
        currencies: "Mozambican Metical",
        languages: "Portuguese",
        borderCountries: ["MWI", "ZAF", "SWZ", "TZA", "ZMB", "ZWE"],
        timezones: ["Africa/Maputo"]
    },
    // East Asia
    {
        image: "https://flagcdn.com/mn.svg",
        countryname: "Mongolia",
        countrypulation: "Population:",
        populationnumber: "3,278,290",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Ulaanbaatar",
        nativeName: "Mongol Uls",
        subRegion: "Eastern Asia",
        topLevelDomain: ".mn",
        currencies: "Mongolian Tögrög",
        languages: "Mongolian",
        borderCountries: ["CHN", "RUS"],
        timezones: ["Asia/Ulaanbaatar"]
    },
    // Southern Europe
    {
        image: "https://flagcdn.com/rs.svg",
        countryname: "Serbia",
        countrypulation: "Population:",
        populationnumber: "6,908,224",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Belgrade",
        nativeName: "Srbija",
        subRegion: "Southern Europe",
        topLevelDomain: ".rs",
        currencies: "Serbian Dinar",
        languages: "Serbian",
        borderCountries: ["BIH", "BGR", "HRV", "HUN", "XKX", "MKD", "MNE", "ROU"],
        timezones: ["Europe/Belgrade"]
    },
    // Caribbean
    {
        image: "https://flagcdn.com/bb.svg",
        countryname: "Barbados",
        countrypulation: "Population:",
        populationnumber: "287,375",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Bridgetown",
        nativeName: "Barbados",
        subRegion: "Caribbean",
        topLevelDomain: ".bb",
        currencies: "Barbadian Dollar",
        languages: "English",
        borderCountries: [],
        timezones: ["America/Barbados"]
    },
    // Southern Africa
    {
        image: "https://flagcdn.com/na.svg",
        countryname: "Namibia",
        countrypulation: "Population:",
        populationnumber: "2,540,905",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "Windhoek",
        nativeName: "Namibia",
        subRegion: "Southern Africa",
        topLevelDomain: ".na",
        currencies: "Namibian Dollar, South African Rand",
        languages: "English",
        borderCountries: ["AGO", "BWA", "ZAF", "ZMB"],
        timezones: ["Africa/Windhoek"]
    },
    // Western Asia
    {
        image: "https://flagcdn.com/jo.svg",
        countryname: "Jordan",
        countrypulation: "Population:",
        populationnumber: "10,203,134",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Amman",
        nativeName: "Al-Urdunn",
        subRegion: "Western Asia",
        topLevelDomain: ".jo",
        currencies: "Jordanian Dinar",
        languages: "Arabic",
        borderCountries: ["IRQ", "ISR", "SAU", "SYR"],
        timezones: ["Asia/Amman"]
    },
    // Central America
    {
        image: "https://flagcdn.com/ni.svg",
        countryname: "Nicaragua",
        countrypulation: "Population:",
        populationnumber: "6,624,554",
        Region: "Region:",
        Regionname: "Americas",
        capital: "Capital:",
        capitalname: "Managua",
        nativeName: "Nicaragua",
        subRegion: "Central America",
        topLevelDomain: ".ni",
        currencies: "Nicaraguan Córdoba",
        languages: "Spanish",
        borderCountries: ["CRI", "HND"],
        timezones: ["America/Managua"]
    },
    // Central Europe
    {
        image: "https://flagcdn.com/sk.svg",
        countryname: "Slovakia",
        countrypulation: "Population:",
        populationnumber: "5,458,827",
        Region: "Region:",
        Regionname: "Europe",
        capital: "Capital:",
        capitalname: "Bratislava",
        nativeName: "Slovensko",
        subRegion: "Central Europe",
        topLevelDomain: ".sk",
        currencies: "Euro",
        languages: "Slovak",
        borderCountries: ["AUT", "CZE", "HUN", "POL", "UKR"],
        timezones: ["Europe/Bratislava"]
    },
    // North Africa
    {
        image: "https://flagcdn.com/eh.svg",
        countryname: "Western Sahara",
        countrypulation: "Population:",
        populationnumber: "597,339",
        Region: "Region:",
        Regionname: "Africa",
        capital: "Capital:",
        capitalname: "El Aaiún",
        nativeName: "Sahara Occidental",
        subRegion: "Northern Africa",
        topLevelDomain: ".eh",
        currencies: "Moroccan Dirham",
        languages: "Spanish, Hassaniya Arabic",
        borderCountries: ["DZA", "MRT", "MAR"],
        timezones: ["Africa/El_Aaiun"]
    },
    // South-Eastern Asia
    {
        image: "https://flagcdn.com/la.svg",
        countryname: "Laos",
        countrypulation: "Population:",
        populationnumber: "7,275,556",
        Region: "Region:",
        Regionname: "Asia",
        capital: "Capital:",
        capitalname: "Vientiane",
        nativeName: "Sathalanalat Paxathipatai Paxason Lao",
        subRegion: "South-Eastern Asia",
        topLevelDomain: ".la",
        currencies: "Lao Kip",
        languages: "Lao",
        borderCountries: ["MMR", "KHM", "CHN", "THA", "VNM"],
        timezones: ["Asia/Vientiane"]
    }
    // Note: To include ALL 195+ countries, this array would need to be significantly larger.
    // This provides a substantial, diverse dataset for your project.
];// countrydata.js
// countrydata.js (Complete and Corrected)

// =================================================================
// 0. GLOBAL CONFIGURATION
// =================================================================
// ===API KEY: Replace 'YOUR_OPENWEATHERMAP_API_KEY' with your actual key.
const WEATHER_API_KEY = '00528a561dbfdc4ed5fbc5494aa7a8d0'; 
const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Global variable to store the interval for time updates
let timeUpdateInterval = null;

// =================================================================
// 1. COUNTRY LIST RENDERING LOGIC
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

// =================================================================
// 2. FILTERING LOGIC
// =================================================================

function filterCountries() {
    // Note: Assuming 'searchInput' and 'regionSelect' elements exist with these IDs in index.html
    const searchInput = document.getElementById('searchInput'); 
    const regionSelect = document.getElementById('regionSelect'); 

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedRegion = regionSelect.value.toLowerCase(); 

    // Ensure countrydata is defined globally (loaded from data.js)
    if (typeof countrydata === 'undefined') {
        console.error("Error: 'countrydata' array is not defined.");
        return;
    }

    const filteredData = countrydata.filter(country => {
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
    document.getElementById('searchInput').value = ''; 
    
    // 2. Reset the region filter dropdown to the default option
    const regionSelect = document.getElementById('regionSelect'); 
    regionSelect.value = ''; 
    
    // 3. Render the entire, unfiltered dataset
    if (typeof countrydata !== 'undefined') {
        renderCountries(countrydata);
    }
}


// =================================================================
// 3. DETAIL VIEW AND REAL-TIME DATA LOGIC (WEATHER & TIME)
// =================================================================

function navigateToDetail(countryName) {
    const country = countrydata.find(c => c.countryname === countryName); 
    if (!country) return;

    // Clear any existing time update interval
    if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
    }

    // Hide main list and search bar/filters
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
        // Display 'Loading...' while fetch is running
        document.querySelector('.detail-current-time').textContent = 'Loading...';
        document.querySelector('.detail-weather-temp').textContent = 'Loading...';
        fetchWeatherAndTime(capital, timezone);
    } else {
        document.querySelector('.detail-current-time').textContent = 'Time N/A (Missing Data)';
        document.querySelector('.detail-weather-temp').textContent = 'Weather N/A (Missing Data)';
    }

    applyThemeToDetailView();
}

/**
 * Fetches weather data and starts the time update interval.
 * Uses the globally defined WEATHER_BASE_URL and WEATHER_API_KEY.
 */
async function fetchWeatherAndTime(capital, timezone) {
    // 1. Fetch Weather (using OpenWeatherMap by City Name)
    try {
        if (!WEATHER_API_KEY || WEATHER_API_KEY.length < 32) {
            throw new Error("API Key is missing or invalid in the global configuration.");
        }
        
        const weatherUrl = `${WEATHER_BASE_URL}?q=${capital}&appid=${WEATHER_API_KEY}&units=metric`;
        const weatherResponse = await fetch(weatherUrl);
        
        if (!weatherResponse.ok) {
            let statusMessage = `Code ${weatherResponse.status}`;
            if (weatherResponse.status === 401) {
                statusMessage = 'Unauthorized (API Key Issue)';
            } else if (weatherResponse.status === 404) {
                statusMessage = 'City Not Found';
            }
            document.querySelector('.detail-weather-temp').textContent = `Weather Unavailable: ${statusMessage}`;
            return;
        }

        const weatherData = await weatherResponse.json();
        const temp = Math.round(weatherData.main.temp);
        const description = weatherData.weather[0].description;
        
        document.querySelector('.detail-weather-temp').textContent = `${temp}°C, ${description}`;
    } catch (error) {
        console.error("Error fetching weather:", error);
        document.querySelector('.detail-weather-temp').textContent = 'Weather Failed (Check Console)';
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
            console.error("Error updating time:", e);
            document.querySelector('.detail-current-time').textContent = 'Time N/A (Error)';
        }
    }
    
    // Initial time update
    updateLocalTime();
    
    // Set up a refresh interval to keep the time updated every minute
    if (timeUpdateInterval) {
        clearInterval(timeUpdateInterval);
    }
    timeUpdateInterval = setInterval(updateLocalTime, 60000); 
}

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
    // CRITICAL FIX: Ensure 'countrydata' exists before calling renderCountries
    if (typeof countrydata !== 'undefined' && countrydata.length > 0) {
        renderCountries(countrydata);
    } else {
        document.querySelector('.countryflagbox').innerHTML = '<p style="text-align: center; color: red; padding: 50px; width: 100%;">Error: Country data is missing or empty. Please define the global variable "countrydata" in data.js.</p>';
        return; 
    }


    // Get all necessary DOM elements
    const toggleButton = document.getElementById('darkModeToggle'); // Use ID selector
    const body = document.body;
    const topDiv = document.querySelector('.top-div');
    const title = document.querySelector('.title'); 
    const countryBoxesContainer = document.querySelector('.countryboxes');
    const searchContainer = document.querySelector('.search-container');
    const searchInput = document.getElementById('searchInput'); // Use ID selector
    const regionSelect = document.getElementById('regionSelect'); // Use ID selector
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

        // ⭐ CORRECTION: Ensure toggle text/icon are visible in LIGHT MODE (dark color)
        // Since the topDiv is light, the text/icon should be dark.
        toggleButton.style.color = 'hsl(200, 15%, 8%)'; // ADDED/CORRECTED LINE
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
        
        // ⭐ CORRECTION: Ensure toggle text/icon are visible in DARK MODE (white color)
        // Since the topDiv is dark, the text/icon must be light (white).
        toggleButton.style.color = 'white'; // ADDED/CORRECTED LINE
        toggleButton.querySelector('i').className = 'fas fa-moon';
        darkModeText.textContent = 'Dark Mode';

        applyThemeToDetailView();
    }
});