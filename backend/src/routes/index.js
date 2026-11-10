import { Router } from 'express';
import recommendationRoutes from './recommendationRoutes.js';
import shelfLifeRoutes from './shelfLifeRoutes.js';
import whatIfRoutes from './whatIfRoutes.js';
import copilotRoutes from './copilotRoutes.js';
import commoditiesRoutes from './commoditiesRoutes.js';
import materialsRoutes from './materialsRoutes.js';
import traceabilityRoutes from './traceabilityRoutes.js';

const router = Router();

// API Health Check
router.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    service: 'KAVACH Food Packaging Intelligence API',
    version: '1.0.0'
  });
});

// Mounted Sub-routes
router.use('/recommendation', recommendationRoutes);
router.use('/shelf-life', shelfLifeRoutes);
router.use('/what-if', whatIfRoutes);
router.use('/copilot', copilotRoutes);
router.use('/commodities', commoditiesRoutes);
router.use('/materials', materialsRoutes);
router.use('/traceability', traceabilityRoutes);

export default router;

