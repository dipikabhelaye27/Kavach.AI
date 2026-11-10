import { Router } from 'express';
import { 
  getAllCommodities, 
  getCommodityById, 
  inferCommodityProfile 
} from '../controllers/commoditiesController.js';

const router = Router();

router.get('/', getAllCommodities);
router.get('/:id', getCommodityById);
router.post('/infer', inferCommodityProfile);

export default router;

