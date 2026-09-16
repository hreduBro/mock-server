import { prisma } from './organization.service';
import { PlatformCapacityResponse } from '../types/organization.types';

export class PlatformService {
  /**
   * Retrieves current platform-wide capacity statistics
   */
  async getGlobalCapacity(): Promise<PlatformCapacityResponse> {
    const [platformCap, orgs] = await Promise.all([
      prisma.platformCapacity.findUnique({ where: { id: 'global-capacity' } }),
      prisma.organization.findMany(),
    ]);

    const dbTotalGb = platformCap?.dbTotalGb || 10000;
    const fileTotalGb = platformCap?.fileTotalGb || 50000;

    let dbUsedGb = 0;
    let fileUsedGb = 0;

    for (const org of orgs) {
      dbUsedGb += org.databaseSizeGb || 0;
      fileUsedGb += org.fileStorageGb || 0;
    }

    const dbAvailableGb = Math.max(0, dbTotalGb - dbUsedGb);
    const fileAvailableGb = Math.max(0, fileTotalGb - fileUsedGb);
    const totalOrganizations = orgs.length;
    const activeOrganizations = orgs.filter((o) => o.status === 'Active').length;

    return {
      dbTotalGb,
      dbUsedGb,
      dbAvailableGb,
      fileTotalGb,
      fileUsedGb,
      fileAvailableGb,
      totalOrganizations,
      activeOrganizations,
    };
  }

  /**
   * Validates proposed organization resource quota
   */
  async validateCapacity(requestedDbGb: number, requestedFileGb: number) {
    const cap = await this.getGlobalCapacity();

    const remainingDb = cap.dbAvailableGb - requestedDbGb;
    const remainingFile = cap.fileAvailableGb - requestedFileGb;

    const isValid = remainingDb >= 0 && remainingFile >= 0;

    return {
      success: true,
      isValid,
      remainingDbAfterAllocationGb: remainingDb,
      remainingFileAfterAllocationGb: remainingFile,
      ...(isValid
        ? {}
        : {
            reason:
              remainingDb < 0
                ? `Requested DB quota (${requestedDbGb} GB) exceeds available capacity (${cap.dbAvailableGb} GB)`
                : `Requested file storage quota (${requestedFileGb} GB) exceeds available capacity (${cap.fileAvailableGb} GB)`,
          }),
    };
  }
}

export const platformService = new PlatformService();
