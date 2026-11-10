import { simulateWhatIfScenario } from '../services/calculationEngine.js';

/**
 * Simulate what-if scenario (temperature, target days, film gauge)
 */
export async function simulateWhatIf(req, res, next) {
  try {
    const { profile, foodProfile, recommendation, primaryRecommendation, params, scenarioParams } = req.body;
    const activeProfile = profile || foodProfile;
    const activeRec = recommendation || primaryRecommendation;
    const activeParams = params || scenarioParams;

    if (!activeProfile || !activeRec || !activeParams) {
      return res.status(400).json({
        success: false,
        error: { message: 'profile, recommendation, and scenarioParams are required' }
      });
    }

    const simulation = simulateWhatIfScenario(activeProfile, activeRec, activeParams);

    res.json({
      success: true,
      data: simulation
    });
  } catch (error) {
    next(error);
  }
}
