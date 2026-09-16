import { prisma } from './organization.service';
import {
  DashboardLayoutResponse,
  WidgetCatalogItem,
  DashboardPreset,
} from '../types/organization.types';

export class DashboardService {
  /**
   * Returns widget catalog and preset configurations
   */
  getCatalogAndPresets(): { catalog: WidgetCatalogItem[]; presets: DashboardPreset[] } {
    const catalog: WidgetCatalogItem[] = [
      {
        id: 'cat-org-kpi-summary',
        type: 'org_kpi_summary',
        name: 'Organization KPI Summary',
        category: 'kpis-summary',
        categoryLabel: 'KPIs & Summary',
        defaultColSpan: 4,
        defaultRowSpan: 1,
        icon: 'insights',
      },
      {
        id: 'cat-org-status-breakdown',
        type: 'org_status_breakdown',
        name: 'Organization Status Breakdown',
        category: 'status-activity',
        categoryLabel: 'Status & Activity',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'pie_chart',
      },
      {
        id: 'cat-platform-capacity-overview',
        type: 'platform_capacity_overview',
        name: 'Platform Capacity Overview',
        category: 'capacity',
        categoryLabel: 'Capacity',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'dns',
      },
      {
        id: 'cat-recent-org-activity',
        type: 'recent_org_activity',
        name: 'Recent Organization Activity',
        category: 'status-activity',
        categoryLabel: 'Status & Activity',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'history',
      },
      {
        id: 'cat-top-orgs-by-lms',
        type: 'top_orgs_by_lms',
        name: 'Organizations by LMS Count',
        category: 'directory',
        categoryLabel: 'Directory',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'format_list_numbered',
      },
      {
        id: 'cat-resource-leaderboard',
        type: 'resource_allocation_leaderboard',
        name: 'Resource Allocation Leaderboard',
        category: 'capacity',
        categoryLabel: 'Capacity',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'leaderboard',
      },
      {
        id: 'cat-org-admin-directory',
        type: 'org_admin_directory',
        name: 'Organization Admin Directory',
        category: 'directory',
        categoryLabel: 'Directory',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'contact_mail',
      },
      {
        id: 'cat-timezone-distribution',
        type: 'timezone_distribution',
        name: 'Timezone Distribution',
        category: 'directory',
        categoryLabel: 'Directory',
        defaultColSpan: 2,
        defaultRowSpan: 2,
        icon: 'schedule',
      },
    ];

    const presets: DashboardPreset[] = [
      { id: 'preset-platform-overview', name: 'Platform Overview', description: 'Standard high-level executive dashboard' },
      { id: 'preset-activity-monitor', name: 'Activity Monitor', description: 'Operational activity feeds and logs' },
      { id: 'preset-capacity-watch', name: 'Capacity Watch', description: 'Deep-dive storage and database capacity metrics' },
      { id: 'preset-full-overview', name: 'Full Enterprise Matrix', description: 'Complete 360 overview of all modules' },
    ];

    return { catalog, presets };
  }

  /**
   * Default layout when none is explicitly configured
   */
  getDefaultLayout(): DashboardLayoutResponse {
    return {
      version: 2,
      publishedAt: new Date().toISOString(),
      publishedBy: 'System Administrator',
      lastEditedAt: new Date().toISOString(),
      widgets: [
        {
          id: 'w-org-kpi-summary',
          type: 'org_kpi_summary',
          title: 'Organization KPI Summary',
          subtitle: 'Platform-wide telemetry across all registered organizations',
          colSpan: 4,
          rowSpan: 1,
          audience: ['system_admin', 'tenant_admin'],
        },
        {
          id: 'w-org-status-breakdown',
          type: 'org_status_breakdown',
          title: 'Organization Status Breakdown',
          colSpan: 2,
          rowSpan: 2,
          config: {
            chartType: 'donut',
          },
        },
        {
          id: 'w-platform-capacity-overview',
          type: 'platform_capacity_overview',
          title: 'Platform Capacity Overview',
          colSpan: 2,
          rowSpan: 2,
        },
        {
          id: 'w-recent-org-activity',
          type: 'recent_org_activity',
          title: 'Recent Organization Activity',
          colSpan: 2,
          rowSpan: 2,
          config: {
            maxItems: 10,
          },
        },
        {
          id: 'w-top-orgs-by-lms',
          type: 'top_orgs_by_lms',
          title: 'Organizations by LMS Count',
          colSpan: 2,
          rowSpan: 2,
          config: {
            maxItems: 5,
          },
        },
        {
          id: 'w-org-broadcast-banner',
          type: 'org_broadcast_banner',
          title: 'Platform Notice',
          colSpan: 4,
          rowSpan: 1,
          config: {
            bannerText: '⚡ Maintenance window scheduled for Sunday 02:00 UTC.',
            bannerType: 'indigo',
          },
        },
      ],
    };
  }

  /**
   * Get dashboard layout for organization
   */
  async getLayoutForOrg(orgIdOrSlug: string): Promise<DashboardLayoutResponse> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
      include: {
        dashboardLayout: true,
      },
    });

    if (!org || !org.dashboardLayout) {
      return this.getDefaultLayout();
    }

    const layout = org.dashboardLayout;
    let widgets: any[] = [];
    try {
      widgets = JSON.parse(layout.widgetsJson);
    } catch (e) {
      widgets = this.getDefaultLayout().widgets;
    }

    return {
      version: layout.version,
      publishedAt: layout.publishedAt.toISOString(),
      publishedBy: layout.publishedBy,
      lastEditedAt: layout.lastEditedAt.toISOString(),
      widgets,
    };
  }

  /**
   * Save or publish dashboard layout for organization
   */
  async saveLayoutForOrg(
    orgIdOrSlug: string,
    payload: { widgets: any[]; publishedBy?: string; version?: number }
  ): Promise<DashboardLayoutResponse> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) {
      throw new Error(`Organization ${orgIdOrSlug} not found`);
    }

    const existingLayout = await prisma.dashboardLayout.findUnique({
      where: { orgId: org.id },
    });

    const version = (existingLayout?.version || 1) + 1;
    const publishedBy = payload.publishedBy || 'Organization Administrator';
    const widgetsJson = JSON.stringify(payload.widgets || []);
    const now = new Date();

    const saved = await prisma.dashboardLayout.upsert({
      where: { orgId: org.id },
      update: {
        version,
        publishedAt: now,
        publishedBy,
        lastEditedAt: now,
        widgetsJson,
      },
      create: {
        orgId: org.id,
        version,
        publishedAt: now,
        publishedBy,
        lastEditedAt: now,
        widgetsJson,
      },
    });

    return {
      version: saved.version,
      publishedAt: saved.publishedAt.toISOString(),
      publishedBy: saved.publishedBy,
      lastEditedAt: saved.lastEditedAt.toISOString(),
      widgets: payload.widgets,
    };
  }
}

export const dashboardService = new DashboardService();
