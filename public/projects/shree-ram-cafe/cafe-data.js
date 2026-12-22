// Shree Ram Cafe (ಶ್ರೀ ರಾಮ್ ಕೆಫೆ) — Editorial 3D Scroll & 3D Flip Book Menu Data Catalog
// Every single dish photo is verified ultra-sharp DSLR / studio WebP (zero blurry images).

export const CAFE = {
  name: "Shree Ram Cafe",
  kannada: "ಶ್ರೀ ರಾಮ್ ಕೆಫೆ",
  handle: "@shree_ram_cafe_06",
  instagramUrl: "https://www.instagram.com/shree_ram_cafe_06/",
  mapsUrl: "https://maps.app.goo.gl/uZwueX3aLq29a6AZA?g_st=iw",
  addressLine1: "#772, 8th Cross Rd, Govindaraja Nagar Ward",
  addressLine2: "MC Layout, Vijayanagar, Bengaluru, Karnataka 560040",
  plusCode: "XGGV+G2 Bengaluru",
  coords: "12.9764° N, 77.5425° E",
  rating: "4.7",
  reviews: "23+",
  hoursMain: "6:30 AM – 10:30 PM",
  hoursCombo: "6:00 AM – 12:00 PM",
  blessings: "ಜೈ ಶ್ರೀ ರಾಮ್ · ಅನ್ನದಾತ ಸುಖೀಭವ · ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು"
};

// ACT 1: 6-Dish Pinned GSAP 3D Scroll-Scrubbed Hero Showcase (exact Mr. BOWLWALA architecture)
export const HERO_TIFFINS = [
  {
    id: "ghee-masala-dosa",
    index: "01",
    indexLabel: "GHEE MASALA DOSA",
    watermark: "Ghee",
    eyebrow: "MOST ORDERED · PURE COW GHEE",
    titleTop: "Ghee Masala",
    titleAccent: "Conical Dosa",
    kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ",
    desc: "Paper-crisp conical dosa roasted on seasoned cast iron in pure cow ghee, filled with spiced Bengaluru potato palya and served with sambar & coconut chutney.",
    price: 110,
    specPill: "PURE GHEE",
    ringValue: "14",
    ringUnit: "hr",
    ringLabel: "FERMENT",
    ringPct: 0.88,
    accent: "#D95D24",
    accentSoft: "rgba(217, 93, 36, 0.13)",
    stampText: "★ PURE COW GHEE · VIJAYANAGAR · FRESH DAILY · ",
    image: "./assets/dish-dosa.webp"
  },
  {
    id: "south-indian-thali",
    index: "02",
    indexLabel: "SOUTH INDIAN THALI",
    watermark: "Thali",
    eyebrow: "BANANA LEAF FEAST · 9 KATORIS",
    titleTop: "South Indian",
    titleAccent: "Leaf Thali",
    kannada: "ದಕ್ಷಿಣ ಭಾರತದ ಊಟ",
    desc: "Our abundant traditional pure-veg feast on fresh green banana leaf — puffed pooris, steamed sona masoori, sambar, rasam, palya, curd rice, payasam & pickles.",
    price: 160,
    specPill: "9 KATORIS",
    ringValue: "9",
    ringUnit: "pcs",
    ringLabel: "KATORIS",
    ringPct: 0.94,
    accent: "#179A53",
    accentSoft: "rgba(23, 154, 83, 0.13)",
    stampText: "★ FRESH BANANA LEAF · SATTVIK PURE VEG · BENGALURU · ",
    image: "./assets/dish-thali.webp"
  },
  {
    id: "ghee-podi-idli",
    index: "03",
    indexLabel: "MALLIGE PODI IDLI",
    watermark: "Mallige",
    eyebrow: "CLOUD-SOFT STEAMED · HOUSE PODI",
    titleTop: "Mallige Ghee",
    titleAccent: "Podi Idli",
    kannada: "ಮಲ್ಲಿಗೆ ತುಪ್ಪ ಇಡ್ಲಿ",
    desc: "Feather-light Bengaluru mallige idlis steamed fresh every fifteen minutes, glazed in warm cow ghee and house-pounded roasted Byadagi lentil gunpowder.",
    price: 85,
    specPill: "STEAMED FRESH",
    ringValue: "15",
    ringUnit: "min",
    ringLabel: "BATCHES",
    ringPct: 0.78,
    accent: "#1A8A5A",
    accentSoft: "rgba(26, 138, 90, 0.13)",
    stampText: "★ STONE-GROUND BATTER · STEAMED HOT · ZERO SODA · ",
    image: "./assets/dish-idli.webp"
  },
  {
    id: "bonda-sambar-soup",
    index: "04",
    indexLabel: "BONDA & SAMBAR SOUP",
    watermark: "Bonda",
    eyebrow: "EVENING ICON · PIPING HOT",
    titleTop: "Crispy Bonda",
    titleAccent: "& Sambar Soup",
    kannada: "ಬೋಂಡಾ ಸೂಪ್ & ವಡೆ",
    desc: "Shatter-crisp golden urad dal bondas & vades served over a fresh green banana leaf alongside steaming spiced lentil sambar soup & thick stone-ground coconut chutney.",
    price: 65,
    specPill: "4 PCS HOT",
    ringValue: "4",
    ringUnit: "pcs",
    ringLabel: "HOT PLATE",
    ringPct: 0.74,
    accent: "#D4820A",
    accentSoft: "rgba(212, 130, 10, 0.13)",
    stampText: "★ CRISPY GOLDEN BATCH · VIJAYANAGAR · EVENING HIT · ",
    image: "./assets/dish-bonda-soup.webp"
  },
  {
    id: "ghee-bisibelebath",
    index: "05",
    indexLabel: "GHEE BISIBELEBATH",
    watermark: "Spice",
    eyebrow: "KARNATAKA HERITAGE · ROASTED MASALA",
    titleTop: "Pouring-Ghee",
    titleAccent: "Bisibelebath",
    kannada: "ಬಿಸಿಬೇಳೆಬಾತ್",
    desc: "Slow-simmered toor dal, heirloom rice and hand-roasted Karnataka spice masala finished at the table with warm pouring cow ghee and golden roasted cashews.",
    price: 85,
    specPill: "CASHEW GHEE",
    ringValue: "12",
    ringUnit: "sp",
    ringLabel: "WHOLE SPICE",
    ringPct: 0.86,
    accent: "#C84B28",
    accentSoft: "rgba(200, 75, 40, 0.13)",
    stampText: "★ HAND-ROASTED MASALA · PURE GHEE · KARNATAKA · ",
    image: "./assets/dish-bisibelebath.webp"
  },
  {
    id: "brass-filter-kaapi",
    index: "06",
    indexLabel: "BRASS FILTER KAAPI",
    watermark: "Kaapi",
    eyebrow: "CHIKMAGALUR ESTATE · 80:20 ROAST",
    titleTop: "Brass Davara",
    titleAccent: "Filter Kaapi",
    kannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ",
    desc: "Slow-dripped 80% Chikmagalur Arabica & 20% chicory decoction whisked with rich farm milk and pulled high for a velvety golden froth in traditional gleaming brass.",
    price: 35,
    specPill: "80:20 ROAST",
    ringValue: "80",
    ringUnit: "%",
    ringLabel: "ARABICA",
    ringPct: 0.82,
    accent: "#7C4322",
    accentSoft: "rgba(124, 67, 34, 0.13)",
    stampText: "★ CHIKMAGALUR ROAST · BRASS DAVARA · PULLED FRESH · ",
    image: "./assets/dish-coffee.webp"
  }
];

// ACT 4: Deep Forest-Emerald 5-Station Craft Gallery (exact Mr. BOWLWALA "02 — FIVE STATIONS")
export const CRAFT_STATIONS = [
  {
    num: "01",
    verb: "Soak",
    kannada: "ನೆನೆಸು",
    badge: "14 HR",
    image: "./assets/station-1-soak.jpg",
    desc: "Heirloom sona masoori rice and whole urad dal are washed clean, soaked cold and stone-ground overnight for feather-light mallige idlis."
  },
  {
    num: "02",
    verb: "Roast",
    kannada: "ಹುರಿಯು",
    badge: "GHEE",
    image: "./assets/station-2-roast.jpg",
    desc: "Every dosa hits seasoned cast iron at dawn and finishes golden-crisp with pure melted cow ghee — never palm oil, never shortcuts."
  },
  {
    num: "03",
    verb: "Fry",
    kannada: "ಕರಿಯು",
    badge: "FRESH",
    image: "./assets/station-3-fry.jpg",
    desc: "Mysore bondas, Mangalore goli baje and pepper-flecked uddina vades drop into hot oil in small crisp batches every fifteen minutes."
  },
  {
    num: "04",
    verb: "Pour",
    kannada: "ಸುರಿ",
    badge: "HOT",
    image: "./assets/station-4-pour.jpg",
    desc: "Fragrant Udupi sambar, slow-simmered dal soup and warm liquid cow ghee are poured fresh right as your plate leaves the counter."
  },
  {
    num: "05",
    verb: "Serve",
    kannada: "ಬಡಿಸು",
    badge: "LEAF",
    image: "./assets/station-5-serve.jpg",
    desc: "Plated hot onto fresh green banana leaves and gleaming steel thalis from 6:00 AM — served with Annadata Sukhibhava warmth."
  }
];

// ACT 5: Custom Matching 3D Flip Book Menu — 4 Spreads × 6 Dishes = 24 Crystal-Clear Desi Dishes!
export const MENU_BOOK_SPREADS = [
  {
    id: "sp-dosa",
    num: "01",
    tab: "Dosa Craft",
    heading: "Signature Dosas & Tawa",
    note: "Stone-ground 14 hours · Roasted in pure cow ghee",
    items: [
      { id: "ghee-masala-dosa", name: "Conical Ghee Masala Dosa", kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ", price: 110, badge: "HOUSE ICON", desc: "Paper-crisp golden cone dosa roasted in pure cow ghee with spiced Bengaluru potato palya, Udupi sambar & fresh coconut chutney.", image: "./assets/dish-dosa.webp" },
      { id: "ghee-roast-plain", name: "Golden Ghee Roast Dosa", kannada: "ತುಪ್ಪ ರೋಸ್ಟ್ ದೋಸೆ", price: 85, badge: "CRISPY", desc: "Lacy triangle ghee roast crisped golden on cast-iron tawa, paired with fresh coconut chutney, red garlic chutney & hot sambar.", image: "./assets/dish-roast-dosa.webp" },
      { id: "onion-uttapam", name: "Banana-Leaf Onion Uttapam", kannada: "ಈರುಳ್ಳಿ ಉತ್ತಪ್ಪ", price: 95, badge: "SOFT & SAVOURY", desc: "Thick fermented crepe studded with caramelised onions, ripe tomatoes, green chillies & coriander, served hot on banana leaf.", image: "./assets/dish-uttapam.webp" },
      { id: "ghee-podi-dosa", name: "Ghee Podi Masala Dosa", kannada: "ತುಪ್ಪ ಪುಡಿ ದೋಸೆ", price: 120, badge: "SPICED", desc: "Crisp golden masala dosa generously dusted with house-pounded roasted lentil gunpowder podi & fragrant melted cow ghee.", image: "./assets/dish-dosa.webp" },
      { id: "poori-sagu", name: "Golden Poori & Potato Sagu", kannada: "ಪೂರಿ ಸಾಗು", price: 80, badge: "MORNING HIT", desc: "Two piping-hot puffed wheat pooris served alongside aromatic Karnataka vegetable potato sagu and fresh coconut chutney.", image: "./assets/dish-poori.webp" },
      { id: "open-benne-dosa", name: "Open Benne Masala Dosa", kannada: "ಓಪನ್ ಬೆಣ್ಣೆ ದೋಸೆ", price: 115, badge: "BENGALURU", desc: "Thick lacy Davanagere-style butter dosa crowned with spiced palya, red podi and a generous pat of melting white farm butter.", image: "./assets/dish-roast-dosa.webp" }
    ]
  },
  {
    id: "sp-bonda",
    num: "02",
    tab: "Idli & Bonda",
    heading: "Idli, Bonda Soup & Vade",
    note: "Steamed & crisped fresh every 15 minutes",
    items: [
      { id: "bonda-sambar-soup", name: "Crispy Bonda & Sambar Soup", kannada: "ಬೋಂಡಾ ಸೂಪ್", price: 65, badge: "SIGNATURE", desc: "Four piping-hot crisp golden dal bondas & mini vades served over banana leaf with steaming spiced sambar soup & white coconut chutney.", image: "./assets/dish-bonda-soup.webp" },
      { id: "mysore-bonda", name: "Mysore Bonda (Goli Baje)", kannada: "ಮೈಸೂರು ಬೋಂಡಾ", price: 55, badge: "MUST TRY", desc: "Five pillow-soft, golden-brown coastal Karnataka fritters served sizzling hot on banana leaf with dual coconut & coriander chutneys.", image: "./assets/dish-mysore-bonda.webp" },
      { id: "ghee-podi-idli", name: "Mallige Ghee Podi Idli", kannada: "ತುಪ್ಪ ಪುಡಿ ಇಡ್ಲಿ", price: 85, badge: "CHEF'S PICK", desc: "Cloud-soft steamed mallige idlis on fresh banana leaf tossed in pure melted cow ghee & aromatic Byadagi chilli podi.", image: "./assets/dish-idli.webp" },
      { id: "idli-vade-dip", name: "Idli Vade Sambar Dip", kannada: "ಇಡ್ಲಿ ವಡೆ ಡಿಪ್", price: 75, badge: "CLASSIC", desc: "Two pillowy steamed idlis paired with one shatter-crisp uddina vade, fragrant Udupi sambar & fresh stone-ground coconut chutney.", image: "./assets/dish-idli-vade.webp" },
      { id: "uddina-vade", name: "Crispy Uddina Medu Vade", kannada: "ಉದ್ದಿನ ವಡೆ", price: 50, badge: "CRUNCHY", desc: "Freshly hand-shaped urad dal rings spiced with cracked black pepper, fresh ginger & fragrant curry leaves.", image: "./assets/dish-vade.webp" },
      { id: "mangalore-bajji", name: "Mangalore Bonda Banana Leaf", kannada: "ಮಂಗಳೂರು ಬಜ್ಜಿ", price: 60, badge: "4PM SPECIAL", desc: "Curd-fermented coastal bajji crisp outside and fluffy inside, served hot with spicy red tamarind & fresh coconut chutney.", image: "./assets/dish-goli-baje.webp" }
    ]
  },
  {
    id: "sp-thali",
    num: "03",
    tab: "Thali & Rice",
    heading: "South Indian Thali & Rice",
    note: "Wholesome banana-leaf platters & pure-ghee classics",
    items: [
      { id: "south-indian-thali", name: "South Indian Banana-Leaf Thali", kannada: "ದಕ್ಷಿಣ ಭಾರತದ ಊಟ", price: 160, badge: "9 KATORIS", desc: "Complete traditional pure-veg feast on fresh green banana leaf — hot pooris, steamed rice, sambar, rasam, dal, palya, curd rice & sweet payasam.", image: "./assets/dish-thali.webp" },
      { id: "morning-tiffin-combo", name: "Shree Ram Morning Combo", kannada: "ಮಾರ್ನಿಂಗ್ ಕಾಂಬೊ", price: 140, badge: "6AM – 12PM", desc: "Six Vijayanagar morning legends on one platter: Masala Dosa, Mallige Idli, Uddina Vade, Puffed Poori, Saffron Kesari & Lemon Rice.", image: "./assets/dish-morning-combo.webp" },
      { id: "ghee-bisibelebath", name: "Pouring-Ghee Bisibelebath", kannada: "ಬಿಸಿಬೇಳೆಬಾತ್", price: 85, badge: "KARNATAKA ICON", desc: "Slow-simmered spicy lentil-rice melody crowned with roasted cashews, crispy boondi & generous warm pouring cow ghee.", image: "./assets/dish-bisibelebath.webp" },
      { id: "ghee-pongal", name: "Hot Ghee Ven Pongal", kannada: "ತುಪ್ಪ ಪೊಂಗಲ್", price: 75, badge: "COMFORT", desc: "Velvety rice and moong dal tempered with whole black pepper, cumin seeds, curry leaves & ghee-roasted cashews.", image: "./assets/dish-pongal.webp" },
      { id: "veg-pulav", name: "Shree Ram Cashew Veg Pulav", kannada: "ವೆಜ್ ಪಲಾವ್", price: 80, badge: "AROMATIC", desc: "Fragrant whole-spice pulav tossed with sweet corn, garden vegetables, curry leaves & crisp golden cashews.", image: "./assets/dish-pulav.webp" },
      { id: "khara-bath", name: "Vijayanagar Khara Bath", kannada: "ಖಾರಾ ಬಾತ್", price: 60, badge: "DAWN FAV", desc: "Aromatic roasted semolina cooked with capsicum, tomatoes, mustard tempering & fragrant cow ghee.", image: "./assets/dish-khara.webp" }
    ]
  },
  {
    id: "sp-kaapi",
    num: "04",
    tab: "Kaapi & Sweets",
    heading: "Kaapi, Chai & Ghee Sweets",
    note: "Pulled frothy all day · Bulk tiffins ready from 6 AM",
    items: [
      { id: "brass-filter-kaapi", name: "Brass Davara Filter Kaapi", kannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ", price: 35, badge: "80:20 ROAST", desc: "Freshly dripped Chikmagalur Arabica decoction pulled high into gleaming traditional brass tumblers with velvety farm milk froth.", image: "./assets/dish-coffee.webp" },
      { id: "kulhad-chai", name: "Spiced Kulhad Masala Chai", kannada: "ಮಸಾಲಾ ಚಹಾ", price: 30, badge: "STEAMING", desc: "Strong Assam CTC tea simmered with crushed fresh ginger & green cardamom pods, poured steaming hot into clay kulhad.", image: "./assets/dish-chai.webp" },
      { id: "kesari-bath", name: "Saffron Cashew Kesari Bath", kannada: "ಕೇಸರಿ ಬಾತ್", price: 60, badge: "GOLDEN SWEET", desc: "Velvety saffron-infused sweet semolina studded with plump golden raisins, green cardamom & ghee-toasted cashews.", image: "./assets/dish-kesari.webp" },
      { id: "carrot-halwa", name: "Warm Ghee Carrot Halwa", kannada: "ಕ್ಯಾರೆಟ್ ಹಲ್ವಾ", price: 70, badge: "DESSERT", desc: "Slow-caramelised red winter carrots simmered in rich milk khoya, pure cow ghee, green pistachios & golden raisins.", image: "./assets/dish-halwa.webp" },
      { id: "family-tiffin-box", name: "Family Banana-Leaf Box (4 Pax)", kannada: "ಫ್ಯಾಮಿಲಿ ಬಾಕ್ಸ್", price: 560, badge: "FAMILY PACK", desc: "4 Ghee Masala Dosas, 8 Mallige Idlis, 4 Uddina Vades, Saffron Kesari Bath & flasks of piping sambar & coconut chutney.", image: "./assets/dish-thali.webp" },
      { id: "temple-catering", name: "Temple & Bus Catering (10 Pax)", kannada: "ಕೇಟರಿಂಗ್ ಪ್ಯಾಕ್", price: 1200, badge: "6AM DISPATCH", desc: "Hygienic individually packed breakfast & Bisibelebath boxes prepared pure-veg Sattvik and dispatched hot from 6:00 AM.", image: "./assets/dish-morning-combo.webp" }
    ]
  }
];
