import { prisma } from './organization.service';
import { AuditLogResponse } from '../types/organization.types';

export class AuditLogService {
  /**
   * Get audit logs for an organization
   */
  async getAuditLogs(
    orgIdOrSlug: string,
    query: { limit?: number; actionType?: string }
  ): Promise<AuditLogResponse[]> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) return [];

    const limit = Number(query.limit) || 50;
    const where: any = { orgId: org.id };

    if (query.actionType) {
      where.action = { contains: query.actionType };
    }

    const logs = await prisma.auditLog.findMany({
      where,
      orderBy: { timestamp: 'desc' },
      take: limit,
    });

    return logs.map((log) => ({
      id: log.id,
      orgId: log.orgId,
      action: log.action,
      details: log.details,
      user: log.user,
      type: log.type,
      timestamp: log.timestamp.toISOString(),
    }));
  }
}

export const auditLogService = new AuditLogService();
