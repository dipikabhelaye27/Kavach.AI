import { reverseEngineerShelfLife, predictProductShelfLife } from '../services/calculationEngine.js';

/**
 * Predict shelf-life kinetics and primary degradation vector
 */
export async function predictShelfLife(req, res, next) {
  try {
    const { foodProfile, profile, material, storage } = req.body;
    const activeProfile = foodProfile || profile;

    if (!activeProfile || !material) {
      return res.status(400).json({
        success: false,
        error: { message: 'Both "foodProfile" and "material" objects are required in request body.' }
      });
    }

    const prediction = reverseEngineerShelfLife(activeProfile, material, storage);

    res.json({
      success: true,
      data: prediction
    });
  } catch (error) {
    next(error);
  }
}
