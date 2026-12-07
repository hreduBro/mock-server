import { PrismaClient, Organization } from '@prisma/client';
import {
  OrganizationResponse,
  TenantBranding,
  ResourceAllocation,
  Address,
  AdminInfo,
  LogoAsset,
  OrganizationStats,
} from '../types/organization.types';

export const prisma = new PrismaClient();

export class OrganizationService {
  /**
   * Helper to format Prisma Organization record into the standardized API Response
   */
  mapToResponse(org: Organization): OrganizationResponse {
    let customBatches: ResourceAllocation['customBatches'] = undefined;
    if (org.customBatchesJson) {
      try {
        customBatches = JSON.parse(org.customBatchesJson);
      } catch (e) {
        customBatches = undefined;
      }
    }

    const address: Address = {
      line1: org.addressLine1 || undefined,
      line2: org.addressLine2 || undefined,
      division: org.division || undefined,
      district: org.district || undefined,
      postalCode: org.postalCode || undefined,
    };

    const adminInfo: AdminInfo = {
      adminName: org.adminName || '',
      contactNumber: org.contactNumber || undefined,
      contactEmail: org.contactEmail || '',
    };

    const resourceAllocation: ResourceAllocation = {
      databaseSizeGb: org.databaseSizeGb,
      fileStorageGb: org.fileStorageGb,
      usageAlertThresholdPct: org.usageAlertThresholdPct,
      dataSharingMode: org.dataSharingMode,
      customBatches,
    };

    const logo: LogoAsset | undefined = org.logoUrl
      ? {
          fileName: org.logoFileName || 'logo.png',
          url: org.logoUrl,
          mime: org.logoMime || 'image/png',
          sizeBytes: org.logoSizeBytes || 0,
        }
      : undefined;

    const stats: OrganizationStats = {
      seatLimit: org.seatLimit,
      seatsUsed: org.seatsUsed,
      totalLmsInstances: org.totalLmsInstances,
      totalCourses: org.totalCourses,
      totalLearners: org.totalLearners,
      completionRate: org.completionRate,
      complianceRate: org.complianceRate,
      storageUsedGb: org.storageUsedGb,
      storageLimitGb: org.storageLimitGb,
    };

    const branding: TenantBranding = {
      primaryColor: org.primaryColor,
      accentColor: org.accentColor,
      tagline: org.tagline,
      bannerUrl: org.bannerUrl,
      logoUrl: org.logoUrl || '',
      faviconUrl: org.faviconUrl || undefined,
      customCssEnabled: org.customCssEnabled,
      themePreset: (org.themePreset as 'solid' | 'glassmorphism' | 'neumorphic') || 'solid',
      ssoProvider: (org.ssoProvider as 'SAML 2.0' | 'Okta' | 'Azure AD' | 'Google Workspace' | 'None') || 'None',
      realm: org.realm,
    };

    return {
      id: org.id,
      numericId: org.numericId,
      name: org.name,
      slug: org.slug,
      domain: org.domain,
      websiteUrl: org.websiteUrl || undefined,
      organizationEmail: org.organizationEmail || undefined,
      plan: org.plan,
      status: org.status,
      timezone: org.timezone,
      description: org.description || undefined,
      logo,
      address,
      adminInfo,
      resourceAllocation,
      branding,
      stats,
      createdAt: org.createdAt.toISOString(),
      updatedAt: org.updatedAt.toISOString(),
      renewalDate: org.renewalDate ? org.renewalDate.toISOString() : undefined,
      suspendedAt: org.suspendedAt ? org.suspendedAt.toISOString() : undefined,
      suspensionReason: org.suspensionReason || undefined,
    };
  }

  /**
   * List organizations with search, filters, pagination, and sorting
   */
  async listOrganizations(query: {
    search?: string;
    status?: string;
    plan?: string;
    division?: string;
    district?: string;
    createdDateFrom?: string;
    createdDateTo?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
  }) {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    const where: any = {};

    // Search
    if (query.search) {
      const s = query.search.toLowerCase();
      where.OR = [
        { name: { contains: s } },
        { numericId: { contains: s } },
        { domain: { contains: s } },
        { district: { contains: s } },
        { division: { contains: s } },
        { adminName: { contains: s } },
        { contactEmail: { contains: s } },
      ];
    }

    // Status filter (supports comma-separated list like "Active,Suspended")
    if (query.status) {
      const statuses = query.status.split(',').map((st) => st.trim());
      where.status = { in: statuses };
    }

    // Plan filter
    if (query.plan) {
      const plans = query.plan.split(',').map((p) => p.trim());
      where.plan = { in: plans };
    }

    // Division & District
    if (query.division) {
      where.division = query.division;
    }
    if (query.district) {
      where.district = query.district;
    }

    // Date range
    if (query.createdDateFrom || query.createdDateTo) {
      where.createdAt = {};
      if (query.createdDateFrom) {
        where.createdAt.gte = new Date(query.createdDateFrom);
      }
      if (query.createdDateTo) {
        where.createdAt.lte = new Date(query.createdDateTo);
      }
    }

    // Sorting
    const sortOrder = query.sortOrder === 'asc' ? 'asc' : 'desc';
    let orderBy: any = { createdAt: sortOrder };

    if (query.sortBy) {
      if (query.sortBy === 'name') orderBy = { name: sortOrder };
      else if (query.sortBy === 'numericId') orderBy = { numericId: sortOrder };
      else if (query.sortBy === 'createdAt') orderBy = { createdAt: sortOrder };
      else if (query.sortBy === 'stats.totalLearners' || query.sortBy === 'totalLearners') orderBy = { totalLearners: sortOrder };
      else if (query.sortBy === 'stats.storageUsedGb' || query.sortBy === 'storageUsedGb') orderBy = { storageUsedGb: sortOrder };
      else if (query.sortBy === 'status') orderBy = { status: sortOrder };
      else if (query.sortBy === 'plan') orderBy = { plan: sortOrder };
    }

    const [totalCount, records] = await Promise.all([
      prisma.organization.count({ where }),
      prisma.organization.findMany({
        where,
        skip,
        take: limit,
        orderBy,
      }),
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return {
      success: true,
      meta: {
        totalCount,
        page,
        limit,
        totalPages,
      },
      data: records.map((r) => this.mapToResponse(r)),
    };
  }

  /**
   * Get single organization by ID or numericId or slug
   */
  async getOrganizationById(idOrSlug: string): Promise<OrganizationResponse | null> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [
          { id: idOrSlug },
          { numericId: idOrSlug },
          { slug: idOrSlug },
        ],
      },
    });

    if (!org) return null;
    return this.mapToResponse(org);
  }

  /**
   * Provision a new organization
   */
  async createOrganization(payload: any): Promise<OrganizationResponse> {
    const numericId = payload.numericId || Math.floor(1000 + Math.random() * 9000).toString();
    const existing = await prisma.organization.findFirst({
      where: {
        OR: [
          { numericId },
          { slug: payload.slug || payload.name.toLowerCase().replace(/[^a-z0-9]/g, '-') },
        ],
      },
    });

    if (existing) {
      throw new Error(`Organization with ID ${numericId} or slug already exists.`);
    }

    const slug = payload.slug || payload.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    const domain = payload.domain || payload.websiteUrl?.replace(/^https?:\/\//, '') || `${slug}.one-lms.com`;
    const realm = payload.realm || `${slug}-lms`;

    const org = await prisma.organization.create({
      data: {
        id: payload.id || `tenant-${slug}`,
        numericId,
        name: payload.name,
        slug,
        domain,
        websiteUrl: payload.websiteUrl,
        organizationEmail: payload.organizationEmail || payload.admin?.contactEmail || payload.adminInfo?.contactEmail,
        description: payload.description,
        plan: payload.plan || 'Enterprise',
        status: payload.status || 'Active',
        timezone: payload.timezone || 'Asia/Dhaka',
        addressLine1: payload.address?.line1,
        addressLine2: payload.address?.line2,
        division: payload.address?.division,
        district: payload.address?.district,
        postalCode: payload.address?.postalCode,
        adminName: payload.admin?.adminName || payload.adminInfo?.adminName,
        contactNumber: payload.admin?.contactNumber || payload.adminInfo?.contactNumber,
        contactEmail: payload.admin?.contactEmail || payload.adminInfo?.contactEmail,
        databaseSizeGb: payload.resourceAllocation?.databaseSizeGb || 500,
        fileStorageGb: payload.resourceAllocation?.fileStorageGb || 1000,
        usageAlertThresholdPct: payload.resourceAllocation?.usageAlertThresholdPct || 85,
        dataSharingMode: payload.resourceAllocation?.dataSharingMode || 'Yes – Shared',
        customBatchesJson: payload.resourceAllocation?.customBatches
          ? JSON.stringify(payload.resourceAllocation.customBatches)
          : null,
        logoFileName: payload.logo?.fileName,
        logoUrl: payload.logo?.url || payload.branding?.logoUrl,
        logoMime: payload.logo?.mime,
        logoSizeBytes: payload.logo?.sizeBytes,
        primaryColor: payload.branding?.primaryColor || '#1E40AF',
        accentColor: payload.branding?.accentColor || '#3B82F6',
        tagline: payload.tagline || payload.branding?.tagline || 'Leading Educational Excellence',
        bannerUrl: payload.branding?.bannerUrl || 'https://images.unsplash.com/photo-1523240795612-9a054b0db644',
        customCssEnabled: payload.branding?.customCssEnabled || false,
        themePreset: payload.branding?.themePreset || 'solid',
        ssoProvider: payload.branding?.ssoProvider || 'None',
        realm,
      },
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        orgId: org.id,
        action: 'Tenant Provisioned',
        details: `Organization "${org.name}" provisioned successfully with plan ${org.plan}`,
        user: payload.admin?.adminName || 'System Administrator',
        type: 'success',
      },
    });

    // If an initial admin is provided, add user
    if (org.contactEmail && org.adminName) {
      await prisma.orgUser.create({
        data: {
          orgId: org.id,
          name: org.adminName,
          email: org.contactEmail,
          role: 'tenant_admin',
          status: 'Active',
          contactNumber: org.contactNumber,
        },
      });
    }

    return this.mapToResponse(org);
  }

  /**
   * Update organization details
   */
  async updateOrganization(idOrSlug: string, payload: any): Promise<OrganizationResponse | null> {
    const existing = await prisma.organization.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { numericId: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!existing) return null;

    const data: any = {};

    if (payload.name !== undefined) data.name = payload.name;
    if (payload.websiteUrl !== undefined) data.websiteUrl = payload.websiteUrl;
    if (payload.organizationEmail !== undefined) data.organizationEmail = payload.organizationEmail;
    if (payload.description !== undefined) data.description = payload.description;
    if (payload.plan !== undefined) data.plan = payload.plan;
    if (payload.status !== undefined) data.status = payload.status;
    if (payload.timezone !== undefined) data.timezone = payload.timezone;
    if (payload.domain !== undefined) data.domain = payload.domain;

    if (payload.address) {
      if (payload.address.line1 !== undefined) data.addressLine1 = payload.address.line1;
      if (payload.address.line2 !== undefined) data.addressLine2 = payload.address.line2;
      if (payload.address.division !== undefined) data.division = payload.address.division;
      if (payload.address.district !== undefined) data.district = payload.address.district;
      if (payload.address.postalCode !== undefined) data.postalCode = payload.address.postalCode;
    }

    if (payload.admin || payload.adminInfo) {
      const admin = payload.admin || payload.adminInfo;
      if (admin.adminName !== undefined) data.adminName = admin.adminName;
      if (admin.contactNumber !== undefined) data.contactNumber = admin.contactNumber;
      if (admin.contactEmail !== undefined) data.contactEmail = admin.contactEmail;
    }

    if (payload.resourceAllocation) {
      if (payload.resourceAllocation.databaseSizeGb !== undefined)
        data.databaseSizeGb = payload.resourceAllocation.databaseSizeGb;
      if (payload.resourceAllocation.fileStorageGb !== undefined)
        data.fileStorageGb = payload.resourceAllocation.fileStorageGb;
      if (payload.resourceAllocation.usageAlertThresholdPct !== undefined)
        data.usageAlertThresholdPct = payload.resourceAllocation.usageAlertThresholdPct;
      if (payload.resourceAllocation.dataSharingMode !== undefined)
        data.dataSharingMode = payload.resourceAllocation.dataSharingMode;
      if (payload.resourceAllocation.customBatches !== undefined)
        data.customBatchesJson = JSON.stringify(payload.resourceAllocation.customBatches);
    }

    if (payload.logo) {
      if (payload.logo.fileName !== undefined) data.logoFileName = payload.logo.fileName;
      if (payload.logo.url !== undefined) {
        data.logoUrl = payload.logo.url;
        data.logoUrl = payload.logo.url;
      }
      if (payload.logo.mime !== undefined) data.logoMime = payload.logo.mime;
      if (payload.logo.sizeBytes !== undefined) data.logoSizeBytes = payload.logo.sizeBytes;
    }

    if (payload.branding) {
      if (payload.branding.primaryColor !== undefined) data.primaryColor = payload.branding.primaryColor;
      if (payload.branding.accentColor !== undefined) data.accentColor = payload.branding.accentColor;
      if (payload.branding.tagline !== undefined) data.tagline = payload.branding.tagline;
      if (payload.branding.bannerUrl !== undefined) data.bannerUrl = payload.branding.bannerUrl;
      if (payload.branding.logoUrl !== undefined) data.logoUrl = payload.branding.logoUrl;
      if (payload.branding.faviconUrl !== undefined) data.faviconUrl = payload.branding.faviconUrl;
      if (payload.branding.customCssEnabled !== undefined) data.customCssEnabled = payload.branding.customCssEnabled;
      if (payload.branding.themePreset !== undefined) data.themePreset = payload.branding.themePreset;
      if (payload.branding.ssoProvider !== undefined) data.ssoProvider = payload.branding.ssoProvider;
    }

    const updated = await prisma.organization.update({
      where: { id: existing.id },
      data,
    });

    // Create Audit Log
    await prisma.auditLog.create({
      data: {
        orgId: updated.id,
        action: 'Organization Updated',
        details: `Organization details updated by administrator`,
        user: payload.admin?.adminName || 'System Administrator',
        type: 'info',
      },
    });

    return this.mapToResponse(updated);
  }

  /**
   * Update organization status (Activate / Suspend / Restore)
   */
  async updateStatus(idOrSlug: string, status: string, reason?: string): Promise<OrganizationResponse | null> {
    const existing = await prisma.organization.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { numericId: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!existing) return null;

    const data: any = {
      status,
      suspensionReason: reason || null,
      suspendedAt: status === 'Suspended' ? new Date() : null,
    };

    const updated = await prisma.organization.update({
      where: { id: existing.id },
      data,
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        orgId: updated.id,
        action: 'Status Changed',
        details: `Organization status changed to "${status}"${reason ? ` (Reason: ${reason})` : ''}`,
        user: 'System Administrator',
        type: status === 'Suspended' ? 'warning' : 'success',
      },
    });

    return this.mapToResponse(updated);
  }

  /**
   * Delete / Decommission organization
   */
  async deleteOrganization(idOrSlug: string, force = false): Promise<boolean> {
    const existing = await prisma.organization.findFirst({
      where: {
        OR: [{ id: idOrSlug }, { numericId: idOrSlug }, { slug: idOrSlug }],
      },
    });

    if (!existing) return false;

    if (!force) {
      const childInstancesCount = await prisma.lmsInstance.count({
        where: { orgId: existing.id },
      });
      if (childInstancesCount > 0) {
        throw new Error(
          `Cannot delete organization with ${childInstancesCount} active child LMS instances. Use ?force=true to cascade delete.`
        );
      }
    }

    await prisma.organization.delete({
      where: { id: existing.id },
    });

    return true;
  }

  /**
   * Get branding & SSO for organization
   */
  async getBranding(orgId: string): Promise<TenantBranding | null> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgId }, { numericId: orgId }, { slug: orgId }],
      },
    });
    if (!org) return null;

    return {
      primaryColor: org.primaryColor,
      accentColor: org.accentColor,
      tagline: org.tagline,
      bannerUrl: org.bannerUrl,
      logoUrl: org.logoUrl || '',
      faviconUrl: org.faviconUrl || undefined,
      customCssEnabled: org.customCssEnabled,
      themePreset: (org.themePreset as any) || 'solid',
      ssoProvider: (org.ssoProvider as any) || 'None',
      realm: org.realm,
    };
  }

  /**
   * Update branding & SSO for organization
   */
  async updateBranding(orgId: string, branding: Partial<TenantBranding>): Promise<TenantBranding | null> {
    const existing = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgId }, { numericId: orgId }, { slug: orgId }],
      },
    });
    if (!existing) return null;

    const data: any = {};
    if (branding.primaryColor !== undefined) data.primaryColor = branding.primaryColor;
    if (branding.accentColor !== undefined) data.accentColor = branding.accentColor;
    if (branding.tagline !== undefined) data.tagline = branding.tagline;
    if (branding.bannerUrl !== undefined) data.bannerUrl = branding.bannerUrl;
    if (branding.logoUrl !== undefined) data.logoUrl = branding.logoUrl;
    if (branding.faviconUrl !== undefined) data.faviconUrl = branding.faviconUrl;
    if (branding.customCssEnabled !== undefined) data.customCssEnabled = branding.customCssEnabled;
    if (branding.themePreset !== undefined) data.themePreset = branding.themePreset;
    if (branding.ssoProvider !== undefined) data.ssoProvider = branding.ssoProvider;

    const updated = await prisma.organization.update({
      where: { id: existing.id },
      data,
    });

    await prisma.auditLog.create({
      data: {
        orgId: updated.id,
        action: 'Branding Updated',
        details: `Organization visual theme and SSO provider (${updated.ssoProvider}) updated`,
        user: 'Org Admin',
        type: 'info',
      },
    });

    return {
      primaryColor: updated.primaryColor,
      accentColor: updated.accentColor,
      tagline: updated.tagline,
      bannerUrl: updated.bannerUrl,
      logoUrl: updated.logoUrl || '',
      faviconUrl: updated.faviconUrl || undefined,
      customCssEnabled: updated.customCssEnabled,
      themePreset: (updated.themePreset as any) || 'solid',
      ssoProvider: (updated.ssoProvider as any) || 'None',
      realm: updated.realm,
    };
  }

  /**
   * Sample Brandings for Testing one-lms through ten-lms
   */
  static readonly ONE_LMS_BRANDING: TenantBranding = {
    name: 'One LMS',
    lmsName: 'One LMS',
    primaryColor: '#EC008C',
    accentColor: '#C40072',
    tagline: 'BRAC Learning Management System - One LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
    faviconUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
    customCssEnabled: true,
    themePreset: 'solid',
    ssoProvider: 'Google Workspace',
    realm: 'one-lms',
    layout: {
      navigationMode: 'sidebar',
      headerDensity: 'comfortable',
      showBreadcrumbs: true,
      stickyHeader: true,
      contentWidth: 'fluid',
      accentMode: 'brand',
    },
  };

  static readonly TWO_LMS_BRANDING: TenantBranding = {
    name: 'Two LMS',
    lmsName: 'Two LMS',
    primaryColor: '#0D9488',
    accentColor: '#14B8A6',
    tagline: 'NextGen Corporate Academy - Two LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    faviconUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=32&q=80',
    customCssEnabled: true,
    themePreset: 'glassmorphism',
    ssoProvider: 'Azure AD',
    realm: 'two-lms',
    layout: {
      navigationMode: 'sidebar',
      headerDensity: 'comfortable',
      showBreadcrumbs: true,
      stickyHeader: true,
      contentWidth: 'boxed',
      accentMode: 'bold',
    },
  };

  static readonly THREE_LMS_BRANDING: TenantBranding = {
    name: 'Three LMS',
    lmsName: 'Three LMS',
    primaryColor: '#0284C7',
    accentColor: '#38BDF8',
    tagline: 'Clinical Excellence & Medical Training - Three LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
    faviconUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=32&q=80',
    customCssEnabled: true,
    themePreset: 'solid',
    ssoProvider: 'Okta',
    realm: 'three-lms',
    layout: {
      navigationMode: 'compact-rail',
      headerDensity: 'comfortable',
      showBreadcrumbs: true,
      stickyHeader: true,
      contentWidth: 'fluid',
      accentMode: 'subtle',
    },
  };

  static readonly FOUR_LMS_BRANDING: TenantBranding = {
    name: 'Four LMS',
    lmsName: 'Four LMS',
    primaryColor: '#7C3AED',
    accentColor: '#A78BFA',
    tagline: 'Executive Leadership & Strategy - Four LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
    faviconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=32&q=80',
    customCssEnabled: true,
    themePreset: 'neumorphic',
    ssoProvider: 'SAML 2.0',
    realm: 'four-lms',
    layout: {
      navigationMode: 'sidebar',
      headerDensity: 'comfortable',
      showBreadcrumbs: true,
      stickyHeader: false,
      contentWidth: 'boxed',
      accentMode: 'bold',
    },
  };

  static readonly FIVE_LMS_BRANDING: TenantBranding = {
    name: 'Five LMS',
    lmsName: 'Five LMS',
    primaryColor: '#EA580C',
    accentColor: '#FB923C',
    tagline: 'Innovation, Engineering & STEM Academy - Five LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=200&q=80',
    faviconUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=32&q=80',
    customCssEnabled: true,
    themePreset: 'solid',
    ssoProvider: 'Google Workspace',
    realm: 'five-lms',
    layout: {
      navigationMode: 'top-menu',
      headerDensity: 'compact',
      showBreadcrumbs: true,
      stickyHeader: true,
      contentWidth: 'fluid',
      accentMode: 'brand',
    },
  };

  static readonly SIX_LMS_BRANDING: TenantBranding = {
    name: 'Six LMS',
    lmsName: 'Six LMS',
    primaryColor: '#059669',
    accentColor: '#34D399',
    tagline: 'Banking, FinTech & Risk Management - Six LMS',
    bannerUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=80',
    faviconUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=32&q=80',
    customCssEnabled: true,
    themePreset: 'solid',
    ssoProvider: 'Azure AD',
    realm: 'six-lms',
    layout: {
      navigationMode: 'sidebar',
      headerDensity: 'comfortable',
      showBreadcrumbs: true,
      stickyHeader: true,
      contentWidth: 'fluid',
      accentMode: 'subtle',
    },
  };

  /**
   * Complete Registry of all 6 LMS Variants (one-lms through six-lms)
   */
  static readonly LMS_VARIANTS: Record<string, TenantBranding> = {
    'one-lms': OrganizationService.ONE_LMS_BRANDING,
    'two-lms': OrganizationService.TWO_LMS_BRANDING,
    'three-lms': OrganizationService.THREE_LMS_BRANDING,
    'four-lms': OrganizationService.FOUR_LMS_BRANDING,
    'five-lms': OrganizationService.FIVE_LMS_BRANDING,
    'six-lms': OrganizationService.SIX_LMS_BRANDING,
  };

  /**
   * Returns list of all 6 LMS Variants
   */
  static getAllVariants(): TenantBranding[] {
    return Object.values(OrganizationService.LMS_VARIANTS);
  }

  /**
   * Resolves a variant key (e.g. 'one-lms', 'two-lms', ..., 'six-lms')
   * from any input string (slug, ID, domain, subdomain, or header)
   */
  static resolveVariantKey(raw?: string): string | null {
    if (!raw) return null;
    const str = raw.toLowerCase().trim();

    const wordIndexMap: Record<string, string> = {
      'one': 'one-lms',
      'two': 'two-lms',
      'three': 'three-lms',
      'four': 'four-lms',
      'five': 'five-lms',
      'six': 'six-lms',
    };

    const numIndexMap: Record<string, string> = {
      '1': 'one-lms',
      '2': 'two-lms',
      '3': 'three-lms',
      '4': 'four-lms',
      '5': 'five-lms',
      '6': 'six-lms',
    };

    // Exact number or word
    if (numIndexMap[str]) return numIndexMap[str];
    if (wordIndexMap[str]) return wordIndexMap[str];

    // Check pattern: (one|two|...|six)-lms
    for (const [word, key] of Object.entries(wordIndexMap)) {
      if (
        str === `${word}-lms` ||
        str === `${word}lms` ||
        str.startsWith(`${word}-lms.`) ||
        str.startsWith(`${word}lms.`) ||
        str.includes(`${word}-lms`)
      ) {
        return key;
      }
    }

    // Check pattern: tenant1..6, tenent1..6, tenant-1..6, lms1..6, 1..6-lms
    const numMatch = str.match(/(?:tenant|tenent|lms)[-_]?([1-6])\b/) || str.match(/\b([1-6])[-_]?lms\b/);
    if (numMatch && numIndexMap[numMatch[1]]) {
      return numIndexMap[numMatch[1]];
    }

    return null;
  }

  /**
   * Resolve branding by explicit tenant slug/ID or calling domain
   */
  async getBrandingByTenantOrDomain(tenantSlug?: string, callingDomain?: string): Promise<TenantBranding> {
    const orgs = await prisma.organization.findMany();
    const normalizedDomain = (callingDomain || '').toLowerCase().trim();

    // 0. Check variant match from calling domain first
    const domainVariantKey = OrganizationService.resolveVariantKey(normalizedDomain);
    if (domainVariantKey) {
      const found = orgs.find(
        (o) =>
          o.domain?.toLowerCase().includes(`${domainVariantKey}.local.test`) ||
          o.domain?.toLowerCase().includes(domainVariantKey) ||
          o.realm === domainVariantKey ||
          o.slug === domainVariantKey
      );
      if (found) return this.mapOrgToBranding(found);
      if (OrganizationService.LMS_VARIANTS[domainVariantKey]) {
        return OrganizationService.LMS_VARIANTS[domainVariantKey];
      }
    }

    // 1. If explicit tenant query param (slug / ID / name) is provided
    if (tenantSlug) {
      const normalizedSlug = decodeURIComponent(tenantSlug).toLowerCase().trim();

      const slugVariantKey = OrganizationService.resolveVariantKey(normalizedSlug);
      if (slugVariantKey) {
        const found = orgs.find(
          (o) =>
            o.realm === slugVariantKey ||
            o.slug === slugVariantKey ||
            o.name.toLowerCase().includes(slugVariantKey)
        );
        if (found) return this.mapOrgToBranding(found);
        if (OrganizationService.LMS_VARIANTS[slugVariantKey]) {
          return OrganizationService.LMS_VARIANTS[slugVariantKey];
        }
      }

      // General match on slug, realm, numericId, id, name, domain
      const matched = orgs.find(
        (o) =>
          o.slug.toLowerCase() === normalizedSlug ||
          o.realm.toLowerCase() === normalizedSlug ||
          o.numericId.toLowerCase() === normalizedSlug ||
          o.id.toLowerCase() === normalizedSlug ||
          o.name.toLowerCase() === normalizedSlug ||
          o.domain.split(',').some((d) => d.trim().toLowerCase() === normalizedSlug)
      );

      if (matched) {
        return this.mapOrgToBranding(matched);
      }
    }

    // 2. Fallback to domain-based resolution
    return this.getBrandingByDomain(callingDomain || 'localhost');
  }

  /**
   * Helper to map Organization entity to TenantBranding
   */
  private mapOrgToBranding(org: Organization): TenantBranding {
    const variantFallback = OrganizationService.LMS_VARIANTS[org.realm];
    return {
      name: org.name || variantFallback?.name,
      lmsName: org.name || variantFallback?.lmsName,
      primaryColor: org.primaryColor,
      accentColor: org.accentColor,
      tagline: org.tagline,
      bannerUrl: org.bannerUrl,
      logoUrl: org.logoUrl || variantFallback?.logoUrl || '',
      faviconUrl: org.faviconUrl || variantFallback?.faviconUrl || undefined,
      customCssEnabled: org.customCssEnabled,
      themePreset: (org.themePreset as any) || variantFallback?.themePreset || 'solid',
      ssoProvider: (org.ssoProvider as any) || variantFallback?.ssoProvider || 'None',
      realm: org.realm,
      layout: variantFallback?.layout || {
        navigationMode: 'sidebar',
        headerDensity: 'comfortable',
        showBreadcrumbs: true,
        stickyHeader: true,
        contentWidth: 'fluid',
        accentMode: 'brand',
      },
    };
  }

  /**
   * Backward-compatible domain lookup for GET /api/config
   */
  async getBrandingByDomain(callingDomain: string): Promise<TenantBranding> {
    const orgs = await prisma.organization.findMany();
    const normalizedDomain = callingDomain.toLowerCase().trim();

    // Check variant match
    const variantKey = OrganizationService.resolveVariantKey(normalizedDomain);
    if (variantKey) {
      const found = orgs.find(
        (o) =>
          o.domain?.toLowerCase().includes(`${variantKey}.local.test`) ||
          o.domain?.toLowerCase().includes(variantKey) ||
          o.realm === variantKey ||
          o.slug === variantKey
      );
      if (found) return this.mapOrgToBranding(found);
      if (OrganizationService.LMS_VARIANTS[variantKey]) {
        return OrganizationService.LMS_VARIANTS[variantKey];
      }
    }

    if (orgs.length === 0) {
      const isSysAdmin = normalizedDomain === 'lms.local.test' || normalizedDomain.endsWith('.lms.local.test');
      return {
        name: isSysAdmin ? 'System Admin' : 'One LMS',
        lmsName: isSysAdmin ? 'System Administration' : 'One LMS',
        primaryColor: isSysAdmin ? '#0F172A' : '#EC008C',
        accentColor: isSysAdmin ? '#38BDF8' : '#C40072',
        tagline: isSysAdmin ? 'Enterprise Multi-Tenant Learning Engine' : 'BRAC Learning Management System - One LMS',
        bannerUrl: isSysAdmin ? 'https://images.unsplash.com/photo-1518770660439-4636190af475' : 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
        logoUrl: isSysAdmin ? 'https://via.placeholder.com/200x60/0F172A/ffffff?text=SYS+ADMIN' : 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
        faviconUrl: isSysAdmin ? 'https://via.placeholder.com/32x32/0F172A/ffffff?text=S' : 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
        customCssEnabled: isSysAdmin,
        themePreset: 'solid',
        ssoProvider: isSysAdmin ? 'None' : 'Google Workspace',
        realm: isSysAdmin ? 'sys-admin' : 'one-lms',
        layout: OrganizationService.ONE_LMS_BRANDING.layout,
      };
    }

    // 1. Direct match on domain or slug or realm
    let matched = orgs.find((o) => {
      const domains = o.domain.split(',').map((d) => d.trim().toLowerCase());
      return (
        domains.includes(normalizedDomain) ||
        o.slug.toLowerCase() === normalizedDomain ||
        (normalizedDomain === 'lms.local.test' && o.realm === 'sys-admin')
      );
    });

    // 2. Subdomain / suffix match
    if (!matched) {
      matched = orgs.find((o) => {
        const domains = o.domain.split(',').map((d) => d.trim().toLowerCase());
        return domains.some((d) => normalizedDomain.endsWith(`.${d}`) || d.endsWith(`.${normalizedDomain}`));
      });
    }

    // 3. Explicit check for lms.local.test
    if (!matched && (normalizedDomain === 'lms.local.test' || normalizedDomain.endsWith('.lms.local.test'))) {
      matched = orgs.find((o) => o.realm === 'sys-admin' || o.slug === 'sys-admin');
    }

    // 4. Fallback to default
    if (!matched) {
      matched = orgs.find((o) => o.isDefault) || orgs[0];
    }

    return this.mapOrgToBranding(matched);
  }
}

export const organizationService = new OrganizationService();
