/**
 * ============================================================================
 * SWALPA SNACKS — EDITORIAL 3D CRUNCH STOREFRONT CATALOG & PERSISTENT STORE
 * ============================================================================
 * Authentic Bengaluru Karnataka snacks catalog (swalpasnacks.com).
 * Shared across index.html, checkout.html, and payment.html via localStorage.
 */

window.SWALPA_DATA = (function () {
  const ASSET_BASE = '/projects/swalpa-crunch/assets';

  const PRODUCTS = [
    {
      id: 'chakli',
      num: '01',
      sku: 'SW-CHK-1',
      slug: 'swalpa-chakli',
      name: 'Classic Chakli',
      fullName: 'Swalpa Classic Chakli',
      displayTitle: 'CLASSIC\nCHAKLI',
      kannada: 'ಚಕ್ಕುಲಿ',
      tagline: 'You came for one. Sure?',
      category: 'chakli',
      inHeroFan: true,
      inBuilder: true,
      badge: 'Best Seller',
      heroBg: 'radial-gradient(circle at 50% 44%, #D91C26 0%, #A40D17 48%, #58040A 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #C41620 0%, #830912 52%, #3D0207 100%)',
      tileBg: '#DC1E28',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(220, 30, 40, 0.34)',
      accent: '#DC1E28',
      heatLevel: 2,
      crunchIndex: 98,
      rating: 4.9,
      reviews: 1240,
      weight: '120G',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-chakli.png`,
      img: `${ASSET_BASE}/products/chakli-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/chakli-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/chakli-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/chakli-hero.jpg`, label: 'Crunch Bowl' },
        { src: `${ASSET_BASE}/products/chakli-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/chakli-process.jpg`, label: 'Small-Batch Craft' }
      ],
      shortDesc: 'Hand-spun Karnataka rice & Bengal gram spirals with toasted sesame and savoury crunch.',
      description: 'Classic Karnataka Chakli with the familiar savoury crunch you grew up with — made for filter coffee breaks, office drawers, road trips and every "one more" moment. Fried fresh in small Bengaluru batches with zero palm oil.',
      ingredients: ['Rice Flour', 'Roasted Bengal Gram', 'White Sesame Seeds', 'Cumin & Ajwain', 'Cold-Pressed Sunflower Oil', 'Rock Salt'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack (120g)', price: 129, mrp: 139, sku: 'SW-CHK-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs (240g)', price: 250, mrp: 278, sku: 'SW-CHK-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs (360g)', price: 375, mrp: 417, sku: 'SW-CHK-3', grams: 360 }
      ]
    },
    {
      id: 'nippattu',
      num: '02',
      sku: 'SW-NIP-1',
      slug: 'swalpa-nippattu',
      name: 'Spiced Nippattu',
      fullName: 'Swalpa Spiced Nippattu',
      displayTitle: 'SPICED\nNIPPATTU',
      kannada: 'ನಿಪ್ಪಟ್ಟು',
      tagline: 'This is where self-control ends.',
      category: 'crisps',
      inHeroFan: true,
      inBuilder: true,
      badge: 'Bengaluru Legend',
      heroBg: 'radial-gradient(circle at 50% 44%, #E3AF00 0%, #B38200 48%, #5D4200 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #C99600 0%, #8C6300 52%, #3D2B00 100%)',
      tileBg: '#F4C400',
      tileInk: '#171105',
      glowColor: 'rgba(244, 196, 0, 0.30)',
      accent: '#E3A700',
      heatLevel: 3,
      crunchIndex: 96,
      rating: 4.9,
      reviews: 980,
      weight: '120G',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-nippattu.png`,
      img: `${ASSET_BASE}/products/nippattu-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/nippattu-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_nippattu_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/nippattu-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/nippattu-hero.jpg`, label: 'Crunch Bowl' },
        { src: `${ASSET_BASE}/products/nippattu-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/nippattu-rain.jpg`, label: 'Rainy Evening' }
      ],
      shortDesc: 'Crisp spiced Karnataka rice discs studded with roasted peanuts, chana dal, and fresh curry leaves.',
      description: 'The undisputed rainy evening Bengaluru legend. Hand-flattened rice crackers loaded with crunchy roasted peanuts, fried gram, red chili flakes, and aromatic curry leaves — impossible to stop at one.',
      ingredients: ['Rice Flour', 'Roasted Peanuts', 'Fried Gram Dal', 'Fresh Curry Leaves', 'Guntur Chili Flakes', 'Sesame & Cumin'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack (120g)', price: 129, mrp: 139, sku: 'SW-NIP-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs (240g)', price: 250, mrp: 278, sku: 'SW-NIP-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs (360g)', price: 375, mrp: 417, sku: 'SW-NIP-3', grams: 360 }
      ]
    },
    {
      id: 'kodubale',
      num: '03',
      sku: 'SW-KOD-1',
      slug: 'swalpa-kodubale',
      name: 'Swalpa Kodubale',
      fullName: 'Swalpa Spiced Kodubale',
      displayTitle: 'SPICED\nKODUBALE',
      kannada: 'ಕೊಡುಬಳೆ',
      tagline: 'Good luck stopping at one.',
      category: 'crisps',
      inHeroFan: true,
      inBuilder: true,
      badge: 'Heritage Ring',
      heroBg: 'radial-gradient(circle at 50% 44%, #118E3E 0%, #095F27 48%, #033013 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #0E7A34 0%, #074C20 52%, #02240E 100%)',
      tileBg: '#128137',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(18, 129, 55, 0.34)',
      accent: '#128137',
      heatLevel: 3,
      crunchIndex: 97,
      rating: 4.8,
      reviews: 865,
      weight: '120G',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-kodubale.png`,
      img: `${ASSET_BASE}/products/kodubale-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/kodubale-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_kodubale_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/kodubale-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/kodubale-hero.jpg`, label: 'Spiced Rings' },
        { src: `${ASSET_BASE}/products/kodubale-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/kodubale-kadhai.jpg`, label: 'Kadhai Fresh' }
      ],
      shortDesc: 'Firm, snappy Karnataka ring snacks infused with grated coconut, roasted cumin, and Byadgi chili.',
      description: 'Crunchy Karnataka-style rings with unmistakable old-Bengaluru bakery energy. Hand-rolled with fresh coconut, Byadgi red chili, roasted cumin, and sesame — firm, savoury, and dangerously easy to keep reaching for.',
      ingredients: ['Rice Flour & Semolina', 'Fresh Grated Coconut', 'Byadgi Red Chili', 'Roasted Cumin & Sesame', 'Asafoetida (Hing)', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack (120g)', price: 129, mrp: 139, sku: 'SW-KOD-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs (240g)', price: 250, mrp: 278, sku: 'SW-KOD-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs (360g)', price: 375, mrp: 417, sku: 'SW-KOD-3', grams: 360 }
      ]
    },
    {
      id: 'muruku',
      num: '04',
      sku: 'SW-BMUR-1',
      slug: 'swalpa-butter-muruku',
      name: 'Butter Muruku',
      fullName: 'Swalpa Butter Muruku',
      displayTitle: 'BUTTER\nMURUKU',
      kannada: 'ಬೆಣ್ಣೆ ಮುರುಕು',
      tagline: 'Warning: disappears fast.',
      category: 'chakli',
      inHeroFan: true,
      inBuilder: true,
      badge: 'Melt-in-Mouth',
      heroBg: 'radial-gradient(circle at 50% 44%, #DF7D1C 0%, #B1540A 48%, #5C2704 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #CB6912 0%, #8A4006 52%, #3E1A02 100%)',
      tileBg: '#E25314',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(226, 83, 20, 0.34)',
      accent: '#E25314',
      heatLevel: 1,
      crunchIndex: 94,
      rating: 4.9,
      reviews: 790,
      weight: '120G',
      price: 129,
      mrp: 139,
      cutout: `${ASSET_BASE}/cutouts/pouch-muruku.png`,
      img: `${ASSET_BASE}/products/muruku-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/muruku-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_muruku_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/muruku-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/muruku-hero.jpg`, label: 'Golden Bowl' },
        { src: `${ASSET_BASE}/products/muruku-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/muruku-cozy.jpg`, label: 'Evening Crunch' }
      ],
      shortDesc: 'Airy, golden, melt-in-mouth Benne Muruku made with real cultured butter and fragrant cumin.',
      description: 'Light, crisp and irresistibly buttery. Our Benne Muruku brings that familiar homemade crunch in bite-sized ribbons — effortless to snack on through movie nights, chai sessions, and late-night cravings.',
      ingredients: ['Fine Rice Flour', 'Real Cultured Butter', 'Fried Gram Flour', 'Cumin & Cracked Pepper', 'Hing & Sea Salt', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack (120g)', price: 129, mrp: 139, sku: 'SW-BMUR-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs (240g)', price: 250, mrp: 278, sku: 'SW-BMUR-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs (360g)', price: 375, mrp: 417, sku: 'SW-BMUR-3', grams: 360 }
      ]
    },
    {
      id: 'periperi',
      num: '05',
      sku: 'SW-PPCH-1',
      slug: 'swalpa-peri-peri-chakli',
      name: 'Peri Peri Chakli',
      fullName: 'Swalpa Peri Peri Chakli',
      displayTitle: 'PERI PERI\nCHAKLI',
      kannada: 'ಪೆರಿ ಪೆರಿ ಚಕ್ಲಿ',
      tagline: 'Warning: spicy crunch ahead.',
      category: 'chakli',
      inHeroFan: true,
      inBuilder: true,
      badge: 'Fiery Hit',
      heroBg: 'radial-gradient(circle at 50% 44%, #86175C 0%, #580B3E 48%, #2B041E 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #7C1232 0%, #52081F 52%, #24020C 100%)',
      tileBg: '#7D102A',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(134, 23, 92, 0.36)',
      accent: '#86175C',
      heatLevel: 5,
      crunchIndex: 99,
      rating: 4.9,
      reviews: 1520,
      weight: '120G',
      price: 139,
      mrp: 149,
      cutout: `${ASSET_BASE}/cutouts/pouch-periperi.png`,
      img: `${ASSET_BASE}/products/periperi-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/periperi-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_periperi_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/periperi-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/periperi-hero.jpg`, label: 'Fiery Bowl' },
        { src: `${ASSET_BASE}/products/periperi-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/periperi-process.jpg`, label: 'Small-Batch Spice' }
      ],
      shortDesc: 'Classic hand-spun Chakli spirals tossed warm in zesty, smoky peri peri chili-citrus seasoning.',
      description: 'Warning: spicy crunch ahead. Our classic Karnataka Chakli spiral turned up to eleven with a bold, zesty peri peri spice blend — crisp, punchy, and crafted without a drop of artificial colour or palm oil.',
      ingredients: ['Rice & Urad Flour', 'House Peri Peri Spice Blend', 'Smoked Paprika & Chili', 'Toasted Sesame', 'Zesty Citrus Seasoning', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack (120g)', price: 139, mrp: 149, sku: 'SW-PPCH-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs (240g)', price: 268, mrp: 298, sku: 'SW-PPCH-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs (360g)', price: 402, mrp: 447, sku: 'SW-PPCH-3', grams: 360 }
      ]
    },
    {
      id: 'combo-3chakli',
      num: '06',
      sku: 'SW-CHK3-1',
      slug: 'swalpa-3-type-chakli-combo',
      name: '3-Type Chakli Trio',
      fullName: 'Swalpa 3-Type Chakli Combo',
      displayTitle: '3-TYPE\nCHAKLI TRIO',
      kannada: '೩ ಬಗೆಯ ಚಕ್ಲಿ ಕಾಂಬೊ',
      tagline: 'Everything Chakli, three ways.',
      category: 'combos',
      inHeroFan: false,
      inBuilder: false,
      badge: 'Free Delivery',
      heroBg: 'radial-gradient(circle at 50% 44%, #1A74C7 0%, #0E4B8A 48%, #062448 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #1562AD 0%, #0A3C70 52%, #041A36 100%)',
      tileBg: '#1C82D8',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(28, 130, 216, 0.34)',
      accent: '#1C82D8',
      heatLevel: 3,
      crunchIndex: 98,
      rating: 4.9,
      reviews: 418,
      weight: '360G',
      price: 384,
      mrp: 437,
      cutout: `${ASSET_BASE}/products/combo-3chakli.png`,
      img: `${ASSET_BASE}/products/combo-3chakli.png`,
      heroImg: `${ASSET_BASE}/products/combo-3chakli.png`,
      texture3d: `${ASSET_BASE}/textures/pouch_periperi_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-3chakli.png`, label: '3-Pack Trio' },
        { src: `${ASSET_BASE}/products/chakli-pouch.jpg`, label: 'Classic Chakli' },
        { src: `${ASSET_BASE}/products/periperi-pouch.jpg`, label: 'Peri Peri Chakli' },
        { src: `${ASSET_BASE}/products/muruku-pouch.jpg`, label: 'Butter Muruku' }
      ],
      shortDesc: 'Classic Chakli + Peri Peri Chakli + Butter Muruku in one crunchy Karnataka trio.',
      description: 'Everything Chakli, three ways. Classic Chakli for nostalgia, Peri Peri Chakli for fiery evening heat, and Butter Muruku for melt-in-mouth comfort — three moods for the same crunchy craving.',
      ingredients: ['Classic Chakli (120g)', 'Peri Peri Chakli (120g)', 'Butter Muruku (120g)', 'Zero Palm Oil', 'Zero Preservatives'],
      shelfLife: '15 days · Free Delivery Included',
      variants: [
        { label: '3 Snack Packs Included (360g)', shortLabel: '3-Pack Trio', price: 384, mrp: 437, sku: 'SW-CHK3-1', grams: 360 }
      ]
    },
    {
      id: 'combo-all5',
      num: '07',
      sku: 'SW-ALL5-1',
      slug: 'swalpa-all-5-snacks-combo',
      name: 'All 5 Full House',
      fullName: 'Swalpa All 5 Snacks Combo',
      displayTitle: 'ALL 5\nFULL HOUSE',
      kannada: 'ಎಲ್ಲಾ ೫ ತಿಂಡಿಗಳ ಕಾಂಬೊ',
      tagline: 'Everything Swalpa at once.',
      category: 'combos',
      inHeroFan: false,
      inBuilder: false,
      badge: 'Save ₹71',
      heroBg: 'radial-gradient(circle at 50% 44%, #B53E14 0%, #7C2409 48%, #3B0E03 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #9B300E 0%, #661A05 52%, #2B0A02 100%)',
      tileBg: '#9F3212',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(159, 50, 18, 0.34)',
      accent: '#9F3212',
      heatLevel: 3,
      crunchIndex: 100,
      rating: 5.0,
      reviews: 642,
      weight: '600G',
      price: 644,
      mrp: 715,
      cutout: `${ASSET_BASE}/editorial/five-pack-hero.png`,
      img: `${ASSET_BASE}/products/combo-all5.jpg`,
      heroImg: `${ASSET_BASE}/products/combo-all5.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-all5.jpg`, label: 'Full 5-Pack Lineup' },
        { src: `${ASSET_BASE}/products/chakli-pouch.jpg`, label: 'Chakli' },
        { src: `${ASSET_BASE}/products/periperi-pouch.jpg`, label: 'Peri Peri Chakli' },
        { src: `${ASSET_BASE}/products/kodubale-pouch.jpg`, label: 'Kodubale' }
      ],
      shortDesc: 'All five Swalpa favourites together — Chakli, Peri Peri Chakli, Kodubale, Nippattu & Butter Muruku.',
      description: 'One combo, five moods, full Bengaluru snack-scene energy. Get all five 120g signature packs freshly prepared to order, or upgrade to the Swalpa Full House Gift Tote in a reusable natural jute tote bag.',
      ingredients: ['Classic Chakli (120g)', 'Peri Peri Chakli (120g)', 'Kodubale (120g)', 'Nippattu (120g)', 'Butter Muruku (120g)', 'Optional Natural Jute Tote'],
      shelfLife: '15 days · Free Delivery Included',
      variants: [
        { label: 'All 5 Snack Packs (600g)', shortLabel: '5 Packs', price: 644, mrp: 715, sku: 'SW-ALL5-1', grams: 600 },
        { label: 'Full House Gift Tote (5 Packs + Jute Tote)', shortLabel: 'Gift Tote', price: 719, mrp: 799, sku: 'SW-ALL5-TOTE-1', grams: 750 }
      ]
    },
    {
      id: 'stickers',
      num: '08',
      sku: 'SW-STKR-001',
      slug: 'swalpa-sticker-sheet',
      name: 'Bengaluru Stickers',
      fullName: 'Swalpa Bengaluru Sticker Sheet',
      displayTitle: 'BENGALURU\nSTICKERS',
      kannada: 'ಬೆಂಗಳೂರು ಸ್ಟಿಕರ್',
      tagline: 'Filter coffee, dose & Namma Bengaluru.',
      category: 'combos',
      inHeroFan: false,
      inBuilder: false,
      badge: 'Merch Add-On',
      heroBg: 'radial-gradient(circle at 50% 44%, #821D76 0%, #550F4E 48%, #280624 100%)',
      storyBg: 'radial-gradient(circle at 64% 48%, #731868 0%, #4A0C42 52%, #1F041C 100%)',
      tileBg: '#7E1F74',
      tileInk: '#FFFFFF',
      glowColor: 'rgba(126, 31, 116, 0.34)',
      accent: '#7E1F74',
      heatLevel: 0,
      crunchIndex: 100,
      rating: 4.9,
      reviews: 312,
      weight: '10 PCS',
      price: 39,
      mrp: 59,
      cutout: `${ASSET_BASE}/products/stickers-1.jpg`,
      isFlatCardImg: true,
      img: `${ASSET_BASE}/products/stickers-1.jpg`,
      heroImg: `${ASSET_BASE}/products/stickers-1.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_nippattu_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/stickers-1.jpg`, label: 'Full Sticker Sheet' },
        { src: `${ASSET_BASE}/products/stickers-2.jpg`, label: 'Close-Up Art' }
      ],
      shortDesc: 'Waterproof Bengaluru-themed vinyl stickers celebrating filter coffee, dose & Swalpa crunch.',
      description: 'A colourful collection of Bengaluru-inspired die-cut vinyl stickers celebrating local food, filter coffee, city life, and everyday joy. Stick them on your laptop, phone case, notebooks, and snack jars.',
      ingredients: ['10 Die-Cut Matte Vinyl Stickers', 'Weather & Scratch Resistant', 'Designed in Bengaluru'],
      shelfLife: 'Forever Bengaluru vibes',
      variants: [
        { label: '1 Full Sheet (10 Stickers)', shortLabel: '1 Sheet', price: 39, mrp: 59, sku: 'SW-STKR-001', grams: 25 }
      ]
    }
  ];

  const STORY_CHAPTERS = [
    {
      num: '01',
      eyebrow: 'CHAPTER 01 — THE POUCH',
      title: 'BUILT TO\nPROTECT',
      copy: 'A pillow of food-grade nitrogen inside multi-layer matte foil film keeps out light, air and moisture until the exact second you tear it open.',
      stat: '15-DAY SEALED CRISP'
    },
    {
      num: '02',
      eyebrow: 'CHAPTER 02 — THE GRAINS',
      title: 'IT STARTS\nIN THE SOIL',
      copy: 'Every batch begins with stone-milled Karnataka rice flour and roasted Bengal gram — slow-fried in cold-pressed sunflower oil with zero palm oil.',
      stat: '0% PALM OIL · 0% COLORS'
    },
    {
      num: '03',
      eyebrow: 'CHAPTER 03 — THE SPIRAL',
      title: 'HAND-PRESSED\nCRUNCH',
      copy: 'Extruded through traditional brass dies and hand-rolled into crisp Kodubale rings in small Bengaluru kitchen runs for unmistakable snap.',
      stat: 'SMALL-BATCH BENGALURU'
    },
    {
      num: '04',
      eyebrow: 'CHAPTER 04 — THE SPICE',
      title: 'BOLD\nKARNATAKA HEAT',
      copy: 'Tossed warm with Byadgi chili, toasted white sesame, roasted peanuts, and fresh curry leaves — clean finish with zero artificial preservatives.',
      stat: 'FRESHLY SEASONED WARM'
    }
  ];

  const FAQS = [
    {
      q: 'Are Swalpa snacks fried without palm oil or preservatives?',
      a: 'Yes — every single Swalpa batch is fried in clean sunflower oil with zero palm oil, zero artificial preservatives, and zero synthetic food colours. That is why every pouch carries a crisp 15-day small-batch shelf life.'
    },
    {
      q: 'Which flavor should I try first?',
      a: 'Start with Classic Chakli for nostalgic filter-coffee crunch, Spiced Nippattu for roasted peanut-and-curry-leaf depth, or Peri Peri Chakli if you love bold smoky heat. Or use Build Your 3 Pack above to sample any three and save ₹28.'
    },
    {
      q: 'How do I keep an open pouch crunchy?',
      a: 'Every Swalpa stand-up pouch has an integrated airtight resealable zip lock right under the tear notch. Press the air out, snap the zip shut, and keep away from direct sunlight — it stays crisp for days.'
    },
    {
      q: 'Where can I find allergen and full ingredient information?',
      a: 'Tap any snack pouch in Grab a Bag or Pick Your Crunch to open the full ingredient breakdown. All snacks are 100% vegetarian; Nippattu contains roasted peanuts, Butter Muruku contains cultured dairy butter, and Chakli/Kodubale contain sesame.'
    },
    {
      q: 'How fast do you deliver across Bengaluru and India?',
      a: 'Bengaluru metro PIN codes (560xxx) can pick Same-Day Fresh Batch delivery at checkout. Standard Karnataka & pan-India delivery takes 2–4 days and is completely FREE on orders ₹299+ (₹29 below ₹299).'
    }
  ];

  const PROMOS = {
    SWALPA10: { code: 'SWALPA10', type: 'percent', value: 10, minSubtotal: 199, label: '10% OFF · Welcome Crunch' },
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
    CART: 'swp_crunch_cart_v1',
    PROMO: 'swp_crunch_promo_v1',
    CHECKOUT: 'swp_crunch_checkout_v1',
    ORDERS: 'swp_crunch_orders_v1',
    COOKIES: 'swp_crunch_cookie_v1'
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
      id: 'SWP-2026-8410',
      payRef: 'PAY-UPI-914208',
      date: '10 Dec 2026 · 6:30 PM',
      customer: 'Pratham Gowda',
      phone: '+91 98450 22819',
      email: 'pratham@swalpasnacks.in',
      address: '100 Feet Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pin: '560038',
      paymentMethod: 'Google Pay UPI (pratham@okhdfcbank)',
      deliveryType: 'Bengaluru Same-Day Fresh Batch',
      giftTote: false,
      stage: 2,
      subtotal: 359,
      discount: 0,
      shipping: 0,
      giftFee: 0,
      gst: 18,
      total: 359,
      items: [
        {
          id: 'bundle-3pack',
          name: 'Custom 3-Pack Crunch Box',
          variant: 'Classic Chakli · Spiced Nippattu · Peri Peri Chakli',
          qty: 1,
          price: 359,
          img: `${ASSET_BASE}/cutouts/pouch-chakli.png`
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
        if (existing) {
          existing.qty += qty;
        } else {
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
      if (existing) {
        existing.qty += qty;
      } else {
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
        if (checkout.deliverySpeed === 'express') {
          shipping = EXPRESS_BENGALURU_FEE;
        } else {
          shipping = (afterDisc >= FREE_SHIPPING_THRESHOLD || freeShipPromo) ? 0 : STANDARD_SHIPPING_FEE;
        }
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
    STORY_CHAPTERS,
    FAQS,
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
