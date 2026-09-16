import { Request, Response } from 'express';
import { organizationService } from '../services/organization.service';

export class OrganizationController {
  /**
   * GET /api/organizations
   */
  async listOrganizations(req: Request, res: Response): Promise<void> {
    try {
      const result = await organizationService.listOrganizations(req.query);
      res.status(200).json(result);
    } catch (error: any) {
      console.error('[OrgController] list error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/organizations/:id
   */
  async getOrganizationById(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const org = await organizationService.getOrganizationById(id);
      if (!org) {
        res.status(404).json({ success: false, message: `Organization with ID '${id}' not found` });
        return;
      }
      res.status(200).json({ success: true, data: org });
    } catch (error: any) {
      console.error('[OrgController] getById error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/organizations
   */
  async createOrganization(req: Request, res: Response): Promise<void> {
    try {
      const payload = req.body;
      if (!payload.name) {
        res.status(400).json({ success: false, message: 'Organization name is required' });
        return;
      }

      const org = await organizationService.createOrganization(payload);
      res.status(201).json({
        success: true,
        message: 'Organization provisioned successfully',
        data: {
          id: org.id,
          numericId: org.numericId,
          name: org.name,
          status: org.status,
          createdAt: org.createdAt,
        },
      });
    } catch (error: any) {
      console.error('[OrgController] create error:', error);
      const statusCode = error.message?.includes('already exists') ? 409 : 400;
      res.status(statusCode).json({ success: false, message: error.message });
    }
  }

  /**
   * PUT /api/organizations/:id or PATCH /api/organizations/:id
   */
  async updateOrganization(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const updated = await organizationService.updateOrganization(id, req.body);
      if (!updated) {
        res.status(404).json({ success: false, message: `Organization with ID '${id}' not found` });
        return;
      }
      res.status(200).json({
        success: true,
        message: 'Organization updated successfully',
        data: updated,
      });
    } catch (error: any) {
      console.error('[OrgController] update error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * PATCH /api/organizations/:id/status
   */
  async updateStatus(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const { status, reason } = req.body;

      if (!status) {
        res.status(400).json({ success: false, message: 'Status field is required' });
        return;
      }

      const updated = await organizationService.updateStatus(id, status, reason);
      if (!updated) {
        res.status(404).json({ success: false, message: `Organization with ID '${id}' not found` });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Organization status updated to ${status}`,
        data: {
          id: updated.id,
          status: updated.status,
          suspendedAt: updated.suspendedAt,
        },
      });
    } catch (error: any) {
      console.error('[OrgController] updateStatus error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * DELETE /api/organizations/:id
   */
  async deleteOrganization(req: Request, res: Response): Promise<void> {
    try {
      const id = req.params.id as string;
      const force = req.query.force === 'true';

      const success = await organizationService.deleteOrganization(id, force);
      if (!success) {
        res.status(404).json({ success: false, message: `Organization with ID '${id}' not found` });
        return;
      }

      res.status(200).json({
        success: true,
        message: `Organization decommissioned and archived successfully`,
      });
    } catch (error: any) {
      console.error('[OrgController] delete error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * GET /api/organizations/:orgId/branding
   */
  async getBranding(req: Request, res: Response): Promise<void> {
    try {
      const targetId = (req.params.id || req.params.orgId) as string;
      const branding = await organizationService.getBranding(targetId);
      if (!branding) {
        res.status(404).json({ success: false, message: `Branding for organization '${targetId}' not found` });
        return;
      }
      res.status(200).json({ success: true, data: branding });
    } catch (error: any) {
      console.error('[OrgController] getBranding error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * PUT /api/organizations/:orgId/branding
   */
  async updateBranding(req: Request, res: Response): Promise<void> {
    try {
      const targetId = (req.params.id || req.params.orgId) as string;
      const updated = await organizationService.updateBranding(targetId, req.body);
      if (!updated) {
        res.status(404).json({ success: false, message: `Organization '${targetId}' not found` });
        return;
      }
      res.status(200).json({ success: true, data: updated });
    } catch (error: any) {
      console.error('[OrgController] updateBranding error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

export const organizationController = new OrganizationController();
