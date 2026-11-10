import { Router } from 'express';
import { predictShelfLife } from '../controllers/shelfLifeController.js';

const router = Router();

router.post('/predict', predictShelfLife);

export default router;

