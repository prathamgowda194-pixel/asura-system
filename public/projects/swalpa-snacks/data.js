/**
 * ============================================================================
 * SWALPA SNACKS — AUTHENTIC PRODUCT CATALOG & PERSISTENT COMMERCE STORE
 * ============================================================================
 * Sourced directly from swalpasnacks.com (Bengaluru, Karnataka).
 * Shared across index.html, checkout.html, and payment.html via localStorage.
 */

window.SWALPA_DATA = (function () {
  const ASSET_BASE = '/projects/swalpa-snacks/assets';

  const PRODUCTS = [
    {
      id: 'chakli',
      sku: 'SW-CHK-1',
      slug: 'swalpa-chakli',
      name: 'Swalpa Chakli',
      kannada: 'ಚಕ್ಕುಲಿ',
      tagline: 'You came for one. Sure?',
      category: 'chakli',
      collection: 'classic-chakli',
      badge: 'Best Seller',
      bestSeller: true,
      flavor3d: 'chakli',
      accent: '#D92027',
      accentSoft: '#FCE8E9',
      heatLevel: 2,
      crunchIndex: 98,
      rating: 4.9,
      reviews: 1240,
      weight: '120 g',
      price: 129,
      mrp: 139,
      img: `${ASSET_BASE}/products/chakli-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/chakli-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/chakli-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/chakli-hero.jpg`, label: 'Crunch Bowl' },
        { src: `${ASSET_BASE}/products/chakli-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/chakli-process.jpg`, label: 'How We Make It' },
        { src: `${ASSET_BASE}/products/chakli-desk.jpg`, label: 'Coffee Break' }
      ],
      shortDesc: 'Classic Karnataka hand-spun rice & gram spirals with toasted sesame and authentic savoury crunch.',
      description: 'Classic Karnataka Chakli with the familiar savoury crunch you grew up with — made for filter coffee breaks, office drawers, road trips and every "one more" moment. Fried fresh in small Bengaluru batches with zero palm oil.',
      ingredients: ['Rice Flour', 'Roasted Bengal Gram', 'White Sesame Seeds', 'Cumin & Ajwain', 'Cold-Pressed Sunflower Oil', 'Rock Salt'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack', price: 129, mrp: 139, sku: 'SW-CHK-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs', price: 250, mrp: 278, sku: 'SW-CHK-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs', price: 375, mrp: 417, sku: 'SW-CHK-3', grams: 360 }
      ]
    },
    {
      id: 'nippattu',
      sku: 'SW-NIP-1',
      slug: 'swalpa-nippattu',
      name: 'Swalpa Nippattu',
      kannada: 'ನಿಪ್ಪಟ್ಟು',
      tagline: 'This is where self-control ends.',
      category: 'crisps',
      collection: 'spiced-nippattu',
      badge: 'Bengaluru Classic',
      bestSeller: true,
      flavor3d: 'nippattu',
      accent: '#E3A700',
      accentSoft: '#FFF7DB',
      heatLevel: 3,
      crunchIndex: 96,
      rating: 4.9,
      reviews: 980,
      weight: '120 g',
      price: 129,
      mrp: 139,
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
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack', price: 129, mrp: 139, sku: 'SW-NIP-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs', price: 250, mrp: 278, sku: 'SW-NIP-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs', price: 375, mrp: 417, sku: 'SW-NIP-3', grams: 360 }
      ]
    },
    {
      id: 'periperi',
      sku: 'SW-PPCH-1',
      slug: 'swalpa-peri-peri-chakli',
      name: 'Swalpa Peri Peri Chakli',
      kannada: 'ಪೆರಿ ಪೆರಿ ಚಕ್ಲಿ',
      tagline: 'Warning: spicy crunch ahead.',
      category: 'chakli',
      collection: 'peri-peri-heat',
      badge: 'Spicy Hit',
      bestSeller: true,
      flavor3d: 'periperi',
      accent: '#8B0F2B',
      accentSoft: '#F9E6EB',
      heatLevel: 5,
      crunchIndex: 99,
      rating: 4.9,
      reviews: 1520,
      weight: '120 g',
      price: 139,
      mrp: 149,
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
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack', price: 139, mrp: 149, sku: 'SW-PPCH-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs', price: 268, mrp: 298, sku: 'SW-PPCH-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs', price: 402, mrp: 447, sku: 'SW-PPCH-3', grams: 360 }
      ]
    },
    {
      id: 'kodubale',
      sku: 'SW-KOD-1',
      slug: 'swalpa-kodubale',
      name: 'Swalpa Kodubale',
      kannada: 'ಕೊಡುಬಳೆ',
      tagline: 'Good luck stopping at one.',
      category: 'crisps',
      collection: 'kodubale-rings',
      badge: 'Heritage Ring',
      bestSeller: true,
      flavor3d: 'kodubale',
      accent: '#0E7C35',
      accentSoft: '#E5F6EC',
      heatLevel: 3,
      crunchIndex: 97,
      rating: 4.8,
      reviews: 865,
      weight: '120 g',
      price: 129,
      mrp: 139,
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
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack', price: 129, mrp: 139, sku: 'SW-KOD-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs', price: 250, mrp: 278, sku: 'SW-KOD-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs', price: 375, mrp: 417, sku: 'SW-KOD-3', grams: 360 }
      ]
    },
    {
      id: 'muruku',
      sku: 'SW-BMUR-1',
      slug: 'swalpa-butter-muruku',
      name: 'Swalpa Butter Muruku',
      kannada: 'ಬೆಣ್ಣೆ ಮುರುಕು',
      tagline: 'Warning: disappears fast.',
      category: 'chakli',
      collection: 'butter-muruku',
      badge: 'Melt-in-Mouth',
      bestSeller: false,
      flavor3d: 'muruku',
      accent: '#D84A14',
      accentSoft: '#FCECE5',
      heatLevel: 1,
      crunchIndex: 94,
      rating: 4.9,
      reviews: 790,
      weight: '120 g',
      price: 129,
      mrp: 139,
      img: `${ASSET_BASE}/products/muruku-pouch.jpg`,
      heroImg: `${ASSET_BASE}/products/muruku-hero.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_muruku_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/muruku-pouch.jpg`, label: 'Standee Pouch' },
        { src: `${ASSET_BASE}/products/muruku-hero.jpg`, label: 'Golden Bowl' },
        { src: `${ASSET_BASE}/products/muruku-vs.jpg`, label: 'Swalpa vs Others' },
        { src: `${ASSET_BASE}/products/muruku-cozy.jpg`, label: 'Binge Night' }
      ],
      shortDesc: 'Airy, golden, melt-in-mouth Benne Muruku made with real cultured butter and fragrant cumin.',
      description: 'Light, crisp and irresistibly buttery. Our Benne Muruku brings that familiar homemade crunch in bite-sized ribbons — effortless to snack on through movie nights, chai sessions, and late-night cravings.',
      ingredients: ['Fine Rice Flour', 'Real Cultured Butter', 'Fried Gram Flour', 'Cumin & Cracked Pepper', 'Hing & Sea Salt', 'Zero Palm Oil'],
      shelfLife: '15 days · Small-batch fresh',
      variants: [
        { label: 'Try One · 1 Pack (120g)', shortLabel: '1 Pack', price: 129, mrp: 139, sku: 'SW-BMUR-1', grams: 120 },
        { label: 'For Today · 2 Packs (240g)', shortLabel: '2 Packs', price: 250, mrp: 278, sku: 'SW-BMUR-2', grams: 240 },
        { label: 'Stock Up · 3 Packs (360g)', shortLabel: '3 Packs', price: 375, mrp: 417, sku: 'SW-BMUR-3', grams: 360 }
      ]
    },
    {
      id: 'combo-all5',
      sku: 'SW-ALL5-1',
      slug: 'swalpa-all-5-snacks-combo',
      name: 'Swalpa All 5 Snacks Combo',
      kannada: 'ಎಲ್ಲಾ ೫ ತಿಂಡಿಗಳ ಕಾಂಬೊ',
      tagline: 'Everything Swalpa at once.',
      category: 'combos',
      collection: 'combos-gifts',
      badge: 'Save ₹80+',
      bestSeller: false,
      flavor3d: 'chakli',
      accent: '#C41B22',
      accentSoft: '#FCE8E9',
      heatLevel: 3,
      crunchIndex: 100,
      rating: 5.0,
      reviews: 642,
      weight: '600 g (5 × 120g)',
      price: 644,
      mrp: 715,
      img: `${ASSET_BASE}/products/combo-all5.jpg`,
      heroImg: `${ASSET_BASE}/products/combo-all5.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_chakli_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-all5.jpg`, label: 'Full 5-Pack Lineup' },
        { src: `${ASSET_BASE}/products/chakli-pouch.jpg`, label: 'Chakli' },
        { src: `${ASSET_BASE}/products/periperi-pouch.jpg`, label: 'Peri Peri Chakli' },
        { src: `${ASSET_BASE}/products/kodubale-pouch.jpg`, label: 'Kodubale' },
        { src: `${ASSET_BASE}/products/nippattu-pouch.jpg`, label: 'Nippattu' },
        { src: `${ASSET_BASE}/products/muruku-pouch.jpg`, label: 'Butter Muruku' }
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
      id: 'combo-3chakli',
      sku: 'SW-CHK3-1',
      slug: 'swalpa-3-type-chakli-combo',
      name: 'Swalpa 3-Type Chakli Combo',
      kannada: '೩ ಬಗೆಯ ಚಕ್ಲಿ ಕಾಂಬೊ',
      tagline: 'Everything Chakli, three ways.',
      category: 'combos',
      collection: 'combos-gifts',
      badge: 'Free Delivery',
      bestSeller: false,
      flavor3d: 'periperi',
      accent: '#B81C24',
      accentSoft: '#FCE8E9',
      heatLevel: 3,
      crunchIndex: 98,
      rating: 4.9,
      reviews: 418,
      weight: '360 g (3 × 120g)',
      price: 384,
      mrp: 437,
      img: `${ASSET_BASE}/products/combo-3chakli.png`,
      heroImg: `${ASSET_BASE}/products/combo-3chakli.png`,
      texture3d: `${ASSET_BASE}/textures/pouch_periperi_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/combo-3chakli.png`, label: '3-Pack Combo' },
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
      id: 'stickers',
      sku: 'SW-STKR-001',
      slug: 'swalpa-sticker-sheet',
      name: 'Swalpa Bengaluru Sticker Sheet',
      kannada: 'ಬೆಂಗಳೂರು ಸ್ಟಿಕರ್ ಶೀಟ್',
      tagline: 'Filter coffee, dose & Namma Bengaluru.',
      category: 'merch',
      collection: 'combos-gifts',
      badge: 'Add-On Merch',
      bestSeller: false,
      flavor3d: 'nippattu',
      accent: '#D92027',
      accentSoft: '#FCE8E9',
      heatLevel: 0,
      crunchIndex: 100,
      rating: 4.9,
      reviews: 312,
      weight: '10 Vinyl Stickers',
      price: 39,
      mrp: 59,
      img: `${ASSET_BASE}/products/stickers-1.jpg`,
      heroImg: `${ASSET_BASE}/products/stickers-1.jpg`,
      texture3d: `${ASSET_BASE}/textures/pouch_nippattu_albedo.jpg`,
      gallery: [
        { src: `${ASSET_BASE}/products/stickers-1.jpg`, label: 'Full Sticker Sheet' },
        { src: `${ASSET_BASE}/products/stickers-2.jpg`, label: 'Close-Up Art' }
      ],
      shortDesc: 'Waterproof Bengaluru-themed vinyl stickers celebrating filter coffee, dose, Yalner & Swalpa crunch.',
      description: 'A colourful collection of Bengaluru-inspired die-cut vinyl stickers celebrating local food, filter coffee, city life, and everyday joy. Stick them on your laptop, phone case, notebooks, and snack jars.',
      ingredients: ['10 Die-Cut Matte Vinyl Stickers', 'Weather & Scratch Resistant', 'Designed in Bengaluru'],
      shelfLife: 'Forever Bengaluru vibes',
      variants: [
        { label: '1 Full Sheet (10 Stickers)', shortLabel: '1 Sheet', price: 39, mrp: 59, sku: 'SW-STKR-001', grams: 25 }
      ]
    }
  ];

  const COLLECTIONS = [
    {
      id: 'classic-chakli',
      title: 'Classic Chakli',
      subtitle: 'Hand-spun spirals',
      filter: 'chakli',
      productId: 'chakli',
      img: `${ASSET_BASE}/products/chakli-hero.jpg`
    },
    {
      id: 'peri-peri-heat',
      title: 'Peri Peri Heat',
      subtitle: 'Fiery chili crunch',
      filter: 'chakli',
      productId: 'periperi',
      img: `${ASSET_BASE}/products/periperi-hero.jpg`
    },
    {
      id: 'kodubale-rings',
      title: 'Kodubale Rings',
      subtitle: 'Spiced coconut crunch',
      filter: 'crisps',
      productId: 'kodubale',
      img: `${ASSET_BASE}/products/kodubale-hero.jpg`
    },
    {
      id: 'spiced-nippattu',
      title: 'Spiced Nippattu',
      subtitle: 'Roasted peanut discs',
      filter: 'crisps',
      productId: 'nippattu',
      img: `${ASSET_BASE}/products/nippattu-hero.jpg`
    },
    {
      id: 'butter-muruku',
      title: 'Butter Muruku',
      subtitle: 'Melt-in-mouth golden',
      filter: 'chakli',
      productId: 'muruku',
      img: `${ASSET_BASE}/products/muruku-hero.jpg`
    },
    {
      id: 'combos-gifts',
      title: 'Combos & Totes',
      subtitle: 'Full house bundles',
      filter: 'combos',
      productId: 'combo-all5',
      img: `${ASSET_BASE}/products/combo-all5.jpg`
    }
  ];

  const REVIEWS = [
    {
      name: 'Ananya Rao',
      role: 'Indiranagar, Bengaluru',
      initials: 'AR',
      avatarBg: '#D92027',
      product: 'Swalpa Chakli & Nippattu',
      quote: 'Tastes exactly like my grandmother’s Deepavali batch — crisp without a hint of oily heaviness. The Nippattu vanished in one rainy evening with filter coffee.'
    },
    {
      name: 'Karthik Shetty',
      role: 'Chef & Food Writer, Mysuru',
      initials: 'KS',
      avatarBg: '#0E7C35',
      product: 'Peri Peri Chakli',
      quote: 'Zero palm oil makes a dramatic difference in finish. The Peri Peri Chakli balances traditional rice-gram crunch with a bold, clean heat that keeps you reaching back.'
    },
    {
      name: 'Meghana Kulkarni',
      role: 'Jayanagar, Bengaluru',
      initials: 'MK',
      avatarBg: '#D84A14',
      product: 'All 5 Snacks Gift Tote',
      quote: 'Ordered the Full House Gift Tote for my office team and delivered fresh within 48 hours. Even the packaging and Bengaluru sticker sheet feel super thoughtful.'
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

  const KEYS = {
    CART: 'swp_cart_v2',
    PROMO: 'swp_promo_v2',
    CHECKOUT: 'swp_checkout_v2',
    ORDERS: 'swp_orders_v2'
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
      id: 'SWP-2026-4812',
      payRef: 'PAY-UPI-892411',
      date: '09 Dec 2026 · 6:15 PM',
      customer: 'Pratham Gowda',
      phone: '+91 98450 22819',
      email: 'pratham@swalpasnacks.in',
      address: '100 Feet Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pin: '560038',
      paymentMethod: 'UPI (pratham@okhdfcbank)',
      deliveryType: 'Bengaluru Same-Day Fresh Batch',
      giftTote: true,
      stage: 2,
      subtotal: 644,
      discount: 64,
      shipping: 0,
      giftFee: 75,
      gst: 33,
      total: 688,
      items: [
        { id: 'combo-all5', name: 'Swalpa All 5 Snacks Combo', variant: 'All 5 Snack Packs (600g)', qty: 1, price: 644, img: `${ASSET_BASE}/products/combo-all5.jpg` }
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
          name: prod.name,
          variant: v.shortLabel || v.label,
          price: v.price,
          mrp: v.mrp,
          img: prod.img,
          qty
        });
      }
      Store.saveCart(cart);
      return cart;
    },

    updateQty(key, delta) {
      let cart = Store.getCart();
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
      const cart = Store.getCart();
      return cart.reduce((sum, item) => {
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
      const gst = Math.round((afterDisc + giftFee) * 0.05); // 5% Indian food GST included transparently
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

    formatINR(amount) {
      return '₹' + Math.round(Number(amount) || 0).toLocaleString('en-IN');
    }
  };

  return {
    ASSET_BASE,
    PRODUCTS,
    COLLECTIONS,
    REVIEWS,
    PROMOS,
    FREE_SHIPPING_THRESHOLD,
    STANDARD_SHIPPING_FEE,
    EXPRESS_BENGALURU_FEE,
    GIFT_TOTE_FEE,
    COD_FEE,
    Store
  };
})();
