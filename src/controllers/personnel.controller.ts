import { Request, Response } from 'express';
import { personnelService } from '../services/personnel.service';

export class PersonnelController {
  /**
   * GET /api/organizations/:orgId/users
   */
  async listUsers(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const users = await personnelService.listUsers(targetOrg);
      res.status(200).json({ success: true, data: users });
    } catch (error: any) {
      console.error('[PersonnelController] list error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/organizations/:orgId/users
   */
  async createUser(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const { name, email, role, contactNumber, avatarUrl } = req.body;

      if (!name || !email) {
        res.status(400).json({ success: false, message: 'Name and email are required' });
        return;
      }

      const user = await personnelService.createUser(targetOrg, {
        name,
        email,
        role,
        contactNumber,
        avatarUrl,
      });

      res.status(201).json({
        success: true,
        message: 'Organization user created successfully',
        data: user,
      });
    } catch (error: any) {
      console.error('[PersonnelController] create error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }

  /**
   * POST /api/organizations/:orgId/invite-admin
   */
  async inviteAdmin(req: Request, res: Response): Promise<void> {
    try {
      const targetOrg = (req.params.orgId || req.params.id) as string;
      const result = await personnelService.inviteAdmin(targetOrg, req.body);
      res.status(200).json(result);
    } catch (error: any) {
      console.error('[PersonnelController] inviteAdmin error:', error);
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

export const personnelController = new PersonnelController();
