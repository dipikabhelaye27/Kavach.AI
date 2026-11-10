import { 
  determinePackagingRequirements, 
  evaluateMaterials, 
  generateAnalysisId,
  calculateRespirationAtTemp
} from '../services/calculationEngine.js';

/**
 * Run deterministic packaging recommendation analysis
 */
export async function calculateRecommendation(req, res, next) {
  try {
    const rawProfile = req.body.foodProfile || req.body.profile;
    const profile = {
      ...rawProfile,
      analysisId: rawProfile.analysisId || generateAnalysisId(rawProfile.commodityName || 'FOOD')
    };

    const requirements = determinePackagingRequirements(profile);
    const ranking = evaluateMaterials(profile, requirements);

    res.json({
      success: true,
      data: {
        analysisId: profile.analysisId,
        profile,
        requirements,
        primaryRecommendation: ranking.primaryRecommendation,
        alternatives: ranking.alternatives,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Calculate respiration rate at specific temperature
 */
export async function calculateRespiration(req, res, next) {
  try {
    const { baseRespirationAt4C, storageTempC } = req.body;
    if (baseRespirationAt4C === undefined || storageTempC === undefined) {
      return res.status(400).json({
        success: false,
        error: { message: 'baseRespirationAt4C and storageTempC are required' }
      });
    }

    const rate = calculateRespirationAtTemp(Number(baseRespirationAt4C), Number(storageTempC));
    res.json({
      success: true,
      data: {
        baseRespirationAt4C,
        storageTempC,
        adjustedRespirationRate: rate,
        unit: 'mg CO2 / kg·h'
      }
    });
  } catch (error) {
    next(error);
  }
}
