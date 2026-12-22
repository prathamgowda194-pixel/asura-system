// Shree Ram Cafe (ಶ್ರೀ ರಾಮ್ ಕೆಫೆ) — Heritage Orbital Loader (1.mp4) + Forno-Style Crimson/Obsidian Flagship (2.mp4)

export const CAFE = {
  name: "Shree Ram Cafe",
  kannada: "ಶ್ರೀ ರಾಮ್ ಕೆಫೆ",
  handle: "@shree_ram_cafe_06",
  instagramUrl: "https://www.instagram.com/shree_ram_cafe_06/",
  mapsUrl: "https://maps.app.goo.gl/uZwueX3aLq29a6AZA?g_st=iw",
  addressLine1: "#772, 8th Cross Rd, Govindaraja Nagar Ward",
  addressLine2: "MC Layout, Vijayanagar, Bengaluru 560040",
  plusCode: "XGGV+G2 Bengaluru",
  rating: "4.7",
  reviews: "23+",
  hoursMain: "6:30 AM – 10:30 PM",
  hoursCombo: "6:00 AM – 12:00 PM",
  blessings: "ಜೈ ಶ್ರೀ ರಾಮ್ · ಅನ್ನದಾತ ಸುಖೀಭವ · ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು"
};

// ACT 0: 8-Dish Orbital Ring Loading Screen (exact 1.mp4 choreography)
export const LOADER_DISHES = [
  { name: "Masala Dosa", region: "MYSURU", image: "./assets/dish-dosa.webp" },
  { name: "Leaf Thali", region: "UDUPI", image: "./assets/dish-thali.webp" },
  { name: "Mallige Idli", region: "BENGALURU", image: "./assets/dish-idli.webp" },
  { name: "Bonda Soup", region: "MANGALURU", image: "./assets/dish-bonda-soup.webp" },
  { name: "Mysore Bonda", region: "COASTAL", image: "./assets/dish-mysore-bonda.webp" },
  { name: "Bisibelebath", region: "OLD MYSURU", image: "./assets/dish-bisibelebath.webp" },
  { name: "Kesari Bath", region: "FESTIVE", image: "./assets/dish-kesari.webp" },
  { name: "Filter Kaapi", region: "CHIKMAGALUR", image: "./assets/dish-coffee.webp" }
];

// PAGE 1: Exact 5 Background Color Morph Themes from 2.mp4 + 5 Razor-Sharp Desi Signatures
export const HERO_SIGNATURES = [
  {
    id: "ghee-masala-dosa",
    num: "01",
    tabName: "Masala Dosa",
    eyebrow: "SIGNATURE 01 — The one that started it.",
    title: "MASALA DOSA",
    ingredients: "Pure cow ghee, Bengaluru potato palya, Udupi sambar",
    price: 110,
    subNote: "Cast-iron tawa, 14 hours fermented",
    bg: "radial-gradient(circle at 70% 50%, #A90E1C 0%, #860612 54%, #5A030B 100%)",
    navBg: "rgba(116, 6, 16, 0.86)",
    image: "./assets/dish-dosa.webp",
    ringText: "CAST-IRON TAWA AT DAWN / FERMENTED 14 HOURS / SERVED HOT ON BANANA LEAF / ",
    callouts: [
      { label: "Cow Ghee", role: "BASE", pos: "top-left" },
      { label: "Potato Palya", role: "FILLING", pos: "right" },
      { label: "Coconut Chutney", role: "FINISH", pos: "bottom-left" }
    ]
  },
  {
    id: "bonda-sambar-soup",
    num: "02",
    tabName: "Bonda Soup",
    eyebrow: "SIGNATURE 02 — Hot, crisp, and a little addictive.",
    title: "BONDA SOUP",
    ingredients: "Golden urad dal bondas, spiced lentil soup, fresh coconut chutney",
    price: 65,
    subNote: "4 hot pieces, fresh batches every 15 min",
    bg: "radial-gradient(circle at 70% 50%, #750A15 0%, #52040D 56%, #340207 100%)",
    navBg: "rgba(74, 4, 12, 0.88)",
    image: "./assets/dish-bonda-soup.webp",
    ringText: "CRISPY GOLDEN BATCHES / PIPING HOT SAMBAR SOUP / VIJAYANAGAR EVENING ICON / ",
    callouts: [
      { label: "Urad Batter", role: "CRISP", pos: "top-left" },
      { label: "Pepper & Ginger", role: "SPICE", pos: "right" },
      { label: "Hot Sambar", role: "DIP", pos: "bottom-left" }
    ]
  },
  {
    id: "ghee-bisibelebath",
    num: "03",
    tabName: "Bisibelebath",
    eyebrow: "SIGNATURE 03 — Earthy, spiced, ghee-finished.",
    title: "BISIBELEBATH",
    ingredients: "Heirloom rice, toor dal, hand-roasted masala, pouring ghee",
    price: 85,
    subNote: "12 whole spices, topped with roasted cashews",
    bg: "radial-gradient(circle at 70% 50%, #2B2723 0%, #191715 56%, #0D0C0B 100%)",
    navBg: "rgba(25, 23, 21, 0.88)",
    image: "./assets/dish-bisibelebath.webp",
    ringText: "HAND-ROASTED KARNATAKA MASALA / SLOW-SIMMERED DAL / POURING PURE COW GHEE / ",
    callouts: [
      { label: "Byadagi Chilli", role: "SPICE", pos: "top-left" },
      { label: "Roasted Cashew", role: "CRUNCH", pos: "right" },
      { label: "Pouring Ghee", role: "FINISH", pos: "bottom-left" }
    ]
  },
  {
    id: "ghee-podi-idli",
    num: "04",
    tabName: "Mallige Idli",
    eyebrow: "SIGNATURE 04 — Pillowy, fragrant, morning ritual.",
    title: "MALLIGE IDLI",
    ingredients: "Stone-ground rice, whole urad dal, roasted lentil gunpowder podi",
    price: 85,
    subNote: "Steamed fresh every 15 mins from 6:30 AM",
    bg: "radial-gradient(circle at 70% 50%, #61182E 0%, #450F20 56%, #2C0813 100%)",
    navBg: "rgba(62, 13, 28, 0.88)",
    image: "./assets/dish-idli.webp",
    ringText: "CLOUD-SOFT MALLIGE STEAM / HOUSE BYADAGI PODI / PURE MELTED COW GHEE / ",
    callouts: [
      { label: "14-Hr Batter", role: "BASE", pos: "top-left" },
      { label: "House Podi", role: "SPICE", pos: "right" },
      { label: "Fresh Leaf", role: "SERVE", pos: "bottom-left" }
    ]
  },
  {
    id: "south-indian-thali",
    num: "05",
    tabName: "Leaf Thali",
    eyebrow: "SIGNATURE 05 — Lush, abundant, gloriously sattvik.",
    title: "LEAF THALI",
    ingredients: "Fresh banana leaf, hot pooris, sona masoori, 9 gleaming katoris",
    price: 160,
    subNote: "Complete pure-veg South Indian feast",
    bg: "radial-gradient(circle at 70% 50%, #265432 0%, #1B3D24 56%, #102516 100%)",
    navBg: "rgba(25, 56, 33, 0.88)",
    image: "./assets/dish-thali.webp",
    ringText: "FRESH GREEN BANANA LEAF / NINE GLEAMING KATORIS / ANNADATA SUKHIBHAVA / ",
    callouts: [
      { label: "9 Katoris", role: "FEAST", pos: "top-left" },
      { label: "Hot Pooris", role: "CENTER", pos: "right" },
      { label: "Sweet Payasam", role: "FINISH", pos: "bottom-left" }
    ]
  }
];

// PAGE 2 (Replacing BUILD YOUR PIE!): Custom Matching 3D Flip Book Menu — 24 Razor-Sharp Desi Dishes
export const MENU_BOOK_SPREADS = [
  {
    id: "sp-dosa",
    num: "01",
    tab: "Dosa Craft",
    heading: "Signature Dosas & Tawa",
    note: "Fermented 14 hours · Pure cow ghee only",
    items: [
      { id: "ghee-masala-dosa", name: "Conical Ghee Masala Dosa", kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ", price: 110, badge: "HOUSE ICON", desc: "Paper-crisp conical dosa roasted in pure cow ghee with spiced Bengaluru potato palya, Udupi sambar & fresh coconut chutney.", image: "./assets/dish-dosa.webp" },
      { id: "ghee-roast-plain", name: "Golden Ghee Roast Dosa", kannada: "ತುಪ್ಪ ರೋಸ್ಟ್ ದೋಸೆ", price: 85, badge: "CRISPY", desc: "Lacy triangle ghee roast crisped golden on cast-iron tawa with coconut chutney, red garlic chutney & piping sambar.", image: "./assets/dish-roast-dosa.webp" },
      { id: "onion-uttapam", name: "Banana-Leaf Onion Uttapam", kannada: "ಈರುಳ್ಳಿ ಉತ್ತಪ್ಪ", price: 95, badge: "TAWA HIT", desc: "Thick fermented crepe topped with caramelised onions, ripe tomatoes, green chillies & coriander on banana leaf.", image: "./assets/dish-uttapam.webp" },
      { id: "ghee-podi-dosa", name: "Ghee Podi Masala Dosa", kannada: "ತುಪ್ಪ ಪುಡಿ ದೋಸೆ", price: 120, badge: "SPICED", desc: "Golden crisp masala dosa generously dusted with house-pounded roasted lentil gunpowder podi & melted cow ghee.", image: "./assets/dish-dosa.webp" },
      { id: "poori-sagu", name: "Golden Poori & Potato Sagu", kannada: "ಪೂರಿ ಸಾಗು", price: 80, badge: "MORNING HIT", desc: "Two piping-hot puffed wheat pooris served alongside fragrant Karnataka vegetable potato sagu & coconut chutney.", image: "./assets/dish-poori.webp" },
      { id: "open-benne-dosa", name: "Open Benne Masala Dosa", kannada: "ಓಪನ್ ಬೆಣ್ಣೆ ದೋಸೆ", price: 115, badge: "BENGALURU", desc: "Thick lacy Davanagere-style butter dosa crowned with spiced palya, red podi and a generous pat of melting farm butter.", image: "./assets/dish-roast-dosa.webp" }
    ]
  },
  {
    id: "sp-bonda",
    num: "02",
    tab: "Idli & Bonda",
    heading: "Idli, Bonda Soup & Vade",
    note: "Steamed & crisped fresh every 15 minutes",
    items: [
      { id: "bonda-sambar-soup", name: "Crispy Bonda & Sambar Soup", kannada: "ಬೋಂಡಾ ಸೂಪ್", price: 65, badge: "SIGNATURE", desc: "Four piping-hot golden dal bondas & mini vades on banana leaf with steaming spiced sambar soup & white coconut chutney.", image: "./assets/dish-bonda-soup.webp" },
      { id: "mysore-bonda", name: "Mysore Bonda (Goli Baje)", kannada: "ಮೈಸೂರು ಬೋಂಡಾ", price: 55, badge: "MUST TRY", desc: "Five pillow-soft, golden-brown coastal Karnataka fritters served sizzling hot on banana leaf with dual fresh chutneys.", image: "./assets/dish-mysore-bonda.webp" },
      { id: "ghee-podi-idli", name: "Mallige Ghee Podi Idli", kannada: "ತುಪ್ಪ ಪುಡಿ ಇಡ್ಲಿ", price: 85, badge: "CHEF'S PICK", desc: "Cloud-soft steamed mallige idlis on fresh banana leaf tossed in warm melted cow ghee & aromatic Byadagi chilli podi.", image: "./assets/dish-idli.webp" },
      { id: "idli-vade-dip", name: "Idli Vade Sambar Dip", kannada: "ಇಡ್ಲಿ ವಡೆ ಡಿಪ್", price: 75, badge: "CLASSIC", desc: "Two pillowy steamed idlis paired with one shatter-crisp uddina vade, fragrant Udupi sambar & stone-ground chutney.", image: "./assets/dish-idli-vade.webp" },
      { id: "uddina-vade", name: "Crispy Uddina Medu Vade", kannada: "ಉದ್ದಿನ ವಡೆ", price: 50, badge: "CRUNCHY", desc: "Freshly hand-shaped urad dal rings spiced with cracked black pepper, fresh ginger & aromatic curry leaves.", image: "./assets/dish-vade.webp" },
      { id: "mangalore-bajji", name: "Mangalore Bonda Banana Leaf", kannada: "ಮಂಗಳೂರು ಬಜ್ಜಿ", price: 60, badge: "4PM SPECIAL", desc: "Curd-fermented coastal bajji crisp outside and fluffy inside, served hot with spicy red tamarind & coconut chutney.", image: "./assets/dish-goli-baje.webp" }
    ]
  },
  {
    id: "sp-thali",
    num: "03",
    tab: "Thali & Rice",
    heading: "South Indian Thali & Rice",
    note: "Abundant banana-leaf platters & ghee classics",
    items: [
      { id: "south-indian-thali", name: "South Indian Banana-Leaf Thali", kannada: "ದಕ್ಷಿಣ ಭಾರತದ ಊಟ", price: 160, badge: "9 KATORIS", desc: "Complete traditional pure-veg feast on fresh green banana leaf — hot pooris, steamed rice, sambar, rasam, dal, palya, curd rice & payasam.", image: "./assets/dish-thali.webp" },
      { id: "morning-tiffin-combo", name: "Shree Ram Morning Combo", kannada: "ಮಾರ್ನಿಂಗ್ ಕಾಂಬೊ", price: 140, badge: "6AM – 12PM", desc: "Six Vijayanagar icons on one platter: Masala Dosa, Mallige Idli, Uddina Vade, Puffed Poori, Saffron Kesari & Lemon Rice.", image: "./assets/dish-morning-combo.webp" },
      { id: "ghee-bisibelebath", name: "Pouring-Ghee Bisibelebath", kannada: "ಬಿಸಿಬೇಳೆಬಾತ್", price: 85, badge: "KARNATAKA", desc: "Slow-simmered spicy lentil-rice melody crowned with roasted cashews, crispy boondi & warm pouring cow ghee.", image: "./assets/dish-bisibelebath.webp" },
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
      { id: "brass-filter-kaapi", name: "Brass Davara Filter Kaapi", kannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ", price: 35, badge: "80:20 ROAST", desc: "Freshly dripped Chikmagalur Arabica decoction pulled high into gleaming brass tumblers with velvety farm milk froth.", image: "./assets/dish-coffee.webp" },
      { id: "kulhad-chai", name: "Spiced Kulhad Masala Chai", kannada: "ಮಸಾಲಾ ಚಹಾ", price: 30, badge: "STEAMING", desc: "Strong Assam CTC tea simmered with crushed fresh ginger & green cardamom pods, poured steaming hot into clay kulhad.", image: "./assets/dish-chai.webp" },
      { id: "kesari-bath", name: "Saffron Cashew Kesari Bath", kannada: "ಕೇಸರಿ ಬಾತ್", price: 60, badge: "GOLDEN", desc: "Velvety saffron-infused sweet semolina studded with plump golden raisins, green cardamom & ghee-toasted cashews.", image: "./assets/dish-kesari.webp" },
      { id: "carrot-halwa", name: "Warm Ghee Carrot Halwa", kannada: "ಕ್ಯಾರೆಟ್ ಹಲ್ವಾ", price: 70, badge: "DESSERT", desc: "Slow-caramelised red winter carrots simmered in rich milk khoya, pure cow ghee, green pistachios & golden raisins.", image: "./assets/dish-halwa.webp" },
      { id: "family-tiffin-box", name: "Family Banana-Leaf Box (4 Pax)", kannada: "ಫ್ಯಾಮಿಲಿ ಬಾಕ್ಸ್", price: 560, badge: "FAMILY PACK", desc: "4 Ghee Masala Dosas, 8 Mallige Idlis, 4 Uddina Vades, Saffron Kesari Bath & hot flasks of sambar & chutney.", image: "./assets/dish-thali.webp" },
      { id: "temple-catering", name: "Temple & Bus Catering (10 Pax)", kannada: "ಕೇಟರಿಂಗ್ ಪ್ಯಾಕ್", price: 1200, badge: "6AM DISPATCH", desc: "Hygienic individually packed breakfast & Bisibelebath boxes prepared pure-veg Sattvik and dispatched hot from 6:00 AM.", image: "./assets/dish-morning-combo.webp" }
    ]
  }
];

// PAGE 3: Exact 2.mp4 "GHEE, BATTER, TIME." 5-Slat Expanding Accordion
export const CRAFT_SLATS = [
  {
    id: "tawa",
    eyebrow: "HEAT",
    title: "THE TAWA",
    stat: "420°",
    statLabel: "CAST IRON",
    desc: "Seasoned heavy cast iron heated from 5:30 AM. Pure cow ghee hits the rim — paper-crisp outside, soft golden center.",
    image: "./assets/station-2-roast.jpg"
  },
  {
    id: "batter",
    eyebrow: "PATIENCE",
    title: "THE BATTER",
    stat: "14 HR",
    statLabel: "FERMENT",
    desc: "Heirloom sona masoori rice and whole urad dal stone-ground cold overnight. Zero baking soda, pure cloud-soft lift.",
    image: "./assets/station-1-soak.jpg"
  },
  {
    id: "crunch",
    eyebrow: "EVENING",
    title: "THE CRUNCH",
    stat: "15 MIN",
    statLabel: "HOT BATCHES",
    desc: "Golden Mysore bondas, Mangalore goli baje and pepper-flecked uddina vades dropped fresh into clean oil all day.",
    image: "./assets/station-3-fry.jpg"
  },
  {
    id: "pour",
    eyebrow: "AROMA",
    title: "THE POUR",
    stat: "100%",
    statLabel: "PURE GHEE",
    desc: "Hand-roasted Karnataka Bisibelebath and aromatic Udupi sambar finished right before serving with warm pouring cow ghee.",
    image: "./assets/station-4-pour.jpg"
  },
  {
    id: "leaf",
    eyebrow: "TRADITION",
    title: "THE LEAF",
    stat: "9 PCS",
    statLabel: "BANANA LEAF",
    desc: "Washed fresh green plantain leaves laid out for every Morning Combo and South Indian Thali — Annadata Sukhibhava.",
    image: "./assets/station-5-serve.jpg"
  }
];

// PAGE 4: "PACKED HOT." -> "ALL YOURS." 3D Opening Tiffin Box Contents
export const BOX_LAYERS = {
  id: "morning-tiffin-combo",
  code: "NO.06",
  title: "YOUR TIFFIN NO.06",
  price: 140,
  meta: "MORNING COMBO · 6 ITEMS",
  image: "./assets/dish-thali.webp",
  leftPills: [
    { name: "Ghee Masala Dosa", tag: "CRISPY", img: "./assets/dish-dosa.webp" },
    { name: "Mallige Podi Idli", tag: "STEAMED", img: "./assets/dish-idli.webp" },
    { name: "Bonda Sambar Soup", tag: "HOT DIP", img: "./assets/dish-bonda-soup.webp" }
  ],
  rightPills: [
    { name: "Ghee Ven Pongal", tag: "CASHEW", img: "./assets/dish-pongal.webp" },
    { name: "Saffron Kesari", tag: "SWEET", img: "./assets/dish-kesari.webp" },
    { name: "Brass Filter Kaapi", tag: "80:20", img: "./assets/dish-coffee.webp" }
  ]
};

// PAGE 5: "PICKUP OR TABLE?" Counters at Vijayanagar
export const COUNTERS = [
  {
    id: "main",
    name: "Vijayanagar Main",
    wait: "10 min wait",
    address: "#772, 8TH CROSS RD, MC LAYOUT",
    bigTitle: "VIJAYANAGAR",
    status: "Tawa hot, 10 min wait",
    image: "./assets/station-2-roast.jpg"
  },
  {
    id: "morning",
    name: "Morning Combo",
    wait: "6AM – 12PM",
    address: "BANANA-LEAF BREAKFAST BAR",
    bigTitle: "MORNING BAR",
    status: "Fresh leaf platters ready",
    image: "./assets/station-5-serve.jpg"
  },
  {
    id: "evening",
    name: "Evening Bonda",
    wait: "8 min wait",
    address: "LIVE KADHAI & KAAPI COUNTER",
    bigTitle: "BONDA BAR",
    status: "Hot batches every 15 mins",
    image: "./assets/station-3-fry.jpg"
  },
  {
    id: "catering",
    name: "Bulk & Temple",
    wait: "6AM dispatch",
    address: "10 TO 500+ SATTVIK BOXES",
    bigTitle: "CATERING",
    status: "Pre-order 12 hrs ahead",
    image: "./assets/station-4-pour.jpg"
  }
];

// PAGE 7: Exact 4 Color-Block Mood Cards from 2.mp4 (v2_112, v2_115, v2_118, v2_121)
export const MOOD_SLIDES = [
  {
    id: "ghee-masala-dosa",
    line1: "TASTES LIKE",
    line2: "VIJAYANAGAR.",
    dishName: "GHEE MASALA DOSA",
    ingredients: "Cast-iron roast, cow ghee, spiced potato palya",
    price: 110,
    bg: "#A20917",
    tintText: "rgba(255, 224, 226, 0.56)",
    image: "./assets/dish-dosa.webp"
  },
  {
    id: "south-indian-thali",
    line1: "TASTES LIKE",
    line2: "SUNDAY DAWN.",
    dishName: "SOUTH INDIAN THALI",
    ingredients: "Fresh green banana leaf, pooris & 9 gleaming katoris",
    price: 160,
    bg: "#C77400",
    tintText: "rgba(255, 240, 200, 0.58)",
    image: "./assets/dish-thali.webp"
  },
  {
    id: "bonda-sambar-soup",
    line1: "TASTES LIKE",
    line2: "4PM RAIN.",
    dishName: "BONDA & SAMBAR SOUP",
    ingredients: "Crisp golden urad bondas, hot dal soup & fresh chutney",
    price: 65,
    bg: "#680910",
    tintText: "rgba(255, 212, 216, 0.52)",
    image: "./assets/dish-bonda-soup.webp"
  },
  {
    id: "brass-filter-kaapi",
    line1: "TASTES LIKE",
    line2: "PURE NOSTALGIA.",
    dishName: "BRASS FILTER KAAPI",
    ingredients: "80:20 Chikmagalur decoction pulled frothy in brass",
    price: 35,
    bg: "#1C1211",
    tintText: "rgba(255, 255, 255, 0.44)",
    image: "./assets/dish-coffee.webp"
  }
];
