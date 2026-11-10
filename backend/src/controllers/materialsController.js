import { PACKAGING_MATERIALS } from '../data/materialsDb.js';

/**
 * Get all materials in the knowledge base
 */
export async function getAllMaterials(req, res, next) {
  try {
    const { category, monoMaterial } = req.query;
    let list = PACKAGING_MATERIALS;

    if (category) {
      list = list.filter(m => m.category?.toLowerCase() === category.toLowerCase());
    }
    if (monoMaterial !== undefined) {
      const isMono = monoMaterial === 'true';
      list = list.filter(m => m.isMonoMaterial === isMono);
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
 * Get single material spec by ID
 */
export async function getMaterialById(req, res, next) {
  try {
    const { id } = req.params;
    const material = PACKAGING_MATERIALS.find(m => m.id === id);

    if (!material) {
      return res.status(404).json({
        success: false,
        error: { message: `Packaging material with id "${id}" not found` }
      });
    }

    res.json({
      success: true,
      data: material
    });
  } catch (error) {
    next(error);
  }
}

