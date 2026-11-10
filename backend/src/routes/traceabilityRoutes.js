import { Router } from 'express';
import { verifyPackagingPassport, generatePassportRecord } from '../controllers/traceabilityController.js';

const router = Router();

router.get('/verify/:id', verifyPackagingPassport);
router.post('/record', generatePassportRecord);

export default router;

