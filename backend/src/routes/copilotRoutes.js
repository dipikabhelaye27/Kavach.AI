import { Router } from 'express';
import { queryCopilot } from '../controllers/copilotController.js';
import { validateCopilotQuery } from '../middlewares/requestValidator.js';

const router = Router();

router.post('/query', validateCopilotQuery, queryCopilot);

export default router;

