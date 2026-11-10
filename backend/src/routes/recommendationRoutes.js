import { Router } from 'express';
import { calculateRecommendation, calculateRespiration } from '../controllers/recommendationController.js';
import { validateFoodProfile } from '../middlewares/requestValidator.js';

const router = Router();

router.post('/calculate', validateFoodProfile, calculateRecommendation);
router.post('/respiration', calculateRespiration);

export default router;

