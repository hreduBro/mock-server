import { organizationService, prisma } from './organization.service';
import { TenantBranding } from '../types/branding';

export { prisma };

export class TenantService {
  async getBrandingByDomain(domain: string): Promise<TenantBranding> {
    return organizationService.getBrandingByDomain(domain);
  }
}

export const tenantService = new TenantService();
