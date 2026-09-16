import { Request, Response } from 'express';
import { dashboardService } from '../services/dashboard.service';

export class DashboardController {
  /**
   * GET /api/organizations/:id/dashboard-layout
   */
  async getLayout(req: Request, res: Response): Promise<void> {
    try {
      const id = (req.params.id || req.params.orgId) as string;
      const layout = await dashboardService.getLayoutForOrg(id);
      res.status(200).json({ success: true, data: layout });
    } catch (error: any) {
      console.error('[DashboardController] getLayout error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/organizations/:id/dashboard-layout
   */
  async saveLayout(req: Request, res: Response): Promise<void> {
    try {
      const id = (req.params.id || req.params.orgId) as string;
      const { widgets, publishedBy } = req.body;

      if (!widgets || !Array.isArray(widgets)) {
        res.status(400).json({
          success: false,
          message: 'Payload must contain a "widgets" array',
        });
        return;
      }

      const layout = await dashboardService.saveLayoutForOrg(id, {
        widgets,
        publishedBy,
      });

      res.status(200).json({
        success: true,
        message: 'Organization dashboard layout published successfully',
        data: layout,
      });
    } catch (error: any) {
      console.error('[DashboardController] saveLayout error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/organizations/dashboard/catalog
   */
  async getCatalog(_req: Request, res: Response): Promise<void> {
    try {
      const { catalog, presets } = dashboardService.getCatalogAndPresets();
      res.status(200).json({
        success: true,
        catalog,
        presets,
      });
    } catch (error: any) {
      console.error('[DashboardController] getCatalog error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export const dashboardController = new DashboardController();
