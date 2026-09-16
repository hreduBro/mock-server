import { Router } from 'express';
import { draftController } from '../controllers/draft.controller';

const router = Router();

router.get('/', (req, res) => draftController.listDrafts(req, res));
router.post('/', (req, res) => draftController.saveDraft(req, res));
router.get('/:id', (req, res) => draftController.getDraftById(req, res));
router.delete('/:id', (req, res) => draftController.deleteDraft(req, res));

export default router;
