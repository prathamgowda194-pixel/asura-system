// Single-source verified business config, interactive Morning Combo hotspots,
// authentic @shree_ram_cafe_06 reels, and complete 24-item menu for Shree Ram Cafe (ಶ್ರೀ ರಾಮ್ ಕೆಫೆ).
export const CAFE = {
  name: "Shree Ram Cafe",
  kannadaName: "ಶ್ರೀ ರಾಮ್ ಕೆಫೆ",
  handle: "@shree_ram_cafe_06",
  instagramUrl: "https://www.instagram.com/shree_ram_cafe_06/",
  instagramReelsUrl: "https://www.instagram.com/shree_ram_cafe_06/reels/",
  mapsUrl: "https://maps.app.goo.gl/uZwueX3aLq29a6AZA?g_st=iw",
  mapsEmbedUrl: "https://maps.google.com/maps?q=12.9763726,77.5425167&t=&z=16&ie=UTF8&iwloc=&output=embed",
  coords: "12.9764° N · 77.5425° E",
  rating: "4.7",
  reviewCount: "23+",
  city: "Vijayanagar, Bengaluru",
  addressLine1: "#772, 8th Cross Rd, Govindaraja Nagar Ward",
  addressLine2: "MC Layout, Vijayanagar, Bengaluru, Karnataka 560040",
  plusCode: "XGGV+G2 Bengaluru",
  phoneDisplay: "DM @shree_ram_cafe_06",
  email: "hello@shreeramcafe.in",
  cateringEmail: "catering@shreeramcafe.in",
  hoursMain: "Mon – Sun: 6:30 AM – 10:30 PM",
  hoursCombo: "Morning Combo Special: 6:00 AM – 12:00 PM",
  blessings: [
    "ಜೈ ಶ್ರೀ ರಾಮ್",
    "ಅನ್ನದಾತ ಸುಖೀಭವ",
    "ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು"
  ]
};

// Interactive hotspot data mapped to Shree Ram Cafe's REAL Morning Combo platter (dish-combo.png)
export const COMBO_HOTSPOTS = [
  {
    id: "hs-dosa",
    num: "01",
    shortName: "Masala Dosa",
    name: "Crispy Ghee Masala Dosa",
    kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ",
    x: 45,
    y: 52,
    tag: "CENTERPIECE · FERMENTED 14 HRS",
    aroma: "Caramelised cow ghee, roasted fenugreek & golden lace crust",
    desc: "Naturally fermented stone-ground batter poured onto seasoned iron tawa, roasted crisp in pure ghee and folded over spiced Bengaluru potato palya."
  },
  {
    id: "hs-vade",
    num: "02",
    shortName: "Uddina Vade",
    name: "Golden Uddina Vade",
    kannada: "ಉದ್ದಿನ ವಡೆ",
    x: 20,
    y: 62,
    tag: "SHATTER-CRISP · ZERO SODA",
    aroma: "Crushed black pepper, fresh curry leaves & airy urad dal",
    desc: "Hand-shaped urad dal fritters fried golden in fresh batches every 20 minutes — crackling crisp outside, cloud-light inside."
  },
  {
    id: "hs-idli",
    num: "03",
    shortName: "Mallige Idli",
    name: "Pillowy Steamed Idli",
    kannada: "ಮಲ್ಲಿಗೆ ಇಡ್ಲಿ",
    x: 36,
    y: 78,
    tag: "MALLIGE SOFT · FRESH BATCHES",
    aroma: "Steamed rice aroma paired with aromatic Udupi sambar",
    desc: "Feather-soft Bengaluru mallige idlis steamed fresh through the morning, built to soak up fragrant lentil sambar and green chutney."
  },
  {
    id: "hs-pongal",
    num: "04",
    shortName: "Ven Pongal",
    name: "Ghee Ven Pongal",
    kannada: "ಖಾರ ಪೊಂಗಲ್",
    x: 61,
    y: 84,
    tag: "TEMPLE COMFORT · ROASTED CASHEW",
    aroma: "Whole cumin, toasted cashews, ginger & melted cow ghee",
    desc: "Slow-simmered split moong dal and heirloom rice finished with a crackling temper of pepper, cumin, curry leaf, and golden ghee."
  },
  {
    id: "hs-kesari",
    num: "05",
    shortName: "Kesari Bath",
    name: "Saffron Kesari Bath",
    kannada: "ಕೇಸರಿ ಬಾತ್",
    x: 78,
    y: 71,
    tag: "FESTIVE SWEET · PURE SAFFRON",
    aroma: "Cardamom pods, roasted raisins, saffron threads & pineapple",
    desc: "Velvety roasted semolina infused with golden saffron and green cardamom — the sacred sweet note that completes every Karnataka breakfast."
  },
  {
    id: "hs-chutneys",
    num: "06",
    shortName: "Chutneys & Sambar",
    name: "Three Fresh Chutneys & Sambar",
    kannada: "ಮೂರು ಚಟ್ನಿ ಮತ್ತು ಸಾಂಬಾರ್",
    x: 54,
    y: 23,
    tag: "STONE-GROUND EVERY DAWN",
    aroma: "Fresh coconut, Byadagi red chilli & tangy tomato-ginger",
    desc: "Freshly grated coconut-mint chutney, fiery red Byadagi garlic chutney, and rich Udupi sambar served piping hot in steel katoris."
  }
];

export const WATCH_REELS = [
  {
    id: "reel-1",
    num: "01",
    title: "Evening Tiffin & Divine Vibe",
    tag: "STOREFRONT · VIJAYANAGAR",
    caption: "Hot banana-leaf dosas, crispy vades & warm hospitality under our sunlit golden ಶ್ರೀ ರಾಮ್ ಕೆಫೆ board in MC Layout.",
    image: "./assets/reel-1-vibe.jpg",
    arched: true,
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-2",
    num: "02",
    title: "Mangalore Bonda & Sri Rama Darshana",
    tag: "SIGNATURE SNACK",
    caption: "Fluffy golden Mangalore Bonda served fresh with coconut chutney right beside our sacred golden Sri Rama shrine.",
    image: "./assets/reel-2-shrine.jpg",
    arched: false,
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-3",
    num: "03",
    title: "Crispy Golden Conical Masala Dosa",
    tag: "BESTSELLER",
    caption: "Paper-crisp ghee roast masala dosa sculpted into our iconic golden cone, plated steaming hot on fresh banana leaf.",
    image: "./assets/reel-3-dosa.jpg",
    arched: true,
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-4",
    num: "04",
    title: "Amber Tea & Peace at Shree Ram",
    tag: "DAILY RITUAL",
    caption: "Unwinding with steaming amber masala tea and brass-tumbler filter coffee inside our serene Vijayanagar sanctuary.",
    image: "./assets/reel-4-tea.jpg",
    arched: false,
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  }
];

export const MUST_TRY = [
  {
    id: "filter-coffee",
    num: "01",
    name: "Filter Coffee",
    kannada: "ಫಿಲ್ಟರ್ ಕಾಫಿ",
    price: 35,
    tag: "AROMATIC & STRONG",
    desc: "Authentic Chikmagalur degree coffee pulled frothy in brass davara with rich farm milk.",
    image: "./assets/dish-coffee.png"
  },
  {
    id: "morning-combo",
    num: "02",
    name: "Morning Combo",
    kannada: "ಮಾರ್ನಿಂಗ್ ಕಾಂಬೊ",
    price: 140,
    tag: "6AM – 12PM SPECIAL",
    desc: "Signature banana-leaf feast: Masala Dosa, Idli, Vade, Pongal, Kesari Bath, Pulav & chutneys.",
    image: "./assets/dish-combo.png"
  },
  {
    id: "ghee-masala-dosa",
    num: "03",
    name: "Ghee Masala Dosa",
    kannada: "ತುಪ್ಪ ಮಸಾಲೆ ದೋಸೆ",
    price: 110,
    tag: "CRISPY & GOLDEN",
    desc: "Our iconic golden conical dosa roasted in pure cow ghee with spiced potato palya & sambar.",
    image: "./assets/hero-dosa.png"
  },
  {
    id: "ghee-podi-mini-idli",
    num: "04",
    name: "Ghee Podi Mini Idli",
    kannada: "ತುಪ್ಪ ಪುಡಿ ಇಡ್ಲಿ",
    price: 85,
    tag: "SOFT & FLUFFY",
    desc: "Melt-in-your-mouth steamed idlis tossed in house-pounded spiced podi & pure melted ghee.",
    image: "./assets/dish-idli.png"
  }
];

export const MENU_SPREADS = [
  {
    id: "spread-1",
    category: "Dosa",
    left: {
      badge: "CHEF'S SIGNATURE",
      title: "Ghee Podi Mini Idli",
      subtitle: "Soft steamed mini idlis tossed in pure melted cow ghee and freshly pounded spiced gun-powder podi.",
      image: "./assets/dish-idli.png",
      price: 85,
      itemId: "ghee-podi-mini-idli"
    },
    right: {
      heading: "Dosa",
      note: "Roasted golden in pure ghee · Served on banana leaf",
      image: "./assets/hero-dosa.png",
      items: [
        { id: "ghee-masala-dosa", name: "Ghee Masala Dosa", price: 110, badge: "Bestseller" },
        { id: "ghee-plain-dosa", name: "Ghee Roast Plain Dosa", price: 85 },
        { id: "ghee-podi-dosa", name: "Ghee Podi Masala Dosa", price: 120, badge: "Signature" },
        { id: "butter-set-dosa", name: "Soft Set Dosa (3 pcs)", price: 90 },
        { id: "rava-onion-dosa", name: "Crispy Rava Onion Dosa", price: 105 },
        { id: "open-butter-dosa", name: "Open Butter Masala Dosa", price: 115 }
      ]
    }
  },
  {
    id: "spread-2",
    category: "Idli & Snacks",
    left: {
      badge: "UDUPI CLASSIC",
      title: "Mangalore Bonda & Vade",
      subtitle: "Golden crispy evening & morning fritters served piping hot with fresh coconut chutney and sambar.",
      image: "./assets/dish-vada.png",
      price: 55,
      itemId: "mangalore-bajji"
    },
    right: {
      heading: "Idli & Snacks",
      note: "Steamed & fried fresh every 15 minutes from 6:30 AM",
      image: "./assets/about-idli.jpg",
      items: [
        { id: "soft-idli-sambar", name: "Soft Idli (2 pcs) Sambar Dip", price: 55, badge: "Classic" },
        { id: "ghee-thatte-idli", name: "Ghee Podi Thatte Idli", price: 80 },
        { id: "uddina-vade-dip", name: "Crispy Uddina Vade", price: 50 },
        { id: "rava-vade", name: "Crunchy Rava Vade", price: 55 },
        { id: "mangalore-bajji", name: "Mangalore Bajji (Goli Baje)", price: 55, badge: "Must Try" },
        { id: "khara-bath", name: "Vijayanagar Khara Bath", price: 60 }
      ]
    }
  },
  {
    id: "spread-3",
    category: "Rice Bath & Sweets",
    left: {
      badge: "6:00 AM – 12:00 PM",
      title: "Shree Ram Morning Combo",
      subtitle: "Our celebrated all-in-one banana-leaf breakfast feast: Dosa, Idli, Vade, Pongal, Rice Bath & Kesari.",
      image: "./assets/dish-combo.png",
      price: 140,
      itemId: "morning-combo"
    },
    right: {
      heading: "Rice Bath & Sweets",
      note: "Wholesome Karnataka classics & warm ghee desserts",
      image: "./assets/reel-2-shrine.jpg",
      items: [
        { id: "morning-combo", name: "Shree Ram Morning Combo", price: 140, badge: "6AM–12PM" },
        { id: "ghee-pongal", name: "Hot Ghee Ven Pongal", price: 75 },
        { id: "pulav-raita", name: "Shree Ram Veg Pulav & Raita", price: 80 },
        { id: "bisibelebath", name: "Ghee Bisibelebath & Boondi", price: 85, badge: "Lunch Hit" },
        { id: "kesari-bath", name: "Saffron Pineapple Kesari Bath", price: 60 },
        { id: "carrot-halwa", name: "Warm Ghee Carrot Halwa", price: 70 }
      ]
    }
  },
  {
    id: "spread-4",
    category: "Beverages & Catering",
    left: {
      badge: "BRASS DAVARA",
      title: "Bisi Bisi Filter Coffee",
      subtitle: "Freshly roasted Chikmagalur chicory blend pulled frothy in a traditional gleaming brass tumbler.",
      image: "./assets/dish-coffee.png",
      price: 35,
      itemId: "filter-coffee"
    },
    right: {
      heading: "Beverages & Catering",
      note: "From morning filter kaapi to temple & group catering",
      image: "./assets/reel-4-tea.jpg",
      items: [
        { id: "filter-coffee", name: "Bisi Bisi Filter Coffee", price: 35, badge: "Iconic" },
        { id: "amber-tea", name: "Signature Amber Masala Tea", price: 25 },
        { id: "lemon-tea", name: "Fresh Ginger Lemon Tea", price: 25 },
        { id: "badam-milk", name: "Warm Saffron Badam Milk", price: 50 },
        { id: "masala-buttermilk", name: "Spiced Neer Majjige", price: 30 },
        { id: "catering-pack", name: "Group Tiffin Box (10 Pax)", price: 1200, badge: "Catering" }
      ]
    }
  }
];

export const DAILY_RITUALS = [
  { time: "06:00 AM", title: "Dawn Morning Combo", detail: "Saffron Kesari, Idli, Vade, Pongal & crispy Dosa served fresh on banana leaf till noon." },
  { time: "10:30 AM", title: "Brass Davara Kaapi Hour", detail: "Fresh Chikmagalur decoction pulled high into frothy brass tumblers for MC Layout regulars." },
  { time: "04:30 PM", title: "Evening Bonda & Amber Tea", detail: "Piping-hot Mangalore Bajji (Goli Baje), crispy Uddina Vade & fragrant ginger masala tea." },
  { time: "07:30 PM", title: "Golden Ghee Roast Dinner", detail: "Family banana-leaf dinners — paper-thin conical Ghee Masala Dosas & warm Carrot Halwa." }
];

export const SEATING_ZONES = [
  { id: "shrine", label: "Near Sri Rama Shrine", sub: "Serene temple ambience" },
  { id: "morning", label: "Morning Tiffin Table", sub: "Fast 6AM–12PM service" },
  { id: "family", label: "Family Banana-Leaf Booth", sub: "Spacious 4–8 seating" },
  { id: "catering", label: "Group / Bus Catering", sub: "Bulk festive & travel packs" }
];
