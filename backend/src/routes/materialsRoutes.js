import { Router } from 'express';
import { getAllMaterials, getMaterialById } from '../controllers/materialsController.js';

const router = Router();

router.get('/', getAllMaterials);
router.get('/:id', getMaterialById);

export default router;

