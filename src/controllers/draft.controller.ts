import { Request, Response } from 'express';
import { draftService } from '../services/draft.service';

export class DraftController {
  /**
   * POST /api/organizations/drafts
   */
  async saveDraft(req: Request, res: Response): Promise<void> {
    try {
      const result = await draftService.saveDraft(req.body);
      res.status(200).json(result);
    } catch (error: any) {
      console.error('[DraftController] saveDraft error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/organizations/drafts
   */
  async listDrafts(_req: Request, res: Response): Promise<void> {
    try {
      const result = await draftService.listDrafts();
      res.status(200).json(result);
    } catch (error: any) {
      console.error('[DraftController] listDrafts error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/organizations/drafts/:id
   */
  async getDraftById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const result = await draftService.getDraftById(id);
      if (!result) {
        res.status(404).json({ success: false, message: `Draft with ID '${id}' not found` });
        return;
      }
      res.status(200).json(result);
    } catch (error: any) {
      console.error('[DraftController] getDraftById error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * DELETE /api/organizations/drafts/:id
   */
  async deleteDraft(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const success = await draftService.deleteDraft(id);
      if (!success) {
        res.status(404).json({ success: false, message: `Draft with ID '${id}' not found` });
        return;
      }
      res.status(200).json({ success: true, message: `Draft '${id}' discarded successfully` });
    } catch (error: any) {
      console.error('[DraftController] deleteDraft error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export const draftController = new DraftController();
