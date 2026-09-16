import { Request, Response } from 'express';
import { auditLogService } from '../services/auditLog.service';

export class AuditLogController {
  /**
   * GET /api/organizations/:orgId/audit-logs
   */
  async getAuditLogs(req: Request, res: Response): Promise<void> {
    try {
      const orgId = (req.params.orgId || req.params.id) as string;
      const logs = await auditLogService.getAuditLogs(orgId, req.query);
      res.status(200).json({ success: true, data: logs });
    } catch (error: any) {
      console.error('[AuditLogController] getAuditLogs error:', error);
      res.status(500).json({ success: false, message: error.message });
    }
  }
}

export const auditLogController = new AuditLogController();
