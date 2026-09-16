export type LogoShape = 'original' | 'rounded' | 'circle' | 'square';
export type LayoutPreset = 'split_left' | 'split_right' | 'centered_card' | 'minimal_full' | 'modern_bento' | 'floating_dual' | string;
export type CardPosition = 'left' | 'center' | 'right';
export type CardAlignment = 'center' | 'top' | 'bottom';
export type CardElevation = 'none' | 'subtle' | 'medium' | 'high' | 'floating';
export type FontSizeScale = 'compact' | 'normal' | 'comfortable';
export type BannerType = 'info' | 'warning' | 'alert' | 'success' | 'security';
export type BannerStyle = 'floating_pill' | 'top_bar' | 'card_embedded';
export type SidePanelTheme = 'glass' | 'dark' | 'light' | 'gradient';

export interface AnnouncementBannerConfig {
  enabled: boolean;
  text: string;
  type: BannerType;
  style: BannerStyle;
  dismissible: boolean;
}

export interface BulletItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface SidePanelConfig {
  badgeText?: string;
  badgeIcon?: string;
  theme?: SidePanelTheme;
  headline?: string;
  bullets?: BulletItem[];
  showSecurityShield?: boolean;
  showStatsRow?: boolean;
  stat1Value?: string;
  stat1Label?: string;
  stat2Value?: string;
  stat2Label?: string;
}

export interface SecurityBadgesConfig {
  showSslBadge?: boolean;
  showSoc2Badge?: boolean;
  showIsoBadge?: boolean;
}

export interface CustomCssOverride {
  elementId: string;
  customCss: string;
}

export interface LoginBrandingConfig {
  // Primary Identifiers
  id?: string;
  tenantId?: string;

  // Page Headings & Metadata
  pageTitle?: string;
  headline?: string;
  subheadline?: string;
  organizationName?: string;
  tagline?: string;

  // Logo Assets
  logoUrl?: string;
  logoUrlLight?: string;
  logoUrlDark?: string;
  logoWidth?: number;
  logoHeight?: number;
  logoHeightPx?: number;
  logoShape?: LogoShape;
  faviconUrl?: string;

  // Layout & Form Card Placement
  layout: LayoutPreset;
  splitPosition?: 'left' | 'right' | string;
  authCardPosition?: CardPosition;
  authCardAlignment?: CardAlignment;
  authCardCornerRadius?: number; // in pixels (e.g. 12, 16, 24)
  authCardElevation?: CardElevation;
  authCardBackgroundOpacity?: number; // 0 - 100
  authCardBlur?: number; // backdrop-blur in pixels

  // Background Customization
  backgroundType?: 'image' | 'gradient' | 'color' | string;
  backgroundImageUrl?: string;
  backgroundGradient?: string;
  backgroundOverlayColor?: string;
  backgroundOverlayOpacity?: number;
  backgroundBlurPx?: number;

  // Card Appearance
  cardStyle?: string;
  cardBlurAmount?: number;
  cardBorderRadius?: string | number;
  cardShadow?: string;

  // Visual Theme & Colors
  primaryColor: string;
  tenantColor?: string;
  accentColor?: string;
  textColor?: string;
  backgroundColor?: string;
  darkBackgroundColor?: string;

  // Typography
  primaryFont?: string;
  headingFont?: string;
  fontSizeScale?: FontSizeScale;

  // Buttons & Controls
  buttonStyle?: string;
  buttonGradientEnabled?: boolean;

  // Authentication & SSO Methods
  enableSsoGoogle?: boolean;
  enableSsoMicrosoft?: boolean;
  enableSsoOkta?: boolean;
  enableSsoSaml?: boolean;
  enablePasswordLogin?: boolean;
  enableRememberMe?: boolean;
  enableForgotPassword?: boolean;
  enableSelfRegistration?: boolean;

  // Support & Helpdesk
  supportContactEmail?: string;
  supportContactPhone?: string;
  helpdeskUrl?: string;

  // Announcement Banner
  announcementBanner?: AnnouncementBannerConfig;

  // Hero & Side Panel (for split layouts)
  sidePanel?: SidePanelConfig;

  // Security Badges
  securityBadges?: SecurityBadgesConfig;

  // Custom HTML / CSS Overrides
  customHtml?: string;
  customCss?: string;
  customCssOverrides?: CustomCssOverride[];
  useCustomContentPanel?: boolean;

  // Legal & Localization
  copyrightText?: string;
  privacyPolicyUrl?: string;
  termsOfServiceUrl?: string;
  showLanguagePicker?: boolean;
  defaultLanguage?: string;

  // Metadata & Versioning
  status?: string;
  version?: number | string;
  lastUpdatedBy?: string;
  lastUpdatedAt?: string;
  updatedAt?: string;
  publishedAt?: string;
}
