import { prisma } from './organization.service';
import {
  LmsInstanceResponse,
  OrgCapacitySnapshotResponse,
} from '../types/organization.types';

export class LmsInstanceService {
  /**
   * List all LMS instances for an organization
   */
  async listInstances(orgIdOrSlug: string): Promise<LmsInstanceResponse[]> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) return [];

    const instances = await prisma.lmsInstance.findMany({
      where: { orgId: org.id },
      orderBy: { createdAt: 'desc' },
    });

    return instances.map((inst) => ({
      id: inst.id,
      orgId: inst.orgId,
      name: inst.name,
      code: inst.code,
      domain: inst.domain,
      status: inst.status,
      allocatedDbGb: inst.allocatedDbGb,
      allocatedStorageGb: inst.allocatedStorageGb,
      learnerCount: inst.learnerCount,
      courseCount: inst.courseCount,
      createdAt: inst.createdAt.toISOString(),
      updatedAt: inst.updatedAt.toISOString(),
    }));
  }

  /**
   * Get organization capacity snapshot
   */
  async getCapacitySnapshot(orgIdOrSlug: string): Promise<OrgCapacitySnapshotResponse | null> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
      include: {
        lmsInstances: true,
      },
    });

    if (!org) return null;

    let allocatedLmsDbGb = 0;
    let allocatedLmsStorageGb = 0;

    for (const inst of org.lmsInstances) {
      allocatedLmsDbGb += inst.allocatedDbGb;
      allocatedLmsStorageGb += inst.allocatedStorageGb;
    }

    const remainingLmsDbGb = Math.max(0, org.databaseSizeGb - allocatedLmsDbGb);
    const remainingLmsStorageGb = Math.max(0, org.fileStorageGb - allocatedLmsStorageGb);

    return {
      orgId: org.id,
      orgName: org.name,
      orgDatabaseSizeGb: org.databaseSizeGb,
      allocatedLmsDbGb,
      remainingLmsDbGb,
      orgFileStorageGb: org.fileStorageGb,
      allocatedLmsStorageGb,
      remainingLmsStorageGb,
      activeLmsCount: org.lmsInstances.filter((i) => i.status === 'Active').length,
    };
  }

  /**
   * Provision child LMS instance
   */
  async createInstance(orgIdOrSlug: string, payload: any): Promise<LmsInstanceResponse> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) {
      throw new Error(`Organization ${orgIdOrSlug} not found`);
    }

    const requestedDb = payload.allocatedDbGb || 50;
    const requestedStorage = payload.allocatedStorageGb || 100;

    // Check capacity against parent org
    const snapshot = await this.getCapacitySnapshot(org.id);
    if (snapshot) {
      if (requestedDb > snapshot.remainingLmsDbGb) {
        throw new Error(
          `Requested LMS database allocation (${requestedDb} GB) exceeds parent organization's remaining pool (${snapshot.remainingLmsDbGb} GB)`
        );
      }
      if (requestedStorage > snapshot.remainingLmsStorageGb) {
        throw new Error(
          `Requested LMS storage allocation (${requestedStorage} GB) exceeds parent organization's remaining pool (${snapshot.remainingLmsStorageGb} GB)`
        );
      }
    }

    const code =
      payload.code ||
      `lms-${org.slug}-${payload.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`.substring(0, 30);
    const domain = payload.domain || `${code}.${org.domain.split(',')[0]}`;

    const newInst = await prisma.lmsInstance.create({
      data: {
        orgId: org.id,
        name: payload.name,
        code,
        domain,
        status: payload.status || 'Active',
        allocatedDbGb: requestedDb,
        allocatedStorageGb: requestedStorage,
        learnerCount: payload.learnerCount || 0,
        courseCount: payload.courseCount || 0,
      },
    });

    // Update parent organization's stats count
    const totalCount = await prisma.lmsInstance.count({ where: { orgId: org.id } });
    await prisma.organization.update({
      where: { id: org.id },
      data: { totalLmsInstances: totalCount },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        orgId: org.id,
        action: 'LMS Instance Provisioned',
        details: `Provisioned new child instance '${newInst.name}' (${newInst.code})`,
        user: payload.createdBy || 'Org Admin',
        type: 'success',
      },
    });

    return {
      id: newInst.id,
      orgId: newInst.orgId,
      name: newInst.name,
      code: newInst.code,
      domain: newInst.domain,
      status: newInst.status,
      allocatedDbGb: newInst.allocatedDbGb,
      allocatedStorageGb: newInst.allocatedStorageGb,
      learnerCount: newInst.learnerCount,
      courseCount: newInst.courseCount,
      createdAt: newInst.createdAt.toISOString(),
      updatedAt: newInst.updatedAt.toISOString(),
    };
  }
}

export const lmsInstanceService = new LmsInstanceService();
