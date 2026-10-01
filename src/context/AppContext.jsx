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

import { ROLES, ROLE_COLORS, DEMO_USERS } from '../data/rolesDb.js';
export { ROLES, ROLE_COLORS, DEMO_USERS };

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
  const [activeRole, setActiveRoleState] = useState('food_manufacturer');
  const [activeView, setActiveView] = useState('home'); // home, manual_input, upload_input, review, processing, intelligence, shelf_life, copilot, my_analyses, auth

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

  // Registered Users Directory for Persistent Auth & Role Isolation
  const SEED_USERS = {
    'rameshwar@sahyadrifarmers.org': DEMO_USERS.farmer_smallbiz,
    'sudhir.sen@cftri.res.in': DEMO_USERS.researcher,
    'v.roy@heritagefoods.in': DEMO_USERS.food_manufacturer,
    'ananya.iyer@polypack.res.in': DEMO_USERS.packaging_pro
  };

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const stored = localStorage.getItem('kavach_registered_users');
      if (stored) {
        return { ...SEED_USERS, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.warn('Error reading stored registered users', e);
    }
    return SEED_USERS;
  });

  // Auth & User Profile State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const stored = localStorage.getItem('kavach_auth_user');
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Error reading stored user', e);
    }
    return DEMO_USERS.food_manufacturer;
  });

  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authModalOpen, setAuthModalOpen] = useState(false);

  // Sync role switch with demo user profile if active
  const setActiveRole = (newRole) => {
    setActiveRoleState(newRole);
    if (currentUser) {
      const demoForRole = DEMO_USERS[newRole];
      if (demoForRole) {
        const updated = {
          ...demoForRole,
          name: currentUser.isCustom ? currentUser.name : demoForRole.name,
          email: currentUser.isCustom ? currentUser.email : demoForRole.email,
          orgName: currentUser.isCustom ? currentUser.orgName : demoForRole.orgName,
          isCustom: currentUser.isCustom || false
        };
        setCurrentUser(updated);
        try {
          localStorage.setItem('kavach_auth_user', JSON.stringify(updated));
        } catch (_) {}
      }
    }
  };

  // Login with role-isolation privacy protection and persistence
  const loginUser = (email, password, role) => {
    const targetRole = role || activeRole;
    const emailKey = (email || '').toLowerCase().trim();

    if (!emailKey) {
      return { success: false, error: 'Please enter a valid email address.' };
    }

    const existing = registeredUsers[emailKey];
    if (existing) {
      setCurrentUser(existing);
      setActiveRoleState(existing.role || targetRole);
      try {
        localStorage.setItem('kavach_auth_user', JSON.stringify(existing));
      } catch (_) {}
      return { success: true, user: existing };
    }

    // New User First-Time Login: create persistent record under this role
    const initials = emailKey.slice(0, 2).toUpperCase();
    const newUser = {
      id: `usr_${Date.now()}`,
      name: emailKey.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: emailKey,
      role: targetRole,
      orgName: ROLES[targetRole]?.title || 'Member',
      subRole: ROLES[targetRole]?.subtitle || 'Registered Member',
      location: 'India',
      fssaiLicense: targetRole === 'food_manufacturer' ? 'FSSAI-Applied' : 'N/A',
      avatarInitials: initials,
      themeColor: ROLE_COLORS[targetRole] || '#059669',
      memberSince: '2026',
      isCustom: true
    };

    const updatedRegistry = { ...registeredUsers, [emailKey]: newUser };
    setRegisteredUsers(updatedRegistry);
    setCurrentUser(newUser);
    setActiveRoleState(targetRole);

    try {
      localStorage.setItem('kavach_registered_users', JSON.stringify(updatedRegistry));
      localStorage.setItem('kavach_auth_user', JSON.stringify(newUser));
    } catch (_) {}

    return { success: true, user: newUser };
  };

  // Sign up new user with storage
  const signupUser = (formData) => {
    const role = formData.role || activeRole || 'food_manufacturer';
    const emailKey = (formData.email || '').toLowerCase().trim();

    if (!emailKey) {
      return { success: false, error: 'Email address is required.' };
    }

    if (!formData.name || !formData.name.trim()) {
      return { success: false, error: 'Full name is required.' };
    }

    if (!formData.password || formData.password.length < 4) {
      return { success: false, error: 'Please enter a password of at least 4 characters.' };
    }

    const initials = formData.name 
      ? formData.name.trim().split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() 
      : emailKey.slice(0, 2).toUpperCase();

    const newUser = {
      id: `usr_${Date.now()}`,
      name: formData.name.trim(),
      email: emailKey,
      role: role,
      orgName: (formData.orgName && formData.orgName.trim()) || ROLES[role]?.title || 'Independent Producer',
      subRole: ROLES[role]?.subtitle || 'Registered Member',
      location: formData.location || 'India',
      fssaiLicense: formData.fssaiLicense || (role === 'food_manufacturer' ? 'FSSAI-Applied' : 'N/A'),
      avatarInitials: initials,
      themeColor: ROLE_COLORS[role] || '#059669',
      memberSince: new Date().getFullYear().toString(),
      isCustom: true
    };

    const updatedRegistry = { ...registeredUsers, [emailKey]: newUser };
    setRegisteredUsers(updatedRegistry);
    setCurrentUser(newUser);
    setActiveRoleState(role);

    try {
      localStorage.setItem('kavach_registered_users', JSON.stringify(updatedRegistry));
      localStorage.setItem('kavach_auth_user', JSON.stringify(newUser));
    } catch (_) {}

    return { success: true, user: newUser };
  };

  // Google OAuth Login / Registration
  const loginWithGoogle = (googleUser, targetRole) => {
    const emailKey = (googleUser.email || '').toLowerCase().trim();
    const existing = registeredUsers[emailKey];
    const role = existing?.role || targetRole || activeRole || 'food_manufacturer';

    const initials = googleUser.name 
      ? googleUser.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() 
      : 'G';

    const userObj = existing ? {
      ...existing,
      avatarUrl: googleUser.avatarUrl || existing.avatarUrl
    } : {
      id: `usr_g_${Date.now()}`,
      name: googleUser.name || 'Google User',
      email: emailKey,
      role: role,
      orgName: googleUser.orgName || (role === 'farmer_smallbiz' ? 'Agri Producer' : 'Enterprise Entity'),
      subRole: ROLES[role]?.subtitle || 'Google Verified',
      location: 'India',
      fssaiLicense: 'Verified via Google',
      avatarInitials: initials,
      avatarUrl: googleUser.avatarUrl,
      themeColor: ROLE_COLORS[role] || '#059669',
      memberSince: '2026',
      isCustom: true,
      authProvider: 'google'
    };

    const updatedRegistry = { ...registeredUsers, [emailKey]: userObj };
    setRegisteredUsers(updatedRegistry);
    setCurrentUser(userObj);
    setActiveRoleState(role);

    try {
      localStorage.setItem('kavach_registered_users', JSON.stringify(updatedRegistry));
      localStorage.setItem('kavach_auth_user', JSON.stringify(userObj));
    } catch (_) {}

    return { success: true, user: userObj };
  };

  const logoutUser = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('kavach_auth_user');
    } catch (_) {}
  };

  const openAuth = (mode = 'login', role = null) => {
    setAuthMode(mode);
    if (role) setActiveRoleState(role);
    setActiveView('auth');
  };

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
        applySampleDocument,
        currentUser,
        setCurrentUser,
        authMode,
        setAuthMode,
        authModalOpen,
        setAuthModalOpen,
        loginUser,
        signupUser,
        loginWithGoogle,
        registeredUsers,
        logoutUser,
        openAuth,
        DEMO_USERS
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
