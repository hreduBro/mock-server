import { Request, Response } from 'express';
import { extractCallingDomain } from '../utils/domainExtractor';
import { organizationService, OrganizationService } from '../services/organization.service';

export class ConfigController {
  /**
   * GET /api/config (or /api/v1/config)
   * Resolves tenant branding via :slug, ?tenant=${slug} (or ?tenantId= / ?slug=) or via calling domain / headers.
   */
  async getConfig(req: Request, res: Response): Promise<void> {
    try {
      const tenantSlug = (req.params.slug || req.params.tenant || req.query.tenant || req.query.tenantId || req.query.slug) as string | undefined;
      const callingDomain = extractCallingDomain(req);

      const branding = await organizationService.getBrandingByTenantOrDomain(tenantSlug, callingDomain);

      // Log resolution for debugging & visibility
      if (tenantSlug) {
        console.log(`[Config API] Tenant slug resolved: "${tenantSlug}" -> Realm: "${branding.realm}"`);
      } else {
        console.log(`[Config API] Domain resolved: "${callingDomain}" -> Realm: "${branding.realm}"`);
      }

      res.status(200).json(branding);
    } catch (error) {
      console.error('[Config API] Error retrieving config:', error);
      res.status(500).json({
        message: 'Internal server error while resolving tenant configuration',
      });
    }
  }

  /**
   * GET /api/config/variants
   * Returns list and map of all available LMS variants (one-lms to six-lms).
   */
  async getVariants(req: Request, res: Response): Promise<void> {
    try {
      const list = OrganizationService.getAllVariants();
      res.status(200).json({
        total: list.length,
        variants: OrganizationService.LMS_VARIANTS,
        list,
      });
    } catch (error) {
      console.error('[Config API] Error retrieving variants:', error);
      res.status(500).json({
        message: 'Internal server error while retrieving LMS variants',
      });
    }
  }
}

export const configController = new ConfigController();
