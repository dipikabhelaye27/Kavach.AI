import { getCopilotAnswer } from '../services/copilotEngine.js';

/**
 * Handle AI Packaging Copilot contextual queries
 */
export async function queryCopilot(req, res, next) {
  try {
    const { query, context = {} } = req.body;
    const answer = getCopilotAnswer(query, context);

    res.json({
      success: true,
      data: {
        query,
        contextCommodity: context.commodityName || 'General',
        answer,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    next(error);
  }
}

