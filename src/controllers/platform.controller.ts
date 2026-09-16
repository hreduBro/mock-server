import { Request, Response } from 'express';
import { platformService } from '../services/platform.service';

export class PlatformController {
  /**
   * GET /api/platform/capacity
   */
  async getCapacity(_req: Request, res: Response): Promise<void> {
    try {
      const data = await platformService.getGlobalCapacity();
      res.status(200).json({ success: true, data });
    } catch (error: any) {
      console.error('[PlatformController] getCapacity error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/platform/capacity/validate
   */
  async validateCapacity(req: Request, res: Response): Promise<void> {
    try {
      const { databaseSizeGb, fileStorageGb } = req.body;
      if (databaseSizeGb === undefined || fileStorageGb === undefined) {
        res.status(400).json({
          success: false,
          message: 'Both databaseSizeGb and fileStorageGb are required',
        });
        return;
      }

      const result = await platformService.validateCapacity(
        Number(databaseSizeGb),
        Number(fileStorageGb)
      );

      res.status(200).json(result);
    } catch (error: any) {
      console.error('[PlatformController] validateCapacity error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export const platformController = new PlatformController();
