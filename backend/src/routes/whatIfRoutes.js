import { Router } from 'express';
import { simulateWhatIf } from '../controllers/whatIfController.js';

const router = Router();

router.post('/simulate', simulateWhatIf);

export default router;

