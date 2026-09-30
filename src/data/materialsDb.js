// Structured Packaging Materials and Multi-Layer Structures Database
// Real packaging engineering data based on ASTM standards (ASTM D3985 for OTR, ASTM F1249 for WVTR)

export const PACKAGING_MATERIALS = [
  {
    id: 'mat_microperf_ldpe',
    name: 'Micro-Perforated Breathable LDPE Film with Anti-Fog',
    structureCode: 'LDPE-AF (Laser Micro-Perforated)',
    structureType: 'Breathable Mono-Polymer',
    layers: [
      { name: 'Anti-Fog Surfactant Coat', thickness: '1 µm', role: 'Prevents condensation droplets and water mold' },
      { name: 'Linear Low-Density PE (LLDPE)', thickness: '25 µm', role: 'Tensile flexibility and puncture resistance' },
      { name: 'Low-Density Polyethylene (LDPE)', thickness: '14 µm', role: 'Hermetic heat sealing and impact strength' }
    ],
    totalThickness: 40,
    thicknessRange: [30, 50],
    otr: 4200, // cc/m²·day·atm (Engineered tailored permeability via 60µm micro-holes)
    wvtr: 14.5, // g/m²·day
    co2_tr: 16800, // cc/m²·day·atm (High CO2 egress to prevent accumulation)
    punctureResistance: 'Medium',
    sealStrength: '18 N/15mm (Hermetic heat seal)',
    sealInitiationTemp: '105°C - 120°C',
    temperatureSuitability: '2°C to 45°C (Chilled cold chain & ambient)',
    mapSuitability: 'Excellent (Equilibrium MAP for high-respiration produce)',
    recyclabilityCode: 'RIC 4 (LDPE)',
    recyclabilityCategory: 'Curbside Recyclable Mono-Material (PE Stream)',
    sustainabilityScore: 84,
    carbonFootprintKgCO2ePerKg: 1.85,
    estimatedCostPerUnitInr: 1.15, // INR per standard punnet/pouch
    estimatedCostPerKgInr: 210,
    localConverterAvailability: 'Immediate / Readily available across all Indian converters',
    keyFeatures: [
      'Engineered laser micro-perforations (60µm diameter, 45 holes/m²)',
      'Built-in food-contact anti-fog coating eliminates moisture droplets',
      'Balances O2 ingress with CO2 egress to avoid anaerobic fermentation',
      '100% Mono-PE film fully compatible with municipal polyethylene recycling'
    ],
    bestSuitedFor: ['Fresh Fruits & Vegetables', 'Fresh-Cut Salads', 'Mushrooms', 'Tomatoes', 'Berries'],
    tradeoffs: {
      advantages: 'Maintains fresh produce respiration without ballooning or suffocation; prevents moisture fogging; low unit cost; recyclable.',
      limitations: 'Not suitable for dry foods or oxygen-sensitive nuts/powders due to intentional gas permeability.'
    }
  },
  {
    id: 'mat_mono_pe_barrier',
    name: 'Circular Mono-Material High-Barrier PE Laminate',
    structureCode: 'BOPE 25µm / Ultra-Thin Barrier / MDO-PE 40µm',
    structureType: 'Recyclable Mono-Polymer High Barrier',
    layers: [
      { name: 'Biaxially Oriented PE (BOPE)', thickness: '25 µm', role: 'High tensile modulus, printability & optical clarity' },
      { name: 'AlOx / EVOH Nanocoat', thickness: '< 0.5 µm', role: 'Transparent O2 barrier without halogenated resins' },
      { name: 'MDO-PE with High Seal Integrity', thickness: '40 µm', role: 'Hermetic sealing and puncture resistance' }
    ],
    totalThickness: 65,
    thicknessRange: [50, 80],
    otr: 1.8, // cc/m²·day·atm
    wvtr: 1.2, // g/m²·day
    co2_tr: 7.5,
    punctureResistance: 'High',
    sealStrength: '28 N/15mm',
    sealInitiationTemp: '98°C - 115°C',
    temperatureSuitability: '-18°C to 80°C',
    mapSuitability: 'Excellent (Flushing with 100% N2 or N2/CO2 blends)',
    recyclabilityCode: 'RIC 4 (Mono-PE)',
    recyclabilityCategory: 'Circular Mono-PE (100% Kerbside Recyclable)',
    sustainabilityScore: 92,
    carbonFootprintKgCO2ePerKg: 2.10,
    estimatedCostPerUnitInr: 2.10,
    estimatedCostPerKgInr: 280,
    localConverterAvailability: 'Available from modern Indian flexible converters (UFlex, Huhtamaki, Constantia)',
    keyFeatures: [
      'Eliminates unrecyclable PET/PE mixed structures by using BOPE/PE',
      'Nano-barrier provides EVOH-level oxygen protection while keeping >95% PE purity',
      'High drop impact and seal integrity for modified atmosphere gas flushing',
      'Supports Circular Economy packaging mandates and Extended Producer Responsibility (EPR)'
    ],
    bestSuitedFor: ['Processed & Snacks', 'Cashews', 'Nuts', 'Bakery', 'Coffee Beans', 'Dried Fruits'],
    tradeoffs: {
      advantages: '100% circular recyclable in PE stream; high barrier against oxygen and moisture; excellent consumer appeal.',
      limitations: 'Narrower heat sealing window than conventional PET/PE; slightly higher resin premium (~12%).'
    }
  },
  {
    id: 'mat_alu_foil_laminate',
    name: 'Ultra-Barrier Aluminum Foil Triplex Laminate',
    structureCode: 'PET 12µm / Al Foil 7µm / LLDPE 50µm',
    structureType: 'Triplex Multi-Material Absolute Barrier',
    layers: [
      { name: 'Corona-Treated Biaxially PET', thickness: '12 µm', role: 'Reverse printing, heat resistance & dimensional stability' },
      { name: 'Dry Laminating Polyurethane Adhesive', thickness: '3 µm', role: 'High interlayer bonding strength' },
      { name: 'Soft Temper Aluminum Foil', thickness: '7 µm', role: 'Zero transmission barrier to O2, WVTR, UV & aroma' },
      { name: 'Tie Layer & Copolymer Adhesive', thickness: '3 µm', role: 'Delamination resistance' },
      { name: 'Linear Low-Density PE (LLDPE)', thickness: '50 µm', role: 'High hermetic seal strength through powder dust' }
    ],
    totalThickness: 75,
    thicknessRange: [65, 110],
    otr: 0.05, // cc/m²·day·atm (Practically zero)
    wvtr: 0.05, // g/m²·day (Practically zero)
    co2_tr: 0.1,
    punctureResistance: 'Very High',
    sealStrength: '35 N/15mm',
    sealInitiationTemp: '120°C - 145°C',
    temperatureSuitability: '-30°C to 100°C',
    mapSuitability: 'Outstanding (Zero gas transmission over 12+ months)',
    recyclabilityCode: 'RIC 7 (Other / Multi-material laminate)',
    recyclabilityCategory: 'Multi-Material (Requires Pyrolysis or Specialized Delamination)',
    sustainabilityScore: 48,
    carbonFootprintKgCO2ePerKg: 6.40,
    estimatedCostPerUnitInr: 2.85,
    estimatedCostPerKgInr: 340,
    localConverterAvailability: 'Immediate / Universally available across all Indian converters',
    keyFeatures: [
      'Complete impenetrable barrier against oxygen, moisture vapor, light and volatile oils',
      'Eliminates photo-oxidation of light-sensitive pigments like curcumin & carotenoids',
      'Exceptional seal strength even in presence of powdery or oily contaminants',
      'Gold standard for 12 to 24-month export shelf life'
    ],
    bestSuitedFor: ['Powders & Granules', 'Turmeric Powder', 'Milk Powder', 'Instant Coffee', 'Spices', 'Active Nutraceuticals'],
    tradeoffs: {
      advantages: 'Ultimate barrier performance; guarantees 365+ days stability in harsh tropical monsoon humidity; zero light ingress.',
      limitations: 'Multi-material structure cannot be recycled in standard municipal plastic streams; higher carbon footprint due to aluminum smelting.'
    }
  },
  {
    id: 'mat_met_bopp_laminate',
    name: 'High-Barrier Metallized BOPP / CPP Duplex',
    structureCode: 'BOPP 20µm / Met-BOPP 18µm / Cast PP 25µm',
    structureType: 'All-Polypropylene (PP) High Moisture Barrier',
    layers: [
      { name: 'Biaxially Oriented Polypropylene (BOPP)', thickness: '20 µm', role: 'Glossy surface, grease resistance & moisture barrier' },
      { name: 'Vacuum Metallized BOPP (Met-BOPP)', thickness: '18 µm', role: 'Light reflection and elevated O2/WVTR barrier' },
      { name: 'Cast Polypropylene (CPP) Seal Layer', thickness: '25 µm', role: 'Tough hermetic fin seals and puncture absorption' }
    ],
    totalThickness: 63,
    thicknessRange: [50, 75],
    otr: 18.0, // cc/m²·day·atm
    wvtr: 0.65, // g/m²·day (Superb moisture barrier for crisp foods)
    co2_tr: 42.0,
    punctureResistance: 'Medium',
    sealStrength: '22 N/15mm',
    sealInitiationTemp: '110°C - 130°C',
    temperatureSuitability: '0°C to 90°C',
    mapSuitability: 'Good (Suitable for Nitrogen gas-flushed snack bags)',
    recyclabilityCode: 'RIC 5 (PP)',
    recyclabilityCategory: 'Curbside Recyclable Mono-PP Stream',
    sustainabilityScore: 78,
    carbonFootprintKgCO2ePerKg: 2.25,
    estimatedCostPerUnitInr: 1.45,
    estimatedCostPerKgInr: 225,
    localConverterAvailability: 'Immediate / Stock standard everywhere in India',
    keyFeatures: [
      'Industry benchmark for crunchy extruded snacks, chips, wafers and biscuits',
      'All-PP polymer backbone facilitates mechanical recycling in RIC 5 streams',
      'Sub-1.0 WVTR prevents moisture ingress and crispness loss during monsoons',
      'Economical balance of shelf life (4-6 months) and pouch production speed'
    ],
    bestSuitedFor: ['Potato Chips', 'Extruded Snacks', 'Biscuits', 'Namkeen / Savory Snacks', 'Dry Granules'],
    tradeoffs: {
      advantages: 'Very economical; excellent moisture barrier; crisp texture preservation; recyclable mono-PP.',
      limitations: 'Moderate oxygen barrier compared to Al foil; not suitable for high-temperature retort or extreme 1-year fatty exports.'
    }
  },
  {
    id: 'mat_evoh_retort_pouch',
    name: 'High-Performance EVOH Multi-Layer Vacuum/Retort Pouch',
    structureCode: 'BOPA 15µm / Tie / EVOH 10µm / Tie / PP Retort 60µm',
    structureType: 'Thermo-Resistant Gas-Barrier Pouch',
    layers: [
      { name: 'Biaxially Oriented Polyamide (BOPA / Nylon)', thickness: '15 µm', role: 'Exceptional flex-crack, puncture and drop resistance' },
      { name: 'Ethylene Vinyl Alcohol (EVOH Barrier)', thickness: '10 µm', role: 'Glass-like O2 barrier with high aroma retention' },
      { name: 'Retort-Grade Cast Polypropylene', thickness: '60 µm', role: 'Thermal stability up to 121°C and greaseproof sealing' }
    ],
    totalThickness: 90,
    thicknessRange: [75, 120],
    otr: 0.45, // cc/m²·day·atm
    wvtr: 0.90, // g/m²·day
    co2_tr: 2.1,
    punctureResistance: 'Very High',
    sealStrength: '42 N/15mm (Retort Grade)',
    sealInitiationTemp: '135°C - 150°C',
    temperatureSuitability: '-20°C to 125°C (Autoclave Retort / Hot Fill)',
    mapSuitability: 'Outstanding (Maintains vacuum & gas integrity under thermal stress)',
    recyclabilityCode: 'RIC 7 (Multi-layer Barrier)',
    recyclabilityCategory: 'Advanced Multi-layer (Chemical Recycling / Energy Recovery)',
    sustainabilityScore: 56,
    carbonFootprintKgCO2ePerKg: 3.80,
    estimatedCostPerUnitInr: 3.40,
    estimatedCostPerKgInr: 390,
    localConverterAvailability: 'Specialized converters (Essel Propack, Huhtamaki, UFlex)',
    keyFeatures: [
      'Withstands commercial autoclave sterilization (121°C for 25 min) without barrier loss',
      'EVOH provides oxygen barrier 10,000x greater than standard LDPE',
      'BOPA layer prevents pinholing and flexing cracks during rough transportation',
      'Enables ambient storage of ready-to-eat dairy and curries without preservatives'
    ],
    bestSuitedFor: ['Dairy & Liquids', 'Fresh Paneer in Brine', 'Retort Curries', 'Ready-to-Eat Meals', 'Cooked Meat'],
    tradeoffs: {
      advantages: 'Allows room-temperature distribution of moisture-rich foods; high puncture protection; sterilizable.',
      limitations: 'Higher cost per pouch; multi-layer structure poses municipal recycling challenges.'
    }
  },
  {
    id: 'mat_compostable_biofilm',
    name: 'Certified Compostable Bio-Polymer Barrier Film',
    structureCode: 'Bio-PLA 20µm / Bio-PBAT 25µm / Cassava Starch Composite',
    structureType: '100% Bio-Based Industrially Compostable',
    layers: [
      { name: 'Polylactic Acid (PLA from Non-GMO Corn)', thickness: '20 µm', role: 'Optical clarity, rigidity and renewable carbon base' },
      { name: 'Polybutyrate Adipate Terephthalate (PBAT)', thickness: '25 µm', role: 'Flexibility, tear strength and biodegradation trigger' },
      { name: 'Modified Cassava Starch Bio-Additive', thickness: '5 µm', role: 'Natural antistatic and soil microflora assimilation' }
    ],
    totalThickness: 50,
    thicknessRange: [40, 65],
    otr: 185.0, // cc/m²·day·atm
    wvtr: 22.0, // g/m²·day
    co2_tr: 540.0,
    punctureResistance: 'Medium',
    sealStrength: '16 N/15mm',
    sealInitiationTemp: '85°C - 105°C',
    temperatureSuitability: '5°C to 45°C (Avoid high heat distortion)',
    mapSuitability: 'Moderate (Suitable for short-to-medium shelf life organics)',
    recyclabilityCode: 'Compostable (EN 13432 / ISO 17088 certified)',
    recyclabilityCategory: 'Industrial / Commercial Composting Facility',
    sustainabilityScore: 96,
    carbonFootprintKgCO2ePerKg: 1.10, // Lowest lifecycle emissions
    estimatedCostPerUnitInr: 2.60,
    estimatedCostPerKgInr: 360,
    localConverterAvailability: 'Emerging in India (Ecolife, Pakka, TrueGreen, bio-converter hubs)',
    keyFeatures: [
      'Decomposes into biomass, water and CO2 within 90-180 days in commercial compost',
      'Zero microplastic residue; certified for direct food contact',
      'Ideal for organic, clean-label, farm-to-fork and premium sustainable brands',
      'Low seal initiation temperature reduces packaging line energy by ~20%'
    ],
    bestSuitedFor: ['Organic Fresh Produce', 'Bakery', 'Short-Life Snacks', 'Farm-to-Fork Direct Delivery', 'Dry Legumes'],
    tradeoffs: {
      advantages: 'Zero petroleum plastics; superb sustainability brand storytelling; biodegradable.',
      limitations: 'Higher WVTR (moisture enters faster than metallized films); not suitable for 12-month ambient storage or hot fluids.'
    }
  },
  {
    id: 'mat_kraft_bio_pouch',
    name: 'Natural Kraft Paper Barrier Pouch with Bio-Sealant',
    structureCode: 'FSC Kraft Paper 65gsm / PBS Barrier / PLA Seal 25µm',
    structureType: 'Fiber-Based Renewable Stand-Up Pouch',
    layers: [
      { name: 'FSC-Certified Unbleached Kraft Paper', thickness: '65 gsm (~80 µm)', role: 'Natural tactile feel, rigidity & renewable fiber' },
      { name: 'Polybutylene Succinate (PBS) Aqueous Barrier', thickness: '8 µm', role: 'Repulpable moisture & grease resistance' },
      { name: 'Bio-PLA Seal Layer', thickness: '25 µm', role: 'Food-safe hermetic sealing for standing gusset' }
    ],
    totalThickness: 115,
    thicknessRange: [95, 140],
    otr: 45.0,
    wvtr: 4.8,
    co2_tr: 120.0,
    punctureResistance: 'High',
    sealStrength: '24 N/15mm',
    sealInitiationTemp: '105°C - 125°C',
    temperatureSuitability: '5°C to 65°C',
    mapSuitability: 'Good (Moderate headspace barrier)',
    recyclabilityCode: 'Paper / Bio (Recyclable in Paper Mill pulping streams)',
    recyclabilityCategory: 'Kerbside Paper Recycling (Repulpability >85%)',
    sustainabilityScore: 89,
    carbonFootprintKgCO2ePerKg: 1.45,
    estimatedCostPerUnitInr: 3.10,
    estimatedCostPerKgInr: 310,
    localConverterAvailability: 'Available from Indian paper converting specialists',
    keyFeatures: [
      'Contains >82% bio-renewable cellulose fibers from certified forestry',
      'Passes standard hydrapulping test for standard paper recycling streams',
      'Premium craft organic visual aesthetic highly preferred by conscious consumers',
      'Re-sealable zipper option for multi-serve pantry commodities'
    ],
    bestSuitedFor: ['Organic Spices', 'Artisan Coffee', 'Tea', 'Grains & Pulses', 'Dried Berries', 'Granola'],
    tradeoffs: {
      advantages: 'Paper-stream recyclable; natural consumer touch; renewable raw materials; solid barrier for dry goods.',
      limitations: 'Higher wall thickness and weight; not waterproof for immersed liquid or high-temperature retort.'
    }
  },
  {
    id: 'mat_rigid_apet_pe_tray',
    name: 'Rigid APET/PE Thermoformed MAP Tray with Anti-Fog Lidding',
    structureCode: 'APET 350µm / PE 50µm Bottom Tray + PET/EVOH/PE 45µm Lid',
    structureType: 'Rigid Barrier Tray with Peelable Top Web',
    layers: [
      { name: 'Amorphous PET Base Structure (APET)', thickness: '350 µm', role: 'High impact rigidity, crash protection & shape stability' },
      { name: 'PE Sealing Flange Layer', thickness: '50 µm', role: 'Ensures hermetic peelable perimeter weld' },
      { name: 'Top Web: Anti-Fog EVOH Barrier Film', thickness: '45 µm', role: 'Optical clarity, droplet prevention & gas retention' }
    ],
    totalThickness: 445,
    thicknessRange: [350, 500],
    otr: 0.8,
    wvtr: 1.1,
    co2_tr: 3.2,
    punctureResistance: 'Extremely High',
    sealStrength: '30 N/15mm (Easy-Peel Flange)',
    sealInitiationTemp: '125°C - 145°C',
    temperatureSuitability: '-10°C to 70°C',
    mapSuitability: 'Outstanding (Maintains 70% N2 / 30% CO2 or 5% O2 / 10% CO2 for weeks)',
    recyclabilityCode: 'RIC 1 (PET Tray stream)',
    recyclabilityCategory: 'Widely Recyclable Rigid PET Stream (Tray to Tray)',
    sustainabilityScore: 72,
    carbonFootprintKgCO2ePerKg: 2.80,
    estimatedCostPerUnitInr: 4.25,
    estimatedCostPerKgInr: 260,
    localConverterAvailability: 'Widely manufactured in Indian thermoforming hubs (Mumbai, Gujarat, Chennai)',
    keyFeatures: [
      'Rigid tray protects delicate or sliced foods from crushing and transport compression',
      'Gas-tight modified atmosphere preservation drastically curbs microbial proliferation',
      'Crystal-clear retail shelf presentation with anti-fog lidding for clear inspection',
      'Base tray can incorporate up to 60% food-grade recycled rPET'
    ],
    bestSuitedFor: ['Fresh Cut Fruits', 'Fresh Paneer Blocks', 'Ready Meals', 'Cut Vegetables', 'Delicate Berries'],
    tradeoffs: {
      advantages: 'Complete crush protection; superior MAP gas retention; premium retail display; recyclable PET tray.',
      limitations: 'Higher volumetric space during transportation; higher cost per unit than flexible pouches.'
    }
  }
];

export const REGIONAL_INDIAN_SUPPLY_CHAIN_DATA = {
  region: 'India / South Asia',
  resinAvailability: {
    pe_pp: 'Locally abundant via Reliance, IOCL, GAIL, Haldia Petrochemicals. Lead time: 2-4 days.',
    bopp_pet: 'Major global converters located in India (Cosmo Films, Polyplex, UFlex, Jindal Poly Films). Lead time: 5-7 days.',
    evoh_bopa: 'Specialty resins partially imported from Kuraray/Nippon Gohsei; converting done domestically. Lead time: 14-21 days.',
    biopolymers: 'Rapidly emerging domestic compounding (Patanjali bioplastics hubs, Pakka, TrueGreen, DRDO bio-alloys). Lead time: 10-14 days.'
  },
  regulatoryCompliance: {
    fssai: 'Complies with FSSAI Food Safety and Standards (Packaging) Regulations 2018 (IS 9845 for migration, IS 10146 for PE, IS 10141 for PP).',
    bis: 'BIS certification available for virgin polymer food contact and biodegradable standards (IS 17088).',
    epr: 'PWM Rules 2022 mandate EPR targets: Mono-material PE/PP structures receive maximum recycling credits; multi-material laminates require category III offsetting.'
  }
};
