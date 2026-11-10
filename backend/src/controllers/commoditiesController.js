import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb.js';
import { inferFoodCommodityProfile } from '../services/foodKnowledgeEngine.js';

/**
 * Get all supported food commodities
 */
export async function getAllCommodities(req, res, next) {
  try {
    const { category } = req.query;
    let list = FOOD_COMMODITIES;

    if (category) {
      list = list.filter(c => c.category?.toLowerCase() === category.toLowerCase());
    }

    res.json({
      success: true,
      count: list.length,
      data: list
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Get commodity by ID
 */
export async function getCommodityById(req, res, next) {
  try {
    const { id } = req.params;
    const item = FOOD_COMMODITIES.find(c => c.id === id);

    if (!item) {
      return res.status(404).json({
        success: false,
        error: { message: `Commodity with id "${id}" not found` }
      });
    }

    res.json({
      success: true,
      data: item
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Infer default profile and biological vulnerabilities for a commodity
 */
export async function inferCommodityProfile(req, res, next) {
  try {
    const { commodityId } = req.body;
    if (!commodityId) {
      return res.status(400).json({
        success: false,
        error: { message: 'commodityId is required in body' }
      });
    }

    const inferred = inferFoodCommodityProfile(commodityId);
    res.json({
      success: true,
      data: inferred
    });
  } catch (error) {
    next(error);
  }
}

