// Sample Lab Reports, Product Specification Sheets, and Food Analysis Documents
// Used for 1-click testing or simulating document extraction in Upload Mode

export const SAMPLE_DOCUMENTS = [
  {
    id: 'doc_cherry_tomato_spec',
    fileName: 'SpecSheet_CherryTomatoes_AgriExport_LabReport.pdf',
    fileType: 'pdf',
    fileSize: '412 KB',
    organization: 'Central Food Technology Testing Laboratory (CFTRI Accredited)',
    documentDate: '2026-08-14',
    documentTitle: 'Quality Assessment & Physiological Respiration Report - Cherry Tomato Lot #CT-88',
    previewSnippet: `COMMODITY SPECIFICATION ANALYSIS REPORT
Sample: Solanum lycopersicum var. cerasiforme (Cherry Tomato, Red Ruby)
Form: Fresh Whole Produce | Maturity Index: 85% Color Stage 5
Moisture Content: 94.1% ± 0.3% | Water Activity (aw): 0.991
Total Soluble Solids (TSS): 6.8° Brix | Titratable Acidity: 0.44% (Citric acid equiv.)
pH: 4.38 | Respiration Rate @ 6°C: 21.4 mg CO2/kg·h | @ 20°C: 52.8 mg CO2/kg·h
Ethylene Production: 3.2 µL/kg·h | Storage Temp Target: 7°C - 9°C | Target RH: 90-95%
Target Transport: Cold Chain Refrigerated Container | Desired Shelf Life: 18 Days
Current Packaging: Corrugated Kraft basket with perforated poly-wrap (Severe shriveling observed at Day 7)`,
    extractedProfile: {
      commodityName: 'Cherry Tomatoes',
      commodityId: 'cherry_tomato',
      productForm: 'fresh',
      isFreshProduce: true,
      moistureContent: 94.1,
      waterActivity: 0.99,
      fatContent: 0.2,
      pH: 4.38,
      titratableAcidity: '0.44%',
      respirationRate: 21.4,
      respirationClass: 'Moderate to High',
      storageType: 'chilled',
      temperatureC: 8,
      relativeHumidity: 92,
      targetShelfLifeDays: 18,
      transportCondition: 'cold_chain',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Corrugated basket with perforated poly-wrap',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'document-derived',
        pH: 'document-derived',
        respirationRate: 'document-derived',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived',
        costPriority: 'engine-estimated',
        sustainabilityPreference: 'user-provided',
        existingPackaging: 'document-derived',
        packagingFormat: 'engine-estimated',
        localMaterialPreference: 'user-provided'
      },
      uncertainFields: ['costPriority', 'sustainabilityPreference']
    }
  },
  {
    id: 'doc_roasted_cashews_spec',
    fileName: 'LabAnalysis_RoastedCashews_Export_Quality.pdf',
    fileType: 'pdf',
    fileSize: '685 KB',
    organization: 'SGS India Agro-Food Inspection Services',
    documentDate: '2026-07-22',
    documentTitle: 'Chemical & Sensory Analysis Certificate: Roasted Spiced Cashews Grade W-240',
    previewSnippet: `CERTIFICATE OF FOOD ANALYSIS
Batch: EXP/KRL/2026/CSH-9102 | Product: Dry Roasted Cashew Kernels with Himalayan Salt
Physical Form: Processed dry snack | Moisture Content: 2.75% w/w (Method: AOAC 925.40)
Total Lipid / Fat Content: 47.8% | Free Fatty Acids (as Oleic): 0.38% (Critical rancidity limit: 0.8%)
Peroxide Value: 1.2 meq O2/kg fat (Threshold: 5.0) | Water Activity (aw): 0.29 at 25°C
Target Market: Domestic & Middle East Retail | Target Shelf Life: 180 Days (6 Months)
Storage Requirements: Ambient 22°C - 28°C, Relative Humidity 60-70%
Existing Packaging: Single 40µm LDPE bag without nitrogen flush (Significant rancidity after 45 days)
Client Requirement: High oxygen & moisture barrier, nitrogen flushing capability, premium standing pouch`,
    extractedProfile: {
      commodityName: 'Roasted Spiced Cashews',
      commodityId: 'roasted_cashews',
      productForm: 'processed',
      isFreshProduce: false,
      moistureContent: 2.75,
      waterActivity: 0.29,
      fatContent: 47.8,
      pH: 6.2,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: 25,
      relativeHumidity: 65,
      targetShelfLifeDays: 180,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Single 40µm LDPE bag without nitrogen flush',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'document-derived',
        pH: 'engine-estimated',
        respirationRate: 'engine-estimated',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived',
        costPriority: 'user-provided',
        sustainabilityPreference: 'user-provided',
        existingPackaging: 'document-derived',
        packagingFormat: 'document-derived',
        localMaterialPreference: 'user-provided'
      },
      uncertainFields: ['sustainabilityPreference']
    }
  },
  {
    id: 'doc_sweet_potato_spec',
    fileName: 'LabReport_FreshSweetPotato_PostHarvest_LotSP22.pdf',
    fileType: 'pdf',
    fileSize: '460 KB',
    organization: 'ICAR - Central Tuber Crops Research Institute (CTCRI)',
    documentDate: '2026-09-02',
    documentTitle: 'Post-Harvest Physiological Assessment: Fresh Sweet Potato (Ipomoea batatas)',
    previewSnippet: `ICAR-CTCRI POST-HARVEST PHYSIOLOGY LAB REPORT
Commodity: Fresh Sweet Potato (Orange-Fleshed, Beauregard Selection)
Physical Form: Whole fresh tuber | Initial Moisture Content: 77.2% ± 0.4%
Water Activity (aw): 0.982 | Total Fat: 0.15% | pH: 5.92
Respiration Rate @ 15°C: 22.5 mg CO2/kg·h | @ 25°C: 46.0 mg CO2/kg·h
Chilling Injury Critical Floor: Do NOT store below 12.5°C (internal breakdown defect)
Storage Target: Cool ambient 14°C - 16°C | Relative Humidity: 85% - 90%
Target Shelf Life: 60 Days | Transport: Local & Inter-state truck transit
Vulnerabilities: Sprouting, skin abrasion, black rot decay, transpiration shrinkage
Requirement: Micro-perforated anti-fog breathable film preventing condensation`,
    extractedProfile: {
      commodityName: 'Fresh Sweet Potato',
      commodityId: 'sweet_potato',
      productForm: 'fresh',
      isFreshProduce: true,
      moistureContent: 77.2,
      waterActivity: 0.98,
      fatContent: 0.15,
      pH: 5.92,
      respirationRate: 22.5,
      storageType: 'ambient',
      temperatureC: 15,
      relativeHumidity: 88,
      targetShelfLifeDays: 60,
      transportCondition: 'local_ambient',
      costPriority: 'budget',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Open gunny bag / jute sack',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'document-derived',
        pH: 'document-derived',
        respirationRate: 'document-derived',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived'
      },
      uncertainFields: ['costPriority']
    }
  },
  {
    id: 'doc_chakali_spec',
    fileName: 'QualityCert_CrispyFriedChakali_Nutritional_NABL.pdf',
    fileType: 'pdf',
    fileSize: '510 KB',
    organization: 'National Accreditation Board Testing Laboratory (NABL Food Division)',
    documentDate: '2026-08-28',
    documentTitle: 'Quality Standard Certification: Traditional Crispy Fried Chakali (Murukku)',
    previewSnippet: `NABL CERTIFICATE OF FOOD TESTING & NUTRITIONAL ANALYSIS
Product: Traditional Crispy Rice-Gram Chakali (Deep Fried Savory Snack)
Physical Form: Processed extruded fried snack | Crispness Index: 9.2/10
Moisture Content: 2.2% w/w (Critical upper soggy limit: 3.8%)
Total Lipid / Fat Content: 28.5% (Refined vegetable oil fried)
Free Fatty Acids (FFA): 0.22% | Peroxide Value: 1.4 meq/kg
Water Activity (aw): 0.24 at 25°C | pH: 6.2
Vulnerabilities: High fat oxidation (rancidity), moisture crispness loss, breakage
Target Shelf Life: 120 Days (4 Months) | Storage: Ambient 25°C - 30°C
Current Packaging: 25µm poly bag without gas flush (Stale & soggy in 25 days)
Target Packaging: High moisture & oxygen barrier, nitrogen flush MAP capability`,
    extractedProfile: {
      commodityName: 'Crispy Spiced Chakali (Murukku)',
      commodityId: 'chakali_murukku',
      productForm: 'processed',
      isFreshProduce: false,
      moistureContent: 2.2,
      waterActivity: 0.24,
      fatContent: 28.5,
      pH: 6.2,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: 25,
      relativeHumidity: 65,
      targetShelfLifeDays: 120,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Single 25µm poly bag without gas flush',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'document-derived',
        pH: 'document-derived',
        respirationRate: 'document-derived',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived'
      },
      uncertainFields: ['sustainabilityPreference']
    }
  },
  {
    id: 'doc_turmeric_spec',
    fileName: 'TechnicalSpec_OrganicTurmericPowder_SpicesBoard.pdf',
    fileType: 'pdf',
    fileSize: '520 KB',
    organization: 'Spices Board of India Analytical Quality Laboratory',
    documentDate: '2026-09-02',
    documentTitle: 'Quality Standard Certification: High Curcumin Salem Turmeric Powder',
    previewSnippet: `SPICES BOARD OF INDIA - QUALITY CERTIFICATE
Sample Code: TUR-ORG-SLM-2026 | Commodity: Curcuma longa L. Powder
Moisture Content: 8.2% (Max limit: 10.0%) | Curcumin Content: 4.82% w/w
Volatile Essential Oil: 4.2% v/w | Total Ash: 6.1% | Acid Insoluble Ash: 0.8%
Water Activity: 0.42 | Fineness: 98% passing 300-micron sieve
Degradation Drivers: Photochemical degradation of curcumin (light fading), moisture caking
Target Storage: Ambient 25°C, RH up to 75% monsoon | Target Shelf Life: 365 Days (1 Year)
Current Packaging: Transparent printed 50µm PP bag (Curcumin faded by 35% after 90 days on retail shelf)`,
    extractedProfile: {
      commodityName: 'Organic Turmeric Powder (Curcumin 4.5%)',
      commodityId: 'turmeric_powder',
      productForm: 'powder_granules',
      isFreshProduce: false,
      moistureContent: 8.2,
      waterActivity: 0.42,
      fatContent: 5.1,
      pH: 6.1,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: 25,
      relativeHumidity: 70,
      targetShelfLifeDays: 365,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'standard',
      existingPackaging: 'Transparent printed 50µm PP bag',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'engine-estimated',
        pH: 'engine-estimated',
        respirationRate: 'engine-estimated',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived',
        costPriority: 'user-provided',
        sustainabilityPreference: 'user-provided',
        existingPackaging: 'document-derived',
        packagingFormat: 'engine-estimated',
        localMaterialPreference: 'user-provided'
      },
      uncertainFields: ['costPriority', 'sustainabilityPreference']
    }
  },
  {
    id: 'doc_paneer_spec',
    fileName: 'QualityAudit_A2_FreshPaneer_DairySpec.pdf',
    fileType: 'pdf',
    fileSize: '495 KB',
    organization: 'National Dairy Research Institute (NDRI) Analytical Division',
    documentDate: '2026-06-18',
    documentTitle: 'Microbiological & Textural Profile of Fresh High-Protein Cow Paneer',
    previewSnippet: `DAIRY PRODUCT SPECIFICATION SHEET
Product: Fresh Traditional Cow Paneer (Indian Cottage Cheese) Block
Form: Ready-to-eat chilled solid dairy block | Moisture Content: 55.4% w/w
Milk Fat: 22.8% on wet basis (51.1% on dry matter) | Protein: 18.2% | pH: 5.82
Water Activity: 0.975 | Total Plate Count: 1.2 x 10^3 cfu/g (Fresh post-press)
Major Spoilage Factors: Psychrotrophic bacterial slime, mold growth, whey separation, rancidity
Target Shelf Life: 28 Days chilled (4°C) | Cold Chain Transport: Required (2°C - 5°C)
Current Packaging: Polythene twist-tied bag (Spoilage occurs within 4-5 days under refrigeration)
Required Solution: Vacuum skin pack or gas-flushed thermoformed barrier tray`,
    extractedProfile: {
      commodityName: 'Fresh Paneer in Brine / Chilled Block',
      commodityId: 'fresh_paneer',
      productForm: 'ready_to_eat',
      isFreshProduce: false,
      moistureContent: 55.4,
      waterActivity: 0.975,
      fatContent: 22.8,
      pH: 5.82,
      respirationRate: null,
      storageType: 'chilled',
      temperatureC: 4,
      relativeHumidity: 85,
      targetShelfLifeDays: 28,
      transportCondition: 'cold_chain',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Polythene twist-tied bag',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      provenance: {
        commodityName: 'document-derived',
        productForm: 'document-derived',
        moistureContent: 'document-derived',
        waterActivity: 'document-derived',
        fatContent: 'document-derived',
        pH: 'document-derived',
        respirationRate: 'engine-estimated',
        storageType: 'document-derived',
        temperatureC: 'document-derived',
        relativeHumidity: 'document-derived',
        targetShelfLifeDays: 'document-derived',
        transportCondition: 'document-derived',
        costPriority: 'user-provided',
        sustainabilityPreference: 'user-provided',
        existingPackaging: 'document-derived',
        packagingFormat: 'document-derived',
        localMaterialPreference: 'user-provided'
      },
      uncertainFields: ['costPriority', 'sustainabilityPreference']
    }
  }
];
