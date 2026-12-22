// Verified Shree Ram Cafe (ಶ್ರೀ ರಾಮ್ ಕೆಫೆ) data catalog — Zawadi-inspired 3D Scroll Edition
export const CAFE = {
  name: "Shree Ram Cafe",
  kannada: "ಶ್ರೀ ರಾಮ್ ಕೆಫೆ",
  handle: "@shree_ram_cafe_06",
  instagramUrl: "https://www.instagram.com/shree_ram_cafe_06/",
  mapsUrl: "https://maps.app.goo.gl/uZwueX3aLq29a6AZA?g_st=iw",
  addressLine1: "#772, 8th Cross Rd, Govindaraja Nagar Ward",
  addressLine2: "MC Layout, Vijayanagar, Bengaluru, Karnataka 560040",
  plusCode: "XGGV+G2 Bengaluru",
  rating: "4.7",
  reviews: "23+",
  email: "hello@shreeramcafe.in",
  cateringEmail: "catering@shreeramcafe.in",
  hoursMain: "6:30 AM – 10:30 PM",
  hoursCombo: "6:00 AM – 12:00 PM"
};

// 6 Hero Color-Morphing Themes (matching exact Zawadi video palettes!) + 6 Desi Indian Classics
export const HERO_CLASSICS = [
  {
    id: "ghee-masala-dosa",
    shortName: "Masala Dosa",
    kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ",
    line1Prefix: "D",
    line1Suffix: "SA",
    line2: "GHEE ROAST",
    eyebrow: "HANDMADE IN VIJAYANAGAR · SERVED DAILY",
    desc: "Paper-crisp conical dosa roasted in pure cow ghee, filled with spiced Bengaluru potato palya and served with sambar & coconut chutney.",
    price: 110,
    unit: "banana-leaf plate",
    image: "./assets/dish-dosa.png",
    blobColor: "#E28D0B",
    lightBlob: "#FCE2AE",
    pageTint: "#FDF7EC",
    btnColor: "#E28D0B",
    specs: {
      base: "14-hour stone-ground heirloom rice & urad dal batter",
      craft: "Pure melted cow ghee on seasoned cast-iron tawa",
      sides: "Spiced potato palya, Udupi sambar & fresh coconut chutney",
      sourced: "Handcrafted fresh every morning in MC Layout, Vijayanagar"
    }
  },
  {
    id: "morning-combo",
    shortName: "Morning Combo",
    kannada: "ಮಾರ್ನಿಂಗ್ ಕಾಂಬೊ",
    line1Prefix: "C",
    line1Suffix: "MBO",
    line2: "BANANA LEAF",
    eyebrow: "6:00 AM – 12:00 PM · VIJAYANAGAR LEGEND",
    desc: "Our abundant 6-item breakfast feast on a fresh green banana leaf — Masala Dosa, Idli, Uddina Vade, Pongal, Kesari Bath & 3 chutneys.",
    price: 140,
    unit: "6-item leaf platter",
    image: "./assets/dish-combo.png",
    blobColor: "#7BB31A",
    lightBlob: "#DEF0BA",
    pageTint: "#F5FAEC",
    btnColor: "#6EA214",
    specs: {
      base: "Crisp Masala Dosa, Mallige Idli & shatter-crisp Uddina Vade",
      craft: "Hot Ghee Ven Pongal & Saffron Kesari Bath served together",
      sides: "Green coconut, spicy Byadagi red chutney & piping Udupi sambar",
      sourced: "Real signature platter served 6AM–12PM at Shree Ram Cafe"
    }
  },
  {
    id: "kesari-bath",
    shortName: "Kesari Bath",
    kannada: "ಕೇಸರಿ ಬಾತ್",
    line1Prefix: "KES",
    line1Suffix: "RI",
    line2: "SAFFRON",
    eyebrow: "FESTIVE GOLDEN SWEET · PURE GHEE",
    desc: "Velvety roasted semolina infused with golden saffron threads, crushed green cardamom, plump raisins and ghee-toasted cashews.",
    price: 60,
    unit: "warm brass bowl",
    image: "./assets/dish-kesari.png",
    blobColor: "#DEB000",
    lightBlob: "#FAF0B2",
    pageTint: "#FDFBEA",
    btnColor: "#D1A300",
    specs: {
      base: "Slow-roasted fine Bombay rava cooked silky in warm milk",
      craft: "Pure saffron infusion & generous melted cow ghee finish",
      sides: "Golden ghee-roasted cashews, raisins & fragrant cardamom",
      sourced: "Served warm from dawn as Bengaluru's favourite Chow-Chow pairing"
    }
  },
  {
    id: "mangalore-bonda",
    shortName: "Mangalore Bonda",
    kannada: "ಮಂಗಳೂರು ಬೋಂಡಾ",
    line1Prefix: "B",
    line1Suffix: "NDA",
    line2: "GOLI BAJE",
    eyebrow: "COASTAL EVENING CLASSIC · HOT BATCHES",
    desc: "Pillow-soft spiced coastal fritters fried to an irresistible golden crunch, served sizzling hot beside our sacred Sri Rama shrine.",
    price: 55,
    unit: "4 pcs with chutney",
    image: "./assets/dish-bonda.png",
    blobColor: "#CB1546",
    lightBlob: "#F7C8D5",
    pageTint: "#FDF1F4",
    btnColor: "#CB1546",
    specs: {
      base: "Naturally curd-fermented batter with ginger & green chilli",
      craft: "Freshly hand-dropped into hot oil every 15 minutes",
      sides: "Thick stone-ground coconut-coriander chutney on banana leaf",
      sourced: "Coastal Karnataka recipe beloved every evening in Vijayanagar"
    }
  },
  {
    id: "filter-coffee",
    shortName: "Filter Kaapi",
    kannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ",
    line1Prefix: "K",
    line1Suffix: "API",
    line2: "DAVARA",
    eyebrow: "CHIKMAGALUR ROAST · BRASS TUMBLER",
    desc: "Slow-dripped 80:20 Chikmagalur Peaberry decoction whisked with rich farm milk and pulled high for a velvety golden froth.",
    price: 35,
    unit: "brass davara set",
    image: "./assets/dish-coffee.png",
    blobColor: "#632D19",
    lightBlob: "#E6CFC6",
    pageTint: "#F7F1EE",
    btnColor: "#632D19",
    specs: {
      base: "Freshly ground 80% Chikmagalur Arabica & 20% roasted chicory",
      craft: "Slow-dripped brass filter decoction pulled to thick crema",
      sides: "Served piping hot in traditional gleaming brass davara-tumbler",
      sourced: "Single-estate highland Karnataka beans roasted every week"
    }
  },
  {
    id: "ghee-podi-idli",
    shortName: "Ghee Podi Idli",
    kannada: "ತುಪ್ಪ ಪುಡಿ ಇಡ್ಲಿ",
    line1Prefix: "P",
    line1Suffix: "DI",
    line2: "MALLIGE IDLI",
    eyebrow: "CLOUD-SOFT STEAMED · HOUSE PODI",
    desc: "Feather-light mallige idlis steamed fresh in cloth moulds, bathed in fragrant cow ghee and house-pounded roasted lentil gunpowder podi.",
    price: 85,
    unit: "banana-leaf plate",
    image: "./assets/dish-idli.png",
    blobColor: "#6B1296",
    lightBlob: "#E5C8F3",
    pageTint: "#F8F1FC",
    btnColor: "#6B1296",
    specs: {
      base: "Overnight naturally fermented idli rava & whole urad dal",
      craft: "Tossed warm in roasted Byadagi chilli podi & pure cow ghee",
      sides: "Aromatic Udupi sambar & freshly grated coconut chutney",
      sourced: "Steamed in small fresh batches every 15 minutes from 6:30 AM"
    }
  }
];

// 8 Cards for Act 3 (Rich Roasted-Coffee Brown Fanning Card Deck!)
export const DECK_ITEMS = [
  {
    id: "ghee-masala-dosa",
    name: "Ghee Masala Dosa",
    cat: "Dosa & Idli",
    badge: "BESTSELLER",
    badgeColor: "#E28D0B",
    tint: "linear-gradient(180deg, #FFF5E1 0%, #FFFFFF 55%)",
    price: 110,
    desc: "Crispy golden conical ghee roast dosa with spiced potato palya, sambar & fresh chutney.",
    image: "./assets/dish-dosa.png",
    burstColors: ["#E28D0B", "#F5C518", "#5EA82A", "#D94A1E"]
  },
  {
    id: "morning-combo",
    name: "Morning Combo",
    cat: "Combos & Rice",
    badge: "6AM – 12PM",
    badgeColor: "#6EA214",
    tint: "linear-gradient(180deg, #EFF9E1 0%, #FFFFFF 55%)",
    price: 140,
    desc: "6 beloved classics on banana leaf: Masala Dosa, Idli, Vade, Pongal, Kesari & 3 chutneys.",
    image: "./assets/dish-combo.png",
    burstColors: ["#7BB31A", "#F5C518", "#E28D0B", "#CB1546"]
  },
  {
    id: "bisibelebath",
    name: "Ghee Bisibelebath",
    cat: "Combos & Rice",
    badge: "KARNATAKA ICON",
    badgeColor: "#632D19",
    tint: "linear-gradient(180deg, #F5EAE4 0%, #FFFFFF 55%)",
    price: 85,
    desc: "Slow-simmered toor dal, heirloom rice & hand-roasted masala finished with pouring ghee & cashews.",
    image: "./assets/dish-bisibelebath.png",
    burstColors: ["#D95B16", "#F5C518", "#632D19", "#5EA82A"]
  },
  {
    id: "kesari-bath",
    name: "Saffron Kesari Bath",
    cat: "Snacks & Kaapi",
    badge: "FESTIVE SWEET",
    badgeColor: "#D1A300",
    tint: "linear-gradient(180deg, #FFF9DD 0%, #FFFFFF 55%)",
    price: 60,
    desc: "Velvety golden saffron semolina studded with ghee-toasted cashews, cardamom & sweet raisins.",
    image: "./assets/dish-kesari.png",
    burstColors: ["#F5C518", "#E28D0B", "#D94A1E", "#FFF1A8"]
  },
  {
    id: "ghee-podi-idli",
    name: "Mallige Podi Idli",
    cat: "Dosa & Idli",
    badge: "SOFT & FLUFFY",
    badgeColor: "#6B1296",
    tint: "linear-gradient(180deg, #F5EBFA 0%, #FFFFFF 55%)",
    price: 85,
    desc: "Pillowy steamed Bengaluru mallige idlis glazed in pure melted ghee & house gunpowder podi.",
    image: "./assets/dish-idli.png",
    burstColors: ["#6B1296", "#F5C518", "#5EA82A", "#D94A1E"]
  },
  {
    id: "uddina-vade",
    name: "Crispy Uddina Vade",
    cat: "Snacks & Kaapi",
    badge: "SHATTER-CRISP",
    badgeColor: "#C86B12",
    tint: "linear-gradient(180deg, #FDF0E2 0%, #FFFFFF 55%)",
    price: 50,
    desc: "Golden lentil rings flecked with cracked black pepper & curry leaves, served hot with sambar dip.",
    image: "./assets/dish-vade.png",
    burstColors: ["#E28D0B", "#F5C518", "#5EA82A", "#7B3D1B"]
  },
  {
    id: "filter-coffee",
    name: "Brass Filter Kaapi",
    cat: "Snacks & Kaapi",
    badge: "DEGREE KAAPI",
    badgeColor: "#5E2B18",
    tint: "linear-gradient(180deg, #F6EBE7 0%, #FFFFFF 55%)",
    price: 35,
    desc: "Fresh Chikmagalur decoction whisked frothy with rich farm milk in a gleaming brass davara.",
    image: "./assets/dish-coffee.png",
    burstColors: ["#632D19", "#D49B38", "#F5C518", "#9E5327"]
  },
  {
    id: "carrot-halwa",
    name: "Ghee Carrot Halwa",
    cat: "Snacks & Kaapi",
    badge: "WARM DESSERT",
    badgeColor: "#CB1546",
    tint: "linear-gradient(180deg, #FDEBF0 0%, #FFFFFF 55%)",
    price: 70,
    desc: "Slow-caramelised red winter carrots simmered in rich khoya, pure ghee, pistachios & raisins.",
    image: "./assets/dish-halwa.png",
    burstColors: ["#CB1546", "#E86C16", "#F5C518", "#5EA82A"]
  }
];

// Act 4: Horizontal Occasions Strip ("What are you celebrating?")
export const OCCASIONS = [
  {
    title: "Morning Combo",
    pill: "6AM – 12PM",
    pillImg: "./assets/dish-combo.png",
    desc: "Six freshly prepared Karnataka classics served warm on a crisp banana leaf every dawn.",
    image: "./assets/reel-1-vibe.jpg"
  },
  {
    title: "Temple & Puja Feasts",
    pill: "Sattvik Pure Veg",
    pillImg: "./assets/dish-kesari.png",
    desc: "Sacred banana-leaf prasada platters, ghee pongal & saffron kesari bath crafted with devotion.",
    image: "./assets/reel-2-shrine.jpg"
  },
  {
    title: "Sunday Family Tiffin",
    pill: "Ghee Roast",
    pillImg: "./assets/dish-dosa.png",
    desc: "Conical Ghee Masala Dosas, crisp vades & steaming sambar for unhurried family mornings.",
    image: "./assets/scene-roast-dosa.jpg"
  },
  {
    title: "Evening Bonda & Chai",
    pill: "4PM – 8PM",
    pillImg: "./assets/dish-chai.png",
    desc: "Sizzling Mangalore Goli Baje, crispy uddina vade & steaming kulhad masala chai.",
    image: "./assets/scene-chai.jpg"
  },
  {
    title: "Pilgrim Bus Packs",
    pill: "Bulk Tiffins",
    pillImg: "./assets/dish-bisibelebath.png",
    desc: "Hygienic hot breakfast & Bisibelebath boxes packed fresh at 6:00 AM for group journeys.",
    image: "./assets/scene-bisibelebath.jpg"
  },
  {
    title: "Office Breakfasts",
    pill: "Team Catering",
    pillImg: "./assets/dish-coffee.png",
    desc: "Idli-vade platters, poori sagu & brass-flask Chikmagalur filter coffee for Bengaluru teams.",
    image: "./assets/scene-poori.jpg"
  }
];

// Act 6: Interactive Guest-Count Feast / Pack Slider ("How big a feast do you need?")
export const FEAST_TIERS = [
  {
    id: "tier-solo",
    title: "Solo Tiffin",
    sub: "Morning Combo Leaf",
    min: 1,
    max: 3,
    serves: "Serves 1 to 2",
    price: 140,
    image: "./assets/scene-idli-vade.jpg"
  },
  {
    id: "tier-family",
    title: "Family Table",
    sub: "Dosa, Idli & Kaapi",
    min: 4,
    max: 10,
    serves: "Serves 4 to 8",
    price: 560,
    image: "./assets/scene-roast-dosa.jpg"
  },
  {
    id: "tier-home",
    title: "Home Puja Box",
    sub: "16 Assorted Platters",
    min: 11,
    max: 24,
    serves: "Serves 12 to 24",
    price: 1850,
    image: "./assets/scene-bisibelebath.jpg"
  },
  {
    id: "tier-bus",
    title: "Temple & Bus Pack",
    sub: "Hot Travel Boxes",
    min: 25,
    max: 55,
    serves: "Serves 25 to 55",
    price: 4400,
    image: "./assets/scene-poori.jpg"
  },
  {
    id: "tier-grand",
    title: "Grand Feast",
    sub: "Full Banana-Leaf Catering",
    min: 56,
    max: 120,
    serves: "Serves 60 to 100+",
    price: 8500,
    image: "./assets/scene-halwa.jpg"
  }
];

// Act 7: Pastel Ribbon Gallery ("Fresh from our tawa")
export const GALLERY_RIBBON = [
  { img: "./assets/dish-dosa.png", bg: "#FFE5B8", label: "Conical Ghee Masala Dosa", isPlate: true },
  { img: "./assets/reel-1-vibe.jpg", bg: "#F4E2D8", label: "Shree Ram Cafe Storefront", isPlate: false },
  { img: "./assets/dish-combo.png", bg: "#DCF2B8", label: "6AM Morning Combo", isPlate: true },
  { img: "./assets/scene-bisibelebath.jpg", bg: "#F9D6D2", label: "Pouring-Ghee Bisibelebath", isPlate: false },
  { img: "./assets/dish-kesari.png", bg: "#FFF0A6", label: "Saffron Kesari Bath", isPlate: true },
  { img: "./assets/reel-2-shrine.jpg", bg: "#E7D4F5", label: "Sri Rama Shrine & Bonda", isPlate: false },
  { img: "./assets/dish-coffee.png", bg: "#E8D5C8", label: "Brass Davara Filter Kaapi", isPlate: true },
  { img: "./assets/scene-chai.jpg", bg: "#FCE2C4", label: "Kulhad Masala Chai", isPlate: false },
  { img: "./assets/dish-idli.png", bg: "#D7F3D8", label: "Mallige Banana-Leaf Idli", isPlate: true },
  { img: "./assets/scene-halwa.jpg", bg: "#FFD6E0", label: "Warm Ghee Carrot Halwa", isPlate: false }
];

// Act 9 (Right before the Final Page!): 3D Interactive Menu Book — EVERY SINGLE DISH HAS ITS OWN CRYSTAL-CLEAR HIGH-RES IMAGE!
export const MENU_BOOK_SPREADS = [
  {
    id: "sp-dosa",
    tab: "Dosa Craft",
    heading: "Signature Dosas",
    note: "Fermented 14 hours · Roasted in pure cow ghee",
    items: [
      { id: "ghee-masala-dosa", name: "Conical Ghee Masala Dosa", price: 110, badge: "HOUSE ICON", desc: "Paper-crisp golden cone dosa roasted in cow ghee with spiced potato palya, Udupi sambar & chutney.", image: "./assets/dish-dosa.png" },
      { id: "ghee-roast-plain", name: "Golden Ghee Roast Dosa", price: 85, badge: "CRISPY", desc: "Lacy triangle ghee roast crisped golden on cast-iron tawa with red & white coconut chutneys.", image: "./assets/dish-roast-dosa.png" },
      { id: "ghee-podi-dosa", name: "Ghee Podi Masala Dosa", price: 120, badge: "SPICED", desc: "Generously dusted with house-pounded roasted lentil gunpowder podi & melted ghee.", image: "./assets/dish-dosa.png" },
      { id: "poori-sagu", name: "Golden Poori & Potato Sagu", price: 80, badge: "MORNING HIT", desc: "Two piping-hot puffed wheat pooris served with fragrant Bengaluru vegetable potato sagu.", image: "./assets/dish-poori.png" },
      { id: "open-butter-dosa", name: "Open Benne Masala Dosa", price: 115, badge: "BENGALURU", desc: "Thick golden Davanagere-style butter dosa topped with podi, palya & melting farm butter.", image: "./assets/dish-roast-dosa.png" },
      { id: "rava-onion-dosa", name: "Crispy Rava Onion Dosa", price: 105, badge: "LACY CRISP", desc: "Shatter-crisp semolina & rice crepe studded with caramelised onions, cumin & green chillies.", image: "./assets/dish-dosa.png" }
    ]
  },
  {
    id: "sp-idli",
    tab: "Idli & Vade",
    heading: "Idli & Crispy Snacks",
    note: "Steamed & fried fresh every 15 minutes",
    items: [
      { id: "ghee-podi-idli", name: "Mallige Ghee Podi Idli", price: 85, badge: "CHEF'S PICK", desc: "Cloud-soft steamed idlis on banana leaf tossed with warm cow ghee & roasted spice podi.", image: "./assets/dish-idli.png" },
      { id: "idli-vade-dip", name: "Idli Vade Sambar Dip", price: 75, badge: "CLASSIC", desc: "Two pillowy mallige idlis paired with one crisp uddina vade, fragrant sambar & coconut chutney.", image: "./assets/dish-idli-vade.png" },
      { id: "uddina-vade", name: "Crispy Uddina Medu Vade", price: 50, badge: "CRUNCHY", desc: "Freshly hand-shaped urad dal rings spiced with cracked pepper, ginger & curry leaves.", image: "./assets/dish-vade.png" },
      { id: "mangalore-bonda", name: "Mangalore Bonda (Goli Baje)", price: 55, badge: "MUST TRY", desc: "Iconic Shree Ram Cafe evening favourite — fluffy golden coastal fritters with green chutney.", image: "./assets/dish-bonda.png" },
      { id: "khara-bath", name: "Vijayanagar Khara Bath", price: 60, badge: "DAWN FAV", desc: "Aromatic roasted semolina cooked with capsicum, tomatoes, mustard tempering & pure ghee.", image: "./assets/dish-khara.png" },
      { id: "chow-chow-bath", name: "Bengaluru Chow-Chow Bath", price: 95, badge: "DUO PLATE", desc: "The timeless Karnataka twin pairing — spicy Khara Bath side-by-side with sweet Saffron Kesari.", image: "./assets/dish-kesari.png" }
    ]
  },
  {
    id: "sp-combos",
    tab: "Combos & Rice",
    heading: "Combos, Rice & Sweets",
    note: "Wholesome leaf platters & rich ghee classics",
    items: [
      { id: "morning-combo", name: "Shree Ram Morning Combo", price: 140, badge: "6AM – 12PM", desc: "All 6 Vijayanagar icons on one banana leaf: Masala Dosa, Idli, Vade, Pongal, Kesari & 3 chutneys.", image: "./assets/dish-combo.png" },
      { id: "bisibelebath", name: "Pouring-Ghee Bisibelebath", price: 85, badge: "SIGNATURE", desc: "Slow-simmered spicy lentil-rice melody crowned with roasted cashews, boondi & pure cow ghee.", image: "./assets/dish-bisibelebath.png" },
      { id: "ghee-pongal", name: "Hot Ghee Ven Pongal", price: 75, badge: "COMFORT", desc: "Velvety rice & moong dal tempered with whole black pepper, cumin, curry leaf & cashews.", image: "./assets/dish-pongal.png" },
      { id: "veg-pulav", name: "Shree Ram Cashew Veg Pulav", price: 80, badge: "AROMATIC", desc: "Fragrant whole-spice pulav tossed with sweet corn, vegetables, curry leaves & roasted cashews.", image: "./assets/dish-pulav.png" },
      { id: "kesari-bath", name: "Saffron Cashew Kesari Bath", price: 60, badge: "GOLDEN SWEET", desc: "Rich saffron-infused sweet semolina studded with plump raisins and ghee-toasted cashews.", image: "./assets/dish-kesari.png" },
      { id: "carrot-halwa", name: "Warm Ghee Carrot Halwa", price: 70, badge: "DESSERT", desc: "Slow-cooked winter carrot halwa folded with rich milk khoya, green pistachios & golden raisins.", image: "./assets/dish-halwa.png" }
    ]
  },
  {
    id: "sp-kaapi",
    tab: "Kaapi & Chai",
    heading: "Kaapi, Chai & Catering",
    note: "Pulled frothy all day · Bulk boxes ready from 6 AM",
    items: [
      { id: "filter-coffee", name: "Brass Davara Filter Kaapi", price: 35, badge: "ICONIC", desc: "Freshly dripped 80:20 Chikmagalur decoction pulled high into frothy gleaming brass tumblers.", image: "./assets/dish-coffee.png" },
      { id: "kulhad-chai", name: "Spiced Kulhad Masala Chai", price: 30, badge: "STEAMING", desc: "Strong Assam CTC tea simmered with crushed ginger, cardamom pods & poured hot into clay kulhad.", image: "./assets/dish-chai.png" },
      { id: "amber-tea", name: "Shree Ram Ginger Lemon Tea", price: 25, badge: "REFRESHING", desc: "Clear sunlit amber tea infused with fresh grated ginger, citrus zest & palm jaggery.", image: "./assets/dish-chai.png" },
      { id: "badam-milk", name: "Warm Saffron Badam Milk", price: 50, badge: "ROYAL BREW", desc: "Slow-reduced cardamom milk enriched with stone-ground almonds & fragrant saffron strands.", image: "./assets/dish-kesari.png" },
      { id: "family-feast-box", name: "Family Tiffin Box (4 Pax)", price: 560, badge: "FAMILY PACK", desc: "4 Ghee Masala Dosas, 8 Idlis, 4 Vades, Kesari Bath & 4 flasks of hot sambar & chutney.", image: "./assets/dish-combo.png" },
      { id: "bus-catering-pack", name: "Temple & Bus Catering (10 Pax)", price: 1200, badge: "CATERING", desc: "Hygienic individually packed breakfast & Bisibelebath boxes dispatched hot from 6:00 AM.", image: "./assets/dish-bisibelebath.png" }
    ]
  }
];
