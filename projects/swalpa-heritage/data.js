/**
 * ============================================================================
 * SWALPA SNACKS — HERITAGE KARNATAKA CRUNCH CATALOG & PERSISTENT COMMERCE STORE
 * ============================================================================
 * Authentic Bengaluru catalog (swalpasnacks.com).
 * Shared across index.html, checkout.html, and payment.html via localStorage.
 */

window.SWALPA_DATA = (function () {
  const ASSET_BASE = '/projects/swalpa-heritage/assets';

  const PRODUCTS = [
    {
      id: 'chakli',
      sku: 'SW-CHK-1',
      name: 'Classic Chakli',
      fullName: 'Swalpa Classic Chakli',
      posterTitle: 'CLASSIC\nCHAKLI',
      kannada: 'ಚಕ್ಕುಲಿ',
      moodTitle: 'Morning Filter Coffee',
      moodSub: 'Classic Chakli · Crisp Spirals',
      tagline: 'You came for one. Sure?',
      category: 'chakli',
      inMoods: true,
      inTryLook: true,
      inWeave: true,
      badge: 'Best Seller',
      posterBg: '#A3122A',
      posterInk: '#FFF9F2',
      ribbonColor: '#A3122A',
      ribbonGold: '#E2BA59',
      weight: '120 g',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-chakli.png`,
      img: `${ASSET_BASE}/products/chakli-pouch.jpg`,
      moodImg: `${ASSET_BASE}/products/chakli-hero.jpg`,
      lookbookImg: `${ASSET_BASE}/products/chakli-process.jpg`,
      storyImg: `${ASSET_BASE}/products/chakli-desk.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/cutouts/pouch-chakli.png`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/chakli-hero.jpg`, label: 'Crunch Bowl' },
        { src: `${ASSET_BASE}/products/chakli-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/chakli-process.jpg`, label: 'Small-Batch Craft' }
      ],
      shortDesc: 'Hand-spun Karnataka rice & Bengal gram spirals with toasted white sesame and clean crunch.',
      description: 'Classic Karnataka Chakli with the familiar savoury crunch you grew up with — crafted for filter coffee breaks, office drawers, road trips, and every "just one more" evening. Small-batch fried in Bengaluru with zero palm oil.',
      ingredients: ['Rice Flour', 'Roasted Bengal Gram', 'White Sesame Seeds', 'Cumin & Ajwain', 'Cold-Pressed Sunflower Oil', 'Rock Salt'],
      shelfLife: '15 days · Small-batch fresh',
      pairings: [
        { id: 'nippattu', role: 'Crunch Companion', name: 'Spiced Nippattu (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-nippattu.png` },
        { id: 'muruku', role: 'Soft Contrast', name: 'Butter Muruku (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-muruku.png` },
        { id: 'stickers', role: 'Bengaluru Keep', name: 'Bengaluru Sticker Sheet', price: 39, img: `${ASSET_BASE}/products/stickers-1.jpg` }
      ],
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '120g', price: 129, mrp: 139, sku: 'SW-CHK-1' },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '240g', price: 250, mrp: 278, sku: 'SW-CHK-2' },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '360g', price: 375, mrp: 417, sku: 'SW-CHK-3' }
      ]
    },
    {
      id: 'nippattu',
      sku: 'SW-NIP-1',
      name: 'Spiced Nippattu',
      fullName: 'Swalpa Spiced Nippattu',
      posterTitle: 'SPICED\nNIPPATTU',
      kannada: 'ನಿಪ್ಪಟ್ಟು',
      moodTitle: 'Monsoon Evenings',
      moodSub: 'Spiced Nippattu · Roasted Peanuts',
      tagline: 'This is where self-control ends.',
      category: 'crisps',
      inMoods: true,
      inTryLook: true,
      inWeave: true,
      badge: 'Bengaluru Classic',
      posterBg: '#C89412',
      posterInk: '#1A1104',
      ribbonColor: '#D4A017',
      ribbonGold: '#FFF2C2',
      weight: '120 g',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-nippattu.png`,
      img: `${ASSET_BASE}/products/nippattu-pouch.jpg`,
      moodImg: `${ASSET_BASE}/products/nippattu-rain.jpg`,
      lookbookImg: `${ASSET_BASE}/products/nippattu-hero.jpg`,
      storyImg: `${ASSET_BASE}/products/nippattu-rain.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/cutouts/pouch-nippattu.png`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/nippattu-hero.jpg`, label: 'Crunch Bowl' },
        { src: `${ASSET_BASE}/products/nippattu-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/nippattu-rain.jpg`, label: 'Rainy Evening' }
      ],
      shortDesc: 'Crisp hand-flattened rice discs loaded with roasted peanuts, fried gram, and fresh curry leaves.',
      description: 'The undisputed Bengaluru rainy-evening legend. Thin rice crackers studded generously with roasted peanuts, chana dal, red chili flakes, and fresh aromatic curry leaves — impossible to stop at one.',
      ingredients: ['Rice Flour', 'Roasted Peanuts', 'Fried Gram Dal', 'Fresh Curry Leaves', 'Guntur Chili Flakes', 'Sesame & Cumin'],
      shelfLife: '15 days · Small-batch fresh',
      pairings: [
        { id: 'chakli', role: 'Classic Spiral', name: 'Classic Chakli (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-chakli.png` },
        { id: 'kodubale', role: 'Spiced Ring', name: 'Swalpa Kodubale (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-kodubale.png` },
        { id: 'stickers', role: 'Bengaluru Keep', name: 'Bengaluru Sticker Sheet', price: 39, img: `${ASSET_BASE}/products/stickers-1.jpg` }
      ],
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '120g', price: 129, mrp: 139, sku: 'SW-NIP-1' },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '240g', price: 250, mrp: 278, sku: 'SW-NIP-2' },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '360g', price: 375, mrp: 417, sku: 'SW-NIP-3' }
      ]
    },
    {
      id: 'kodubale',
      sku: 'SW-KOD-1',
      name: 'Swalpa Kodubale',
      fullName: 'Swalpa Spiced Kodubale',
      posterTitle: 'KODUBALE\nRINGS',
      kannada: 'ಕೊಡುಬಳೆ',
      moodTitle: 'Old-Bengaluru Bakery',
      moodSub: 'Kodubale · Coconut & Byadgi',
      tagline: 'Good luck stopping at one.',
      category: 'crisps',
      inMoods: true,
      inTryLook: true,
      inWeave: true,
      badge: 'Heritage Ring',
      posterBg: '#137547',
      posterInk: '#FFF9F2',
      ribbonColor: '#137547',
      ribbonGold: '#E2BA59',
      weight: '120 g',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-kodubale.png`,
      img: `${ASSET_BASE}/products/kodubale-pouch.jpg`,
      moodImg: `${ASSET_BASE}/products/kodubale-kadhai.jpg`,
      lookbookImg: `${ASSET_BASE}/products/kodubale-hero.jpg`,
      storyImg: `${ASSET_BASE}/products/kodubale-kadhai.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/cutouts/pouch-kodubale.png`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/kodubale-hero.jpg`, label: 'Spiced Rings' },
        { src: `${ASSET_BASE}/products/kodubale-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/kodubale-kadhai.jpg`, label: 'Kadhai Fresh' }
      ],
      shortDesc: 'Firm, snappy Karnataka ring snacks infused with grated coconut, roasted cumin, and Byadgi chili.',
      description: 'Crunchy Karnataka-style rings carrying unmistakable old-Bengaluru bakery soul. Hand-rolled with fresh coconut, Byadgi red chili, roasted cumin, and sesame — firm, savoury, and dangerously habit-forming.',
      ingredients: ['Rice Flour & Semolina', 'Fresh Grated Coconut', 'Byadgi Red Chili', 'Roasted Cumin & Sesame', 'Asafoetida (Hing)', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      pairings: [
        { id: 'periperi', role: 'Fiery Heat', name: 'Peri Peri Chakli (120g)', price: 139, img: `${ASSET_BASE}/cutouts/pouch-periperi.png` },
        { id: 'nippattu', role: 'Peanut Crisp', name: 'Spiced Nippattu (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-nippattu.png` },
        { id: 'stickers', role: 'Bengaluru Keep', name: 'Bengaluru Sticker Sheet', price: 39, img: `${ASSET_BASE}/products/stickers-1.jpg` }
      ],
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '120g', price: 129, mrp: 139, sku: 'SW-KOD-1' },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '240g', price: 250, mrp: 278, sku: 'SW-KOD-2' },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '360g', price: 375, mrp: 417, sku: 'SW-KOD-3' }
      ]
    },
    {
      id: 'muruku',
      sku: 'SW-BMUR-1',
      name: 'Butter Muruku',
      fullName: 'Swalpa Butter Muruku',
      posterTitle: 'BUTTER\nMURUKU',
      kannada: 'ಬೆಣ್ಣೆ ಮುರುಕು',
      moodTitle: 'Golden Midnight',
      moodSub: 'Benne Muruku · Cultured Butter',
      tagline: 'Warning: disappears fast.',
      category: 'chakli',
      inMoods: true,
      inTryLook: true,
      inWeave: true,
      badge: 'Melt-in-Mouth',
      posterBg: '#C44514',
      posterInk: '#FFF9F2',
      ribbonColor: '#C44514',
      ribbonGold: '#F4D27B',
      weight: '120 g',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-muruku.png`,
      img: `${ASSET_BASE}/products/muruku-pouch.jpg`,
      moodImg: `${ASSET_BASE}/products/muruku-cozy.jpg`,
      lookbookImg: `${ASSET_BASE}/products/muruku-hero.jpg`,
      storyImg: `${ASSET_BASE}/products/muruku-cozy.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/cutouts/pouch-muruku.png`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/muruku-hero.jpg`, label: 'Golden Bowl' },
        { src: `${ASSET_BASE}/products/muruku-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/muruku-cozy.jpg`, label: 'Evening Comfort' }
      ],
      shortDesc: 'Airy, golden, melt-in-mouth Benne Muruku made with real cultured butter and fragrant cumin.',
      description: 'Light, crisp and irresistibly buttery. Our Benne Muruku brings familiar homemade warmth in delicate bite-sized ribbons — effortless to snack through movie nights, chai rituals, and late-night cravings.',
      ingredients: ['Fine Rice Flour', 'Real Cultured Butter', 'Fried Gram Flour', 'Cumin & Cracked Pepper', 'Hing & Sea Salt', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      pairings: [
        { id: 'chakli', role: 'Savoury Spiral', name: 'Classic Chakli (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-chakli.png` },
        { id: 'periperi', role: 'Spicy Kick', name: 'Peri Peri Chakli (120g)', price: 139, img: `${ASSET_BASE}/cutouts/pouch-periperi.png` },
        { id: 'stickers', role: 'Bengaluru Keep', name: 'Bengaluru Sticker Sheet', price: 39, img: `${ASSET_BASE}/products/stickers-1.jpg` }
      ],
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '120g', price: 129, mrp: 139, sku: 'SW-BMUR-1' },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '240g', price: 250, mrp: 278, sku: 'SW-BMUR-2' },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '360g', price: 375, mrp: 417, sku: 'SW-BMUR-3' }
      ]
    },
    {
      id: 'periperi',
      sku: 'SW-PPCH-1',
      name: 'Peri Peri Chakli',
      fullName: 'Swalpa Peri Peri Chakli',
      posterTitle: 'PERI PERI\nHEAT',
      kannada: 'ಪೆರಿ ಪೆರಿ ಚಕ್ಲಿ',
      moodTitle: 'Bold Twilight',
      moodSub: 'Peri Peri Chakli · Smoky Heat',
      tagline: 'Warning: spicy crunch ahead.',
      category: 'chakli',
      inMoods: true,
      inTryLook: true,
      inWeave: true,
      badge: 'Fiery Hit',
      posterBg: '#7A1250',
      posterInk: '#FFF9F2',
      ribbonColor: '#7A1250',
      ribbonGold: '#E8C56E',
      weight: '120 g',
      price: 139,
      mrp: 149,
      cutout: `${ASSET_BASE}/cutouts/pouch-periperi.png`,
      img: `${ASSET_BASE}/products/periperi-pouch.jpg`,
      moodImg: `${ASSET_BASE}/products/periperi-hero.jpg`,
      lookbookImg: `${ASSET_BASE}/products/periperi-process.jpg`,
      storyImg: `${ASSET_BASE}/products/periperi-hero.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/cutouts/pouch-periperi.png`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/periperi-hero.jpg`, label: 'Fiery Bowl' },
        { src: `${ASSET_BASE}/products/periperi-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/periperi-process.jpg`, label: 'Small-Batch Spice' }
      ],
      shortDesc: 'Classic hand-spun Chakli spirals tossed warm in smoky, zesty peri peri chili-citrus seasoning.',
      description: 'Warning: spicy crunch ahead. Our classic Karnataka Chakli spiral turned up with a punchy, zesty peri peri spice rub — bold, crisp, and crafted without a single drop of artificial colour or palm oil.',
      ingredients: ['Rice & Urad Flour', 'House Peri Peri Spice Blend', 'Smoked Paprika & Chili', 'Toasted Sesame', 'Zesty Citrus Seasoning', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      pairings: [
        { id: 'muruku', role: 'Cool Butter Balance', name: 'Butter Muruku (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-muruku.png` },
        { id: 'kodubale', role: 'Coconut Crunch', name: 'Swalpa Kodubale (120g)', price: 129, img: `${ASSET_BASE}/cutouts/pouch-kodubale.png` },
        { id: 'stickers', role: 'Bengaluru Keep', name: 'Bengaluru Sticker Sheet', price: 39, img: `${ASSET_BASE}/products/stickers-1.jpg` }
      ],
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '120g', price: 139, mrp: 149, sku: 'SW-PPCH-1' },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '240g', price: 268, mrp: 298, sku: 'SW-PPCH-2' },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '360g', price: 402, mrp: 447, sku: 'SW-PPCH-3' }
      ]
    },
    {
      id: 'combo-3chakli',
      sku: 'SW-CHK3-1',
      name: '3-Type Chakli Trio',
      fullName: 'Swalpa 3-Type Chakli Combo',
      posterTitle: '3-TYPE\nTRIO',
      kannada: '೩ ಬಗೆಯ ಚಕ್ಲಿ ಕಾಂಬೊ',
      moodTitle: 'Festive Spiral Trio',
      moodSub: 'Classic · Peri Peri · Butter Muruku',
      tagline: 'Everything Chakli, three ways.',
      category: 'combos',
      inMoods: false,
      inTryLook: false,
      inWeave: false,
      badge: 'Free Delivery',
      posterBg: '#1C5B9E',
      posterInk: '#FFF9F2',
      ribbonColor: '#1C5B9E',
      ribbonGold: '#E2BA59',
      weight: '360 g',
      price: 384,
      mrp: 437,
      cutout: `${ASSET_BASE}/products/combo-3chakli.png`,
      img: `${ASSET_BASE}/products/combo-3chakli.png`,
      moodImg: `${ASSET_BASE}/products/combo-3chakli.png`,
      lookbookImg: `${ASSET_BASE}/products/combo-3chakli.png`,
      storyImg: `${ASSET_BASE}/products/combo-3chakli.png`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-3chakli.png`, label: '3-Pack Trio' },
        { src: `${ASSET_BASE}/cutouts/pouch-chakli.png`, label: 'Classic Chakli' },
        { src: `${ASSET_BASE}/cutouts/pouch-periperi.png`, label: 'Peri Peri Chakli' }
      ],
      shortDesc: 'Classic Chakli + Peri Peri Chakli + Butter Muruku in one celebratory Karnataka trio.',
      description: 'Everything Chakli, three ways. Classic Chakli for nostalgia, Peri Peri Chakli for fiery evening heat, and Butter Muruku for melt-in-mouth comfort — three distinct moods for the same crunchy craving.',
      ingredients: ['Classic Chakli (120g)', 'Peri Peri Chakli (120g)', 'Butter Muruku (120g)', 'Zero Palm Oil', 'Free Delivery'],
      shelfLife: '15 days · Free Delivery Included',
      variants: [
        { label: '3 Snack Packs (360g)', shortLabel: '360g Trio', price: 384, mrp: 437, sku: 'SW-CHK3-1' }
      ]
    },
    {
      id: 'combo-all5',
      sku: 'SW-ALL5-1',
      name: 'All 5 Full House',
      fullName: 'Swalpa All 5 Snacks Combo',
      posterTitle: 'ALL 5\nFULL HOUSE',
      kannada: 'ಎಲ್ಲಾ ೫ ತಿಂಡಿಗಳ ಕಾಂಬೊ',
      moodTitle: 'The Full House Gift',
      moodSub: 'All 5 Signatures + Optional Jute Tote',
      tagline: 'Everything Swalpa at once.',
      category: 'combos',
      inMoods: false,
      inTryLook: false,
      inWeave: false,
      badge: 'Save ₹71',
      posterBg: '#6B1324',
      posterInk: '#FFF9F2',
      ribbonColor: '#6B1324',
      ribbonGold: '#E2BA59',
      weight: '600 g',
      price: 644,
      mrp: 715,
      cutout: `${ASSET_BASE}/editorial/five-pack-hero.png`,
      img: `${ASSET_BASE}/products/combo-all5.jpg`,
      moodImg: `${ASSET_BASE}/products/combo-all5.jpg`,
      lookbookImg: `${ASSET_BASE}/products/combo-all5.jpg`,
      storyImg: `${ASSET_BASE}/products/combo-all5.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-all5.jpg`, label: 'Full 5-Pack Lineup' },
        { src: `${ASSET_BASE}/editorial/five-pack-hero.png`, label: '5-Pouch Showcase' },
        { src: `${ASSET_BASE}/cutouts/pouch-chakli.png`, label: 'Classic Chakli' }
      ],
      shortDesc: 'All five Swalpa favourites together — Chakli, Peri Peri, Kodubale, Nippattu & Butter Muruku.',
      description: 'One box, five heritage moods, full Bengaluru snack-scene energy. Get all five 120g signature packs freshly prepared to order, or upgrade to the Full House Gift Tote packed in a reusable natural jute tote.',
      ingredients: ['Classic Chakli (120g)', 'Peri Peri Chakli (120g)', 'Kodubale (120g)', 'Nippattu (120g)', 'Butter Muruku (120g)', 'Optional Natural Jute Tote'],
      shelfLife: '15 days · Free Delivery Included',
      variants: [
        { label: 'All 5 Snack Packs (600g)', shortLabel: '5 Packs', price: 644, mrp: 715, sku: 'SW-ALL5-1' },
        { label: 'Full House Gift Tote (+Jute Tote)', shortLabel: 'Gift Tote', price: 719, mrp: 799, sku: 'SW-ALL5-TOTE-1' }
      ]
    },
    {
      id: 'stickers',
      sku: 'SW-STKR-001',
      name: 'Bengaluru Stickers',
      fullName: 'Swalpa Bengaluru Sticker Sheet',
      posterTitle: 'BLR\nSTICKERS',
      kannada: 'ಬೆಂಗಳೂರು ಸ್ಟಿಕರ್',
      moodTitle: 'Namma Bengaluru',
      moodSub: '10 Waterproof Die-Cut Vinyl Stickers',
      tagline: 'Filter coffee, dose & Namma Bengaluru.',
      category: 'merch',
      inMoods: false,
      inTryLook: false,
      inWeave: false,
      badge: 'Merch Add-On',
      posterBg: '#913019',
      posterInk: '#FFF9F2',
      ribbonColor: '#913019',
      ribbonGold: '#E2BA59',
      weight: '10 pcs',
      price: 39,
      mrp: 59,
      cutout: `${ASSET_BASE}/products/stickers-1.jpg`,
      isFlatCardImg: true,
      img: `${ASSET_BASE}/products/stickers-1.jpg`,
      moodImg: `${ASSET_BASE}/products/stickers-1.jpg`,
      lookbookImg: `${ASSET_BASE}/products/stickers-2.jpg`,
      storyImg: `${ASSET_BASE}/products/stickers-2.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/stickers-1.jpg`, label: 'Full Sticker Sheet' },
        { src: `${ASSET_BASE}/products/stickers-2.jpg`, label: 'Close-Up Art' }
      ],
      shortDesc: 'Waterproof Bengaluru-themed die-cut vinyl stickers celebrating filter coffee, dose & Swalpa crunch.',
      description: 'A colourful collection of Bengaluru-inspired die-cut vinyl stickers celebrating local food, filter coffee, city life, and everyday joy. Stick them on laptops, phone cases, notebooks, and snack jars.',
      ingredients: ['10 Die-Cut Matte Vinyl Stickers', 'Weather & Scratch Resistant', 'Designed in Bengaluru'],
      shelfLife: 'Forever Bengaluru vibes',
      variants: [
        { label: '1 Full Sheet (10 Stickers)', shortLabel: '1 Sheet', price: 39, mrp: 59, sku: 'SW-STKR-001' }
      ]
    }
  ];

  const HERO_CHAPTERS = [
    {
      align: 'left',
      title: 'Crafted for the\nCraving.',
      copy: 'Across Bengaluru’s heritage kitchens — small-batch Chakli, Kodubale, and Nippattu spun by hand and fried in cold-pressed sunflower oil.',
      showCtas: true
    },
    {
      align: 'right',
      title: 'Spun by hand,\nbatch by batch.',
      copy: 'Stone-milled Karnataka rice flour and roasted Bengal gram extruded through brass dies every single morning.',
      showCtas: false
    },
    {
      align: 'left',
      title: 'Gold that catches\nmorning light.',
      copy: 'Zero palm oil, zero preservatives, zero synthetic colours — only clean golden crunch that stays crisp for 15 days.',
      showCtas: false
    },
    {
      align: 'right',
      title: 'Made to share\nwith coffee.',
      copy: 'Paired with steaming brass-tumbler filter coffee, monsoon rain, and conversations that never rush.',
      showCtas: false
    },
    {
      align: 'left',
      title: 'A heritage from\nthe first bite.',
      copy: 'Five timeless Karnataka icons sealed nitrogen-fresh in Bengaluru, delivered straight to your table.',
      showCtas: true
    }
  ];

  const MOTION_REELS = [
    {
      id: 'chakli',
      duration: '0:18',
      title: 'Filter Coffee Chakli',
      sub: 'Hand-spun spiral rituals in Indiranagar',
      caption: 'Crisp rice-and-gram spirals toasted with white sesame — crafted for 4 PM brass-tumbler filter coffee.',
      img: `${ASSET_BASE}/products/chakli-desk.jpg`,
      price: 129
    },
    {
      id: 'nippattu',
      duration: '0:22',
      title: 'Monsoon Nippattu',
      sub: 'Roasted peanuts & fresh curry leaves',
      caption: 'Thin hand-flattened Bengaluru crackers studded with chana dal and Guntur chili flakes.',
      img: `${ASSET_BASE}/products/nippattu-rain.jpg`,
      price: 129
    },
    {
      id: 'kodubale',
      duration: '0:24',
      title: 'Kadhai Kodubale',
      sub: 'Old-Bengaluru spiced coconut rings',
      caption: 'Fresh grated coconut, Byadgi red chili, and roasted cumin rolled by hand into firm golden rings.',
      img: `${ASSET_BASE}/products/kodubale-kadhai.jpg`,
      price: 129
    },
    {
      id: 'periperi',
      duration: '0:19',
      title: 'Smoky Peri Peri',
      sub: 'Tossed warm straight from the pan',
      caption: 'Classic Karnataka spirals dusted warm with smoky chili-citrus spice and zero artificial colour.',
      img: `${ASSET_BASE}/products/periperi-process.jpg`,
      price: 139
    },
    {
      id: 'muruku',
      duration: '0:21',
      title: 'Benne Muruku',
      sub: 'Melt-in-mouth cultured butter ribbons',
      caption: 'Airy golden butter muruku spiced lightly with cracked pepper and cumin for effortless evening crunch.',
      img: `${ASSET_BASE}/products/muruku-cozy.jpg`,
      price: 129
    }
  ];

  const FESTIVE_ARC = [
    {
      id: 'combo-all5',
      variantIdx: 1,
      title: 'Full House Gift Tote',
      sub: 'All 5 Signature Pouches + Natural Jute Tote · Free Delivery',
      price: 719,
      img: `${ASSET_BASE}/products/combo-all5.jpg`
    },
    {
      id: 'combo-3chakli',
      variantIdx: 0,
      title: '3-Type Chakli Celebration Trio',
      sub: 'Classic Chakli · Peri Peri Chakli · Butter Muruku (360g)',
      price: 384,
      img: `${ASSET_BASE}/products/combo-3chakli.png`
    },
    {
      id: 'chakli',
      variantIdx: 2,
      title: 'Classic Chakli Family Stock-Up',
      sub: '3 × 120g Hand-Spun Spirals · Small-Batch Fresh',
      price: 375,
      img: `${ASSET_BASE}/products/chakli-hero.jpg`
    },
    {
      id: 'periperi',
      variantIdx: 2,
      title: 'Peri Peri Evening Party Box',
      sub: '3 × 120g Fiery Chili-Citrus Spirals · Zero Palm Oil',
      price: 402,
      img: `${ASSET_BASE}/products/periperi-hero.jpg`
    },
    {
      id: 'nippattu',
      variantIdx: 2,
      title: 'Bengaluru Rainy Day Nippattu Pack',
      sub: '3 × 120g Roasted Peanut Rice Discs · Free Delivery',
      price: 375,
      img: `${ASSET_BASE}/products/nippattu-hero.jpg`
    }
  ];

  const PROMOS = {
    SWALPA10: { code: 'SWALPA10', type: 'percent', value: 10, minSubtotal: 199, label: '10% OFF · Heritage Welcome' },
    BENGALURU15: { code: 'BENGALURU15', type: 'percent', value: 15, minSubtotal: 499, label: '15% OFF · Namma Bengaluru' },
    CRUNCH50: { code: 'CRUNCH50', type: 'flat', value: 50, minSubtotal: 349, label: '₹50 OFF · Flat Snack Saving' },
    FREESHIP: { code: 'FREESHIP', type: 'freeship', value: 0, minSubtotal: 0, label: 'Free Express Delivery' }
  };

  const FREE_SHIPPING_THRESHOLD = 299;
  const STANDARD_SHIPPING_FEE = 29;
  const EXPRESS_BENGALURU_FEE = 49;
  const GIFT_TOTE_FEE = 75;
  const COD_FEE = 20;
  const THREE_PACK_PRICE = 359;
  const THREE_PACK_MRP = 387;

  const KEYS = {
    CART: 'swp_heritage_cart_v1',
    PROMO: 'swp_heritage_promo_v1',
    CHECKOUT: 'swp_heritage_checkout_v1',
    ORDERS: 'swp_heritage_orders_v1',
    COOKIES: 'swp_heritage_cookie_v1'
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  const DEFAULT_ORDERS = [
    {
      id: 'SWP-2026-9042',
      payRef: 'PAY-UPI-774820',
      date: '10 Dec 2026 · 7:45 PM',
      customer: 'Pratham Gowda',
      phone: '+91 98450 22819',
      email: 'pratham@swalpasnacks.in',
      address: '100 Feet Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pin: '560038',
      paymentMethod: 'Google Pay UPI (pratham@okhdfcbank)',
      deliveryType: 'Bengaluru Same-Day Fresh Batch',
      giftTote: true,
      stage: 2,
      subtotal: 644,
      discount: 64,
      shipping: 0,
      giftFee: 75,
      gst: 33,
      total: 655,
      items: [
        {
          id: 'combo-all5',
          name: 'Swalpa All 5 Snacks Combo',
          variant: 'All 5 Snack Packs (600g)',
          qty: 1,
          price: 644,
          img: `${ASSET_BASE}/editorial/five-pack-hero.png`
        }
      ]
    }
  ];

  const Store = {
    getProduct(id) {
      return PRODUCTS.find((p) => p.id === id) || null;
    },

    getCart() {
      return safeRead(KEYS.CART, []);
    },

    saveCart(cart) {
      safeWrite(KEYS.CART, cart);
      window.dispatchEvent(new CustomEvent('swalpa:cart-updated', { detail: { cart } }));
    },

    getPromo() {
      const code = safeRead(KEYS.PROMO, null);
      return code && PROMOS[code] ? code : null;
    },

    setPromo(code) {
      const normalized = code ? String(code).trim().toUpperCase() : null;
      if (!normalized) {
        safeWrite(KEYS.PROMO, null);
        return { ok: true, message: 'Promo removed' };
      }
      const p = PROMOS[normalized];
      if (!p) {
        return { ok: false, message: 'Invalid code. Try SWALPA10, BENGALURU15, CRUNCH50, or FREESHIP.' };
      }
      const cart = Store.getCart();
      const sub = cart.reduce((s, item) => s + item.price * item.qty, 0);
      if (sub < p.minSubtotal) {
        return { ok: false, message: `Add ₹${p.minSubtotal - sub} more to unlock ${p.code}.` };
      }
      safeWrite(KEYS.PROMO, normalized);
      window.dispatchEvent(new CustomEvent('swalpa:cart-updated'));
      return { ok: true, promo: p, message: `${p.code} applied — ${p.label}` };
    },

    addItem(productId, variantIdx = 0, qty = 1, customMeta = null) {
      const cart = Store.getCart();
      if (customMeta) {
        const key = customMeta.key;
        const existing = cart.find((c) => c.key === key);
        if (existing) existing.qty += qty;
        else {
          cart.push({
            key,
            id: customMeta.id,
            variantIdx: 0,
            name: customMeta.name,
            variant: customMeta.variant,
            price: customMeta.price,
            mrp: customMeta.mrp || customMeta.price,
            img: customMeta.img,
            qty
          });
        }
        Store.saveCart(cart);
        return cart;
      }

      const prod = Store.getProduct(productId);
      if (!prod) return cart;
      const v = prod.variants[variantIdx] || prod.variants[0];
      const key = `${prod.id}__${variantIdx}`;
      const existing = cart.find((c) => c.key === key);
      if (existing) existing.qty += qty;
      else {
        cart.push({
          key,
          id: prod.id,
          variantIdx,
          name: prod.fullName || prod.name,
          variant: v.shortLabel || v.label,
          price: v.price,
          mrp: v.mrp,
          img: prod.cutout || prod.img,
          qty
        });
      }
      Store.saveCart(cart);
      return cart;
    },

    updateQty(key, delta) {
      const cart = Store.getCart();
      const idx = cart.findIndex((c) => c.key === key);
      if (idx === -1) return cart;
      cart[idx].qty += delta;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
      Store.saveCart(cart);
      return cart;
    },

    removeItem(key) {
      const cart = Store.getCart().filter((c) => c.key !== key);
      Store.saveCart(cart);
      return cart;
    },

    clearCart() {
      safeWrite(KEYS.CART, []);
      safeWrite(KEYS.PROMO, null);
      window.dispatchEvent(new CustomEvent('swalpa:cart-updated'));
    },

    getProductQty(productId, variantIdx = null) {
      return Store.getCart().reduce((sum, item) => {
        if (item.id !== productId) return sum;
        if (variantIdx !== null && item.variantIdx !== variantIdx) return sum;
        return sum + item.qty;
      }, 0);
    },

    getTotalCount() {
      return Store.getCart().reduce((sum, item) => sum + item.qty, 0);
    },

    getCheckout() {
      return safeRead(KEYS.CHECKOUT, {
        name: '',
        phone: '',
        email: '',
        address: '',
        landmark: '',
        city: 'Bengaluru',
        state: 'Karnataka',
        pin: '',
        deliverySpeed: 'standard',
        giftTote: false,
        giftNote: ''
      });
    },

    saveCheckout(data) {
      safeWrite(KEYS.CHECKOUT, data);
    },

    calcTotals(options = {}) {
      const cart = Store.getCart();
      const promoCode = Store.getPromo();
      const checkout = Object.assign({}, Store.getCheckout(), options);
      const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);
      const mrpTotal = cart.reduce((s, item) => s + (item.mrp || item.price) * item.qty, 0);
      const productSavings = Math.max(0, mrpTotal - subtotal);

      let discount = 0;
      let freeShipPromo = false;
      if (promoCode && PROMOS[promoCode] && subtotal >= PROMOS[promoCode].minSubtotal) {
        const p = PROMOS[promoCode];
        if (p.type === 'percent') discount = Math.round(subtotal * (p.value / 100));
        else if (p.type === 'flat') discount = Math.min(subtotal, p.value);
        else if (p.type === 'freeship') freeShipPromo = true;
      }

      const afterDisc = Math.max(0, subtotal - discount);
      let shipping = 0;
      if (subtotal > 0) {
        if (checkout.deliverySpeed === 'express') shipping = EXPRESS_BENGALURU_FEE;
        else shipping = (afterDisc >= FREE_SHIPPING_THRESHOLD || freeShipPromo) ? 0 : STANDARD_SHIPPING_FEE;
      }

      const giftFee = (subtotal > 0 && checkout.giftTote) ? GIFT_TOTE_FEE : 0;
      const codFee = (subtotal > 0 && options.paymentMethod === 'cod' && afterDisc < 499) ? COD_FEE : 0;
      const gst = Math.round((afterDisc + giftFee) * 0.05);
      const total = afterDisc + shipping + giftFee + codFee;

      return {
        itemCount: cart.reduce((s, i) => s + i.qty, 0),
        subtotal,
        mrpTotal,
        productSavings,
        discount,
        promoCode,
        shipping,
        giftFee,
        codFee,
        gst,
        total,
        freeShipRemaining: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDisc),
        freeShipPct: Math.min(100, Math.round((afterDisc / FREE_SHIPPING_THRESHOLD) * 100))
      };
    },

    getOrders() {
      return safeRead(KEYS.ORDERS, DEFAULT_ORDERS);
    },

    saveOrder(order) {
      const orders = Store.getOrders();
      orders.unshift(order);
      safeWrite(KEYS.ORDERS, orders);
      return order;
    },

    getCookies() {
      return safeRead(KEYS.COOKIES, null);
    },

    saveCookies(prefs) {
      safeWrite(KEYS.COOKIES, Object.assign({ essential: true, updatedAt: new Date().toISOString() }, prefs));
    },

    formatINR(amount) {
      return '₹' + Math.round(Number(amount) || 0).toLocaleString('en-IN');
    }
  };

  return {
    ASSET_BASE,
    PRODUCTS,
    HERO_CHAPTERS,
    MOTION_REELS,
    FESTIVE_ARC,
    PROMOS,
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_FEE,
    EXPRESS_BENGALURU_FEE,
    GIFT_TOTE_FEE,
    COD_FEE,
    THREE_PACK_PRICE,
    THREE_PACK_MRP,
    Store
  };
})();
