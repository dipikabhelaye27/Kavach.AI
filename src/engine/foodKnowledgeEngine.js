// Intelligent Food Science Knowledge Engine & Document Spec Parser
// Analyzes food commodities, filenames, and lab test reports to infer valid biochemical parameters

import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb.js';

/**
 * Normalizes text for matching
 */
function cleanText(str) {
  if (!str) return '';
  return str.toLowerCase().replace(/[^a-z0-9]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Searches the commodity database using exact, alias, and substring matching
 */
export function matchFoodCommodity(query) {
  if (!query) return null;
  const cleaned = cleanText(query);

  // 1. Direct ID match
  const directId = FOOD_COMMODITIES.find(c => c.id === query || c.id === cleaned.replace(/\s+/g, '_'));
  if (directId) return directId;

  // 2. Direct name or alias match
  for (const c of FOOD_COMMODITIES) {
    const cNameClean = cleanText(c.name);
    if (cNameClean === cleaned || cleaned.includes(cNameClean) || (cleaned.length > 6 && cNameClean.includes(cleaned))) {
      return c;
    }
    if (c.aliases && c.aliases.some(alias => {
      const aliasClean = cleanText(alias);
      return aliasClean === cleaned || cleaned.includes(aliasClean);
    })) {
      return c;
    }
  }

  // 3. Substring keyword heuristics for major food groups
  if (cleaned.includes('sweet') && (cleaned.includes('potato') || cleaned.includes('tuber') || cleaned.includes('shakarkand'))) {
    return FOOD_COMMODITIES.find(c => c.id === 'sweet_potato');
  }
  if (cleaned.includes('sweetpotato')) {
    return FOOD_COMMODITIES.find(c => c.id === 'sweet_potato');
  }
  if (cleaned.includes('chakali') || cleaned.includes('chakli') || cleaned.includes('murukku')) {
    return FOOD_COMMODITIES.find(c => c.id === 'chakali_murukku');
  }
  if (cleaned.includes('tomato')) {
    return FOOD_COMMODITIES.find(c => c.id === 'cherry_tomato');
  }
  if (cleaned.includes('mango')) {
    return FOOD_COMMODITIES.find(c => c.id === 'alphonso_mango');
  }
  if (cleaned.includes('cashew') || cleaned.includes('kaju')) {
    return FOOD_COMMODITIES.find(c => c.id === 'roasted_cashews');
  }
  if (cleaned.includes('turmeric') || cleaned.includes('haldi')) {
    return FOOD_COMMODITIES.find(c => c.id === 'turmeric_powder');
  }
  if (cleaned.includes('paneer')) {
    return FOOD_COMMODITIES.find(c => c.id === 'fresh_paneer');
  }
  if (cleaned.includes('chip') && (cleaned.includes('potato') || cleaned.includes('wafer'))) {
    return FOOD_COMMODITIES.find(c => c.id === 'potato_chips');
  }
  if (cleaned.includes('salad') || cleaned.includes('lettuce') || cleaned.includes('greens')) {
    return FOOD_COMMODITIES.find(c => c.id === 'fresh_cut_salad');
  }

  return null;
}

/**
 * Extracts numerical biochemical parameters from raw text / lab reports
 */
export function extractParametersFromText(text) {
  if (!text) return {};
  const extracted = {};

  // Moisture: e.g. "Moisture: 77.2%", "Moisture content: 2.8% w/w", "Water: 94%"
  const moistureMatch = text.match(/(?:moisture(?:\s*content)?|water(?:\s*content)?|humidity)[^\d\n\r]{0,25}(\d+(?:\.\d+)?)\s*%/i);
  if (moistureMatch) {
    const val = parseFloat(moistureMatch[1]);
    if (!isNaN(val) && val >= 0 && val <= 100) extracted.moistureContent = val;
  }

  // Fat / Lipids: e.g. "Total Fat: 28.5%", "Lipids: 46.5%", "Oil content: 33%"
  const fatMatch = text.match(/(?:fat(?:\s*content)?|lipid(?:s)?|oil(?:\s*content)?)[^\d\n\r]{0,25}(\d+(?:\.\d+)?)\s*%/i);
  if (fatMatch) {
    const val = parseFloat(fatMatch[1]);
    if (!isNaN(val) && val >= 0 && val <= 100) extracted.fatContent = val;
  }

  // Water activity: e.g. "aw: 0.24", "Water activity (aw): 0.98", "a_w = 0.30"
  const awMatch = text.match(/(?:water\s*activity|a[\s_]*w|aw)[^\d\n\r]{0,15}(0\.\d{1,4})/i);
  if (awMatch) {
    const val = parseFloat(awMatch[1]);
    if (!isNaN(val) && val > 0 && val <= 1.0) extracted.waterActivity = val;
  }

  // pH: e.g. "pH: 5.9", "pH 4.38"
  const phMatch = text.match(/pH[^\d\n\r]{0,10}(\d+(?:\.\d+)?)/i);
  if (phMatch) {
    const val = parseFloat(phMatch[1]);
    if (!isNaN(val) && val >= 1.0 && val <= 14.0) extracted.pH = val;
  }

  // Respiration rate: e.g. "Respiration: 21.4 mg CO2/kg", "25 mg CO2/kg·h"
  const respMatch = text.match(/(\d+(?:\.\d+)?)\s*(?:mg\s*CO2\s*\/?\s*kg|mg\s*co2)/i);
  if (respMatch) {
    const val = parseFloat(respMatch[1]);
    if (!isNaN(val)) extracted.respirationRate = val;
  }

  // Shelf life: e.g. "Shelf life: 120 Days", "Target: 6 months", "180 days"
  const shelfLifeMatch = text.match(/(?:shelf[\s-]*life|target[\s-]*life|best[\s-]*before)[^\d\n\r]{0,20}(\d+)\s*(days?|months?|d|m|weeks?)/i);
  if (shelfLifeMatch) {
    let days = parseInt(shelfLifeMatch[1], 10);
    const unit = shelfLifeMatch[2].toLowerCase();
    if (unit.startsWith('month') || unit === 'm') days *= 30;
    if (unit.startsWith('week')) days *= 7;
    if (!isNaN(days) && days > 0) extracted.targetShelfLifeDays = days;
  }

  // Temperature: e.g. "Storage: 15°C", "Temp: 8 °C", "25°C"
  const tempMatch = text.match(/(?:storage\s*temp(?:erature)?|temp(?:erature)?)[^\d\n\r]{0,15}(\d+)\s*°?\s*C/i);
  if (tempMatch) {
    const val = parseInt(tempMatch[1], 10);
    if (!isNaN(val)) extracted.temperatureC = val;
  }

  return extracted;
}

/**
 * Master Food Profiler: Given any food name, filename, or document text,
 * builds a verified, scientifically sound FoodProfile suitable for packaging calculations
 */
export function inferFoodCommodityProfile(nameOrFileName = '', rawContent = '') {
  // 1. Clean and clean up the candidate name
  let candidateName = nameOrFileName
    .replace(/\.[a-z0-9]+$/i, '') // strip extension
    .replace(/[_-]/g, ' ')
    .replace(/(spec|sheet|report|lab|analysis|certificate|lot|batch|export|quality|sample|final)/gi, '')
    .trim();

  if (!candidateName) candidateName = 'Custom Food Commodity';

  // Format capitalized words
  candidateName = candidateName
    .split(' ')
    .filter(Boolean)
    .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ');

  const fullTextToScan = `${nameOrFileName} ${rawContent}`.toLowerCase();
  const directCommodity = matchFoodCommodity(candidateName) || matchFoodCommodity(fullTextToScan);
  const parsedNumerical = extractParametersFromText(rawContent);

  // If matched a known commodity in the DB:
  if (directCommodity) {
    const isFresh = directCommodity.isFreshProduce;
    return {
      commodityId: directCommodity.id,
      commodityName: directCommodity.name,
      category: directCommodity.category,
      productForm: directCommodity.defaultForm,
      isFreshProduce: isFresh,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? directCommodity.typicalMoisture,
      waterActivity: parsedNumerical.waterActivity ?? directCommodity.waterActivity,
      fatContent: parsedNumerical.fatContent ?? directCommodity.fatContent,
      pH: parsedNumerical.pH ?? directCommodity.pH,
      respirationRate: isFresh ? (parsedNumerical.respirationRate ?? directCommodity.respirationData?.respirationRate_4C ?? 18.0) : null,
      storageType: parsedNumerical.temperatureC !== undefined 
        ? (parsedNumerical.temperatureC <= 10 ? 'chilled' : 'ambient') 
        : directCommodity.defaultStorage.type,
      temperatureC: parsedNumerical.temperatureC ?? directCommodity.defaultStorage.temperatureC,
      relativeHumidity: directCommodity.defaultStorage.relativeHumidity,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? directCommodity.defaultStorage.targetShelfLifeDays,
      transportCondition: directCommodity.defaultStorage.transportCondition,
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: directCommodity.baselinePackaging,
      packagingFormat: isFresh ? 'thermoformed_tray' : 'standup_pouch',
      localMaterialPreference: true,
      vulnerabilities: directCommodity.vulnerabilities,
      provenance: {
        commodityName: 'catalog-matched',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'catalog-baseline',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'catalog-baseline',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'catalog-baseline',
        pH: parsedNumerical.pH ? 'document-extracted' : 'catalog-baseline',
        storageType: 'catalog-baseline',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'catalog-baseline',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'catalog-baseline',
        transportCondition: 'catalog-baseline'
      }
    };
  }

  // 2. Comprehensive Heuristic Classification for Custom & Edge Case Foods
  const isGrainPulseKeyword = /(rice|basmati|paddy|wheat|grain|cereal|pulse|dal|daal|lentil|chana|oat|barley|corn|maize|millet|ragi|quinoa|sorghum|soybean|pasta|noodle)/i.test(fullTextToScan);
  const isMeatSeafoodKeyword = /(meat|chicken|poultry|mutton|beef|pork|fish|seafood|prawn|shrimp|salmon|tuna|crab|fillet|ham|bacon|sausage)/i.test(fullTextToScan);
  const isBakeryKeyword = /(bread|bun|cake|muffin|pastry|croissant|doughnut|loaf|toast|confectionery|chocolate|candy)/i.test(fullTextToScan);
  const isOilKeyword = /(oil|ghee|butter|margarine|shortening|tallow)/i.test(fullTextToScan);
  const isCoffeeTeaKeyword = /(coffee|tea|green tea|espresso|cocoa|chamomile)/i.test(fullTextToScan);
  const isFreshKeyword = /(fresh|raw|fruit|vegetable|tuber|root|leaf|greens|berry|harvest|produce|crop|whole|apple|banana|potato|onion|carrot|citrus|orange|grape|tomato|mango|spinach|cucumber|garlic|ginger|pear|plum|peach|melon|watermelon|papaya)/i.test(fullTextToScan);
  const isSnackKeyword = /(fried|fry|snack|chips|crisp|namkeen|sev|bhujia|chakli|murukku|farsan|roasted|crunchy|extruded|baked|biscuit|cookie|cracker|wafer|nuts|almond|walnut|peanut)/i.test(fullTextToScan);
  const isPowderKeyword = /(powder|flour|spice|masala|ground|granule|atta|maida|besan|chilli|turmeric|salt|sugar|mix|protein|curry|coriander|cumin|pepper|cardamom)/i.test(fullTextToScan);
  const isDairyLiquidKeyword = /(dairy|milk|paneer|cheese|curd|yogurt|cream|juice|beverage|sauce|paste|puree|ketchup|mayonnaise|honey|syrup)/i.test(fullTextToScan);

  // Edge Case 1: Grains, Cereals & Pulses (e.g. Rice, Wheat, Dal, Quinoa)
  if (isGrainPulseKeyword) {
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Grains, Cereals & Pulses',
      productForm: 'powder_granules',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 12.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.58,
      fatContent: parsedNumerical.fatContent ?? 1.5,
      pH: parsedNumerical.pH ?? 6.4,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 24,
      relativeHumidity: 60,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 365,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Standard woven polypropylene bag or LDPE liner',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      vulnerabilities: [
        'Hygroscopic moisture uptake triggering mold growth and mycotoxin formation',
        'Weevil and pest insect infestation penetrating low-barrier packaging',
        'Oxidative rancidity of free fatty acids in bran layer over extended storage',
        'Grain kernel cracking and dust generation during high-speed handling'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-grain',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-grain',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-grain',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-grain',
        storageType: 'ai-inferred-grain',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-grain',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-grain',
        transportCondition: 'ai-inferred-grain'
      }
    };
  }

  // Edge Case 2: Meat, Poultry & Seafood
  if (isMeatSeafoodKeyword) {
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Meat, Poultry & Seafood',
      productForm: 'fresh',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 74.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.99,
      fatContent: parsedNumerical.fatContent ?? 9.5,
      pH: parsedNumerical.pH ?? 5.8,
      respirationRate: null,
      storageType: 'chilled',
      temperatureC: parsedNumerical.temperatureC ?? 2,
      relativeHumidity: 90,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 12,
      transportCondition: 'cold_chain',
      costPriority: 'premium',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Expanded polystyrene tray with cling PVC stretch wrap',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      vulnerabilities: [
        'Rapid psychrotrophic bacterial growth (Pseudomonas spp.) under aerobic conditions',
        'Myoglobin oxidation causing grey/brown discoloration of fresh muscle surface',
        'Exudative purge / drip loss requiring liquid absorbent pad integration',
        'Strict dependency on hermetic barrier and uninterrupted cold chain'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-meat',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-meat',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-meat',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-meat',
        storageType: 'ai-inferred-meat',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-meat',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-meat',
        transportCondition: 'ai-inferred-meat'
      }
    };
  }

  // Edge Case 3: Bakery & Confectionery
  if (isBakeryKeyword) {
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Bakery & Confectionery',
      productForm: 'processed',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 26.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.82,
      fatContent: parsedNumerical.fatContent ?? 6.0,
      pH: parsedNumerical.pH ?? 5.6,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 22,
      relativeHumidity: 65,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 14,
      transportCondition: 'local_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Micro-perforated polypropylene or bread bag with twist tie',
      packagingFormat: 'pillow_pouch',
      localMaterialPreference: true,
      vulnerabilities: [
        'Starch retrogradation and moisture migration causing crumb staling and firmness',
        'Fungal mold spore growth (Penicillium, Aspergillus) in humid package headspace',
        'Loss of crust crispness due to ambient moisture permeation',
        'Crush damage requiring structural cushion protection'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-bakery',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-bakery',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-bakery',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-bakery',
        storageType: 'ai-inferred-bakery',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-bakery',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-bakery',
        transportCondition: 'ai-inferred-bakery'
      }
    };
  }

  // Edge Case 4: Edible Oils & Fats
  if (isOilKeyword) {
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Dairy & Liquids',
      productForm: 'liquid',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 0.1,
      waterActivity: parsedNumerical.waterActivity ?? 0.05,
      fatContent: parsedNumerical.fatContent ?? 99.5,
      pH: parsedNumerical.pH ?? 6.5,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 25,
      relativeHumidity: 60,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 365,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Standard transparent PET bottle or HDPE jar',
      packagingFormat: 'bottle_jar',
      localMaterialPreference: true,
      vulnerabilities: [
        'Photo-oxidation catalyzed by UV and visible light penetration',
        'Oxidative rancidity from headspace oxygen exposure',
        'Environmental stress cracking and lipid migration in low-grade plastics',
        'Seal degradation caused by lipid film contamination at capping'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-oil',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-oil',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-oil',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-oil',
        storageType: 'ai-inferred-oil',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-oil',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-oil',
        transportCondition: 'ai-inferred-oil'
      }
    };
  }

  // Edge Case 5: Coffee, Tea & Dry Leaves
  if (isCoffeeTeaKeyword) {
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Powders & Granules',
      productForm: 'powder_granules',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 4.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.32,
      fatContent: parsedNumerical.fatContent ?? 11.0,
      pH: parsedNumerical.pH ?? 5.4,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 24,
      relativeHumidity: 55,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 365,
      transportCondition: 'long_haul_ambient',
      costPriority: 'premium',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Paper bag with plastic clip',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      vulnerabilities: [
        'Extreme loss of volatile aroma compounds through permeable polymer layers',
        'Moisture ingress accelerating staling and roast degradation',
        'Lipid oxidation of roasted bean surface oils',
        'CO2 degassing requiring one-way degassing valve integration'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-coffee',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-coffee',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-coffee',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-coffee',
        storageType: 'ai-inferred-coffee',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-coffee',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-coffee',
        transportCondition: 'ai-inferred-coffee'
      }
    };
  }

  if (isFreshKeyword) {
    // Fresh produce profile
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Fresh Fruits & Vegetables',
      productForm: 'fresh',
      isFreshProduce: true,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 82.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.98,
      fatContent: parsedNumerical.fatContent ?? 0.3,
      pH: parsedNumerical.pH ?? 5.5,
      respirationRate: parsedNumerical.respirationRate ?? 22.0,
      storageType: parsedNumerical.temperatureC && parsedNumerical.temperatureC > 12 ? 'ambient' : 'chilled',
      temperatureC: parsedNumerical.temperatureC ?? 10,
      relativeHumidity: 90,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 21,
      transportCondition: 'cold_chain',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Standard plastic perforated bag / corrugated box',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      vulnerabilities: [
        'Active physiological respiration requiring balanced O2/CO2 transmission',
        'Susceptible to anaerobic off-odors if packaged in zero-permeability barrier',
        'Transpiration moisture loss leading to shriveling and loss of crispness',
        'Condensation fogging accelerating microbial mold growth'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-fresh',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-fresh',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-fresh',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-fresh',
        storageType: 'ai-inferred-fresh',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-fresh',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-fresh',
        transportCondition: 'ai-inferred-fresh'
      }
    };
  }

  if (isSnackKeyword) {
    // Processed fried / dry snack profile
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Processed & Snacks',
      productForm: 'processed',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 2.5,
      waterActivity: parsedNumerical.waterActivity ?? 0.25,
      fatContent: parsedNumerical.fatContent ?? 26.0,
      pH: parsedNumerical.pH ?? 6.2,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 25,
      relativeHumidity: 65,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 120,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Unprinted single LDPE or PP pouch without gas flushing',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      vulnerabilities: [
        'High lipid content vulnerable to oxidative rancidity and off-flavor when exposed to oxygen',
        'Crispness loss and sogginess if moisture content rises above critical threshold (aw > 0.35)',
        'Delicate crunchy geometry prone to mechanical breakage and crushing during transit',
        'Light penetration catalyzes photo-oxidation of fats'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-snack',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-snack',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-snack',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-snack',
        storageType: 'ai-inferred-snack',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-snack',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-snack',
        transportCondition: 'ai-inferred-snack'
      }
    };
  }

  if (isPowderKeyword) {
    // Powder / spice / flour profile
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Powders & Granules',
      productForm: 'powder_granules',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 7.5,
      waterActivity: parsedNumerical.waterActivity ?? 0.42,
      fatContent: parsedNumerical.fatContent ?? 4.0,
      pH: parsedNumerical.pH ?? 6.2,
      respirationRate: null,
      storageType: 'ambient',
      temperatureC: parsedNumerical.temperatureC ?? 25,
      relativeHumidity: 60,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 270,
      transportCondition: 'long_haul_ambient',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Standard poly bag with heat seal',
      packagingFormat: 'standup_pouch',
      localMaterialPreference: true,
      vulnerabilities: [
        'Hygroscopic moisture gain causing particle caking, agglomeration, and lump formation',
        'Volatile aroma and essential oil loss through permeable packaging films',
        'Fine particle dust contamination at sealing jaws causing microscopic seal leaks',
        'Light-induced degradation of natural colorants and bio-actives'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-powder',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-powder',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-powder',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-powder',
        storageType: 'ai-inferred-powder',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-powder',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-powder',
        transportCondition: 'ai-inferred-powder'
      }
    };
  }

  if (isDairyLiquidKeyword) {
    // Dairy / liquid / wet perishable profile
    return {
      commodityId: `custom_${Date.now()}`,
      commodityName: candidateName,
      category: 'Dairy & Liquids',
      productForm: 'ready_to_eat',
      isFreshProduce: false,
      image: null,
      moistureContent: parsedNumerical.moistureContent ?? 65.0,
      waterActivity: parsedNumerical.waterActivity ?? 0.96,
      fatContent: parsedNumerical.fatContent ?? 18.0,
      pH: parsedNumerical.pH ?? 6.0,
      respirationRate: null,
      storageType: 'chilled',
      temperatureC: parsedNumerical.temperatureC ?? 4,
      relativeHumidity: 85,
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 21,
      transportCondition: 'cold_chain',
      costPriority: 'balanced',
      sustainabilityPreference: 'recyclable_mono',
      existingPackaging: 'Polythene pouch / plastic bottle',
      packagingFormat: 'thermoformed_tray',
      localMaterialPreference: true,
      vulnerabilities: [
        'High water activity fostering fast microbial proliferation and spoilage',
        'Lipid hydrolysis and oxidation causing sour or tallowy off-flavors',
        'Water syneresis / whey separation altering texture and mouthfeel',
        'Requires strict hermetic seal and continuous cold-chain integrity'
      ],
      provenance: {
        commodityName: 'user-custom',
        moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-inferred-dairy',
        waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-inferred-dairy',
        fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-inferred-dairy',
        pH: parsedNumerical.pH ? 'document-extracted' : 'ai-inferred-dairy',
        storageType: 'ai-inferred-dairy',
        temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-inferred-dairy',
        targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-inferred-dairy',
        transportCondition: 'ai-inferred-dairy'
      }
    };
  }

  // Universal Safe Default for unknown foods
  return {
    commodityId: `custom_${Date.now()}`,
    commodityName: candidateName,
    category: 'Processed & Snacks',
    productForm: 'processed',
    isFreshProduce: false,
    image: null,
    moistureContent: parsedNumerical.moistureContent ?? 12.0,
    waterActivity: parsedNumerical.waterActivity ?? 0.60,
    fatContent: parsedNumerical.fatContent ?? 8.0,
    pH: parsedNumerical.pH ?? 6.2,
    respirationRate: null,
    storageType: parsedNumerical.temperatureC && parsedNumerical.temperatureC <= 8 ? 'chilled' : 'ambient',
    temperatureC: parsedNumerical.temperatureC ?? 22,
    relativeHumidity: 65,
    targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ?? 90,
    transportCondition: 'long_haul_ambient',
    costPriority: 'balanced',
    sustainabilityPreference: 'recyclable_mono',
    existingPackaging: 'Standard commercial packaging',
    packagingFormat: 'standup_pouch',
    localMaterialPreference: true,
    vulnerabilities: [
      'Moisture vapor transmission causing textural degradation over distribution',
      'Oxygen exposure degrading freshness, aroma, and delicate volatile notes',
      'Requires verified barrier containment to maintain commercial quality'
    ],
    provenance: {
      commodityName: 'user-custom',
      moistureContent: parsedNumerical.moistureContent ? 'document-extracted' : 'ai-estimated',
      waterActivity: parsedNumerical.waterActivity ? 'document-extracted' : 'ai-estimated',
      fatContent: parsedNumerical.fatContent ? 'document-extracted' : 'ai-estimated',
      pH: parsedNumerical.pH ? 'document-extracted' : 'ai-estimated',
      storageType: 'ai-estimated',
      temperatureC: parsedNumerical.temperatureC ? 'document-extracted' : 'ai-estimated',
      targetShelfLifeDays: parsedNumerical.targetShelfLifeDays ? 'document-extracted' : 'ai-estimated',
      transportCondition: 'ai-estimated'
    }
  };
}
