/**
 * Lightweight Request Body & Parameter Validation
 */

export function validateFoodProfile(req, res, next) {
  const profile = req.body?.foodProfile || req.body?.profile;
  if (!profile) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Missing required payload: "foodProfile" object is required in request body.',
        status: 400
      }
    });
  }
  next();
}

export function validateCopilotQuery(req, res, next) {
  const query = req.body?.query;
  if (!query || typeof query !== 'string' || !query.trim()) {
    return res.status(400).json({
      success: false,
      error: {
        message: 'Missing or invalid "query" string in request body.',
        status: 400
      }
    });
  }
  next();
}

