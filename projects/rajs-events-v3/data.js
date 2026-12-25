// ============================================================================
// RAJ'S EVENTS — VARIATION 3 (COBALT SAPPHIRE & ACID-LIME) DATA MODULE
// 100% Authentic Client Details: +91 74116 37807 | @rajsevents | 9 Specialties
// ============================================================================

export const CLIENT = {
  brand: "RAJ'S EVENTS",
  city: "Bengaluru",
  phoneRaw: "7411637807",
  phoneDisplay: "+91 74116 37807",
  phoneTel: "tel:+917411637807",
  whatsappBase: "https://wa.me/917411637807",
  instagramHandle: "@rajsevents",
  instagramUrl: "https://instagram.com/rajsevents?igshid=YzAwZjE1ZTI0Zg==",
  allSpecialties: [
    "Corporate Events",
    "Wedding Planners",
    "Birthday Party Decorators",
    "Grand Welcome Entry",
    "Chapra Decorators",
    "Photography & Videography",
    "Party Organisers",
    "Lighting & Sound DJ",
    "Dance Events"
  ]
};

// 8 Radial Showcase Cards (First 4 also drive the Hero Ascending Deck & Page 2 Shared Deck)
export const EVENT_CARDS = [
  {
    id: "grand-entry",
    label: "GRAND ENTRY",
    heroBadge: "LIVE PRODUCTION",
    title: "Grand Welcome Entry",
    specialty: "Grand Welcome Entry",
    stats: "Cold-Pyro · Low Fog · Royal Procession",
    image: "./assets/card-grand-entry.webp",
    description:
      "Show-stopping couple & VIP grand welcome entries featuring synchronized cold-pyro sparkler fountains, dry-ice low fog carpets, floral confetti cannons, and dramatic truss spotlighting."
  },
  {
    id: "corporate",
    label: "CORPORATE",
    heroBadge: "KEYNOTE STAGE",
    title: "Corporate Events",
    specialty: "Corporate Events",
    stats: "Summits · Product Launches · Awards",
    image: "./assets/card-corporate.webp",
    description:
      "Precision-engineered corporate summits, annual galas, LED wall stages, executive AV sound grids, and seamless hospitality production across Bengaluru's premier venues."
  },
  {
    id: "chapra",
    label: "CHAPRA DECOR",
    heroBadge: "ROYAL MANDAPA",
    title: "Chapra & Wedding Planners",
    specialty: "Chapra Decorators",
    stats: "Fresh Marigold · Jasmine · Custom Mandapas",
    image: "./assets/card-chapra.webp",
    description:
      "Heritage South Indian chapra canopies, fresh marigold and jasmine floral weaves, sculpted gold mandapas, and end-to-end wedding planning managed with zero stress."
  },
  {
    id: "birthday",
    label: "BIRTHDAYS",
    heroBadge: "BESPOKE THEMES",
    title: "Birthday Party Decorators",
    specialty: "Birthday Party Decorators",
    stats: "Neon Arches · Balloon Couture · Themes",
    image: "./assets/card-birthday.webp",
    description:
      "Custom-built birthday stages, luxury balloon installations, bespoke neon signage, interactive kids & milestone themes, and complete guest entertainment."
  },
  {
    id: "dj-lights",
    label: "SOUND & DJ",
    heroBadge: "CONCERT RIG",
    title: "Lighting & Sound DJ",
    specialty: "Lighting & Sound DJ",
    stats: "DMX Moving Heads · Line Array · Pro DJs",
    image: "./assets/card-dj-lights.webp",
    description:
      "Concert-grade intelligent DMX lighting rigs, deep-bass line-array acoustics, sangeet consoles, and high-energy live DJ sets built to keep every dance floor packed."
  },
  {
    id: "dance",
    label: "DANCE EVENTS",
    heroBadge: "LIVE SHOWCASE",
    title: "Dance Events & Entertainment",
    specialty: "Dance Events",
    stats: "Choreographed Troupes · Sangeet · Live Acts",
    image: "./assets/card-dance.webp",
    description:
      "Electrifying stage choreography, cultural welcome troupes, themed sangeet productions, and synchronized lighting cues for weddings, festivals, and corporate nights."
  },
  {
    id: "photo-video",
    label: "PHOTO & VIDEO",
    heroBadge: "CINEMA TEAM",
    title: "Photography & Videography",
    specialty: "Photography & Videography",
    stats: "4K Cinema Films · Candid · Same-Day Edits",
    image: "./assets/card-photo-video.webp",
    description:
      "Editorial wedding photography, 4K multi-camera cinema coverage, drone aerial reels, and instant highlight edits capturing every raw emotion and visual spectacle."
  },
  {
    id: "parties",
    label: "PARTIES",
    heroBadge: "NIGHT GALA",
    title: "Party Organisers & Weddings",
    specialty: "Party Organisers",
    stats: "Receptions · Cocktail Nights · Private Galas",
    image: "./assets/card-parties.webp",
    description:
      "End-to-end private party organising, cocktail reception lounges, fairy-light garden setups, hospitality staffing, and effortless flow from first toast to final encore."
  }
];

// Page 4 — 5 Comparison Rows synced 1:1 to 5 Tactile 3D Props in Left Dark-Cobalt Stage
export const DIFFERENCE_ROWS = [
  {
    index: 0,
    benefit: "All 9 event specialties managed in-house",
    propType: "playbook",
    propTitle: "Event Playbook"
  },
  {
    index: 1,
    benefit: "Custom Chapra, Wedding & Birthday decor",
    propType: "aframe",
    propTitle: "Bespoke Decor Stand"
  },
  {
    index: 2,
    benefit: "Signature cold-pyro Grand Welcome Entries",
    propType: "lanyards",
    propTitle: "VIP Grand Entry Passes"
  },
  {
    index: 3,
    benefit: "Pro concert Lighting, Sound DJ & Dance staging",
    propType: "vial",
    propTitle: "Cryo Sound & Light FX"
  },
  {
    index: 4,
    benefit: "Best-deal transparent pricing (+91 74116 37807)",
    propType: "dossier",
    propTitle: "Your Event Blueprint"
  }
];

// Page 5 — 8 Multi-Plane Z-Depth Tunnel Cards (4 background Z-plane + 4 foreground Z-plane!)
export const TUNNEL_CARDS = [
  {
    id: "t-grand-entry",
    label: "GRAND ENTRY",
    image: "./assets/card-grand-entry.webp",
    plane: "front",
    wave: 0,
    startX: -14,
    startY: -4,
    endX: -41,
    endY: -12,
    rot: -5,
    cardId: "grand-entry"
  },
  {
    id: "t-reception",
    label: "WEDDINGS",
    image: "./assets/card-parties.webp",
    plane: "back",
    wave: 0,
    startX: -10,
    startY: -16,
    endX: -24,
    endY: -31,
    rot: -3,
    cardId: "parties"
  },
  {
    id: "t-sound-dj",
    label: "SOUND & DJ",
    image: "./assets/card-dj-lights.webp",
    plane: "front",
    wave: 1,
    startX: -12,
    startY: 12,
    endX: -34,
    endY: 30,
    rot: -6,
    cardId: "dj-lights"
  },
  {
    id: "t-dance",
    label: "DANCE EVENTS",
    image: "./assets/card-dance.webp",
    plane: "back",
    wave: 1,
    startX: 12,
    startY: -16,
    endX: 25,
    endY: -30,
    rot: 4,
    cardId: "dance"
  },
  {
    id: "t-corporate",
    label: "CORPORATE",
    image: "./assets/card-corporate.webp",
    plane: "back",
    wave: 2,
    startX: 18,
    startY: -8,
    endX: 37,
    endY: -16,
    rot: 5,
    cardId: "corporate"
  },
  {
    id: "t-chapra",
    label: "CHAPRA DECOR",
    image: "./assets/card-chapra.webp",
    plane: "front",
    wave: 2,
    startX: 16,
    startY: 4,
    endX: 41,
    endY: 8,
    rot: 6,
    cardId: "chapra"
  },
  {
    id: "t-birthday",
    label: "BIRTHDAYS",
    image: "./assets/card-birthday.webp",
    plane: "front",
    wave: 3,
    startX: 10,
    startY: 16,
    endX: 31,
    endY: 32,
    rot: 4,
    cardId: "birthday"
  },
  {
    id: "t-photo",
    label: "PHOTO & VIDEO",
    image: "./assets/card-photo-video.webp",
    plane: "back",
    wave: 3,
    startX: -16,
    startY: 6,
    endX: -38,
    endY: 14,
    rot: -4,
    cardId: "photo-video"
  }
];

// Page 6 — 5 Rooftop Billboard Slides & Synced Client Testimonials
export const BILLBOARD_SHOWCASE = [
  {
    id: "bb-0",
    useNativeScreen: true, // Preserves exact approved cold-pyro couple curved rooftop billboard on Slide 0!
    image: "./assets/billboard-01-entry.webp",
    tag: "GRAND ENTRY & WEDDING",
    headline: "Exceeded every expectation!",
    quote:
      "Raj's Events handled our wedding, chapra, photography & DJ flawlessly from start to finish.",
    author: "Priya & Karthik",
    verified: true
  },
  {
    id: "bb-1",
    useNativeScreen: false,
    image: "./assets/billboard-02-dj.webp",
    tag: "LIGHTING & SOUND DJ",
    headline: "Unmatched DJ & Lighting!",
    quote:
      "Non-stop energy, razor-sharp DMX concert beams, and world-class sound production all night.",
    author: "Rohan S.",
    verified: true
  },
  {
    id: "bb-2",
    useNativeScreen: false,
    image: "./assets/billboard-03-chapra.webp",
    tag: "CHAPRA DECORATORS",
    headline: "Flawless Chapra Decor!",
    quote:
      "Fresh marigold & jasmine canopies executed down to the smallest traditional detail — guests were speechless.",
    author: "Meera K.",
    verified: true
  },
  {
    id: "bb-3",
    useNativeScreen: false,
    image: "./assets/billboard-04-corporate.webp",
    tag: "CORPORATE EVENTS",
    headline: "Phenomenal Management!",
    quote:
      "Took care of our 600-guest Bengaluru corporate summit, LED stage, and gala seamlessly on budget.",
    author: "Arjun & Neha",
    verified: true
  },
  {
    id: "bb-4",
    useNativeScreen: false,
    image: "./assets/billboard-05-dance.webp",
    tag: "GRAND WELCOME ENTRY",
    headline: "Grand Entry was magical!",
    quote:
      "The cold-pyro sparkler entry and sangeet dance production were breathtaking — every guest stood up cheering.",
    author: "Ananya & Vikram",
    verified: true
  }
];
