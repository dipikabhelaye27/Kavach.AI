/**
 * KAVACH Packaging Intelligence API Client
 * Seamlessly interfaces with the Backend REST API with automatic
 * client-side fallback to ensure zero downtime during offline/standalone usage.
 */

import { 
  determinePackagingRequirements, 
  evaluateMaterials,
  reverseEngineerShelfLife,
  simulateWhatIfScenario
} from '../engine/calculationEngine.js';
import { inferFoodCommodityProfile } from '../engine/foodKnowledgeEngine.js';
import { getCopilotAnswer } from '../utils/copilotBrain.js';
import { FOOD_COMMODITIES } from '../data/foodCommoditiesDb.js';
import { PACKAGING_MATERIALS } from '../data/materialsDb.js';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Helper to execute fetch with timeout
 */
async function fetchWithTimeout(endpoint, options = {}, timeoutMs = 4000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    clearTimeout(id);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

/**
 * Health check
 */
export async function checkBackendHealth() {
  try {
    const res = await fetchWithTimeout('/health', { method: 'GET' }, 2000);
    return res.status === 'healthy';
  } catch {
    return false;
  }
}

/**
 * Recommendation analysis with offline fallback
 */
export async function calculateRecommendation(foodProfile) {
  try {
    const data = await fetchWithTimeout('/recommendation/calculate', {
      method: 'POST',
      body: JSON.stringify({ foodProfile })
    });
    if (data && data.success && data.data) {
      return data.data;
    }
  } catch {
    // Graceful offline calculation fallback
  }

  // Fallback to client-side engine
  const requirements = determinePackagingRequirements(foodProfile);
  const ranking = evaluateMaterials(foodProfile, requirements);
  return {
    profile: foodProfile,
    requirements,
    primaryRecommendation: ranking.primaryRecommendation,
    alternatives: ranking.alternatives,
    timestamp: new Date().toISOString(),
    source: 'local-engine'
  };
}

/**
 * Shelf-life prediction with offline fallback
 */
export async function predictShelfLife(foodProfile, material, storage) {
  try {
    const data = await fetchWithTimeout('/shelf-life/predict', {
      method: 'POST',
      body: JSON.stringify({ foodProfile, material, storage })
    });
    if (data && data.success && data.data) {
      return data.data;
    }
  } catch {
    // Graceful offline fallback
  }

  return reverseEngineerShelfLife(foodProfile, material, storage);
}

/**
 * What-If scenario simulation
 */
export async function simulateWhatIf(profile, recommendation, params) {
  try {
    const data = await fetchWithTimeout('/what-if/simulate', {
      method: 'POST',
      body: JSON.stringify({ profile, recommendation, params })
    });
    if (data && data.success && data.data) {
      return data.data;
    }
  } catch {
    // Graceful offline fallback
  }

  return simulateWhatIfScenario(profile, recommendation, params);
}

/**
 * Packaging Copilot Q&A with offline fallback
 */
export async function queryPackagingCopilot(userQuery, activeContext = {}) {
  try {
    const data = await fetchWithTimeout('/copilot/query', {
      method: 'POST',
      body: JSON.stringify({ query: userQuery, context: activeContext })
    });
    if (data && data.success && data.data) {
      return data.data.answer;
    }
  } catch {
    // Graceful offline fallback
  }

  return getCopilotAnswer(userQuery, activeContext);
}

/**
 * Get commodities database
 */
export async function fetchCommodities() {
  try {
    const data = await fetchWithTimeout('/commodities', { method: 'GET' });
    if (data && data.success && data.data) {
      return data.data;
    }
  } catch {
    // Fallback
  }
  return FOOD_COMMODITIES;
}

/**
 * Get packaging materials database
 */
export async function fetchMaterials() {
  try {
    const data = await fetchWithTimeout('/materials', { method: 'GET' });
    if (data && data.success && data.data) {
      return data.data;
    }
  } catch {
    // Fallback
  }
  return PACKAGING_MATERIALS;
}
