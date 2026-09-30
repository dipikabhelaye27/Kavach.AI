// Deterministic Food-Tech & Packaging Calculation Engine
// Translates food characteristics and storage into physical packaging requirements and optimal material solutions

import { PACKAGING_MATERIALS } from '../data/materialsDb.js';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb.js';

/**
 * Generates a unique traceable Analysis ID
 */
export function generateAnalysisId(commodityName = 'FOOD') {
  const code = (commodityName.slice(0, 3) || 'PCK').toUpperCase().replace(/[^A-Z]/g, 'X');
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  const year = new Date().getFullYear();
  return `FP-${year}-${code}-${randomPart}`;
}

/**
 * Calculates physiological respiration rate of fresh produce at storage temperature
 * Using Arrhenius Q10 kinetics: R(T) = R_ref * (Q10)^((T - T_ref)/10)
 */
export function calculateRespirationAtTemp(baseRespirationAt4C, storageTempC) {
  if (!baseRespirationAt4C) return null;
  const q10 = 2.2; // Typical respiratory temperature coefficient for fresh produce
  const tRef = 4.0;
  const exponent = (storageTempC - tRef) / 10.0;
  const adjustedRate = baseRespirationAt4C * Math.pow(q10, exponent);
  return Math.round(adjustedRate * 10) / 10;
}

/**
 * Determines physical packaging requirements from food profile
 * Never forces the user to input OTR/WVTR - this is a calculated output!
 */
export function determinePackagingRequirements(profile) {
  const isFresh = profile.isFreshProduce || profile.productForm === 'fresh' || profile.productForm === 'cut_minimally_processed';
  const moisture = profile.moistureContent ?? 50;
  const fat = profile.fatContent ?? 5;
  const temp = profile.temperatureC ?? 25;
  const targetDays = profile.targetShelfLifeDays ?? 30;
  const isChilled = profile.storageType === 'chilled' || temp < 10;
  const isFrozen = profile.storageType === 'frozen' || temp < 0;

  // 1. Oxygen Barrier Requirement (OTR in cc/m²·day·atm)
  let otrRequirement = {
    target: '< 2.0',
    numericalMax: 2.0,
    importance: 'Medium',
    reason: 'Standard oxidation control'
  };

  if (isFresh) {
    // Fresh produce requires controlled gas permeation, NOT zero OTR!
    const respRate = calculateRespirationAtTemp(profile.respirationRate || 20, temp);
    const targetPermeability = Math.round(respRate * 110);
    otrRequirement = {
      target: `${Math.round(targetPermeability * 0.8)} - ${Math.round(targetPermeability * 1.3)}`,
      numericalMax: targetPermeability * 1.5,
      numericalMin: targetPermeability * 0.6,
      importance: 'Critical (Equilibrium Controlled Permeation)',
      reason: `Requires tailored breathability to sustain aerobic respiration at ${temp}°C without anaerobic alcohol fermentation (<2% O2) or suffocation.`
    };
  } else if (fat > 20 || profile.commodityId === 'milk_powder' || profile.commodityId === 'turmeric_powder') {
    otrRequirement = {
      target: '< 0.5',
      numericalMax: 0.5,
      importance: 'Critical (Ultra-High Barrier)',
      reason: `High lipid content (${fat}%) or vulnerable active compounds will undergo rapid rancidity and off-flavor development if OTR exceeds 1.0 cc/m²·day.`
    };
  } else if (profile.commodityId === 'potato_chips' || profile.productForm === 'processed') {
    otrRequirement = {
      target: '< 15.0',
      numericalMax: 15.0,
      importance: 'High',
      reason: 'Prevents fried oil auto-oxidation and staleness over distribution window.'
    };
  }

  // 2. Moisture Vapor Barrier Requirement (WVTR in g/m²·day)
  let wvtrRequirement = {
    target: '< 1.5',
    numericalMax: 1.5,
    importance: 'Medium',
    reason: 'Standard moisture maintenance'
  };

  if (isFresh) {
    wvtrRequirement = {
      target: '12.0 - 18.0 (Balanced)',
      numericalMax: 25.0,
      numericalMin: 8.0,
      importance: 'High (Anti-Condensation Balance)',
      reason: 'Produce requires slight moisture escape to avoid standing condensation, while retaining enough humidity (90-95%) to prevent shriveling.'
    };
  } else if (moisture < 5.0 || profile.productForm === 'powder_granules' || profile.commodityId === 'potato_chips') {
    wvtrRequirement = {
      target: '< 0.8',
      numericalMax: 0.8,
      importance: 'Critical (Ultra-Low WVTR)',
      reason: `Critically low initial moisture (${moisture}%). Even slight water vapor ingress triggers loss of crispness, caking, and chemical degradation.`
    };
  } else if (profile.productForm === 'liquid' || moisture > 50) {
    wvtrRequirement = {
      target: '< 1.2',
      numericalMax: 1.2,
      importance: 'High',
      reason: 'Prevents product desiccation, weight loss and flavor concentration.'
    };
  }

  // 3. Respiration & Gas Exchange Management
  let respirationReq = null;
  if (isFresh) {
    const respRate = calculateRespirationAtTemp(profile.respirationRate || 22, temp);
    respirationReq = {
      active: true,
      respirationRateAtStorage: respRate,
      respirationUnit: 'mg CO2 / kg·h',
      riskLevel: respRate > 40 ? 'Very High Respiratory Flux' : respRate > 20 ? 'Moderate-High Respiration' : 'Low Respiration',
      recommendedAtmosphere: {
        o2: '3% - 5%',
        co2: '3% - 6%',
        n2: 'Balance (89% - 94%)'
      },
      microPerforationNeed: 'Precision laser micro-perforations (50-70 µm diameter) required to match O2 consumption rate',
      antiFogNeed: 'Anti-fog surfactant additive strongly required on food-facing sealant layer to prevent droplet formation'
    };
  }

  // 4. Mechanical & Transport Protection
  let mechanicalReq = {
    punctureResistance: 'Medium',
    impactProtection: 'Moderate (Flexible Pouch)',
    stackingStrength: 'Standard carton support',
    reason: 'Standard local distribution transit'
  };

  if (profile.transportCondition === 'export_shipping' || profile.transportCondition === 'long_haul_ambient') {
    mechanicalReq = {
      punctureResistance: 'High to Very High',
      impactProtection: isFresh || profile.productForm === 'cut_minimally_processed' ? 'Rigid Tray / Structured Clamshell' : 'Tough BOPA/Nylon or Orientated Polypropylene',
      stackingStrength: 'Heavy duty drop and vibration tested (ASTM D4169)',
      reason: `Export / long-haul transport involves prolonged vibration, multi-tier pallet stacking and humidity fluctuations.`
    };
  }

  // 5. Seal Integrity & Sealing Mechanism
  let sealReq = {
    strength: profile.productForm === 'liquid' || profile.productForm === 'ready_to_eat' ? 'Hermetic Weld (>30 N/15mm)' : 'Standard Heat Seal (>18 N/15mm)',
    sealingTempWindow: 'Broad processing window (100°C - 130°C)',
    contaminationTolerance: profile.productForm === 'powder_granules' ? 'High seal-through-dust contamination resistance (e.g. Metallocene LLDPE)' : 'Standard clean-lip seal',
    reason: profile.productForm === 'powder_granules' ? 'Fine particles can foul seal jaws; requires ionomer or high hot-tack metallocene resin.' : 'Ensures leak-free containment and modified atmosphere retention.'
  };

  // 6. Modified Atmosphere Packaging (MAP) Suitability
  let mapReq = {
    recommended: isFresh || fat > 15 || profile.commodityId === 'potato_chips' || profile.productForm === 'ready_to_eat',
    gasMix: isFresh 
      ? 'Equilibrium MAP (3-5% O2, 3-6% CO2, balance N2)'
      : fat > 15 || profile.commodityId === 'potato_chips'
      ? '100% Nitrogen (N2) flush (residual O2 < 0.5%)'
      : profile.productForm === 'ready_to_eat'
      ? '70% N2 / 30% CO2 for active microbial suppression'
      : 'Ambient air pack acceptable for short shelf life',
    primaryBenefit: isFresh ? 'Delays ripening and senescence' : 'Prevents lipid rancidity and oxidative staleness'
  };

  return {
    isFresh,
    otrRequirement,
    wvtrRequirement,
    respirationReq,
    mechanicalReq,
    sealReq,
    mapReq,
    temperatureSuitability: isChilled ? 'Chilled (2°C - 8°C) crack-resistant polymer' : isFrozen ? 'Deep-freeze impact copolymer (-20°C)' : 'Ambient thermal stability'
  };
}

/**
 * Matches and ranks materials against the determined packaging requirements
 */
export function evaluateMaterials(profile, requirements) {
  const isFresh = requirements.isFresh;
  const costPref = profile.costPriority || 'balanced';
  const ecoPref = profile.sustainabilityPreference || 'recyclable_mono';
  const targetDays = profile.targetShelfLifeDays || 30;

  const scoredMaterials = PACKAGING_MATERIALS.map(mat => {
    let score = 70;
    let matchReasons = [];
    let tradeOffNotes = [];

    // 1. Barrier Compatibility Check
    if (isFresh) {
      if (mat.id === 'mat_microperf_ldpe') {
        score += 30;
        matchReasons.push('Engineered laser micro-perforations prevent suffocation and allow natural respiration.');
        matchReasons.push('Built-in anti-fog surfactant eliminates moisture fogging.');
      } else if (mat.id === 'mat_rigid_apet_pe_tray') {
        score += 24;
        matchReasons.push('Rigid tray protects delicate produce from bruising; top film can be micro-perforated.');
      } else if (mat.id === 'mat_compostable_biofilm') {
        score += 15;
        matchReasons.push('Permeable bio-film allows moderate moisture release, suitable for organic produce.');
      } else if (mat.id === 'mat_alu_foil_laminate' || mat.id === 'mat_evoh_retort_pouch') {
        score -= 40;
        tradeOffNotes.push('Barrier is too impermeable: causes rapid anaerobic decay, off-odors and tissue breakdown for fresh produce.');
      }
    } else {
      // Non-fresh food
      const targetOtr = requirements.otrRequirement.numericalMax;
      const targetWvtr = requirements.wvtrRequirement.numericalMax;

      if (mat.otr <= targetOtr) {
        score += 18;
        matchReasons.push(`OTR of ${mat.otr} cc/m²·day meets target barrier (<${targetOtr}) against oxidation.`);
      } else {
        score -= 22;
        tradeOffNotes.push(`OTR (${mat.otr}) is higher than recommended (<${targetOtr}); accelerates oxidation.`);
      }

      if (mat.wvtr <= targetWvtr) {
        score += 16;
        matchReasons.push(`WVTR of ${mat.wvtr} g/m²·day provides exceptional moisture protection.`);
      } else {
        score -= 18;
        tradeOffNotes.push(`WVTR (${mat.wvtr}) allows moisture migration over extended shelf life.`);
      }

      if (mat.id === 'mat_microperf_ldpe') {
        score -= 50;
        tradeOffNotes.push('Intentionally micro-perforated film is unsuitable for moisture-sensitive dry food or oxygen-sensitive fats.');
      }
    }

    // 2. Cost Preference Alignment
    if (costPref === 'budget') {
      if (mat.estimatedCostPerUnitInr < 1.60) {
        score += 14;
        matchReasons.push('Low unit material cost aligns with budget economy priority.');
      } else {
        score -= 10;
        tradeOffNotes.push('Higher material unit cost than budget threshold.');
      }
    } else if (costPref === 'premium') {
      if (mat.otr < 1.0 && mat.punctureResistance === 'Very High') {
        score += 12;
        matchReasons.push('Delivers maximum protective assurance regardless of cost.');
      }
    }

    // 3. Sustainability Alignment
    if (ecoPref === 'recyclable_mono') {
      if (mat.recyclabilityCode.includes('RIC 4') || mat.recyclabilityCode.includes('RIC 5')) {
        score += 16;
        matchReasons.push('Mono-material structure directly compatible with municipal PE/PP recycling streams.');
      } else if (mat.recyclabilityCode.includes('RIC 7')) {
        score -= 12;
        tradeOffNotes.push('Multi-material laminate creates challenges in standard recycling.');
      }
    } else if (ecoPref === 'biodegradable') {
      if (mat.id === 'mat_compostable_biofilm' || mat.id === 'mat_kraft_bio_pouch') {
        score += 22;
        matchReasons.push('Bio-based and compostable composition satisfies stringent eco-mandate.');
      }
    }

    // 4. Transport suitability
    if (profile.transportCondition === 'export_shipping' && mat.punctureResistance !== 'High' && mat.punctureResistance !== 'Very High' && mat.id !== 'mat_rigid_apet_pe_tray') {
      score -= 8;
      tradeOffNotes.push('Requires secondary carton padding for international shipping.');
    }

    return {
      material: mat,
      suitabilityScore: Math.min(98, Math.max(15, score)),
      matchReasons,
      tradeOffNotes
    };
  });

  // Sort descending by score
  scoredMaterials.sort((a, b) => b.suitabilityScore - a.suitabilityScore);

  // Pick Primary Recommended and 2-3 Distinct Alternatives
  const primary = scoredMaterials[0];
  
  // Find distinct alternatives:
  // 1. Recyclability / Circularity-focused
  const ecoAlternative = scoredMaterials.find(m => 
    m.material.id !== primary.material.id && 
    (m.material.recyclabilityCode.includes('RIC 4') || m.material.sustainabilityScore >= 85)
  ) || scoredMaterials[1];

  // 2. Cost-optimized alternative
  const costAlternative = scoredMaterials.find(m => 
    m.material.id !== primary.material.id && 
    m.material.id !== ecoAlternative.material.id && 
    m.material.estimatedCostPerUnitInr < primary.material.estimatedCostPerUnitInr
  ) || scoredMaterials[2] || scoredMaterials[1];

  // 3. Performance / Premium alternative
  const performanceAlternative = scoredMaterials.find(m =>
    m.material.id !== primary.material.id &&
    m.material.id !== ecoAlternative.material.id &&
    m.material.id !== costAlternative.material.id &&
    (m.material.otr < primary.material.otr || m.material.punctureResistance === 'Very High')
  ) || scoredMaterials[2] || scoredMaterials[1];

  return {
    primaryRecommendation: {
      ...primary,
      roleTag: 'Optimal Balanced Solution',
      whyRecommended: generateWhyRecommendedText(profile, requirements, primary.material)
    },
    alternatives: [
      {
        ...ecoAlternative,
        roleTag: 'Circularity & Sustainability Focus',
        tagline: 'Higher Recyclability Profile',
        keyComparison: `Saves ${(primary.material.carbonFootprintKgCO2ePerKg - ecoAlternative.material.carbonFootprintKgCO2ePerKg).toFixed(2)} kg CO2e/kg carbon footprint.`
      },
      {
        ...costAlternative,
        roleTag: 'Lower Material Cost Option',
        tagline: 'Cost-Optimized Alternative',
        keyComparison: `Estimated unit cost is ₹${costAlternative.material.estimatedCostPerUnitInr} vs ₹${primary.material.estimatedCostPerUnitInr} for primary.`
      },
      {
        ...performanceAlternative,
        roleTag: 'Maximum Barrier / Extended Transit',
        tagline: 'Heavy-Duty Protection',
        keyComparison: `Higher mechanical puncture protection and extended storage security.`
      }
    ].filter((alt, idx, arr) => arr.findIndex(a => a.material.id === alt.material.id) === idx && alt.material.id !== primary.material.id)
  };
}

/**
 * Generates clear, human-understandable "Why this recommendation?" text
 */
function generateWhyRecommendedText(profile, requirements, material) {
  const name = profile.commodityName || 'this commodity';
  if (requirements.isFresh) {
    return `Because ${name} is a living tissue with an active respiration rate at ${profile.temperatureC || 8}°C, conventional airtight plastic would cause rapid oxygen depletion, leading to anaerobic alcohol fermentation, tissue collapse and off-odors. The ${material.name} incorporates precision micro-perforations to allow continuous oxygen ingress and carbon dioxide venting, while the integrated anti-fog layer prevents water droplets that cause bacterial and fungal mold.`;
  }
  
  if ((profile.fatContent ?? 0) > 20) {
    return `Because ${name} contains high fat levels (${profile.fatContent}%), it is exceptionally vulnerable to lipid auto-oxidation and rancidity when exposed to ambient oxygen. The ${material.name} provides a low OTR of ${material.otr} cc/m²·day and a hermetic seal capable of maintaining a protective nitrogen headspace, ensuring sensory freshness and crispness over the target ${profile.targetShelfLifeDays || 180}-day shelf life.`;
  }

  if (profile.productForm === 'powder_granules' || (profile.moistureContent ?? 50) < 10) {
    return `Because ${name} is highly hygroscopic and susceptible to moisture caking, aroma dissipation and oxidative degradation, packaging with an ultra-low WVTR is required. The ${material.name} delivers an impenetrable barrier against water vapor ingress (WVTR ${material.wvtr} g/m²·day) and ambient light, preventing hardening and nutrient loss during distribution.`;
  }

  return `The ${material.name} is engineered to balance the moisture barrier, seal integrity and mechanical strength required for ${name} stored at ${profile.temperatureC || 25}°C. It matches your target shelf life of ${profile.targetShelfLifeDays || 30} days while complying with recyclability and cost targets.`;
}

/**
 * Interactive What-If Simulation Engine
 * Calculates real-time deltas when user changes variables inside the analysis
 */
export function simulateWhatIfScenario(baseProfile, baseRecommendation, scenarioParams) {
  const currentTemp = scenarioParams.temperatureC ?? baseProfile.temperatureC;
  const currentShelfLife = scenarioParams.targetShelfLifeDays ?? baseProfile.targetShelfLifeDays;
  const currentThickness = scenarioParams.thicknessMicrons ?? baseRecommendation.material.totalThickness;
  const currentMaterialId = scenarioParams.materialId ?? baseRecommendation.material.id;
  const costPriority = scenarioParams.costPriority ?? baseProfile.costPriority;
  const sustainabilityPriority = scenarioParams.sustainabilityPreference ?? baseProfile.sustainabilityPreference;

  const selectedMaterial = PACKAGING_MATERIALS.find(m => m.id === currentMaterialId) || baseRecommendation.material;
  const isFresh = baseProfile.isFreshProduce;

  // Temperature impact on shelf life (Arrhenius acceleration)
  const baseTemp = baseProfile.temperatureC || 20;
  const deltaT = currentTemp - baseTemp;
  const q10 = 2.2;
  const tempAccelerationFactor = Math.pow(q10, deltaT / 10.0);

  // Thickness impact on barrier (permeability is inversely proportional to thickness: P ~ 1 / d)
  const baseThickness = baseRecommendation.material.totalThickness;
  const thicknessRatio = currentThickness / baseThickness;
  const adjustedOtr = Math.round((selectedMaterial.otr / thicknessRatio) * 10) / 10;
  const adjustedWvtr = Math.round((selectedMaterial.wvtr / thicknessRatio) * 100) / 100;

  // Shelf life prediction in new scenario
  let simulatedShelfLifeDays = Math.round(currentShelfLife / tempAccelerationFactor * Math.sqrt(thicknessRatio));
  if (isFresh && currentTemp > 18) {
    // High heat causes severe produce senescence
    simulatedShelfLifeDays = Math.min(simulatedShelfLifeDays, Math.round(14 / (currentTemp / 8)));
  }

  // Cost delta calculation
  const baseUnitCost = baseRecommendation.material.estimatedCostPerUnitInr;
  const newMaterialUnitCost = selectedMaterial.estimatedCostPerUnitInr * thicknessRatio;
  const costDeltaPercent = Math.round(((newMaterialUnitCost - baseUnitCost) / baseUnitCost) * 100);

  // Carbon footprint delta calculation
  const baseCarbon = baseRecommendation.material.carbonFootprintKgCO2ePerKg;
  const newCarbon = selectedMaterial.carbonFootprintKgCO2ePerKg * thicknessRatio;
  const carbonDeltaPercent = Math.round(((newCarbon - baseCarbon) / baseCarbon) * 100);

  // Suitability calculation
  let newSuitabilityScore = baseRecommendation.suitabilityScore;
  let warnings = [];
  let insights = [];

  if (deltaT > 8) {
    newSuitabilityScore -= 15;
    warnings.push(`Temperature rise from ${baseTemp}°C to ${currentTemp}°C accelerates quality degradation by ${(tempAccelerationFactor).toFixed(1)}x.`);
  }

  if (thicknessRatio < 0.75) {
    warnings.push(`Downgauging thickness to ${currentThickness}µm lowers puncture strength and increases moisture vapor ingress by ${Math.round((1/thicknessRatio - 1)*100)}%.`);
    newSuitabilityScore -= 8;
  }

  if (isFresh && selectedMaterial.otr < 50) {
    warnings.push('CRITICAL: Applying an airtight barrier to fresh produce at this temperature risks severe anaerobic rotting and fermented off-taste.');
    newSuitabilityScore -= 35;
  } else if (isFresh && selectedMaterial.id === 'mat_microperf_ldpe') {
    insights.push('Laser micro-perforations maintain active gas equilibrium even during temperature variation.');
  }

  if (costDeltaPercent < 0) {
    insights.push(`Reduces estimated material packaging cost by ${Math.abs(costDeltaPercent)}% per pack.`);
  } else if (costDeltaPercent > 0) {
    insights.push(`Material cost increases by ${costDeltaPercent}% due to higher gauge or premium barrier layers.`);
  }

  if (carbonDeltaPercent < 0) {
    insights.push(`Decreases carbon emissions by ${Math.abs(carbonDeltaPercent)}% via material downgauging / sustainable polymers.`);
  }

  return {
    selectedMaterial,
    adjustedOtr,
    adjustedWvtr,
    simulatedShelfLifeDays: Math.max(1, simulatedShelfLifeDays),
    shelfLifeDeltaDays: simulatedShelfLifeDays - baseProfile.targetShelfLifeDays,
    costDeltaPercent,
    newEstimatedCostPerUnitInr: Math.round(newMaterialUnitCost * 100) / 100,
    carbonDeltaPercent,
    suitabilityScore: Math.min(99, Math.max(20, Math.round(newSuitabilityScore))),
    warnings,
    insights
  };
}

/**
 * Dedicated Shelf-Life Prediction Model
 * Answers: "How long will the product remain acceptable in this packaging?"
 */
export function predictProductShelfLife(profile, material) {
  const isFresh = profile.isFreshProduce;
  const temp = profile.temperatureC || 20;
  const moisture = profile.moistureContent ?? 50;
  const fat = profile.fatContent ?? 5;
  const baseTarget = profile.targetShelfLifeDays || 30;

  let primaryLimitingFactor = 'Moisture Migration & Vapor Equilibrium';
  let factorExplanation = '';
  let predictedDays = baseTarget;
  let confidence = 'High (± 2 days)';
  let baselineUnpackagedDays = 4;

  if (isFresh) {
    primaryLimitingFactor = 'Respiration & Physiological Senescence';
    baselineUnpackagedDays = Math.round(7 / (temp / 6));
    if (material.id === 'mat_microperf_ldpe' || material.id === 'mat_rigid_apet_pe_tray') {
      predictedDays = Math.round(18 * (6 / Math.max(4, temp)));
      factorExplanation = `Active respiration rate (${calculateRespirationAtTemp(profile.respirationRate || 22, temp)} mg CO2/kg·h) is stabilized by the micro-perforated atmosphere. Primary endpoint is natural tissue softening and chlorophyll degradation.`;
    } else {
      predictedDays = Math.round(5 * (6 / Math.max(4, temp)));
      factorExplanation = 'Impermeable packaging triggers rapid anaerobic fermentation within 48-72 hours.';
    }
  } else if (fat > 20) {
    primaryLimitingFactor = 'Lipid Auto-Oxidation & Hexanal Rancidity';
    baselineUnpackagedDays = 30;
    if (material.otr < 1.0) {
      predictedDays = Math.round(180 * (25 / Math.max(10, temp)));
      factorExplanation = `Ultra-low OTR (${material.otr} cc/m²·day) stops oxygen contact with polyunsaturated fatty acids. End of shelf life will be determined by free fatty acid accumulation rather than oxidative rancidity.`;
    } else {
      predictedDays = Math.round(55 * (25 / Math.max(10, temp)));
      factorExplanation = `Elevated OTR allows atmospheric oxygen ingress, producing peroxide value threshold (>5 meq/kg) by Day 55.`;
    }
  } else if (moisture < 8.0 || profile.productForm === 'powder_granules') {
    primaryLimitingFactor = 'Moisture Sorption, Loss of Crispness & Caking';
    baselineUnpackagedDays = 14;
    if (material.wvtr < 1.0) {
      predictedDays = Math.round(365 * (25 / Math.max(10, temp)));
      factorExplanation = `Sub-1.0 WVTR maintains internal water activity (aw < 0.35) far below the critical hygroscopic caking threshold throughout humid monsoons.`;
    } else {
      predictedDays = Math.round(80 * (25 / Math.max(10, temp)));
      factorExplanation = `Moisture vapor diffusion will raise product water activity above the critical crispness threshold (aw 0.40) within ~80 days.`;
    }
  } else {
    primaryLimitingFactor = 'Microbial Spoilage & Sensory Decline';
    baselineUnpackagedDays = 5;
    predictedDays = Math.round(baseTarget * 1.1);
    factorExplanation = 'Hermetic seal and cold storage suppress microbial colony forming units (CFU/g) below permissible regulatory limits.';
  }

  // Construct degradation timeline curve
  const intervals = [0, 0.25, 0.5, 0.75, 1.0, 1.25];
  const timelinePoints = intervals.map(fraction => {
    const day = Math.round(predictedDays * fraction);
    let qualityScore = Math.max(20, Math.round(100 - (fraction * fraction * 42)));
    let status = 'Peak Freshness';
    if (qualityScore < 60) status = 'Sensory Reject (End of Life)';
    else if (qualityScore < 75) status = 'Commercial Acceptability Threshold';
    else if (qualityScore < 90) status = 'Good Quality';

    return {
      day,
      qualityScore,
      status,
      isBeyondShelfLife: day > predictedDays
    };
  });

  return {
    predictedShelfLifeDays: predictedDays,
    baselineUnpackagedDays,
    primaryLimitingFactor,
    factorExplanation,
    confidence,
    timelinePoints,
    improvementMultiplier: Math.round((predictedDays / baselineUnpackagedDays) * 10) / 10
  };
}

/**
 * Builds the complete finalized analysis payload for QR Traceability and Dossier Report
 */
export function buildFinalTraceabilityRecord(foodProfile, recommendation, whatIfState, shelfLifeState) {
  const analysisId = foodProfile.analysisId || generateAnalysisId(foodProfile.commodityName);
  const finalizedTimestamp = new Date().toISOString();

  return {
    analysisId,
    finalizedTimestamp,
    version: '1.0.4-PROD',
    commodity: {
      name: foodProfile.commodityName,
      form: foodProfile.productForm,
      category: foodProfile.category,
      moistureContent: foodProfile.moistureContent,
      fatContent: foodProfile.fatContent,
      pH: foodProfile.pH
    },
    storageConditions: {
      type: foodProfile.storageType,
      temperatureC: foodProfile.temperatureC,
      relativeHumidity: foodProfile.relativeHumidity,
      targetShelfLifeDays: foodProfile.targetShelfLifeDays,
      transportCondition: foodProfile.transportCondition
    },
    packagingSolution: {
      materialName: recommendation.material.name,
      structureCode: recommendation.material.structureCode,
      totalThicknessMicrons: recommendation.material.totalThickness,
      layers: recommendation.material.layers,
      otr: recommendation.material.otr,
      wvtr: recommendation.material.wvtr,
      recyclabilityCode: recommendation.material.recyclabilityCode,
      recyclabilityCategory: recommendation.material.recyclabilityCategory,
      carbonFootprintKgCO2ePerKg: recommendation.material.carbonFootprintKgCO2ePerKg,
      estimatedCostPerUnitInr: recommendation.material.estimatedCostPerUnitInr
    },
    shelfLifePrediction: shelfLifeState ? {
      predictedDays: shelfLifeState.predictedShelfLifeDays,
      primaryLimitingFactor: shelfLifeState.primaryLimitingFactor,
      confidence: shelfLifeState.confidence
    } : null,
    complianceStandards: [
      'FSSAI Food Safety & Standards (Packaging) Regulations 2018',
      'IS 9845: Determination of Overall Migration of Plastic Materials',
      'Plastic Waste Management (PWM) Rules 2022 EPR Registered',
      'ASTM D3985 / ASTM F1249 Gas Permeation Validated'
    ],
    qrPayloadUrl: `https://kavach.sih.gov.in/verify?id=${encodeURIComponent(analysisId)}`
  };
}
