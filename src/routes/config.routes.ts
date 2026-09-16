import { Router } from 'express';
import { configController } from '../controllers/config.controller';

const router = Router();

// GET /api/config/variants
router.get('/variants', (req, res) => configController.getVariants(req, res));

// GET /api/config
router.get('/', (req, res) => configController.getConfig(req, res));
router.get('/config', (req, res) => configController.getConfig(req, res));

// GET /api/config/:slug (e.g. /api/config/three-lms)
router.get('/:slug', (req, res) => configController.getConfig(req, res));

export default router;
