import { Request, Response } from 'express';
import { lmsInstanceService } from '../services/lmsInstance.service';

export class LmsInstanceController {
  /**
   * GET /api/organizations/:orgId/lms-instances
   */
  async listInstances(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const instances = await lmsInstanceService.listInstances(targetOrg);
      res.status(200).json({ success: true, data: instances });
    } catch (error: any) {
      console.error('[LmsInstanceController] list error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/organizations/:orgId/lms-instances
   */
  async createInstance(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const payload = req.body;

      if (!payload.name) {
        res.status(400).json({ success: false, message: 'Instance name is required' });
        return;
      }

      const instance = await lmsInstanceService.createInstance(targetOrg, payload);
      res.status(201).json({
        success: true,
        message: 'Child LMS instance provisioned successfully',
        data: instance,
      });
    } catch (error: any) {
      console.error('[LmsInstanceController] create error:', error);
      const isQuotaError = error.message?.includes('exceeds parent organization');
      res.status(isQuotaError ? 422 : 400).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * GET /api/organizations/:orgId/capacity-snapshot
   */
  async getCapacitySnapshot(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const snapshot = await lmsInstanceService.getCapacitySnapshot(targetOrg);
      if (!snapshot) {
        res.status(404).json({ success: false, message: `Organization '${targetOrg}' not found` });
        return;
      }
      res.status(200).json({ success: true, data: snapshot });
    } catch (error: any) {
      console.error('[LmsInstanceController] snapshot error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export const lmsInstanceController = new LmsInstanceController();
