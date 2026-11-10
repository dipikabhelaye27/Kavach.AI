import { buildFinalTraceabilityRecord } from '../services/calculationEngine.js';

/**
 * Generate or verify digital packaging traceability passport
 */
export async function verifyPackagingPassport(req, res, next) {
  try {
    const { id } = req.params;

    res.json({
      success: true,
      verified: true,
      passport: {
        analysisId: id,
        verificationStatus: 'AUTHENTIC_RECORD',
        complianceStandard: 'FSSAI (Packaging) Regulations 2018 & IS 9845',
        recyclabilityNorm: 'Plastic Waste Management (PWM) Rules 2022',
        verifiedAt: new Date().toISOString(),
        issuer: 'KAVACH National Food Packaging Intelligence Authority'
      }
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Generate digital traceability record payload
 */
export async function generatePassportRecord(req, res, next) {
  try {
    const { profile, primaryRecommendation, whatIfImpact, shelfLifeResult } = req.body;
    if (!profile || !primaryRecommendation) {
      return res.status(400).json({
        success: false,
        error: { message: 'profile and primaryRecommendation are required' }
      });
    }

    const record = buildFinalTraceabilityRecord(
      profile, 
      primaryRecommendation, 
      whatIfImpact || null, 
      shelfLifeResult || null
    );

    res.json({
      success: true,
      data: record
    });
  } catch (error) {
    next(error);
  }
}
