// Food commodities database with physical, chemical, and respiration characteristics
export const FOOD_COMMODITIES = [
  {
    id: 'cherry_tomato',
    name: 'Cherry Tomatoes',
    category: 'Fresh Fruits & Vegetables',
    defaultForm: 'fresh',
    isFreshProduce: true,
    image: null,
    typicalMoisture: 94.2,
    waterActivity: 0.99,
    fatContent: 0.2,
    pH: 4.4,
    vulnerabilities: [
      'High respiration rate leading to condensation and rotting',
      'Susceptible to anaerobic fermentation if O2 < 2%',
      'Ethylene sensitive (accelerates softening and decay)',
      'Water loss leading to shriveling and weight loss'
    ],
    respirationData: {
      respirationRate_4C: 18.5, // mg CO2 / kg·h
      respirationRate_20C: 48.0,
      respirationClass: 'Moderate to High',
      respiratoryQuotient: 1.05,
      o2LowerLimit: 2.5, // %
      co2UpperLimit: 5.0, // %
      optimalGasMix: { o2: '3 - 5%', co2: '3 - 5%', n2: '90 - 94%' },
      antiFogRequired: true,
      microPerforationNeed: 'Recommended to balance O2/CO2 transmission and prevent anaerobiosis'
    },
    defaultStorage: {
      type: 'chilled',
      temperatureC: 8,
      relativeHumidity: 90,
      targetShelfLifeDays: 16,
      transportCondition: 'cold_chain'
    },
    baselinePackaging: 'Plastic clamshell with large punch holes (7-8 days shelf life)'
  },
  {
    id: 'alphonso_mango',
    name: 'Alphonso Mango',
    category: 'Fresh Fruits & Vegetables',
    defaultForm: 'fresh',
    isFreshProduce: true,
    image: null,
    typicalMoisture: 82.5,
    waterActivity: 0.98,
    fatContent: 0.4,
    pH: 4.2,
    vulnerabilities: [
      'Climacteric fruit with sharp ethylene and respiration surge during ripening',
      'Chilling injury if stored below 10°C (causes flesh discoloration)',
      'Anthracnose fungal growth at high humidity without ventilation',
      'Sap burn and mechanical pressure bruising during export transit'
    ],
    respirationData: {
      respirationRate_4C: 22.0,
      respirationRate_20C: 95.0,
      respirationClass: 'High to Very High',
      respiratoryQuotient: 1.1,
      o2LowerLimit: 3.0,
      co2UpperLimit: 8.0,
      optimalGasMix: { o2: '4 - 6%', co2: '5 - 7%', n2: '87 - 91%' },
      antiFogRequired: true,
      microPerforationNeed: 'Laser-perforated breathable film required for export sea freight'
    },
    defaultStorage: {
      type: 'chilled',
      temperatureC: 12,
      relativeHumidity: 88,
      targetShelfLifeDays: 24,
      transportCondition: 'export_shipping'
    },
    baselinePackaging: 'CFB Corrugated box with paper shredding (10-12 days)'
  },
  {
    id: 'sweet_potato',
    name: 'Fresh Sweet Potato',
    aliases: ['sweetpotato', 'sweet potato', 'shakarkand', 'tuber', 'ipomoea batatas', 'ratallu'],
    category: 'Fresh Fruits & Vegetables',
    defaultForm: 'fresh',
    isFreshProduce: true,
    image: null,
    typicalMoisture: 77.2,
    waterActivity: 0.98,
    fatContent: 0.15,
    pH: 5.9,
    vulnerabilities: [
      'Skin abrasion and surface wounding triggers fungal black rot (Ceratocystis fimbriata) and rhizopus soft rot',
      'Extreme chilling injury when stored below 12°C: causes internal breakdown, hard-core defect, and discoloration',
      'High transpiration rate leads to rapid weight loss, root shrinkage, and pithiness in unhumidified air',
      'Anaerobic conditions (< 2% O2) trigger alcohol fermentation, off-odors, and internal tissue necrosis'
    ],
    respirationData: {
      respirationRate_4C: 12.0, // Stored safely at 13-15°C: ~18-24 mg CO2/kg·h
      respirationRate_20C: 38.0,
      respirationClass: 'Moderate',
      respiratoryQuotient: 1.0,
      o2LowerLimit: 3.0,
      co2UpperLimit: 7.0,
      optimalGasMix: { o2: '3 - 5%', co2: '4 - 7%', n2: '88 - 93%' },
      antiFogRequired: true,
      microPerforationNeed: 'Precision breathable perforated liner or anti-fog vented packaging to prevent moisture condensation'
    },
    defaultStorage: {
      type: 'ambient',
      temperatureC: 15,
      relativeHumidity: 85,
      targetShelfLifeDays: 50,
      transportCondition: 'local_ambient'
    },
    baselinePackaging: 'Open gunny bag / jute sack (15-20 days, high shrinkage & sprouting)'
  },
  {
    id: 'chakali_murukku',
    name: 'Crispy Spiced Chakali (Murukku)',
    aliases: ['chakali', 'chakli', 'murukku', 'fried chakali', 'bhajani chakali'],
    category: 'Processed & Snacks',
    defaultForm: 'processed',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 2.2,
    waterActivity: 0.24,
    fatContent: 28.5,
    pH: 6.2,
    vulnerabilities: [
      'High fried lipid content (~28.5%) subject to rapid oxidative rancidity and off-flavor upon oxygen contact',
      'Extreme crispness loss and sogginess if moisture content exceeds critical threshold of 3.8% (aw > 0.35)',
      'Fragile spiral ring geometry highly prone to crushing and mechanical breakage during transport',
      'Light transmission accelerates photo-oxidation and rancid taste profile'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 25,
      relativeHumidity: 65,
      targetShelfLifeDays: 120,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Single layer unprinted polythene / plain PP pouch (25-30 days, soggy and rancid)'
  },
  {
    id: 'roasted_cashews',
    name: 'Roasted Spiced Cashews',
    aliases: ['cashews', 'roasted cashews', 'kaju'],
    category: 'Processed & Snacks',
    defaultForm: 'processed',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 2.8,
    waterActivity: 0.30,
    fatContent: 46.5,
    pH: 6.2,
    vulnerabilities: [
      'High unsaturated fat content subject to oxidative rancidity and off-flavor',
      'Extreme crispness loss and sogginess if moisture increases beyond 4.5%',
      'Spice spice-dust migration and oil seepage causing seal contamination',
      'Light-induced photo-oxidation degrading aroma'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 25,
      relativeHumidity: 65,
      targetShelfLifeDays: 180,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Single layer LDPE pouch (45 days, rancidity detected)'
  },
  {
    id: 'milk_powder',
    name: 'Whole Milk Powder',
    category: 'Powders & Granules',
    defaultForm: 'powder_granules',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 3.2,
    waterActivity: 0.22,
    fatContent: 26.5,
    pH: 6.6,
    vulnerabilities: [
      'Very hygroscopic: caking and lump formation above critical moisture (5.0%)',
      'High butterfat content susceptible to auto-oxidation producing stale grassy notes',
      'Non-enzymatic browning (Maillard reaction) accelerated by temperature & humidity',
      'Volatile aroma loss over extended distribution'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 24,
      relativeHumidity: 60,
      targetShelfLifeDays: 365,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Laminated paper bag with thin PE liner (120 days)'
  },
  {
    id: 'turmeric_powder',
    name: 'Organic Turmeric Powder (Curcumin 4.5%)',
    category: 'Powders & Granules',
    defaultForm: 'powder_granules',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 8.5,
    waterActivity: 0.45,
    fatContent: 5.1,
    pH: 6.1,
    vulnerabilities: [
      'Curcumin photodegradation: turns pale and loses medicinal potency under light',
      'Moisture gain causes hardening, microbiological proliferation, and lump formation',
      'Aroma loss from essential oils (turmerone, zingiberene)',
      'Fine powder dusting can weaken conventional heat seals'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 25,
      relativeHumidity: 65,
      targetShelfLifeDays: 365,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Transparent printed PP pouch (90 days, photo-bleaching)'
  },
  {
    id: 'fresh_paneer',
    name: 'Fresh Paneer in Brine / Chilled Block',
    category: 'Dairy & Liquids',
    defaultForm: 'ready_to_eat',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 55.0,
    waterActivity: 0.97,
    fatContent: 22.0,
    pH: 5.8,
    vulnerabilities: [
      'Very high water activity fostering lactic acid bacteria and yeast/mold growth',
      'Susceptible to surface slime, yellowing, and souring within 3 days at ambient',
      'Fat oxidation leading to tallowy/bitter off-tastes',
      'Water syneresis (whey expulsion) damaging texture'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'chilled',
      temperatureC: 4,
      relativeHumidity: 85,
      targetShelfLifeDays: 28,
      transportCondition: 'cold_chain'
    },
    baselinePackaging: 'Twist-tied polythene bag (4 days shelf life)'
  },
  {
    id: 'potato_chips',
    name: 'Artisan Kettle Potato Chips',
    category: 'Processed & Snacks',
    defaultForm: 'processed',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 1.5,
    waterActivity: 0.18,
    fatContent: 33.0,
    pH: 6.3,
    vulnerabilities: [
      'Critical water activity threshold: loses crispness at aw > 0.35 (moisture > 3.0%)',
      'Deep frying oil (sunflower/palmolein) oxidizes quickly if O2 is present',
      'Fragile chip structure requires protective gas cushioning (pillow pouch)',
      'Light transmission triggers lipid photolysis'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 25,
      relativeHumidity: 70,
      targetShelfLifeDays: 120,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Standard 2-layer BOPP pouch without gas flush (45 days)'
  },
  {
    id: 'fresh_cut_salad',
    name: 'Fresh-Cut Mixed Green Salad',
    category: 'Fresh Fruits & Vegetables',
    defaultForm: 'cut_minimally_processed',
    isFreshProduce: true,
    image: null,
    typicalMoisture: 95.0,
    waterActivity: 0.99,
    fatContent: 0.1,
    pH: 6.0,
    vulnerabilities: [
      'Wounding stress triggers sudden spike in respiration rate (3x intact leaves)',
      'Enzymatic browning at cut edges mediated by polyphenol oxidase (PPO)',
      'High moisture condensation causing bacterial soft rot (Pseudomonas)',
      'Anaerobic fermentation producing off-flavors if O2 drops below 1.5%'
    ],
    respirationData: {
      respirationRate_4C: 42.0,
      respirationRate_20C: 140.0,
      respirationClass: 'Extremely High',
      respiratoryQuotient: 1.0,
      o2LowerLimit: 1.8,
      co2UpperLimit: 10.0,
      optimalGasMix: { o2: '2 - 4%', co2: '6 - 8%', n2: '88 - 92%' },
      antiFogRequired: true,
      microPerforationNeed: 'Precision laser-perforated breathable film essential'
    },
    defaultStorage: {
      type: 'chilled',
      temperatureC: 4,
      relativeHumidity: 95,
      targetShelfLifeDays: 10,
      transportCondition: 'cold_chain'
    },
    baselinePackaging: 'Perforated LDPE bag (3-4 days)'
  },
  {
    id: 'mustard_oil',
    name: 'Cold-Pressed Mustard Oil',
    category: 'Dairy & Liquids',
    defaultForm: 'liquid',
    isFreshProduce: false,
    image: null,
    typicalMoisture: 0.1,
    waterActivity: 0.05,
    fatContent: 99.8,
    pH: 6.5,
    vulnerabilities: [
      'UV & visible light catalyzes singlet oxygen reaction causing rancidity',
      'Pungent aroma (allyl isothiocyanate) loss over time through permeable plastics',
      'Oil migration and environmental stress cracking (ESCR) in low-grade plastics',
      'Trace moisture ingress can catalyze hydrolytic rancidity'
    ],
    respirationData: null,
    defaultStorage: {
      type: 'ambient',
      temperatureC: 26,
      relativeHumidity: 60,
      targetShelfLifeDays: 270,
      transportCondition: 'long_haul_ambient'
    },
    baselinePackaging: 'Clear PET bottle without UV absorbers (120 days)'
  }
];

export const COMMODITY_CATEGORIES = [
  'All Commodities',
  'Fresh Fruits & Vegetables',
  'Processed & Snacks',
  'Powders & Granules',
  'Dairy & Liquids',
  'Ready-to-Eat'
];

export const PRODUCT_FORMS = [
  { id: 'fresh', label: 'Fresh (Whole produce)', desc: 'Living tissue with ongoing respiration and moisture exchange' },
  { id: 'cut_minimally_processed', label: 'Cut / Minimally Processed', desc: 'Pre-cut, peeled or diced with wound respiration and browning risk' },
  { id: 'processed', label: 'Processed / Cooked / Baked', desc: 'Thermally treated, roasted, fried or extruded foods' },
  { id: 'powder_granules', label: 'Powder / Granules', desc: 'Hygroscopic ground foods sensitive to moisture caking and oxidation' },
  { id: 'liquid', label: 'Liquid / Viscous / Puree', desc: 'Beverages, oils, pastes and syrups requiring hermetic seal and barrier' },
  { id: 'ready_to_eat', label: 'Ready-to-Eat / Chilled Meal', desc: 'Prepared fresh meals requiring strict microbial & syneresis control' }
];

export const STORAGE_TYPES = [
  { id: 'ambient', label: 'Ambient Storage (18°C - 32°C)', desc: 'Standard warehouse, retail shelf or room temperature' },
  { id: 'chilled', label: 'Refrigerated / Chilled (2°C - 8°C)', desc: 'Controlled cold-chain for perishables & fresh produce' },
  { id: 'frozen', label: 'Frozen (-18°C or below)', desc: 'Deep-freeze storage requiring low-temp crack resistance' },
  { id: 'controlled_atmosphere', label: 'Controlled Atmosphere (CA)', desc: 'Specialized low-O2 / high-CO2 industrial cold storage' }
];

export const TRANSPORT_CONDITIONS = [
  { id: 'local_ambient', label: 'Local Distribution (Ambient, 1-2 days)', desc: 'Short transit, moderate vibration and handling' },
  { id: 'long_haul_ambient', label: 'Long-Haul Road Transport (Ambient, 3-7 days)', desc: 'Severe temperature fluctuations, vibration, stack load' },
  { id: 'cold_chain', label: 'Refrigerated Cold Chain Truck (2°C - 8°C)', desc: 'Active cooling monitoring, humidity preservation' },
  { id: 'export_shipping', label: 'Export Sea / Air Freight (14-35 days)', desc: 'Extreme transit duration, maritime humidity, pressure variations' }
];

export const COST_PRIORITIES = [
  { id: 'budget', label: 'Cost-Conscious / Economy', desc: 'Target minimal packaging material cost per pack' },
  { id: 'balanced', label: 'Performance-Balanced', desc: 'Optimal trade-off between protective barrier, shelf-life and cost' },
  { id: 'premium', label: 'Maximum Protection / Premium', desc: 'Prioritize uncompromised barrier integrity, luxury finish and long shelf life' }
];

export const SUSTAINABILITY_PREFERENCES = [
  { id: 'recyclable_mono', label: 'Mono-Material / 100% Recyclable', desc: 'Single polymer structure (e.g. all-PE or all-PP) suitable for circular recycling' },
  { id: 'pcr_content', label: 'High Post-Consumer Recycled (PCR)', desc: 'Contains certified 30-50% recycled polymer content' },
  { id: 'biodegradable', label: 'Compostable / Bio-based', desc: 'Certified industrial or home compostable biopolymer (PLA/PBAT/Cellulose)' },
  { id: 'standard', label: 'Standard Optimization', desc: 'Conventional high-efficiency barrier structures with downgauged material weight' }
];

export const PACKAGING_FORMATS = [
  { id: 'standup_pouch', label: 'Stand-Up Zipper Pouch (Doypack)' },
  { id: 'pillow_pouch', label: 'Pillow Pouch / Fin-Seal Bag' },
  { id: 'thermoformed_tray', label: 'Rigid Tray with Top Seal Film' },
  { id: 'vacuum_pack', label: 'Vacuum Skin / Flat Vacuum Pouch' },
  { id: 'clamshell_punched', label: 'Ventilated Clamshell / punnet' },
  { id: 'bottle_jar', label: 'Rigid Bottle / Wide-Mouth Jar' }
];
