// Single-source verified business config & menu catalog for Shree Ram Cafe (ಶ್ರೀ ರಾಮ್ ಕೆಫೆ)
// Owner can update phone/email/prices here anytime in seconds.
export const CAFE = {
  name: "Shree Ram Cafe",
  kannadaName: "ಶ್ರೀ ರಾಮ್ ಕೆಫೆ",
  handle: "@shree_ram_cafe_06",
  instagramUrl: "https://www.instagram.com/shree_ram_cafe_06/",
  instagramReelsUrl: "https://www.instagram.com/shree_ram_cafe_06/reels/",
  mapsUrl: "https://maps.app.goo.gl/uZwueX3aLq29a6AZA?g_st=iw",
  mapsEmbedQuery: "12.9763726,77.5425167",
  rating: "4.7",
  reviewCount: "23+",
  established: "2025",
  city: "Vijayanagar, Bengaluru",
  addressLine1: "#772, 8th Cross Rd, Govindaraja Nagar Ward",
  addressLine2: "MC Layout, Vijayanagar, Bengaluru, Karnataka 560040",
  plusCode: "XGGV+G2 Bengaluru",
  phoneDisplay: "DM @shree_ram_cafe_06",
  phoneSecondary: "Walk-In & Catering Orders Welcome",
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

export const WATCH_REELS = [
  {
    id: "reel-1",
    title: "Evening Tiffin & Divine Vibe",
    tag: "STOREFRONT · VIJAYANAGAR",
    caption: "Hot banana-leaf dosas, crispy vades & warm hospitality under our golden ಶ್ರೀ ರಾಮ್ ಕೆಫೆ board.",
    image: "./assets/reel-1-vibe.jpg",
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-2",
    title: "Mangalore Bonda & Sri Rama Darshana",
    tag: "SIGNATURE SNACK",
    caption: "Fluffy golden Mangalore Bonda served fresh with chutney right beside our sacred golden Sri Rama shrine.",
    image: "./assets/reel-2-shrine.jpg",
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-3",
    title: "Crispy Golden Conical Masala Dosa",
    tag: "BESTSELLER",
    caption: "Paper-crisp ghee roast masala dosa folded into our signature golden cone, plated on fresh banana leaf.",
    image: "./assets/reel-3-dosa.jpg",
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  },
  {
    id: "reel-4",
    title: "Amber Tea & Peace at Shree Ram",
    tag: "DAILY RITUAL",
    caption: "Sipping steaming amber tea & bisi bisi filter coffee in our serene granite-and-gold sanctuary.",
    image: "./assets/reel-4-tea.jpg",
    url: "https://www.instagram.com/shree_ram_cafe_06/reels/"
  }
];

export const MUST_TRY = [
  {
    id: "filter-coffee",
    name: "Filter Coffee",
    price: 35,
    tag: "AROMATIC & STRONG",
    desc: "Authentic Karnataka degree coffee brewed fresh in brass davara with pure farm milk.",
    image: "./assets/dish-coffee.png"
  },
  {
    id: "morning-combo",
    name: "Morning Combo",
    price: 140,
    tag: "6AM – 12PM SPECIAL",
    desc: "Wholesome banana-leaf platter: Masala Dosa, Idli, Vade, Pongal, Kesari Bath, Rice Bath & 3 chutneys.",
    image: "./assets/dish-combo.png"
  },
  {
    id: "ghee-masala-dosa",
    name: "Ghee Masala Dosa",
    price: 110,
    tag: "CRISPY & GOLDEN",
    desc: "Our signature crispy conical dosa roasted in pure ghee, stuffed with spiced potato palya & chutneys.",
    image: "./assets/hero-dosa.png"
  },
  {
    id: "soft-idli-dip",
    name: "Ghee Podi Mini Idli",
    price: 85,
    tag: "SOFT & FLUFFY",
    desc: "Melt-in-your-mouth steamed idlis tossed in roasted podi & pure ghee with aromatic Udupi sambar.",
    image: "./assets/dish-idli.png"
  }
];

export const MENU_SPREADS = [
  {
    id: "spread-1",
    left: {
      badge: "CHEF'S SIGNATURE",
      title: "Ghee Podi Mini Idli",
      subtitle: "Soft mini idlis tossed in pure melted ghee and freshly pounded spiced gun-powder podi.",
      image: "./assets/dish-idli.png",
      price: 85,
      itemId: "ghee-podi-mini-idli"
    },
    right: {
      heading: "Dosa",
      note: "Roasted golden in pure ghee · Served on banana leaf",
      image: "./assets/hero-dosa.png",
      items: [
        { id: "ghee-masala-dosa", name: "Ghee Masala Dosa", price: 110 },
        { id: "ghee-plain-dosa", name: "Ghee Roast Plain Dosa", price: 85 },
        { id: "ghee-podi-dosa", name: "Ghee Podi Masala Dosa", price: 120 },
        { id: "butter-set-dosa", name: "Soft Set Dosa (3 pcs)", price: 90 },
        { id: "rava-onion-dosa", name: "Crispy Rava Onion Dosa", price: 105 },
        { id: "open-butter-dosa", name: "Open Butter Masala Dosa", price: 115 }
      ]
    }
  },
  {
    id: "spread-2",
    left: {
      badge: "UDUPI CLASSIC",
      title: "Uddina Vade with Sambar Dip",
      subtitle: "Golden crispy lentil vades paired with piping-hot aromatic sambar and fresh coconut chutney.",
      image: "./assets/dish-vada.png",
      price: 55,
      itemId: "uddina-vade-dip"
    },
    right: {
      heading: "Idli & Snacks",
      note: "Steamed fresh every 15 minutes from 6:30 AM",
      image: "./assets/about-idli.jpg",
      items: [
        { id: "soft-idli-sambar", name: "Soft Idli (2 pcs) Sambar Dip", price: 55 },
        { id: "ghee-thatte-idli", name: "Ghee Podi Thatte Idli", price: 80 },
        { id: "uddina-vade-dip", name: "Crispy Uddina Vade", price: 50 },
        { id: "rava-vade", name: "Crunchy Rava Vade", price: 55 },
        { id: "mangalore-bajji", name: "Mangalore Bajji (Goli Baje)", price: 55 },
        { id: "khara-bath", name: "Vijayanagar Khara Bath", price: 60 }
      ]
    }
  },
  {
    id: "spread-3",
    left: {
      badge: "6:00 AM – 12:00 PM",
      title: "Shree Ram Morning Combo",
      subtitle: "Our famous all-in-one banana-leaf breakfast feast: Dosa, Idli, Vade, Pongal, Rice Bath & Kesari.",
      image: "./assets/dish-combo.png",
      price: 140,
      itemId: "morning-combo"
    },
    right: {
      heading: "Rice Bath & Sweets",
      note: "Wholesome Karnataka classics & rich ghee desserts",
      image: "./assets/reel-2-shrine.jpg",
      items: [
        { id: "morning-combo", name: "Shree Ram Morning Combo", price: 140 },
        { id: "ghee-pongal", name: "Hot Ghee Ven Pongal", price: 75 },
        { id: "pulav-raita", name: "Shree Ram Veg Pulav & Raita", price: 80 },
        { id: "bisibelebath", name: "Ghee Bisibelebath & Boondi", price: 85 },
        { id: "kesari-bath", name: "Saffron Pineapple Kesari Bath", price: 60 },
        { id: "carrot-halwa", name: "Warm Ghee Carrot Halwa", price: 70 }
      ]
    }
  },
  {
    id: "spread-4",
    left: {
      badge: "BRASS DAVARA",
      title: "Bisi Bisi Filter Coffee",
      subtitle: "Freshly roasted Chikmagalur chicory blend pulled frothy in a traditional brass tumbler.",
      image: "./assets/dish-coffee.png",
      price: 35,
      itemId: "filter-coffee"
    },
    right: {
      heading: "Beverages & Catering",
      note: "From morning filter kaapi to temple & bus catering",
      image: "./assets/reel-4-tea.jpg",
      items: [
        { id: "filter-coffee", name: "Bisi Bisi Filter Coffee", price: 35 },
        { id: "amber-tea", name: "Signature Amber Masala Tea", price: 25 },
        { id: "lemon-tea", name: "Fresh Ginger Lemon Tea", price: 25 },
        { id: "badam-milk", name: "Warm Saffron Badam Milk", price: 50 },
        { id: "masala-buttermilk", name: "Spiced Neer Majjige", price: 30 },
        { id: "catering-pack", name: "Group Tiffin Box (10 Pax)", price: 1200 }
      ]
    }
  }
];
