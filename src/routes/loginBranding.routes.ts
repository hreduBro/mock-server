import { Router, Request, Response } from 'express';
import { loginBrandingController } from '../controllers/loginBranding.controller';

const router = Router();

// GET /api/login-branding/examples - List all 4 predefined LMS branding examples
router.get('/examples', (req: Request, res: Response) => loginBrandingController.getExamples(req, res));

// Default / global routes (or via ?id= query param)
router.get('/', (req: Request, res: Response) => loginBrandingController.getConfig(req, res));
router.put('/', (req: Request, res: Response) => loginBrandingController.saveDraft(req, res));
router.post('/publish', (req: Request, res: Response) => loginBrandingController.publish(req, res));
router.post('/reset', (req: Request, res: Response) => loginBrandingController.reset(req, res));
router.patch('/announcement', (req: Request, res: Response) => loginBrandingController.updateAnnouncement(req, res));

// Parameterized routes by ID / tenant slug (:id e.g. one-lms, two-lms, three-lms, four-lms)
router.get('/:id', (req: Request, res: Response) => loginBrandingController.getConfig(req, res));
router.put('/:id', (req: Request, res: Response) => loginBrandingController.saveDraft(req, res));
router.post('/:id/publish', (req: Request, res: Response) => loginBrandingController.publish(req, res));
router.post('/:id/reset', (req: Request, res: Response) => loginBrandingController.reset(req, res));
router.patch('/:id/announcement', (req: Request, res: Response) => loginBrandingController.updateAnnouncement(req, res));

export default router;
