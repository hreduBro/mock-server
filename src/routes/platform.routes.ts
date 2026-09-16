import { Router } from 'express';
import { platformController } from '../controllers/platform.controller';

const router = Router();

// GET /api/platform/capacity
router.get('/capacity', (req, res) => platformController.getCapacity(req, res));

// POST /api/platform/capacity/validate
router.post('/capacity/validate', (req, res) => platformController.validateCapacity(req, res));

export default router;
