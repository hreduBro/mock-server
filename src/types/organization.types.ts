export interface Address {
  line1?: string;
  line2?: string;
  division?: string;
  district?: string;
  postalCode?: string;
}

export interface AdminInfo {
  adminName: string;
  contactNumber?: string;
  contactEmail: string;
}

export interface CustomBatch {
  id: string;
  name: string;
  lmsInstanceIds: string[];
}

export interface ResourceAllocation {
  databaseSizeGb: number;
  fileStorageGb: number;
  usageAlertThresholdPct: number;
  dataSharingMode: 'Yes – Shared' | 'No – Segregated' | 'Custom' | string;
  customBatches?: CustomBatch[];
}

export interface LogoAsset {
  fileName: string;
  url: string;
  mime: string;
  sizeBytes: number;
}

export interface OrganizationStats {
  seatLimit: number;
  seatsUsed: number;
  totalLmsInstances: number;
  totalCourses: number;
  totalLearners: number;
  completionRate: number;
  complianceRate: number;
  storageUsedGb: number;
  storageLimitGb: number;
}

export interface TenantBranding {
  name?: string;
  lmsName?: string;
  primaryColor: string;
  accentColor: string;
  tagline: string;
  bannerUrl: string;
  logoUrl: string;
  faviconUrl?: string;
  customCssEnabled: boolean;
  themePreset?: 'solid' | 'glassmorphism' | 'neumorphic' | string;
  ssoProvider: 'SAML 2.0' | 'Okta' | 'Azure AD' | 'Google Workspace' | 'None' | string;
  realm: string;
  layout?: any;
}

export interface OrganizationResponse {
  id: string;
  numericId: string;
  name: string;
  slug: string;
  domain: string;
  websiteUrl?: string;
  organizationEmail?: string;
  plan: 'Starter' | 'Pro' | 'Enterprise' | string;
  status: 'Active' | 'In-Progress' | 'Suspended' | 'Trial' | string;
  timezone: string;
  description?: string;
  logo?: LogoAsset;
  address?: Address;
  adminInfo?: AdminInfo;
  resourceAllocation?: ResourceAllocation;
  branding?: TenantBranding;
  stats?: OrganizationStats;
  createdAt: string;
  updatedAt: string;
  renewalDate?: string;
  suspendedAt?: string;
  suspensionReason?: string;
}

export interface DashboardWidget {
  id: string;
  type: string;
  title?: string;
  subtitle?: string;
  colSpan: number;
  rowSpan: number;
  audience?: string[];
  config?: Record<string, unknown>;
}

export interface DashboardLayoutResponse {
  version: number;
  publishedAt: string;
  publishedBy: string;
  lastEditedAt: string;
  widgets: DashboardWidget[];
}

export interface WidgetCatalogItem {
  id: string;
  type: string;
  name: string;
  category: string;
  categoryLabel: string;
  defaultColSpan: number;
  defaultRowSpan: number;
  icon: string;
}

export interface DashboardPreset {
  id: string;
  name: string;
  description?: string;
}

export interface PlatformCapacityResponse {
  dbTotalGb: number;
  dbUsedGb: number;
  dbAvailableGb: number;
  fileTotalGb: number;
  fileUsedGb: number;
  fileAvailableGb: number;
  totalOrganizations: number;
  activeOrganizations: number;
}

export interface OrgCapacitySnapshotResponse {
  orgId: string;
  orgName: string;
  orgDatabaseSizeGb: number;
  allocatedLmsDbGb: number;
  remainingLmsDbGb: number;
  orgFileStorageGb: number;
  allocatedLmsStorageGb: number;
  remainingLmsStorageGb: number;
  activeLmsCount: number;
}

export interface LmsInstanceResponse {
  id: string;
  orgId: string;
  name: string;
  code: string;
  domain: string;
  status: string;
  allocatedDbGb: number;
  allocatedStorageGb: number;
  learnerCount: number;
  courseCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface OrgUserResponse {
  id: string;
  orgId: string;
  name: string;
  email: string;
  role: 'tenant_admin' | 'lms_admin' | 'instructor' | 'learner' | string;
  status: 'Active' | 'Invited' | 'Suspended' | string;
  contactNumber?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface AuditLogResponse {
  id: string;
  orgId: string;
  action: string;
  details: string;
  user: string;
  type: 'success' | 'warning' | 'info' | 'error' | string;
  timestamp: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  meta?: {
    totalCount: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  data?: T;
}
