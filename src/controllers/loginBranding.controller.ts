import { Request, Response } from 'express';
import { loginBrandingService } from '../services/loginBranding.service';

export class LoginBrandingController {
  /**
   * Helper to extract ID/tenant from route params or query parameters
   */
  private resolveId(req: Request): string {
    return (
      (req.params.id as string) ||
      (req.query.id as string) ||
      (req.query.tenant as string) ||
      (req.query.slug as string) ||
      'default'
    );
  }

  /**
   * GET /api/login-branding/examples
   * Returns all 4 predefined LMS branding variant examples (one-lms, two-lms, three-lms, four-lms)
   */
  async getExamples(_req: Request, res: Response): Promise<void> {
    try {
      const examples = loginBrandingService.getAllExamples();
      res.status(200).json({
        success: true,
        count: Object.keys(examples).length,
        variants: ['one-lms', 'two-lms', 'three-lms', 'four-lms'],
        data: examples,
      });
    } catch (error: any) {
      console.error('[LoginBrandingController] Error getting examples:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve login branding examples.',
        message: error?.message,
      });
    }
  }

  /**
   * GET /api/login-branding or GET /api/login-branding/:id
   * Retrieve branding configuration for an ID/tenant (?draft=true supported)
   */
  async getConfig(req: Request, res: Response): Promise<void> {
    try {
      const id = this.resolveId(req);
      const isDraft = req.query.draft === 'true' || req.query.draft === '1';
      const config = await loginBrandingService.getConfig(id, isDraft);

      // Support ?raw=true or ?format=raw for consumers requesting raw config JSON directly
      if (req.query.raw === 'true' || req.query.format === 'raw') {
        res.status(200).json(config);
        return;
      }

      res.status(200).json({
        success: true,
        id: config.id || id,
        data: config,
        ...config,
      });
    } catch (error: any) {
      console.error('[LoginBrandingController] Error getting config:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to retrieve login branding configuration.',
        message: error?.message,
      });
    }
  }

  /**
   * PUT /api/login-branding or PUT /api/login-branding/:id
   * Save draft or update branding configuration for an ID/tenant
   */
  async saveDraft(req: Request, res: Response): Promise<void> {
    try {
      const id = this.resolveId(req);
      const updates = req.body;
      if (!updates || typeof updates !== 'object') {
        res.status(400).json({
          success: false,
          error: 'Validation failed: request body must be a valid JSON object.',
        });
        return;
      }

      const updatedDraft = await loginBrandingService.saveDraft(id, updates);

      res.status(200).json({
        success: true,
        id,
        message: 'Login branding draft saved successfully.',
        data: updatedDraft,
      });
    } catch (error: any) {
      if (error?.message && error.message.startsWith('Validation failed')) {
        res.status(400).json({
          success: false,
          error: error.message,
        });
        return;
      }

      console.error('[LoginBrandingController] Error saving draft:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to save login branding draft.',
        message: error?.message,
      });
    }
  }

  /**
   * POST /api/login-branding/publish or POST /api/login-branding/:id/publish
   * Publish current draft configuration to production live state for an ID/tenant
   */
  async publish(req: Request, res: Response): Promise<void> {
    try {
      const id = this.resolveId(req);
      const updates = req.body && Object.keys(req.body).length > 0 ? req.body : undefined;
      const published = await loginBrandingService.publish(id, updates);

      res.status(200).json({
        success: true,
        id,
        message: 'Login branding published successfully.',
        data: published,
      });
    } catch (error: any) {
      if (error?.message && error.message.startsWith('Validation failed')) {
        res.status(400).json({
          success: false,
          error: error.message,
        });
        return;
      }

      console.error('[LoginBrandingController] Error publishing branding:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to publish login branding.',
        message: error?.message,
      });
    }
  }

  /**
   * POST /api/login-branding/reset or POST /api/login-branding/:id/reset
   * Reset configuration back to default template for an ID/tenant
   */
  async reset(req: Request, res: Response): Promise<void> {
    try {
      const id = this.resolveId(req);
      const resetConfig = await loginBrandingService.reset(id);

      res.status(200).json({
        success: true,
        id,
        message: 'Branding configuration reset to default.',
        data: resetConfig,
      });
    } catch (error: any) {
      console.error('[LoginBrandingController] Error resetting branding:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to reset login branding.',
        message: error?.message,
      });
    }
  }

  /**
   * PATCH /api/login-branding/announcement or PATCH /api/login-branding/:id/announcement
   * Fast-update or toggle announcement callout banner for an ID/tenant
   */
  async updateAnnouncement(req: Request, res: Response): Promise<void> {
    try {
      const id = this.resolveId(req);
      const banner = req.body;
      if (!banner || typeof banner !== 'object') {
        res.status(400).json({
          success: false,
          error: 'Validation failed: request body must be a valid JSON object.',
        });
        return;
      }

      const updatedBanner = await loginBrandingService.updateAnnouncement(id, banner);

      res.status(200).json({
        success: true,
        id,
        message: 'Announcement banner updated.',
        announcementBanner: updatedBanner,
      });
    } catch (error: any) {
      if (error?.message && error.message.startsWith('Validation failed')) {
        res.status(400).json({
          success: false,
          error: error.message,
        });
        return;
      }

      console.error('[LoginBrandingController] Error updating announcement:', error);
      res.status(500).json({
        success: false,
        error: 'Failed to update announcement banner.',
        message: error?.message,
      });
    }
  }
}

export const loginBrandingController = new LoginBrandingController();
