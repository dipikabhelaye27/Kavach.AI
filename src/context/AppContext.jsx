// App Context - Shared State Architecture for Food Profile and Packaging Intelligence
import React, { createContext, useContext, useState, useEffect } from 'react';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb.js';
import { PACKAGING_MATERIALS } from '../data/materialsDb.js';
import { SAMPLE_DOCUMENTS } from '../data/sampleDocuments.js';
import { 
  generateAnalysisId, 
  determinePackagingRequirements, 
  evaluateMaterials, 
  simulateWhatIfScenario, 
  predictProductShelfLife,
  buildFinalTraceabilityRecord
} from '../engine/calculationEngine.js';

const AppContext = createContext();

export const ROLES = {
  food_manufacturer: {
    id: 'food_manufacturer',
    title: 'Food Manufacturer',
    subtitle: 'Production & Brand Lead',
    badge: 'Enterprise & Scale',
    focusDesc: 'Focus on shelf-life extension, scale costs, packaging line throughput, compliance, and reports.'
  },
  packaging_pro: {
    id: 'packaging_pro',
    title: 'Packaging Technologist',
    subtitle: 'R&D / Materials Engineer',
    badge: 'Barrier & Polymers',
    focusDesc: 'Deep dive into material/structure analysis, OTR/WVTR/permeability, What-If simulation, and ASTM standards.'
  },
  researcher: {
    id: 'researcher',
    title: 'Researcher / Student',
    subtitle: 'Food Science & Academia',
    badge: 'Kinetics & Data',
    focusDesc: 'Emphasis on mechanistic models, respiration kinetics, polymer comparative tables, and degradation chemistry.'
  },
  farmer_smallbiz: {
    id: 'farmer_smallbiz',
    title: 'Small Business / Farmer / FPO',
    subtitle: 'Grower & Local Producer',
    badge: 'Simple & Practical',
    focusDesc: 'Prioritizes simple product setup, upload-and-auto-extract, practical packaging recommendations, cost-conscious alternatives, and easy explanations.'
  }
};

// Seed default analysis with Cherry Tomatoes
const DEFAULT_COMMODITY = FOOD_COMMODITIES[0];

const INITIAL_PROFILE = {
  analysisId: 'FP-2026-TOM-0842',
  commodityId: DEFAULT_COMMODITY.id,
  commodityName: DEFAULT_COMMODITY.name,
  category: DEFAULT_COMMODITY.category,
  productForm: DEFAULT_COMMODITY.defaultForm,
  isFreshProduce: DEFAULT_COMMODITY.isFreshProduce,
  moistureContent: DEFAULT_COMMODITY.typicalMoisture,
  waterActivity: DEFAULT_COMMODITY.waterActivity,
  fatContent: DEFAULT_COMMODITY.fatContent,
  pH: DEFAULT_COMMODITY.pH,
  respirationRate: DEFAULT_COMMODITY.respirationData?.respirationRate_4C,
  storageType: DEFAULT_COMMODITY.defaultStorage.type,
  temperatureC: DEFAULT_COMMODITY.defaultStorage.temperatureC,
  relativeHumidity: DEFAULT_COMMODITY.defaultStorage.relativeHumidity,
  targetShelfLifeDays: DEFAULT_COMMODITY.defaultStorage.targetShelfLifeDays,
  transportCondition: DEFAULT_COMMODITY.defaultStorage.transportCondition,
  costPriority: 'balanced',
  sustainabilityPreference: 'recyclable_mono',
  existingPackaging: DEFAULT_COMMODITY.baselinePackaging,
  packagingFormat: 'thermoformed_tray',
  localMaterialPreference: true,
  provenance: {
    commodityName: 'user-provided',
    productForm: 'user-provided',
    moistureContent: 'engine-estimated',
    waterActivity: 'engine-estimated',
    fatContent: 'engine-estimated',
    pH: 'engine-estimated',
    respirationRate: 'engine-estimated',
    storageType: 'user-provided',
    temperatureC: 'user-provided',
    relativeHumidity: 'user-provided',
    targetShelfLifeDays: 'user-provided',
    transportCondition: 'user-provided',
    costPriority: 'user-provided',
    sustainabilityPreference: 'user-provided',
    existingPackaging: 'user-provided',
    packagingFormat: 'user-provided',
    localMaterialPreference: 'user-provided'
  }
};

export function AppProvider({ children }) {
  // Navigation & Persona State
  const [activeRole, setActiveRole] = useState('food_manufacturer');
  const [activeView, setActiveView] = useState('home'); // home, manual_input, upload_input, review, processing, intelligence, shelf_life, copilot, my_analyses

  // Core Shared Food Profile & Analysis ID
  const [foodProfile, setFoodProfile] = useState(INITIAL_PROFILE);
  const [uploadedDocMeta, setUploadedDocMeta] = useState(null);

  // Intelligence Results
  const [packagingResult, setPackagingResult] = useState(null);
  const [whatIfParams, setWhatIfParams] = useState(null);
  const [whatIfResult, setWhatIfResult] = useState(null);
  const [shelfLifeResult, setShelfLifeResult] = useState(null);

  // Modals
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [activeTraceabilityRecord, setActiveTraceabilityRecord] = useState(null);

  // Searchable Archives of analyses (saved locally)
  const [savedAnalyses, setSavedAnalyses] = useState(() => {
    try {
      const saved = localStorage.getItem('kavach_analyses_v1');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Failed reading saved analyses', e);
    }
    // Default seed analyses
    return [
      {
        id: 'FP-2026-TOM-0842',
        title: 'Fresh Cherry Tomatoes (Cold Chain Export)',
        commodityName: 'Cherry Tomatoes',
        category: 'Fresh Fruits & Vegetables',
        materialName: 'Micro-Perforated Breathable LDPE Film with Anti-Fog',
        date: '2026-09-28',
        shelfLife: '16 Days',
        costEst: '₹1.15 / unit',
        sustainability: 'Mono-PE Recyclable (RIC 4)',
        profile: INITIAL_PROFILE
      },
      {
        id: 'FP-2026-CSH-4190',
        title: 'Roasted Spiced Cashews (Nitrogen Flushed)',
        commodityName: 'Roasted Spiced Cashews',
        category: 'Processed & Snacks',
        materialName: 'Circular Mono-Material High-Barrier PE Laminate',
        date: '2026-09-25',
        shelfLife: '180 Days',
        costEst: '₹2.10 / unit',
        sustainability: 'Circular Mono-PE (RIC 4)',
        profile: {
          ...INITIAL_PROFILE,
          analysisId: 'FP-2026-CSH-4190',
          commodityId: 'roasted_cashews',
          commodityName: 'Roasted Spiced Cashews',
          category: 'Processed & Snacks',
          productForm: 'processed',
          isFreshProduce: false,
          moistureContent: 2.8,
          fatContent: 46.5,
          storageType: 'ambient',
          temperatureC: 25,
          relativeHumidity: 65,
          targetShelfLifeDays: 180,
          transportCondition: 'long_haul_ambient',
          costPriority: 'balanced',
          sustainabilityPreference: 'recyclable_mono'
        }
      },
      {
        id: 'FP-2026-TRM-9812',
        title: 'Salem Organic High-Curcumin Turmeric Powder',
        commodityName: 'Organic Turmeric Powder (Curcumin 4.5%)',
        category: 'Powders & Granules',
        materialName: 'Ultra-Barrier Aluminum Foil Triplex Laminate',
        date: '2026-09-20',
        shelfLife: '365 Days',
        costEst: '₹2.85 / unit',
        sustainability: 'High-Barrier Multi-Material',
        profile: {
          ...INITIAL_PROFILE,
          analysisId: 'FP-2026-TRM-9812',
          commodityId: 'turmeric_powder',
          commodityName: 'Organic Turmeric Powder (Curcumin 4.5%)',
          category: 'Powders & Granules',
          productForm: 'powder_granules',
          isFreshProduce: false,
          moistureContent: 8.5,
          fatContent: 5.1,
          storageType: 'ambient',
          temperatureC: 25,
          relativeHumidity: 70,
          targetShelfLifeDays: 365,
          transportCondition: 'long_haul_ambient'
        }
      }
    ];
  });

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('kavach_analyses_v1', JSON.stringify(savedAnalyses));
    } catch (e) {
      console.warn('Failed saving analyses', e);
    }
  }, [savedAnalyses]);

  // Execute intelligence analysis when profile is ready
  const runIntelligenceAnalysis = (profileToAnalyze = foodProfile) => {
    const profile = {
      ...profileToAnalyze,
      analysisId: profileToAnalyze.analysisId || generateAnalysisId(profileToAnalyze.commodityName)
    };
    setFoodProfile(profile);

    // 1. Determine packaging requirements
    const requirements = determinePackagingRequirements(profile);
    
    // 2. Evaluate material compatibility and alternatives
    const evaluation = evaluateMaterials(profile, requirements);

    const result = {
      profile,
      requirements,
      primaryRecommendation: evaluation.primaryRecommendation,
      alternatives: evaluation.alternatives,
      timestamp: new Date().toISOString()
    };

    setPackagingResult(result);

    // Initialize What-If parameters to match primary recommendation
    const initialWhatIfParams = {
      temperatureC: profile.temperatureC,
      targetShelfLifeDays: profile.targetShelfLifeDays,
      thicknessMicrons: evaluation.primaryRecommendation.material.totalThickness,
      materialId: evaluation.primaryRecommendation.material.id,
      costPriority: profile.costPriority,
      sustainabilityPreference: profile.sustainabilityPreference
    };
    setWhatIfParams(initialWhatIfParams);

    const initialWhatIfSim = simulateWhatIfScenario(profile, evaluation.primaryRecommendation, initialWhatIfParams);
    setWhatIfResult(initialWhatIfSim);

    // Initialize Shelf Life prediction for primary material
    const shelfLife = predictProductShelfLife(profile, evaluation.primaryRecommendation.material);
    setShelfLifeResult(shelfLife);

    return result;
  };

  // Re-run What-If scenario
  const updateWhatIf = (newParams) => {
    if (!packagingResult) return;
    const mergedParams = { ...whatIfParams, ...newParams };
    setWhatIfParams(mergedParams);
    const simResult = simulateWhatIfScenario(foodProfile, packagingResult.primaryRecommendation, mergedParams);
    setWhatIfResult(simResult);
  };

  // Finalize solution and create QR traceability record
  const finalizeSolution = (selectedMaterialOverride = null) => {
    if (!packagingResult) return null;
    const activeRec = selectedMaterialOverride 
      ? { ...packagingResult.primaryRecommendation, material: selectedMaterialOverride }
      : packagingResult.primaryRecommendation;

    const record = buildFinalTraceabilityRecord(foodProfile, activeRec, whatIfResult, shelfLifeResult);
    setActiveTraceabilityRecord(record);

    // Update in saved analyses
    const newEntry = {
      id: record.analysisId,
      title: `${foodProfile.commodityName} (${record.packagingSolution.materialName.slice(0, 30)}...)`,
      commodityName: foodProfile.commodityName,
      category: foodProfile.category || 'General Food',
      materialName: record.packagingSolution.materialName,
      date: new Date().toISOString().split('T')[0],
      shelfLife: `${foodProfile.targetShelfLifeDays} Days`,
      costEst: `₹${record.packagingSolution.estimatedCostPerUnitInr} / unit`,
      sustainability: record.packagingSolution.recyclabilityCategory,
      profile: foodProfile,
      traceabilityRecord: record
    };

    setSavedAnalyses(prev => {
      const filtered = prev.filter(item => item.id !== record.analysisId);
      return [newEntry, ...filtered];
    });

    setIsQrModalOpen(true);
    return record;
  };

  // Load a previously saved analysis
  const loadSavedAnalysis = (savedItem) => {
    if (savedItem.profile) {
      setFoodProfile(savedItem.profile);
      runIntelligenceAnalysis(savedItem.profile);
      setActiveView('intelligence');
    }
  };

  // Apply a sample document in upload mode
  const applySampleDocument = (sampleDoc) => {
    setUploadedDocMeta({
      fileName: sampleDoc.fileName,
      organization: sampleDoc.organization,
      documentDate: sampleDoc.documentDate,
      documentTitle: sampleDoc.documentTitle,
      snippet: sampleDoc.previewSnippet
    });

    const newProfile = {
      ...INITIAL_PROFILE,
      ...sampleDoc.extractedProfile,
      analysisId: generateAnalysisId(sampleDoc.extractedProfile.commodityName)
    };

    setFoodProfile(newProfile);
    setActiveView('review');
  };

  return (
    <AppContext.Provider
      value={{
        activeRole,
        setActiveRole,
        activeView,
        setActiveView,
        foodProfile,
        setFoodProfile,
        uploadedDocMeta,
        setUploadedDocMeta,
        packagingResult,
        setPackagingResult,
        runIntelligenceAnalysis,
        whatIfParams,
        whatIfResult,
        updateWhatIf,
        shelfLifeResult,
        setShelfLifeResult,
        isQrModalOpen,
        setIsQrModalOpen,
        isReportModalOpen,
        setIsReportModalOpen,
        activeTraceabilityRecord,
        setActiveTraceabilityRecord,
        finalizeSolution,
        savedAnalyses,
        loadSavedAnalysis,
        applySampleDocument
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
