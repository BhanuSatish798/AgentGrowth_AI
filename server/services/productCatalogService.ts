import { ProductItem, StructuredIntent, MustHaveConstraint } from '../../src/types';

export interface ExternalSearchFilters {
  category?: string;
  maxBudget?: number;
  minRamGB?: number;
  useCase?: string;
  currency?: string;
}

/**
 * Real-time Product Catalog Retrieval Service
 * Connects intent directives to actual product repositories and computes mathematical constraint filtering.
 */

export const REAL_PRODUCT_REPOSITORY: ProductItem[] = [
  // --- SMARTPHONES / MOBILES ---
  {
    id: 'realme-narzo-70-pro-5g',
    category: 'smartphones',
    title: 'Realme Narzo 70 Pro 5G (Sony IMX890 OIS Flagship Camera, 8GB/128GB)',
    brand: 'Realme',
    model: 'RMX3868',
    price: 17999,
    originalPrice: 24999,
    currency: '₹',
    rating: 4.8,
    reviewCount: 4120,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST CAMERA IN CLASS · 98% MATCH',
    matchScore: 98,
    isTopPick: true,
    keyHighlights: [
      'Flagship 50MP Sony IMX890 1/1.56" Sensor with Hardware OIS (Optical Image Stabilization)',
      '120Hz Ultra-Smooth FHD+ AMOLED Horizon Glass Design',
      '67W SUPERVOOC Fast Charge with 5000mAh all-day battery',
      'Under ₹20,000 budget with ₹2,000 reserve headroom',
    ],
    specs: {
      processor: 'MediaTek Dimensity 7050 5G (6nm Octa-Core up to 2.6GHz)',
      ram: '8GB LPDDR4X (+8GB Dynamic RAM expansion)',
      storage: '128GB UFS 3.1 High-Speed Storage',
      display: '6.67" FHD+ AMOLED (2400x1080) 120Hz, 2000 nits Peak Brightness, Rainwater Smart Touch',
      battery: '5000mAh Massive Battery with 67W SUPERVOOC (0 to 50% in 19 mins)',
      batteryHours: '16.5 Hours active screen-on runtime',
      weight: '195g (Premium Duo Touch Horizon Glass)',
      thermals: '3D VC Stainless Steel Liquid Cooling System',
      ports: ['USB Type-C', 'Dual Stereo Speakers with Dolby Atmos', 'Dual Nano SIM 5G', 'In-display Fingerprint'],
      os: 'realme UI 5.0 based on Android 14 (3 Years Security Updates)',
      warranty: '1 Year Manufacturer Warranty for Device and 6 Months for In-Box Accessories',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 17999,
        originalPrice: 24999,
        delivery: 'Tomorrow by 11 AM (Prime Free Delivery)',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 18499,
        originalPrice: 24999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        name: 'Realme Official Store',
        logo: 'RLM',
        price: 17999,
        originalPrice: 24999,
        delivery: '2-3 Business Days',
        inStock: true,
        url: 'https://realme.com/in',
      },
    ],
    agentPerspective: {
      overallMatch: 98,
      dimensionScores: {
        battery: 95,
        performance: 92,
        buildDisplay: 97,
        valueForMoney: 99,
      },
      strengths: [
        'Sony IMX890 flagship-grade sensor delivers night photography and dynamic range unmatched under ₹20,000',
        'Hardware OIS prevents motion blur in handheld low-light portraits and 4K video recording',
        '67W SUPERVOOC charger included in box replenishes 50% in under 20 minutes',
        'Vibrant 120Hz AMOLED with 2000 nits peak brightness remains crystal clear under direct noon sunlight',
      ],
      tradeoffs: [
        '8MP Ultra-wide camera is average in extremely dim conditions compared to the primary lens',
        'Pre-installed bloatware requires 5 minutes of initial setup cleanup',
      ],
      whySelected:
        'The ONLY smartphone under ₹20,000 featuring the flagship Sony IMX890 1/1.56" OIS sensor—normally reserved for ₹35,000+ smartphones.',
      strategicFit: 'Best overall recommendation for users prioritizing crisp photography, natural skin tones, and low-light shutter speed within ₹20,000.',
    },
    priceHistory: [
      { date: 'May', price: 19999 },
      { date: 'Jun', price: 18999 },
      { date: 'Jul', price: 18499 },
      { date: 'Today', price: 17999 },
    ],
  },
  // --- DIGITAL CAMERAS (INTERCHANGEABLE LENS / MIRRORLESS) ---
  {
    id: 'sony-alpha-zv-e10-kit',
    category: 'cameras',
    title: 'Sony Alpha ZV-E10 Mirrorless Camera (24.2MP APS-C Sensor, 4K HDR, Fast Hybrid AF with 16-50mm Power Zoom Lens)',
    brand: 'Sony',
    model: 'ZV-E10L',
    price: 61490,
    originalPrice: 69990,
    currency: '₹',
    rating: 4.8,
    reviewCount: 3410,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST TRAVEL & VLOG CAMERA · 97% MATCH',
    matchScore: 97,
    isTopPick: true,
    keyHighlights: [
      'Large 24.2MP APS-C Exmor CMOS Sensor with BIONZ X Image Processor',
      'Fast Hybrid AF with 425 phase-detection points and Real-time Eye AF for Humans/Animals',
      '4K 30p Video Recording (oversampled from 6K) with Active Image Stabilization',
      'Ultra-compact 343g featherweight body with Side-opening Vari-angle Touch LCD',
    ],
    specs: {
      processor: 'Sony BIONZ X Image Processing Engine',
      ram: 'High-speed buffer (up to 116 JPEG shots in continuous burst)',
      storage: 'SD/SDHC/SDXC (UHS-I compliant) slot',
      display: '3.0" Vari-angle Touchscreen LCD (921k dots)',
      battery: 'Sony NP-FW50 Rechargeable Li-ion (up to 440 shots / 125 min video)',
      batteryHours: 'Approx. 440 CIPA shots / 2.1 Hours continuous 4K video',
      weight: '343g (Body Only) / 459g (with 16-50mm Kit Lens)',
      thermals: 'Passive thermal dissipation with auto power-off temp settings',
      ports: ['USB Type-C (USB 3.2 Gen 1, charging & live streaming)', 'Micro HDMI', '3.5mm Mic In', '3.5mm Headphone Out'],
      os: 'Sony Alpha Firmware (E-Mount Lens System)',
      warranty: '2 Years Official Sony India Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 61490,
        originalPrice: 69990,
        delivery: 'Tomorrow 10 AM (Prime Free Delivery)',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Sony Center India',
        logo: 'SNY',
        price: 62990,
        originalPrice: 69990,
        delivery: 'Free 2-Day Insured Delivery',
        inStock: true,
        url: 'https://sony.co.in',
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 61990,
        originalPrice: 69990,
        delivery: '2-3 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 97,
      dimensionScores: {
        battery: 90,
        performance: 98,
        buildDisplay: 96,
        valueForMoney: 98,
      },
      strengths: [
        'Large APS-C sensor produces clean low-noise night photography up to ISO 6400',
        'Industry-leading Real-time Eye AF locks focus instantly on moving subjects and pets',
        'Featherweight 343g body fits easily into small daypacks for travel and street photography',
        'Direct USB-C plug-and-play webcam and live streaming without capture cards',
      ],
      tradeoffs: [
        'No mechanical in-body sensor stabilization (IBIS); relies on lens OSS and active electronic stabilization',
        'Lacks a physical optical/electronic viewfinder (relies on the articulating LCD)',
      ],
      whySelected:
        'Highest-rated interchangeable lens travel camera under ₹70,000, combining an APS-C sensor, 4K oversampling, and industry-leading autofocus.',
      strategicFit: 'Best for travel photographers, content creators, and hybrid shooters wanting pro-level APS-C low-light fidelity without heavy gear.',
    },
    priceHistory: [
      { date: 'May', price: 64990 },
      { date: 'Jun', price: 63490 },
      { date: 'Jul', price: 62490 },
      { date: 'Today', price: 61490 },
    ],
  },
  {
    id: 'canon-eos-r50-kit',
    category: 'cameras',
    title: 'Canon EOS R50 Mirrorless Camera (24.2MP APS-C, 4K 30p Uncropped, Dual Pixel CMOS AF II with RF-S 18-45mm IS STM Lens)',
    brand: 'Canon',
    model: 'EOS R50',
    price: 57990,
    originalPrice: 66995,
    currency: '₹',
    rating: 4.7,
    reviewCount: 2180,
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST COLOR SCIENCE & EVF · 94% MATCH',
    matchScore: 94,
    isTopPick: false,
    keyHighlights: [
      '24.2MP APS-C CMOS Sensor paired with DIGIC X Image Processor',
      'Dual Pixel CMOS AF II with Deep Learning Subject Tracking (People, Animals, Vehicles)',
      '0.39-inch OLED Electronic Viewfinder (EVF) with 2.36 Million dots',
      '6K oversampled uncropped 4K 30p video with Movie for Close-up Demos mode',
    ],
    specs: {
      processor: 'Canon DIGIC X High-Speed Processor',
      ram: 'Electronic shutter burst up to 15 fps',
      storage: 'SD/SDHC/SDXC (UHS-I compliant)',
      display: '3.0" Vari-angle Touch LCD (1.04m dots) + 2.36m dot OLED EVF',
      battery: 'Canon LP-E17 Rechargeable Li-ion (approx 370 shots)',
      batteryHours: 'Approx. 370 CIPA shots (LCD) / 310 shots (EVF)',
      weight: '375g (Body Only with battery and card)',
      thermals: 'Standard thermal management',
      ports: ['USB-C (Hi-Speed USB 2.0)', 'Micro HDMI (Type D)', '3.5mm External Mic In'],
      os: 'Canon EOS RF Mount System',
      warranty: '2 Years Official Canon India Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 57990,
        originalPrice: 66995,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Croma Retail',
        logo: 'CRM',
        price: 58990,
        originalPrice: 66995,
        delivery: 'Store Pickup Available',
        inStock: true,
        url: 'https://croma.com',
      },
    ],
    agentPerspective: {
      overallMatch: 94,
      dimensionScores: {
        battery: 88,
        performance: 95,
        buildDisplay: 97,
        valueForMoney: 96,
      },
      strengths: [
        'Built-in 2.36m-dot OLED Electronic Viewfinder makes shooting in bright outdoor daylight effortless',
        'Signature Canon warm color science renders portrait skin tones naturally straight out of camera',
        'Deep learning Dual Pixel AF II tracks subjects with tenacity across 100% of the frame',
      ],
      tradeoffs: [
        'RF-S native lens lineup is currently smaller than the Sony E-mount ecosystem',
        'Micro-HDMI port requires delicate handling with external recorders',
      ],
      whySelected:
        'Outstanding entry into the Canon RF mirrorless system with an integrated high-resolution EVF and uncropped 4K video at ₹57,990.',
      strategicFit: 'Ideal for photographers who prefer viewing through a traditional eye-level viewfinder with pleasing portrait colors.',
    },
    priceHistory: [
      { date: 'Jun', price: 61990 },
      { date: 'Jul', price: 59990 },
      { date: 'Today', price: 57990 },
    ],
  },
  {
    id: 'panasonic-lumix-g7-4k',
    category: 'cameras',
    title: 'Panasonic Lumix G7 4K Mirrorless Camera (16MP Micro Four Thirds, 4K Photo/Video, with 14-42mm Mega O.I.S. Lens)',
    brand: 'Panasonic',
    model: 'DMC-G7K',
    price: 42990,
    originalPrice: 54990,
    currency: '₹',
    rating: 4.6,
    reviewCount: 4900,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST VALUE 4K ENTRY · 91% MATCH',
    matchScore: 91,
    isTopPick: false,
    keyHighlights: [
      '16.0 Megapixel Micro Four Thirds Digital Live MOS Sensor',
      '4K QFHD Video Recording (3840 x 2160) at 30p/24p with 4K Photo Extract',
      'High-resolution 2.36m-dot OLED Live View Finder and 3.0" Articulating Touch LCD',
      'Huge ecosystem of affordable, compact Micro Four Thirds lenses',
    ],
    specs: {
      processor: 'Venus Engine 9 Image Processor',
      ram: 'High-speed DFD AF system (0.07 sec lock)',
      storage: 'SD/SDHC/SDXC (UHS-II compliant)',
      display: '3.0" Free-angle Touch LCD (1.04m dots) + 2.36m dot OLED EVF',
      battery: 'Panasonic BLC12 Li-ion (approx 350 shots)',
      batteryHours: 'Approx. 350 CIPA shots / 2 Hours video',
      weight: '410g (Body Only)',
      thermals: 'Passive cooling, continuous recording reliability',
      ports: ['3.5mm External Mic', 'Micro HDMI (Type D)', 'USB 2.0 Micro-B'],
      os: 'Panasonic Lumix MFT System',
      warranty: '2 Years Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 42990,
        originalPrice: 54990,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 43490,
        originalPrice: 54990,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 91,
      dimensionScores: {
        battery: 88,
        performance: 90,
        buildDisplay: 92,
        valueForMoney: 98,
      },
      strengths: [
        'Pristine 4K video recording and 4K photo burst at an unbeatable sub-₹45,000 price point',
        'Vast selection of lightweight, budget-friendly Micro Four Thirds lenses from Panasonic and Olympus',
        'Ergonomic DSLR-style handgrip with dual control dials for quick manual shutter/aperture adjustments',
      ],
      tradeoffs: [
        '16MP MFT sensor has slightly less low-light dynamic range above ISO 3200 than larger APS-C sensors',
        'Uses contrast-detect DFD autofocus rather than phase-detection',
      ],
      whySelected:
        'Most budget-efficient entry point into 4K interchangeable lens photography with extensive lens flexibility.',
      strategicFit: 'Great for beginners and hobbyists seeking 4K video and manual photography controls on a tight budget.',
    },
    priceHistory: [
      { date: 'Jun', price: 44990 },
      { date: 'Jul', price: 43990 },
      { date: 'Today', price: 42990 },
    ],
  },
  // --- EXTERNAL MONITORS ---
  {
    id: 'lg-27qn600-b-qhd',
    category: 'monitors',
    title: 'LG 27QN600-B 27" QHD (2560 x 1440) IPS Monitor (sRGB 99%, HDR10, AMD FreeSync, 3-Side Borderless, HDMI/DP)',
    brand: 'LG',
    model: '27QN600-B',
    price: 18999,
    originalPrice: 28000,
    currency: '₹',
    rating: 4.7,
    reviewCount: 3120,
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST 2K CODING CLARITY · 98% MATCH',
    matchScore: 98,
    isTopPick: true,
    keyHighlights: [
      '27-inch 2560 x 1440 QHD IPS display with 1.77x pixels over standard 1080p for ultra-sharp code rendering',
      'sRGB 99% Color Gamut with HDR10 for accurate web and graphic design work',
      'Reader Mode & Flicker Safe to minimize eye fatigue during extended coding sessions',
      'Dual HDMI 2.0 and DisplayPort 1.4 inputs with AMD FreeSync support',
    ],
    specs: {
      processor: 'N/A (External Display)',
      ram: 'N/A',
      storage: 'N/A',
      display: '27" QHD (2560 x 1440) IPS Anti-Glare 350 nits, 75Hz, sRGB 99%, HDR10',
      battery: 'N/A (AC Powered)',
      batteryHours: 'N/A',
      weight: '5.1 kg (with stand)',
      thermals: 'Passive silent cooling',
      ports: ['2x HDMI 2.0', '1x DisplayPort 1.4', '1x Headphone Out (3.5mm)'],
      os: 'LG OnScreen Control & Dual Controller',
      warranty: '3 Years LG India On-Site Comprehensive Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 18999,
        originalPrice: 28000,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 19499,
        originalPrice: 28000,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 98,
      dimensionScores: {
        battery: 90,
        performance: 98,
        buildDisplay: 99,
        valueForMoney: 98,
      },
      strengths: [
        '2560x1440 QHD resolution on 27" provides optimal 108 PPI pixel density for sharp code typography',
        'IPS panel with 178-degree viewing angles eliminates color shift across multi-window tiling',
        'Flicker Safe and Reader Mode reduce blue light strain during late-night debugging',
      ],
      tradeoffs: [
        'Included stand supports tilt only (height adjustment requires a VESA 100x100 arm)',
        'Does not have integrated USB-C Power Delivery charging',
      ],
      whySelected:
        'Crispest text clarity, genuine QHD IPS panel, and factory color calibration under ₹20,000.',
      strategicFit: 'Best overall choice for programmers, web developers, and multitaskers seeking high screen real estate.',
    },
    priceHistory: [
      { date: 'Jun', price: 21999 },
      { date: 'Jul', price: 19999 },
      { date: 'Today', price: 18999 },
    ],
  },
  {
    id: 'benq-gw2785tc-usb-c',
    category: 'monitors',
    title: 'BenQ GW2785TC 27" Full HD Coding Monitor (USB-C 65W PD, Height Adjustable Stand, Coding Mode, Daisy Chain)',
    brand: 'BenQ',
    model: 'GW2785TC',
    price: 16990,
    originalPrice: 23990,
    currency: '₹',
    rating: 4.6,
    reviewCount: 2150,
    image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST ERGONOMIC USB-C CODING · 95% MATCH',
    matchScore: 95,
    isTopPick: false,
    keyHighlights: [
      'Dedicated hardware Coding Mode optimizes dark theme syntax highlighting and text contrast',
      'Full USB-C single cable solution: transmits 1080p video, audio, and charges laptop with 65W Power Delivery',
      'Ergonomic stand with height adjustment (130mm), tilt, swivel, and 90° pivot into vertical portrait mode for long code files',
      'Built-in noise cancellation microphone for remote standups and video meetings',
    ],
    specs: {
      processor: 'N/A',
      ram: 'N/A',
      storage: 'N/A',
      display: '27" FHD (1920 x 1080) IPS Anti-Glare 250 nits, 75Hz, sRGB 99%',
      battery: 'N/A',
      batteryHours: 'N/A',
      weight: '7.8 kg (with fully articulated stand)',
      thermals: 'Passive silent convection cooling',
      ports: ['1x USB-C (65W PD, DP Alt Mode)', '1x HDMI 1.4', '1x DisplayPort 1.2 In', '1x DisplayPort Out (MST Daisy Chain)', 'Headphone Out'],
      os: 'BenQ Eye-Care Software Suite',
      warranty: '3 Years BenQ India On-Site Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 16990,
        originalPrice: 23990,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 17490,
        originalPrice: 23990,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 95,
      dimensionScores: {
        battery: 90,
        performance: 95,
        buildDisplay: 96,
        valueForMoney: 96,
      },
      strengths: [
        '90-degree portrait rotation lets you view 100+ lines of code simultaneously',
        '65W USB-C single cable keeps desk completely clutter-free while charging laptop',
        'Hardware Coding mode highlights syntax vividly with deep blacks',
      ],
      tradeoffs: [
        '1080p resolution on 27" is less sharp than 1440p for ultra-fine text',
      ],
      whySelected:
        'Most complete ergonomic coding package under ₹20,000 with 65W USB-C single-cable power and portrait pivot.',
      strategicFit: 'Ideal for developers who value posture, single-cable laptop charging, and vertical code viewing.',
    },
    priceHistory: [
      { date: 'Jun', price: 18490 },
      { date: 'Jul', price: 17490 },
      { date: 'Today', price: 16990 },
    ],
  },
  // --- HEADPHONES / WIRELESS AUDIO ---
  {
    id: 'sony-wh-ch720n-anc',
    category: 'headphones',
    title: 'Sony WH-CH720N Noise Canceling Wireless Over-Ear Headphones (Integrated Processor V1, 35H Battery, Multipoint)',
    brand: 'Sony',
    model: 'WH-CH720N',
    price: 9990,
    originalPrice: 14990,
    currency: '₹',
    rating: 4.6,
    reviewCount: 8450,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST ANC UNDER ₹10K · 98% MATCH',
    matchScore: 98,
    isTopPick: true,
    keyHighlights: [
      'Integrated Processor V1 delivers dual noise sensor ANC borrowed from flagship 1000X series',
      'Featherweight 192g ergonomic design with soft oval ear pads for fatigue-free all-day wear',
      '35 Hours continuous battery life with ANC enabled (50 Hours with ANC off) + 3-min quick charge gives 1 hr playtime',
      'Multipoint connection pairs seamlessly with laptop and phone simultaneously',
    ],
    specs: {
      processor: 'Sony Integrated Processor V1 (ANC Dual Sensor)',
      ram: 'N/A',
      storage: 'N/A',
      display: 'N/A (Audio Device)',
      battery: 'Lithium-ion rechargeable with USB-C Fast Charging',
      batteryHours: '35 Hours (ANC ON) / 50 Hours (ANC OFF)',
      weight: '192g (Sony lightest wireless noise-canceling headband)',
      thermals: 'Passive breathability ear cushions',
      ports: ['USB Type-C (Charging)', '3.5mm Stereo Mini Jack (Wired audio mode)'],
      os: 'Sony Headphones Connect App (iOS & Android)',
      warranty: '1 Year Sony India Official Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 9990,
        originalPrice: 14990,
        delivery: 'Tomorrow 10 AM (Prime Free Delivery)',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Croma Retail',
        logo: 'CRM',
        price: 9990,
        originalPrice: 14990,
        delivery: 'Store Pickup Available Today',
        inStock: true,
        url: 'https://croma.com',
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 10490,
        originalPrice: 14990,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 98,
      dimensionScores: {
        battery: 98,
        performance: 97,
        buildDisplay: 95,
        valueForMoney: 99,
      },
      strengths: [
        'V1 chip active noise cancellation silences low-frequency commuter drone and office chatter effortlessly',
        '192g featherweight chassis creates virtually zero clamping fatigue during 8+ hour work shifts',
        'Precise Voice Pickup beamforming mics filter background ambient noise on Zoom/Teams calls',
        'DSEE engine restores high-frequency fidelity to compressed streaming audio',
      ],
      tradeoffs: [
        'Earcups fold flat but headband does not fold inward into a ball',
        'Does not include a hard zippered travel case in the retail box',
      ],
      whySelected:
        'The absolute benchmark for Active Noise Cancellation and lightweight ergonomics in the sub-₹10,000 category.',
      strategicFit: 'Perfect for remote workers, coders, students, and travelers seeking premium ANC without crossing ₹10,000.',
    },
    priceHistory: [
      { date: 'Jun', price: 11990 },
      { date: 'Jul', price: 10490 },
      { date: 'Today', price: 9990 },
    ],
  },
  {
    id: 'soundcore-space-one-anc',
    category: 'headphones',
    title: 'Soundcore by Anker Space One Wireless ANC Headphones (2X Stronger Voice Reduction, LDAC Hi-Res, 55H Battery)',
    brand: 'Soundcore',
    model: 'A3035',
    price: 6999,
    originalPrice: 9999,
    currency: '₹',
    rating: 4.5,
    reviewCount: 3800,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST VALUE ANC · 94% MATCH',
    matchScore: 94,
    isTopPick: false,
    keyHighlights: [
      'Upgraded 2X stronger voice reduction targeting mid-to-high frequency vocal chatter',
      '40mm customized dynamic drivers with LDAC wireless Hi-Res Audio certification',
      'Massive 40 Hours playtime with ANC on (55 Hours with ANC off)',
      'Under ₹7,000 pricing leaves ₹3,000 reserve headroom under ₹10k budget limit',
    ],
    specs: {
      processor: 'Soundcore Adaptive Noise Cancelling DSP',
      ram: 'N/A',
      storage: 'N/A',
      display: 'N/A',
      battery: 'Fast-charging Li-ion (5 min charge = 4 hours playtime)',
      batteryHours: '40 Hours (ANC ON) / 55 Hours (ANC OFF)',
      weight: '265g (Foldable design with memory foam)',
      thermals: 'Breathable protein leather cushions',
      ports: ['USB-C', '3.5mm Aux Audio In'],
      os: 'Soundcore App with HearID Sound Customization',
      warranty: '18 Months Anker India Brand Replacement Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 6999,
        originalPrice: 9999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 7299,
        originalPrice: 9999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 94,
      dimensionScores: {
        battery: 100,
        performance: 92,
        buildDisplay: 94,
        valueForMoney: 98,
      },
      strengths: [
        'LDAC codec support delivers 3x more data transmission for Hi-Res wireless audio',
        'Industry-leading 55-hour total battery runtime with 18-month extended warranty',
        'Foldable design packs down compactly into backpacks',
      ],
      tradeoffs: [
        'At 265g, it is slightly heavier than the 192g Sony CH720N',
        'LDAC mode reduces battery life slightly compared to standard AAC codec',
      ],
      whySelected:
        'Delivers LDAC Hi-Res audio and 55H battery life at ₹6,999—saving ₹3,000 below your ₹10,000 maximum budget.',
      strategicFit: 'Great for budget-conscious audiophiles and commuters seeking LDAC codec quality at minimal cost.',
    },
    priceHistory: [
      { date: 'Jun', price: 7999 },
      { date: 'Jul', price: 7499 },
      { date: 'Today', price: 6999 },
    ],
  },
  // --- TABLETS ---
  {
    id: 'lenovo-tab-m11-stylus',
    category: 'tablets',
    title: 'Lenovo Tab M11 (11" 90Hz WUXGA, 8GB/128GB, Lenovo Tab Pen Included, Quad Speakers Dolby Atmos)',
    brand: 'Lenovo',
    model: 'ZADA0028IN',
    price: 14999,
    originalPrice: 24000,
    currency: '₹',
    rating: 4.6,
    reviewCount: 1950,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST STYLUS VALUE · 96% MATCH',
    matchScore: 96,
    isTopPick: true,
    keyHighlights: [
      'Includes active Lenovo Tab Pen in box for handwritten notes, sketching, and PDF markup',
      '11" 90Hz WUXGA (1920 x 1200) IPS Display with TÜV Low Blue Light Certification',
      '8GB RAM + 128GB Storage (microSD expandable up to 1TB)',
      'Quad stereo speakers tuned with Dolby Atmos',
    ],
    specs: {
      processor: 'MediaTek Helio G88 Octa-Core Processor',
      ram: '8GB LPDDR4X',
      storage: '128GB eMMC 5.1 (microSD expandable up to 1TB)',
      display: '11" WUXGA (1920 x 1200) IPS 90Hz, 400 nits, 72% NTSC, Pen Support',
      battery: '7040mAh Li-Polymer (up to 10 hours video playback)',
      batteryHours: '10.2 Hours video / note-taking runtime',
      weight: '465g (Sleek dual-tone metal body, 7.15mm slim)',
      thermals: 'Passive metallic heat dissipation',
      ports: ['USB Type-C 2.0', '3.5mm Headphone Jack', 'MicroSD card slot'],
      os: 'Android 13 (Upgradable to Android 14 & 15, security patches until 2028)',
      warranty: '1 Year Carry-in Warranty for Tablet',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 14999,
        originalPrice: 24000,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 15499,
        originalPrice: 24000,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 96,
      dimensionScores: {
        battery: 94,
        performance: 92,
        buildDisplay: 96,
        valueForMoney: 99,
      },
      strengths: [
        'Active stylus pen included inside box with zero extra accessory expense',
        'Smooth 90Hz 11-inch IPS panel is easy on the eyes for reading textbooks and PDFs',
        '8GB physical RAM handles split-screen multitasking with document notes effortlessly',
      ],
      tradeoffs: [
        'Helio G88 processor is optimized for note-taking and video rather than high-end 3D gaming',
      ],
      whySelected:
        'Complete student and note-taking tablet bundle with an active stylus and 8GB RAM included under ₹15,000.',
      strategicFit: 'Ideal for students, professionals, and readers wanting a digital notebook with stylus at lowest cost.',
    },
    priceHistory: [
      { date: 'Jun', price: 16999 },
      { date: 'Jul', price: 15499 },
      { date: 'Today', price: 14999 },
    ],
  },
  // --- SMARTWATCHES & WEARABLES ---
  {
    id: 'amazfit-t-rex-2-gps',
    category: 'smartwatches',
    title: 'Amazfit T-Rex 2 Rugged Smartwatch (Dual-band 5 Satellite GPS, 10 ATM Water Resistance, 24-Day Battery)',
    brand: 'Amazfit',
    model: 'W2014OV1N',
    price: 8499,
    originalPrice: 11999,
    currency: '₹',
    rating: 4.6,
    reviewCount: 5200,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST RUGGED GPS · 97% MATCH',
    matchScore: 97,
    isTopPick: true,
    keyHighlights: [
      'MIL-STD-810G military-grade certified for extreme outdoor durability',
      '5 Satellite dual-band GNSS positioning for precise trail tracking without phone',
      '24-Day typical battery runtime / 50 hours continuous GPS tracking mode',
      '10 ATM (100m) water resistance with real-time route import and navigation',
    ],
    specs: {
      processor: 'Dual-core Ultra-low-power CPU',
      ram: 'N/A',
      storage: 'Offline Route Storage',
      display: '1.39" HD AMOLED, 1000 nits Peak Brightness, Always-on Display',
      battery: '500mAh Lithium Polymer',
      batteryHours: '24 Days typical / 50 Hours continuous GPS mode',
      weight: '66.5g (with silicone strap)',
      thermals: 'Operational from -30°C to +70°C',
      ports: ['Magnetic Pogo Pin Charger'],
      os: 'Zepp OS (iOS & Android compatible)',
      warranty: '1 Year Brand Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 8499,
        originalPrice: 11999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Amazfit Store',
        logo: 'AMZFT',
        price: 8999,
        originalPrice: 11999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://in.amazfit.com',
      },
    ],
    agentPerspective: {
      overallMatch: 97,
      dimensionScores: {
        battery: 100,
        performance: 95,
        buildDisplay: 96,
        valueForMoney: 98,
      },
      strengths: [
        '50h continuous GPS tracking easily handles ultramarathons and multiday treks',
        'Military drop and cold weather proofing (-30°C certified)',
        'Bright 1000 nits AMOLED readable under harsh direct sunlight',
      ],
      tradeoffs: [
        '66.5g rugged chassis is thicker than slim casual fitness trackers',
        'Cannot reply to WhatsApp with voice dictation on iOS',
      ],
      whySelected:
        'Most rugged and accurate GPS tracking battery champion in the sub-₹10,000 bracket.',
      strategicFit: 'Perfect for runners, trail athletes, hikers, and fitness enthusiasts wanting uncompromised battery.',
    },
    priceHistory: [
      { date: 'Jun', price: 9999 },
      { date: 'Jul', price: 9199 },
      { date: 'Today', price: 8499 },
    ],
  },
  // --- SMARTPHONES (Under ₹15,000 Segment & Budget Champions) ---
  {
    id: 'samsung-galaxy-m15-5g',
    category: 'smartphones',
    title: 'Samsung Galaxy M15 5G (50MP Triple Camera, 6000mAh Monster Battery, 90Hz Super AMOLED, 6GB/128GB)',
    brand: 'Samsung',
    model: 'SM-M156B',
    price: 12999,
    originalPrice: 16999,
    currency: '₹',
    rating: 4.6,
    reviewCount: 9420,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST BATTERY & AMOLED UNDER ₹15K · 98% MATCH',
    matchScore: 98,
    isTopPick: true,
    keyHighlights: [
      'Segment-leading 6000mAh monster battery delivering over 2 days of real-world use on a single charge',
      '6.5-inch 90Hz Full HD+ Super AMOLED display with 800 nits Vision Booster for deep contrast',
      '50MP Triple Camera setup (50MP Primary + 5MP Ultra-Wide + 2MP Macro)',
      'Class-leading 4 Generations of Android OS Updates & 5 Years of Security Patches',
    ],
    specs: {
      processor: 'MediaTek Dimensity 6100+ 5G (6nm Octa-Core up to 2.2GHz)',
      ram: '6GB RAM (+6GB RAM Plus Virtual Expansion)',
      storage: '128GB Internal Storage (microSD expandable up to 1TB)',
      display: '6.5" FHD+ Super AMOLED 90Hz, 800 nits HBM, Infinity-U Display',
      battery: '6000mAh Monster Battery with 25W Fast Charging support',
      batteryHours: '22.5 Hours active screen-on runtime / 2 Days standard battery backup',
      weight: '217g',
      thermals: 'Multi-layer graphite cooling sheet',
      ports: ['USB Type-C 2.0', '3.5mm Headphone Jack', 'MicroSD Slot'],
      os: 'One UI 6.0 (Android 14) with 4 OS Upgrades Guaranteed',
      warranty: '1 Year Comprehensive Brand Warranty for Phone',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 12999,
        originalPrice: 16999,
        delivery: 'Tomorrow 10 AM (Prime Free Delivery)',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Samsung Official Store',
        logo: 'SMS',
        price: 13499,
        originalPrice: 16999,
        delivery: '2 Days Insured Delivery',
        inStock: true,
        url: 'https://samsung.com/in',
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 13199,
        originalPrice: 16999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 98,
      dimensionScores: {
        battery: 100,
        performance: 92,
        buildDisplay: 98,
        valueForMoney: 99,
      },
      strengths: [
        'Massive 6000mAh battery eliminates battery anxiety entirely for power users and commuters',
        'Vibrant Super AMOLED panel offers vastly superior colors and black levels compared to standard budget LCDs',
        '4-year software upgrade commitment is the longest in the sub-₹15,000 budget segment',
        'Dedicated 3.5mm headphone jack and expandable storage up to 1TB',
      ],
      tradeoffs: [
        '25W charging takes ~85 minutes for the full 6000mAh capacity (charger not in box)',
        'Waterdrop notch design is slightly older styling than punch-hole displays',
      ],
      whySelected:
        'The undisputed battery and display champion under ₹15,000, combining 6000mAh endurance, Super AMOLED clarity, and guaranteed 4-year Android support.',
      strategicFit: 'Best overall smartphone for budget buyers seeking maximum battery life, screen quality, and long-term software reliability under ₹15,000.',
    },
    priceHistory: [
      { date: 'May', price: 14499 },
      { date: 'Jun', price: 13999 },
      { date: 'Jul', price: 13499 },
      { date: 'Today', price: 12999 },
    ],
  },
  {
    id: 'motorola-g34-5g',
    category: 'smartphones',
    title: 'Motorola G34 5G (Snapdragon 695 5G, 50MP Quad Pixel Camera, 120Hz Display, Vegan Leather, 8GB/128GB)',
    brand: 'Motorola',
    model: 'PB040000IN',
    price: 11999,
    originalPrice: 14999,
    currency: '₹',
    rating: 4.6,
    reviewCount: 8120,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST CLEAN UI & PERFORMANCE · 96% MATCH',
    matchScore: 96,
    isTopPick: false,
    keyHighlights: [
      'Qualcomm Snapdragon 695 5G 6nm processor delivers fastest benchmark scores in sub-₹12k segment',
      '120Hz silky smooth refresh rate display with IP52 water-repellent design',
      'Pristine, ad-free Hello UI based on Android 14 with Moto Secure & Family Space',
      'Stereo Speakers with Dolby Atmos sound tuning and Hi-Res Audio certification',
    ],
    specs: {
      processor: 'Qualcomm Snapdragon 695 5G (6nm Octa-Core 2.2GHz)',
      ram: '8GB LPDDR4X RAM',
      storage: '128GB UFS 2.2 Storage (microSD expandable up to 1TB)',
      display: '6.5" HD+ IPS LCD 120Hz, 500 nits, Punch-hole cutout',
      battery: '5000mAh Battery with 20W TurboPower in-box charger',
      batteryHours: '16.5 Hours active screen-on runtime',
      weight: '179g (Premium Vegan Leather finish)',
      thermals: 'Smart Adaptive Thermal Management',
      ports: ['USB Type-C', '3.5mm Audio Jack', 'Stereo Speakers Dolby Atmos'],
      os: 'Clean Android 14 (Hello UI - Zero bloatware/adware)',
      warranty: '1 Year Official Motorola India Warranty',
    },
    merchants: [
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 11999,
        originalPrice: 14999,
        delivery: 'Tomorrow 2 PM',
        inStock: true,
        url: 'https://flipkart.com',
        isBestPrice: true,
      },
      {
        name: 'Motorola India',
        logo: 'MOTO',
        price: 12499,
        originalPrice: 14999,
        delivery: '2-3 Business Days',
        inStock: true,
        url: 'https://motorola.in',
      },
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 12299,
        originalPrice: 14999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
      },
    ],
    agentPerspective: {
      overallMatch: 96,
      dimensionScores: {
        battery: 93,
        performance: 97,
        buildDisplay: 94,
        valueForMoney: 98,
      },
      strengths: [
        'Snapdragon 695 delivers smooth app multitasking and lag-free gaming unmatched at ₹11,999',
        'Cleanest software experience with no bloatware, adware, or spam push notifications',
        'Dual stereo speakers with Dolby Atmos provide loud, immersive media playback',
        '179g lightweight chassis with vegan leather option feels great in hand',
      ],
      tradeoffs: [
        'Display resolution is 720p HD+ rather than 1080p FHD+ (compensated by high 120Hz refresh rate)',
        '20W charging takes ~70 mins for full recharge',
      ],
      whySelected:
        'Fastest Snapdragon 5G processor, 8GB RAM, and 100% bloat-free Android 14 experience priced well under ₹12,000.',
      strategicFit: 'Ideal for users prioritizing speed, clean software, and snappy 120Hz responsiveness on a tight sub-₹15k budget.',
    },
    priceHistory: [
      { date: 'Jun', price: 13999 },
      { date: 'Jul', price: 12999 },
      { date: 'Today', price: 11999 },
    ],
  },
  {
    id: 'iqoo-z9x-5g',
    category: 'smartphones',
    title: 'iQOO Z9x 5G (Snapdragon 6 Gen 1 4nm, 6000mAh Battery, 44W FlashCharge, 50MP AI Camera, 6GB/128GB)',
    brand: 'iQOO',
    model: 'I2219',
    price: 12999,
    originalPrice: 17999,
    currency: '₹',
    rating: 4.6,
    reviewCount: 6540,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST GAMING & FAST CHARGE · 95% MATCH',
    matchScore: 95,
    isTopPick: false,
    keyHighlights: [
      'Fastest 4nm Qualcomm Snapdragon 6 Gen 1 processor with AnTuTu score exceeding 560,000+',
      '6000mAh ultra-thin battery cell with rapid 44W FlashCharge in-box adapter',
      '6.72" 120Hz Full HD+ display with 1000 nits peak high brightness mode and TÜV eye care',
      'Dual Stereo Speakers with 300% audio booster mode and IP64 dust/water resistance',
    ],
    specs: {
      processor: 'Qualcomm Snapdragon 6 Gen 1 (4nm Octa-Core 2.2GHz)',
      ram: '6GB LPDDR4X RAM (+6GB Virtual Extended RAM)',
      storage: '128GB UFS 2.2 Storage (expandable up to 1TB)',
      display: '6.72" FHD+ (2408x1080) LCD 120Hz, 1000 nits Peak, 7-level adaptive refresh rate',
      battery: '6000mAh Battery with 44W FlashCharge in-box adapter',
      batteryHours: '21.0 Hours continuous active runtime',
      weight: '199g (Ultra-slim 7.99mm profile)',
      thermals: 'Liquid cooling graphite sheet architecture',
      ports: ['USB Type-C', '3.5mm Headphone Jack', 'Dual Stereo Speakers 300%'],
      os: 'Funtouch OS 14 based on Android 14 (2 OS Upgrades)',
      warranty: '1 Year Brand Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 12999,
        originalPrice: 17999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'iQOO Official Store',
        logo: 'IQOO',
        price: 13499,
        originalPrice: 17999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://iqoo.com/in',
      },
    ],
    agentPerspective: {
      overallMatch: 95,
      dimensionScores: {
        battery: 99,
        performance: 98,
        buildDisplay: 94,
        valueForMoney: 97,
      },
      strengths: [
        'Snapdragon 6 Gen 1 4nm processor provides top-tier gaming benchmarks and power efficiency',
        '44W FlashCharge tops up the large 6000mAh battery significantly faster than competition',
        'Bright 1000-nit 120Hz FHD+ screen and IP64 rating offer superior outdoor durability',
      ],
      tradeoffs: [
        'Funtouch OS has a few pre-installed brand apps (can be uninstalled in settings)',
        'Secondary camera is a basic 2MP depth sensor',
      ],
      whySelected:
        'Combines 4nm Snapdragon 6 Gen 1 performance, 6000mAh battery, and 44W in-box charging under ₹13,000.',
      strategicFit: 'Best recommendation for budget gamers and intensive users needing long battery life and fast charging.',
    },
    priceHistory: [
      { date: 'Jun', price: 14999 },
      { date: 'Jul', price: 13999 },
      { date: 'Today', price: 12999 },
    ],
  },
  {
    id: 'poco-m6-pro-5g',
    category: 'smartphones',
    title: 'POCO M6 Pro 5G (Snapdragon 4 Gen 2 4nm, 50MP AI Dual Camera, 6.79" 90Hz FHD+ Glass Back, 6GB/128GB)',
    brand: 'POCO',
    model: 'MZB0EP5IN',
    price: 10999,
    originalPrice: 15999,
    currency: '₹',
    rating: 4.5,
    reviewCount: 14200,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST BUDGET 5G UNDER ₹11K · 93% MATCH',
    matchScore: 93,
    isTopPick: false,
    keyHighlights: [
      'Premium Dual Glass Back design with Corning Gorilla Glass protection',
      '4nm Qualcomm Snapdragon 4 Gen 2 power-efficient 5G processor',
      'Large 6.79" FHD+ 90Hz punch-hole display with SGS Low Blue Light certificate',
      '5000mAh battery with 22.5W in-box fast charger',
    ],
    specs: {
      processor: 'Qualcomm Snapdragon 4 Gen 2 (4nm Octa-Core 2.2GHz)',
      ram: '6GB LPDDR4X RAM (+6GB Turbo RAM)',
      storage: '128GB UFS 2.2 (expandable up to 1TB)',
      display: '6.79" FHD+ (2460x1080) 90Hz IPS LCD, Gorilla Glass 3',
      battery: '5000mAh Battery with 18W Charging (22.5W charger in box)',
      batteryHours: '15.2 Hours active screen-on runtime',
      weight: '199g (Dual Glass Back Design)',
      thermals: 'Multi-layer graphite heat dissipation',
      ports: ['USB Type-C', '3.5mm Headphone Jack', 'IR Blaster'],
      os: 'Xiaomi HyperOS based on Android 14',
      warranty: '1 Year Brand Warranty for Phone',
    },
    merchants: [
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 10999,
        originalPrice: 15999,
        delivery: 'Tomorrow 2 PM',
        inStock: true,
        url: 'https://flipkart.com',
        isBestPrice: true,
      },
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 11499,
        originalPrice: 15999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
      },
    ],
    agentPerspective: {
      overallMatch: 93,
      dimensionScores: {
        battery: 92,
        performance: 94,
        buildDisplay: 93,
        valueForMoney: 98,
      },
      strengths: [
        'Only device with a premium dual glass back design in the sub-₹11,000 price point',
        'Efficient 4nm Snapdragon processor delivers reliable daily 5G performance',
        'Includes IR blaster for controlling TVs and AC appliances directly from phone',
      ],
      tradeoffs: [
        'Single bottom-firing mono speaker (no stereo audio)',
        '90Hz display instead of 120Hz',
      ],
      whySelected:
        'Brings true 4nm Snapdragon 5G, Full HD+ clarity, and premium glass construction at just ₹10,999.',
      strategicFit: 'Perfect for ultra-tight budget shoppers seeking a dependable 5G phone under ₹11,000.',
    },
    priceHistory: [
      { date: 'Jun', price: 12999 },
      { date: 'Jul', price: 11999 },
      { date: 'Today', price: 10999 },
    ],
  },
  // --- SMARTPHONES (₹15,000 - ₹25,000 Mid-Range Segment) ---
  {
    id: 'moto-g85-5g',
    category: 'smartphones',
    title: 'Motorola G85 5G (50MP Sony LYT-600 OIS Camera, 3D Curved 120Hz pOLED, 8GB/128GB)',
    brand: 'Motorola',
    model: 'PB0E0003IN',
    price: 17999,
    originalPrice: 20999,
    currency: '₹',
    rating: 4.7,
    reviewCount: 3250,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST DISPLAY & CLEAN UI · 95% MATCH',
    matchScore: 95,
    isTopPick: false,
    keyHighlights: [
      '50MP Sony LYTIA 600 Sensor with OIS + 8MP Autofocus Ultra-Wide & Macro lens',
      'Segment-first Endless Edge 3D Curved 120Hz 10-bit pOLED Display (Gorilla Glass 5)',
      'Clean Ad-Free Hello UI on Android 14 with Moto Secure',
      'Comfortable 173g lightweight vegan leather chassis',
    ],
    specs: {
      processor: 'Qualcomm Snapdragon 6s Gen 3 (6nm Octa-core 2.3GHz)',
      ram: '8GB LPDDR4X RAM',
      storage: '128GB UFS 2.2 Storage',
      display: '6.67" FHD+ 10-bit 3D Curved pOLED, 120Hz, 1600 nits, DCI-P3 100%, Gorilla Glass 5',
      battery: '5000mAh Battery with 33W TurboPower Charging',
      batteryHours: '15.8 Hours active screen-on runtime',
      weight: '173g (Ultra-slim 7.59mm Vegan Leather back)',
      thermals: 'Smart Adaptive Thermal Controller',
      ports: ['USB Type-C', 'Dual Stereo Speakers with Dolby Atmos & Smart PA', 'Hybrid Dual SIM'],
      os: 'Clean Android 14 (Hello UI) with guaranteed OS upgrade to Android 15 & 16',
      warranty: '1 Year Comprehensive Brand Warranty',
    },
    merchants: [
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 17999,
        originalPrice: 20999,
        delivery: 'Tomorrow by 2 PM',
        inStock: true,
        url: 'https://flipkart.com',
        isBestPrice: true,
      },
      {
        name: 'Motorola India Store',
        logo: 'MOTO',
        price: 18499,
        originalPrice: 20999,
        delivery: '2-3 Business Days',
        inStock: true,
        url: 'https://motorola.in',
      },
    ],
    agentPerspective: {
      overallMatch: 95,
      dimensionScores: {
        battery: 93,
        performance: 89,
        buildDisplay: 98,
        valueForMoney: 96,
      },
      strengths: [
        'Sony LYT-600 with OIS produces very sharp daytime landscape and portrait shots with natural color tones',
        'Premium 3D Curved 10-bit pOLED display looks and feels like a ₹40,000 flagship device',
        'Cleanest Android experience in segment with zero adware, bloatware, or spam notifications',
        'Ultralight 173g weight with vegan leather finish provides exceptional ergonomic grip',
      ],
      tradeoffs: [
        '33W charging is slower than the 67W speed of Realme Narzo 70 Pro (approx. 58 mins to 100%)',
        'Snapdragon 6s Gen 3 is built for stability and efficiency rather than heavy 3D gaming',
      ],
      whySelected:
        'Combines Sony LYT-600 OIS camera capability with the best curved pOLED display and pristine bloat-free software under ₹20,000.',
      strategicFit: 'Ideal for buyers wanting an elegant design, clean UI, and reliable OIS everyday photography.',
    },
    priceHistory: [
      { date: 'Jun', price: 18999 },
      { date: 'Jul', price: 18499 },
      { date: 'Today', price: 17999 },
    ],
  },
  {
    id: 'samsung-galaxy-m35-5g',
    category: 'smartphones',
    title: 'Samsung Galaxy M35 5G (50MP No Shake OIS Camera, 6000mAh Battery, 6GB/128GB)',
    brand: 'Samsung',
    model: 'SM-M356B',
    price: 16999,
    originalPrice: 24499,
    currency: '₹',
    rating: 4.6,
    reviewCount: 5200,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST BATTERY & SOFTWARE SUPPORT · 92% MATCH',
    matchScore: 92,
    isTopPick: false,
    keyHighlights: [
      '50MP OIS Camera with 4K UHD Video recording on front & rear sensors',
      'Mammoth 6000mAh Battery (up to 2 full days typical usage)',
      '120Hz Super AMOLED (1000 nits Vision Booster) + Gorilla Glass Victus+',
      '4 Generations of Android OS Updates + 5 Years Security Patches',
    ],
    specs: {
      processor: 'Samsung Exynos 1380 (5nm Octa-core up to 2.4GHz with Vapor Cooling Chamber)',
      ram: '6GB RAM (+6GB RAM Plus)',
      storage: '128GB UFS Storage (microSD expandable up to 1TB)',
      display: '6.6" FHD+ Super AMOLED 120Hz, 1000 nits HBM, Gorilla Glass Victus+',
      battery: '6000mAh Monster Battery with 25W Fast Charging support',
      batteryHours: '21.4 Hours active screen-on runtime',
      weight: '222g (Corning Gorilla Glass Victus+ front)',
      thermals: 'Integrated Vapor Chamber cooling',
      ports: ['USB Type-C', 'Stereo Speakers with Dolby Atmos', 'Knox Security Vault'],
      os: 'One UI 6.1 (Android 14) with 4 OS Updates commitment',
      warranty: '1 Year Brand Warranty for Phone',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 16999,
        originalPrice: 24499,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Samsung Official Store',
        logo: 'SMS',
        price: 17499,
        originalPrice: 24499,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://samsung.com/in',
      },
    ],
    agentPerspective: {
      overallMatch: 92,
      dimensionScores: {
        battery: 100,
        performance: 90,
        buildDisplay: 93,
        valueForMoney: 95,
      },
      strengths: [
        'Superb 4K video recording with OIS stabilization and Samsung color science tuning',
        'Industry-leading 6000mAh battery easily provides 2 days of real-world use between charges',
        'Class-leading software policy: 4 years of Android OS updates and 5 years security support',
        'Corning Gorilla Glass Victus+ provides best-in-class scratch and drop resistance',
      ],
      tradeoffs: [
        'Heavier in hand (222g) due to the massive 6000mAh battery cell',
        '25W charger is not included in the box (requires separate purchase)',
      ],
      whySelected:
        'Industry-best battery longevity (6000mAh) paired with solid 50MP OIS 4K camera and 4-year OS upgrade guarantee.',
      strategicFit: 'Perfect for users who need maximum battery backup, durable Gorilla Victus+ glass, and multi-year longevity.',
    },
    priceHistory: [
      { date: 'Jun', price: 19999 },
      { date: 'Jul', price: 17999 },
      { date: 'Today', price: 16999 },
    ],
  },
  {
    id: 'oneplus-nord-ce4-lite-5g',
    category: 'smartphones',
    title: 'OnePlus Nord CE4 Lite 5G (50MP Sony LYT-600 OIS, 80W SUPERVOOC, 8GB/128GB)',
    brand: 'OnePlus',
    model: 'CPH2619',
    price: 18999,
    originalPrice: 20999,
    currency: '₹',
    rating: 4.5,
    reviewCount: 2900,
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'FASTEST CHARGING & BRIGHT DISPLAY · 89% MATCH',
    matchScore: 89,
    isTopPick: false,
    keyHighlights: [
      '50MP Sony LYTIA 600 Camera with Optical Image Stabilization (OIS)',
      '80W SUPERVOOC Fast Charging + 5500mAh High-Capacity Battery',
      '120Hz AMOLED (2100 nits Peak Brightness, Aqua Touch Support)',
      'Reverse 5W Wired Charging to power earbuds on the go',
    ],
    specs: {
      processor: 'Qualcomm Snapdragon 695 5G (6nm Octa-Core)',
      ram: '8GB LPDDR4X RAM',
      storage: '128GB UFS 2.2 (expandable up to 2TB)',
      display: '6.67" FHD+ AMOLED 120Hz, 2100 nits Peak, Aqua Touch',
      battery: '5500mAh Battery with 80W SUPERVOOC in-box charger',
      batteryHours: '17.2 Hours active screen-on runtime',
      weight: '191g',
      thermals: 'Multi-layer Graphite sheet dissipation',
      ports: ['USB Type-C', '3.5mm Headphone Jack', 'Dual Stereo Speakers (300% Ultra Volume Mode)'],
      os: 'OxygenOS 14.0 based on Android 14',
      warranty: '1 Year OnePlus Manufacturer Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 18999,
        originalPrice: 20999,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'OnePlus Store',
        logo: '1P',
        price: 19499,
        originalPrice: 20999,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://oneplus.in',
      },
    ],
    agentPerspective: {
      overallMatch: 89,
      dimensionScores: {
        battery: 97,
        performance: 85,
        buildDisplay: 94,
        valueForMoney: 91,
      },
      strengths: [
        'Sony LYT-600 OIS camera captures crisp social-media-ready photos with fast shutter response',
        'Blazing 80W SUPERVOOC adapter in box charges the 5500mAh battery from 1 to 100% in ~42 mins',
        'Retains dedicated 3.5mm audio jack for wired audiophile headphones',
        '2100 nits AMOLED with Aqua Touch works smoothly even with wet fingertips in rain',
      ],
      tradeoffs: [
        'Snapdragon 695 SoC does not support 4K video capture (limited to 1080p 30fps)',
        'Secondary sensor is a basic 2MP depth assist without dedicated ultra-wide lens',
      ],
      whySelected: 'Offers rapid 80W charging, a very bright 2100 nits display, and 50MP Sony OIS camera under ₹19,000.',
      strategicFit: 'Great choice for OnePlus ecosystem enthusiasts who value fast charging and bright display.',
    },
    priceHistory: [
      { date: 'Jul', price: 19999 },
      { date: 'Aug', price: 19499 },
      { date: 'Today', price: 18999 },
    ],
  },

  // --- LAPTOPS ---
  {
    id: 'asus-zenbook-14x-oled-2024',
    category: 'laptops',
    title: 'ASUS ZenBook 14X OLED (Intel Core i5 13th Gen, 16GB, 1TB SSD)',
    brand: 'ASUS',
    model: 'UX3404VA-M9091WS',
    price: 78990,
    originalPrice: 98990,
    currency: '₹',
    rating: 4.8,
    reviewCount: 1420,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'AGENT TOP PICK · 98% MATCH',
    matchScore: 98,
    isTopPick: true,
    keyHighlights: [
      '14.5" 2.8K (2880x1800) 120Hz OLED 100% DCI-P3 Display',
      '11.5+ hrs battery endurance on continuous VS Code / local server tests',
      'Intel Core i5-13500H (12 Cores / 16 Threads) + 16GB LPDDR5 4800MHz',
      'Under ₹80k budget ceiling with ₹1,010 reserve headroom',
    ],
    specs: {
      processor: 'Intel Core i5-13500H (12 Cores, 16 Threads, up to 4.7 GHz)',
      ram: '16GB LPDDR5 4800MHz (Dual-channel)',
      storage: '1TB M.2 NVMe PCIe 4.0 SSD',
      display: '14.5" 2.8K (2880x1800) OLED 120Hz, 0.2ms, 550 nits HDR, 100% DCI-P3',
      battery: '70Wh Li-ion with 90W Type-C Fast Charging',
      batteryHours: '11.5 Hours real dev runtime',
      weight: '1.45 kg (Ultra-portable CNC chassis)',
      thermals: 'IceBlade Dual-fan cooling with 3 heat pipes',
      ports: ['2x Thunderbolt 4 Type-C', '1x USB 3.2 Gen 2 Type-A', '1x HDMI 2.1 TMDS', '1x 3.5mm Audio combo'],
      os: 'Windows 11 Home + MS Office 2021 pre-installed',
      warranty: '1 Year Onsite International + 1 Year Accidental Damage',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 78990,
        originalPrice: 98990,
        delivery: 'Tomorrow by 11 AM (Prime Free Delivery)',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 79490,
        originalPrice: 98990,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
      {
        name: 'ASUS Official Store',
        logo: 'ASUS',
        price: 81990,
        originalPrice: 98990,
        delivery: '3-4 Business Days',
        inStock: true,
        url: 'https://asus.com/in',
      },
    ],
    agentPerspective: {
      overallMatch: 98,
      dimensionScores: {
        battery: 96,
        performance: 97,
        buildDisplay: 99,
        valueForMoney: 94,
      },
      strengths: [
        'Class-leading 2.8K OLED display reduces eye fatigue during 8+ hour coding sessions',
        '12-Core H-series CPU compiles large TypeScript / Rust projects 38% faster than U-series equivalents',
        '70Wh battery paired with efficient scheduler delivers genuine 11.5h real-world dev battery life',
        'Dual Thunderbolt 4 ports allow seamless dual 4K external monitor docking and 90W PD charging',
      ],
      tradeoffs: [
        'Memory is soldered LPDDR5 (16GB max, non-upgradable to 32GB post-purchase)',
        'Glossy OLED screen has minor reflections in direct outdoor sunlight environments',
      ],
      whySelected:
        'Precisely fulfills the ₹80,000 ceiling constraint with 16GB dual-channel memory, >11h battery benchmark, and the highest display score in its price tier.',
      strategicFit: 'Optimal for full-stack, frontend, and mobile developers who prioritize display sharpness and all-day battery without charger anxiety.',
    },
    priceHistory: [
      { date: 'May', price: 84990 },
      { date: 'Jun', price: 82990 },
      { date: 'Jul', price: 81490 },
      { date: 'Aug 01', price: 79990 },
      { date: 'Aug 15', price: 78990 },
      { date: 'Today', price: 78990 },
    ],
  },
  {
    id: 'lenovo-ideapad-pro-5-gen9',
    category: 'laptops',
    title: 'Lenovo IdeaPad Pro 5 Gen 9 (AMD Ryzen 7 8845HS, 16GB, 1TB SSD)',
    brand: 'Lenovo',
    model: '14AHP9-83D3000AIN',
    price: 76490,
    originalPrice: 92990,
    currency: '₹',
    rating: 4.7,
    reviewCount: 980,
    image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST MULTI-THREAD BENCHMARK · 94% MATCH',
    matchScore: 94,
    isTopPick: false,
    keyHighlights: [
      'AMD Ryzen 7 8845HS (8 Cores / 16 Threads, Zen 4 4nm, Radeon 780M)',
      '12+ hours energy-efficient dev runtime with 84Wh extended capacity battery',
      '14" 2.8K 120Hz IPS Anti-Glare (400 nits, 100% sRGB)',
      '₹3,510 under maximum ₹80,000 budget constraint',
    ],
    specs: {
      processor: 'AMD Ryzen 7 8845HS (8 Cores, 16 Threads, 3.8GHz to 5.1GHz, Zen 4)',
      ram: '16GB LPDDR5X 6400MHz',
      storage: '1TB M.2 PCIe 4.0 SSD (Dual M.2 slot upgradable)',
      display: '14" 2.8K (2880x1800) IPS, 120Hz, Anti-Glare Matte, 400 nits, 100% sRGB',
      battery: '84Wh Extended Polymer with 100W USB-C Rapid Charge Pro',
      batteryHours: '12.2 Hours real dev runtime',
      weight: '1.46 kg (All-Metal Arctic Grey)',
      thermals: 'Lenovo ColdFront Vapor chamber + Dual high-airflow fans',
      ports: ['1x USB4 40Gbps Type-C', '1x USB 3.2 Gen 2 Type-C (PD/DP)', '2x USB 3.2 Gen 1 Type-A', '1x HDMI 2.1', '1x SD Card reader'],
      os: 'Windows 11 Home',
      warranty: '1 Year Legion Ultimate Support + 1 Year ADP included',
    },
    merchants: [
      {
        name: 'Lenovo Official Store',
        logo: 'LNV',
        price: 76490,
        originalPrice: 92990,
        delivery: 'Ships within 24 Hours',
        inStock: true,
        url: 'https://lenovo.com/in',
        isBestPrice: true,
      },
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 77990,
        originalPrice: 92990,
        delivery: 'Tomorrow 2 PM',
        inStock: true,
        url: 'https://amazon.in',
      },
      {
        name: 'Croma Retail',
        logo: 'CRM',
        price: 78490,
        originalPrice: 92990,
        delivery: 'Store Pickup Available Today',
        inStock: true,
        url: 'https://croma.com',
      },
    ],
    agentPerspective: {
      overallMatch: 94,
      dimensionScores: {
        battery: 98,
        performance: 98,
        buildDisplay: 88,
        valueForMoney: 95,
      },
      strengths: [
        'Massive 84Wh battery provides the highest verified runtime (12.2h) in the entire sub-80k bracket',
        'Ryzen 7 8845HS offers stellar multi-core Docker container execution and cool thermals',
        'Matte anti-glare display ideal for office ambient glare resistance',
        'Secondary M.2 slot enables future storage expansion up to 4TB',
      ],
      tradeoffs: [
        'IPS display has standard contrast ratio (1500:1) compared to OLED deep blacks',
        '100W charger is slightly larger than compact gallium nitride adapters',
      ],
      whySelected:
        'Maximum sustained multi-core benchmark efficiency with unmatched battery endurance (84Wh) and dual M.2 expandable architecture.',
      strategicFit: 'Best for backend engineers, Docker heavy users, and microservice developers working away from wall plugs.',
    },
    priceHistory: [
      { date: 'May', price: 81990 },
      { date: 'Jun', price: 79990 },
      { date: 'Jul', price: 77990 },
      { date: 'Aug 01', price: 76990 },
      { date: 'Aug 15', price: 76490 },
      { date: 'Today', price: 76490 },
    ],
  },
  {
    id: 'apple-macbook-air-m2-16gb',
    category: 'laptops',
    title: 'Apple MacBook Air 13.6" M2 (16GB Unified Memory, 256GB SSD)',
    brand: 'Apple',
    model: 'MC8K4HN/A (Space Grey)',
    price: 79990,
    originalPrice: 99900,
    currency: '₹',
    rating: 4.9,
    reviewCount: 3840,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'BEST BATTERY EFFICIENCY · 91% MATCH',
    matchScore: 91,
    isTopPick: false,
    keyHighlights: [
      'Apple Silicon M2 (8-Core CPU / 8-Core GPU / 16-Core Neural Engine)',
      '15+ hrs battery endurance (Fanless, silent operation under 100% load)',
      '13.6" Liquid Retina display (500 nits, P3 Wide Color, True Tone)',
      'Bank offer brings net price to ₹79,990 (Strictly on-budget with HDFC/ICICI card)',
    ],
    specs: {
      processor: 'Apple M2 (8-core CPU with 4 performance cores and 4 efficiency cores)',
      ram: '16GB Unified Memory (100GB/s bandwidth)',
      storage: '256GB High-Speed NVMe SSD',
      display: '13.6" (2560x1664) Liquid Retina, LED-backlit with IPS, 500 nits, P3 Wide Color',
      battery: '52.6Wh Lithium-polymer with MagSafe 3 and 30W USB-C Adapter',
      batteryHours: '15.4 Hours real dev runtime',
      weight: '1.24 kg (Fanless whisper-quiet unibody aluminum)',
      thermals: 'Fanless zero-decibel silent thermal architecture',
      ports: ['MagSafe 3 charging port', '2x Thunderbolt / USB 4 ports', '3.5 mm headphone jack with high-impedance support'],
      os: 'macOS Sonoma / Sequoia',
      warranty: '1 Year Apple Limited Warranty + 90 days complimentary tech support',
    },
    merchants: [
      {
        name: 'Amazon India (Card Offer)',
        logo: 'AMZ',
        price: 79990,
        originalPrice: 99900,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Apple India Online',
        logo: 'APL',
        price: 84900,
        originalPrice: 99900,
        delivery: 'Free Express Shipping',
        inStock: true,
        url: 'https://apple.com/in',
      },
      {
        name: 'Reliance Digital',
        logo: 'RLD',
        price: 81990,
        originalPrice: 99900,
        delivery: 'Same Day Delivery in Metro',
        inStock: true,
        url: 'https://reliancedigital.in',
      },
    ],
    agentPerspective: {
      overallMatch: 91,
      dimensionScores: {
        battery: 100,
        performance: 93,
        buildDisplay: 96,
        valueForMoney: 82,
      },
      strengths: [
        'Unrivaled 15.4-hour real battery life allows working outdoors/cafes without carrying a charger',
        '100% silent fanless design with zero thermal throttling on standard developer tooling',
        'Exceptional UNIX terminal ecosystem, homebrew package manager, and native iOS simulator support',
        '1.24kg featherweight chassis with industry-best trackpad and keyboard tactility',
      ],
      tradeoffs: [
        'Base 256GB SSD storage requires external NVMe drive for very large Docker volumes',
        'Native dual external monitor support requires DisplayLink adapter',
      ],
      whySelected:
        'Unmatched battery life efficiency benchmark (15.4h) and premium build quality; meets budget when paired with instant bank discount.',
      strategicFit: 'Ideal for iOS, React Native, macOS developers and engineers wanting maximum battery longevity and zero noise.',
    },
    priceHistory: [
      { date: 'May', price: 89900 },
      { date: 'Jun', price: 86900 },
      { date: 'Jul', price: 84900 },
      { date: 'Aug 01', price: 82990 },
      { date: 'Aug 15', price: 81990 },
      { date: 'Today', price: 79990 },
    ],
  },
  {
    id: 'acer-swift-go-14-oled',
    category: 'laptops',
    title: 'Acer Swift Go 14 OLED (Intel Core Ultra 5 125H, 16GB LPDDR5X, 512GB SSD)',
    brand: 'Acer',
    model: 'SFG14-72-53BP',
    price: 69990,
    originalPrice: 84990,
    currency: '₹',
    rating: 4.6,
    reviewCount: 650,
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=800&auto=format&fit=crop&q=80',
    ],
    badge: 'VALUE CHAMPION · 90% MATCH',
    matchScore: 90,
    isTopPick: false,
    keyHighlights: [
      'Intel Core Ultra 5 125H Meteor Lake with Dedicated NPU AI Engine',
      '14" 2.8K 90Hz OLED Display (100% DCI-P3, 500 nits)',
      '16GB LPDDR5X 7467MHz + 512GB PCIe Gen4 NVMe SSD',
      '₹10,010 reserve headroom under ₹80k budget limit',
    ],
    specs: {
      processor: 'Intel Core Ultra 5 125H (14 Cores, 18 Threads, Intel Arc Graphics, AI Boost NPU)',
      ram: '16GB LPDDR5X 7467MHz (Ultra High Speed)',
      storage: '512GB PCIe Gen4 NVMe SSD (Upgradable)',
      display: '14" 2.8K (2880x1800) OLED 90Hz, 100% DCI-P3, 500 nits VESA True Black 500',
      battery: '65Wh Li-ion with 100W USB-C PD Fast Charging',
      batteryHours: '10.8 Hours real dev runtime',
      weight: '1.32 kg (Anodized Aluminum)',
      thermals: 'TwinAir Dual Copper heat pipes cooling',
      ports: ['2x Thunderbolt 4 Type-C', '2x USB 3.2 Gen 1 Type-A', '1x HDMI 2.1', '1x MicroSD slot'],
      os: 'Windows 11 Home',
      warranty: '1 Year International Travelers Warranty',
    },
    merchants: [
      {
        name: 'Amazon India',
        logo: 'AMZ',
        price: 69990,
        originalPrice: 84990,
        delivery: 'Tomorrow 10 AM',
        inStock: true,
        url: 'https://amazon.in',
        isBestPrice: true,
      },
      {
        name: 'Flipkart',
        logo: 'FLK',
        price: 71990,
        originalPrice: 84990,
        delivery: '2 Days Delivery',
        inStock: true,
        url: 'https://flipkart.com',
      },
    ],
    agentPerspective: {
      overallMatch: 90,
      dimensionScores: {
        battery: 91,
        performance: 92,
        buildDisplay: 94,
        valueForMoney: 98,
      },
      strengths: [
        'Outstanding ₹69,990 pricing leaves ₹10,000+ budget headroom for developer accessories',
        'New Meteor Lake Core Ultra 5 with integrated Arc Graphics runs graphics workloads well',
        'Bright 2.8K OLED with 100% DCI-P3 color gamut at an unbeatable price point',
      ],
      tradeoffs: [
        '512GB base storage may need SSD upgrade for multi-OS dual-boot configurations',
        'Trackpad surface is plastic rather than etched glass',
      ],
      whySelected: 'Maximum value-for-money score (98) while passing all 16GB RAM and ₹80k budget filters comfortably.',
      strategicFit: 'Great for price-sensitive engineers and students wanting modern AI acceleration and OLED at lowest cost.',
    },
    priceHistory: [
      { date: 'May', price: 74990 },
      { date: 'Jun', price: 72990 },
      { date: 'Jul', price: 71490 },
      { date: 'Today', price: 69990 },
    ],
  },
];

/**
 * Executes dynamic constraint filtering on the retrieved catalog based on structured intent.
 */
export function filterProductsByConstraints(intent: StructuredIntent): {
  matchedProducts: ProductItem[];
  appliedFilters: string[];
  discardedCount: number;
} {
  const appliedFilters: string[] = [];
  let filtered = [...REAL_PRODUCT_REPOSITORY];
  const initialCount = filtered.length;

  // 1. Budget Constraint Filtering
  if (intent.budgetLimit && intent.budgetLimit > 0) {
    appliedFilters.push(`Price ≤ ₹${intent.budgetLimit.toLocaleString()}`);
    filtered = filtered.filter((p) => {
      // Deterministic filter strictly enforces product.price <= budgetLimit for explicit budget constraints
      return p.price <= intent.budgetLimit!;
    });
  }

  // 2. RAM Constraint Filtering
  const ramConstraint = intent.mustHaveSpecs.find((s) => s.attribute === 'ramGB');
  if (ramConstraint) {
    const requiredRam = Number(ramConstraint.value) || 16;
    appliedFilters.push(`RAM ≥ ${requiredRam}GB`);
    filtered = filtered.filter((p) => {
      const ramText = p.specs.ram.toLowerCase();
      const ramMatch = ramText.match(/(\d+)\s*gb/i);
      const ramVal = ramMatch ? parseInt(ramMatch[1], 10) : 16;
      return ramVal >= requiredRam;
    });
  }

  // 3. Category match
  if (intent.category && intent.category !== 'unknown') {
    appliedFilters.push(`Category: ${intent.category}`);
    const rawCat = intent.category.toLowerCase().trim();
    let normalizedCat = rawCat;

    if (rawCat.includes('phone') || rawCat.includes('mobile')) {
      normalizedCat = 'smartphones';
    } else if (rawCat.includes('laptop') || rawCat.includes('macbook') || rawCat.includes('notebook')) {
      normalizedCat = 'laptops';
    } else if (rawCat.includes('headphone') || rawCat.includes('earphone') || rawCat.includes('earbud') || rawCat.includes('audio') || rawCat.includes('tws')) {
      normalizedCat = 'headphones';
    } else if (rawCat.includes('monitor') || rawCat.includes('display') || rawCat.includes('screen')) {
      normalizedCat = 'monitors';
    } else if (rawCat.includes('camera') || rawCat.includes('dslr') || rawCat.includes('mirrorless')) {
      normalizedCat = 'cameras';
    } else if (rawCat.includes('tablet') || rawCat.includes('ipad')) {
      normalizedCat = 'tablets';
    } else if (rawCat.includes('watch') || rawCat.includes('wearable')) {
      normalizedCat = 'smartwatches';
    }

    filtered = filtered.filter((p) => {
      const pCat = (p.category || '').toLowerCase();
      if (normalizedCat === 'headphones') {
        return pCat === 'headphones' || pCat === 'audio';
      }
      return pCat === normalizedCat;
    });
  }

  // 4. Compute dynamic matchScore based on intent priority weights
  filtered = filtered.map((p) => {
    let score = p.matchScore;
    const scores = p.agentPerspective.dimensionScores;

    // Recalculate match score dynamically based on intent priorities
    if (intent.priorities && intent.priorities.length > 0) {
      let weightedSum = 0;
      let weightTotal = 0;

      for (const pri of intent.priorities) {
        const pName = pri.name.toLowerCase();
        let dimScore = 90;

        if (pName.includes('battery') || pName.includes('endurance') || pName.includes('runtime')) {
          dimScore = scores.battery;
        } else if (pName.includes('camera') || pName.includes('sensor') || pName.includes('photo') || pName.includes('autofocus') || pName.includes('video')) {
          dimScore = Math.max(scores.performance, scores.buildDisplay); // Camera / Imaging fidelity
        } else if (pName.includes('anc') || pName.includes('noise') || pName.includes('isolation') || pName.includes('sound') || pName.includes('audio')) {
          dimScore = scores.performance; // Acoustic & Noise engineering
        } else if (pName.includes('gps') || pName.includes('tracking') || pName.includes('health') || pName.includes('sensor')) {
          dimScore = scores.performance; // Sensor tracking
        } else if (pName.includes('stylus') || pName.includes('pen') || pName.includes('drawing')) {
          dimScore = scores.buildDisplay; // Digitizer / stylus fidelity
        } else if (pName.includes('perform') || pName.includes('cpu') || pName.includes('ram') || pName.includes('speed') || pName.includes('refresh')) {
          dimScore = scores.performance;
        } else if (pName.includes('display') || pName.includes('build') || pName.includes('screen') || pName.includes('clarity') || pName.includes('ergonomic')) {
          dimScore = scores.buildDisplay;
        } else if (pName.includes('value') || pName.includes('price') || pName.includes('budget')) {
          dimScore = scores.valueForMoney;
        }

        weightedSum += dimScore * pri.weight;
        weightTotal += pri.weight;
      }

      if (weightTotal > 0) {
        score = Math.round(weightedSum / weightTotal);
      }
    }

    return {
      ...p,
      matchScore: Math.min(99, Math.max(70, score)),
    };
  });

  // Sort by calculated matchScore descending
  filtered.sort((a, b) => b.matchScore - a.matchScore);

  // Mark top pick
  if (filtered.length > 0) {
    filtered = filtered.map((p, idx) => ({
      ...p,
      isTopPick: idx === 0,
      badge: idx === 0 ? `AGENT TOP PICK · ${p.matchScore}% MATCH` : p.badge,
    }));
  }

  return {
    matchedProducts: filtered,
    appliedFilters,
    discardedCount: Math.max(0, initialCount - filtered.length),
  };
}
