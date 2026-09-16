import { prisma } from './organization.service';
import {
  LoginBrandingConfig,
  AnnouncementBannerConfig,
} from '../types/loginBranding.types';

export const ONE_LMS_CUSTOM_HTML = `<div class="space-y-4 max-w-md w-full relative hero-content-panel">
  <!-- Ambient Subtle Glow Accent -->
  <div class="absolute -top-10 -right-10 w-48 h-48 bg-[#EC008C]/15 rounded-full blur-3xl pointer-events-none hero-glow-accent"></div>

  <!-- Badge & Icon -->
  <div class="flex items-center gap-2 hero-badge-wrapper">
    <div class="w-7 h-7 rounded-lg flex items-center justify-center bg-[#EC008C]/20 border border-[#EC008C]/30 text-[#EC008C] hero-badge-icon">
      <span class="material-symbols-outlined text-base">verified_user</span>
    </div>
    <span class="text-[11px] font-extrabold uppercase tracking-widest text-[#EC008C] hero-badge-text">ENTERPRISE PORTAL</span>
  </div>

  <!-- Main Headline -->
  <div>
    <h1 class="text-xl sm:text-3xl font-extrabold tracking-tight leading-tight text-white hero-headline">
      Welcome to BRAC Learning Portal
    </h1>
  </div>

  <!-- Subheadline -->
  <p class="text-xs sm:text-sm leading-relaxed text-white/85 hero-subheadline">
    Sign in to access your assigned curriculum, certifications, virtual classrooms and progress transcripts.
  </p>

  <!-- Feature Highlights List -->
  <div class="space-y-2.5 pt-1 hero-feature-list">
    <div class="flex items-start gap-2.5 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors hero-feature-item">
      <div class="w-5 h-5 rounded-md bg-[#EC008C]/20 border border-[#EC008C]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#EC008C] hero-feature-icon">
        <span class="material-symbols-outlined text-xs">shield_lock</span>
      </div>
      <div class="text-xs min-w-0 text-white hero-feature-text">
        <div class="font-bold truncate hero-feature-title">Protected by Cloud Security Shield</div>
        <div class="text-[10px] text-white/70 mt-0.5 hero-feature-desc">256-bit AES encryption & adaptive threat radar</div>
      </div>
    </div>
    <div class="flex items-start gap-2.5 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors hero-feature-item">
      <div class="w-5 h-5 rounded-md bg-[#EC008C]/20 border border-[#EC008C]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#EC008C] hero-feature-icon">
        <span class="material-symbols-outlined text-xs">auto_awesome</span>
      </div>
      <div class="text-xs min-w-0 text-white hero-feature-text">
        <div class="font-bold truncate hero-feature-title">Adaptive AI Learning Path</div>
        <div class="text-[10px] text-white/70 mt-0.5 hero-feature-desc">Real-time skill cluster mapping and smart recommendations</div>
      </div>
    </div>
    <div class="flex items-start gap-2.5 p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors hero-feature-item">
      <div class="w-5 h-5 rounded-md bg-[#EC008C]/20 border border-[#EC008C]/40 flex items-center justify-center shrink-0 mt-0.5 text-[#EC008C] hero-feature-icon">
        <span class="material-symbols-outlined text-xs">sync_saved_locally</span>
      </div>
      <div class="text-xs min-w-0 text-white hero-feature-text">
        <div class="font-bold truncate hero-feature-title">Real-time Transcript Sync</div>
        <div class="text-[10px] text-white/70 mt-0.5 hero-feature-desc">Instant credentials and verifiable digital certificates</div>
      </div>
    </div>
  </div>

  <!-- Stats Row -->
  <div class="pt-3 border-t border-white/10 grid grid-cols-2 gap-3 text-white hero-stats-row">
    <div class="hero-stat-box">
      <div class="text-lg sm:text-xl font-black text-[#EC008C] tracking-tight hero-stat-value">24,500+</div>
      <div class="text-[10px] text-white/70 uppercase font-semibold tracking-wider hero-stat-label">Active Learners</div>
    </div>
    <div class="hero-stat-box">
      <div class="text-lg sm:text-xl font-black text-emerald-400 tracking-tight hero-stat-value">99.99%</div>
      <div class="text-[10px] text-white/70 uppercase font-semibold tracking-wider hero-stat-label">SSO Uptime</div>
    </div>
  </div>

  <!-- Security Badges Footer in Hero -->
  <div class="pt-1 flex items-center gap-2.5 text-[11px] text-white/75 hero-security-footer">
    <div class="flex items-center gap-1.5 font-medium">
      <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
      <span>Cloud Security Shield</span>
    </div>
    <div>·</div>
    <div class="flex items-center gap-1">
      <span class="material-symbols-outlined text-xs text-slate-300">verified</span>
      <span>SOC 2 Type II</span>
    </div>
  </div>
</div>`;

export const ONE_LMS_CUSTOM_CSS = `/* Custom Hero Content Panel & Card CSS Overrides */
.hero-content-panel {
  position: relative;
  transition: all 0.3s ease;
}

.hero-feature-item {
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.hero-stat-box {
  transition: transform 0.2s ease;
}

.hero-stat-box:hover {
  transform: translateY(-2px);
}

.auth-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.auth-primary-btn {
  letter-spacing: 0.025em;
  transition: all 0.2s ease;
}

.auth-primary-btn:hover {
  filter: brightness(1.06);
  transform: translateY(-1px);
}

/* ==========================================================================
   DARK MODE STYLING: Hero Content Panel & Highlights
   Active in: .dark, [data-theme="dark"], [data-mode="dark"], or system dark
   ========================================================================== */
.dark .hero-content-panel,
[data-theme="dark"] .hero-content-panel,
.dark .hero-panel-card,
[data-theme="dark"] .hero-panel-card {
  color: #ffffff;
}

.dark .hero-headline,
[data-theme="dark"] .hero-headline,
.dark .hero-content-panel h1,
[data-theme="dark"] .hero-content-panel h1 {
  color: #ffffff !important;
  text-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
}

.dark .hero-subheadline,
[data-theme="dark"] .hero-subheadline,
.dark .hero-content-panel p,
[data-theme="dark"] .hero-content-panel p {
  color: rgba(241, 245, 249, 0.85) !important;
}

/* Dark Mode Feature Highlights */
.dark .hero-feature-item,
[data-theme="dark"] .hero-feature-item {
  background: rgba(255, 255, 255, 0.05) !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  color: #ffffff !important;
  backdrop-filter: blur(16px);
}

.dark .hero-feature-item:hover,
[data-theme="dark"] .hero-feature-item:hover {
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(236, 0, 140, 0.5) !important;
  box-shadow: 0 6px 24px -2px rgba(236, 0, 140, 0.3);
  transform: translateX(4px);
}

.dark .hero-feature-title,
[data-theme="dark"] .hero-feature-title,
.dark .hero-feature-item .font-bold,
[data-theme="dark"] .hero-feature-item .font-bold {
  color: #ffffff !important;
}

.dark .hero-feature-desc,
[data-theme="dark"] .hero-feature-desc,
.dark .hero-feature-item [class*="text-white/70"],
[data-theme="dark"] .hero-feature-item [class*="text-white/70"] {
  color: rgba(226, 232, 240, 0.75) !important;
}

/* Dark Mode Stats & Indicators */
.dark .hero-stats-row,
[data-theme="dark"] .hero-stats-row {
  border-color: rgba(255, 255, 255, 0.12) !important;
}

.dark .hero-stat-label,
[data-theme="dark"] .hero-stat-label,
.dark .hero-stats-row [class*="text-white/70"],
[data-theme="dark"] .hero-stats-row [class*="text-white/70"] {
  color: rgba(226, 232, 240, 0.7) !important;
}

/* Dark Mode Security Badges Footer */
.dark .hero-security-footer,
[data-theme="dark"] .hero-security-footer,
.dark [class*="text-white/75"],
[data-theme="dark"] [class*="text-white/75"] {
  color: rgba(226, 232, 240, 0.75) !important;
}

.dark .hero-glow-accent,
[data-theme="dark"] .hero-glow-accent {
  opacity: 0.25;
}

/* ==========================================================================
   LIGHT MODE STYLING: Hero Content Panel & Highlights
   Active in: .light, [data-theme="light"], [data-mode="light"]
   ========================================================================== */
.light .hero-content-panel,
[data-theme="light"] .hero-content-panel,
.light .hero-panel-card,
[data-theme="light"] .hero-panel-card {
  color: #0f172a;
}

.light .hero-headline,
[data-theme="light"] .hero-headline,
.light .hero-content-panel h1,
[data-theme="light"] .hero-content-panel h1 {
  color: #0f172a !important;
  text-shadow: none;
}

.light .hero-subheadline,
[data-theme="light"] .hero-subheadline,
.light .hero-content-panel p,
[data-theme="light"] .hero-content-panel p {
  color: #475569 !important;
}

/* Light Mode Feature Highlights */
.light .hero-feature-item,
[data-theme="light"] .hero-feature-item {
  background: rgba(255, 255, 255, 0.85) !important;
  border: 1px solid rgba(226, 232, 240, 0.95) !important;
  color: #0f172a !important;
  box-shadow: 0 2px 8px -1px rgba(0, 0, 0, 0.04);
}

.light .hero-feature-item:hover,
[data-theme="light"] .hero-feature-item:hover {
  background: #ffffff !important;
  border-color: rgba(236, 0, 140, 0.45) !important;
  box-shadow: 0 6px 18px -2px rgba(236, 0, 140, 0.18);
  transform: translateX(4px);
}

.light .hero-feature-title,
[data-theme="light"] .hero-feature-title,
.light .hero-feature-item .font-bold,
[data-theme="light"] .hero-feature-item .font-bold {
  color: #0f172a !important;
}

.light .hero-feature-desc,
[data-theme="light"] .hero-feature-desc,
.light .hero-feature-item [class*="text-white/70"],
[data-theme="light"] .hero-feature-item [class*="text-white/70"] {
  color: #64748b !important;
}

/* Light Mode Stats & Indicators */
.light .hero-stats-row,
[data-theme="light"] .hero-stats-row {
  border-color: rgba(226, 232, 240, 0.9) !important;
}

.light .hero-stat-label,
[data-theme="light"] .hero-stat-label,
.light .hero-stats-row [class*="text-white/70"],
[data-theme="light"] .hero-stats-row [class*="text-white/70"] {
  color: #64748b !important;
}

/* Light Mode Security Badges Footer */
.light .hero-security-footer,
[data-theme="light"] .hero-security-footer,
.light [class*="text-white/75"],
[data-theme="light"] [class*="text-white/75"] {
  color: #64748b !important;
}

.light .hero-glow-accent,
[data-theme="light"] .hero-glow-accent {
  opacity: 0.12;
}`;

export const ONE_LMS_LOGIN_BRANDING: LoginBrandingConfig = {
  id: 'branding-brac-default',
  tenantId: 'tenant-brac',
  pageTitle: 'BRAC Learning Portal | Single Sign-On',
  headline: 'Welcome to BRAC Learning Portal',
  subheadline: 'Sign in to access your assigned curriculum, certifications, virtual classrooms and progress transcripts.',
  tagline: 'Creating Opportunities For People To Realise Potential',
  organizationName: 'BRAC Learning Portal',
  logoUrlLight: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
  logoUrlDark: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
  logoUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
  logoHeightPx: 48,
  logoHeight: 48,
  logoWidth: 140,
  logoShape: 'original',
  faviconUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
  layout: 'split_right',
  splitPosition: 'right',
  authCardPosition: 'right',
  authCardAlignment: 'center',
  backgroundType: 'image',
  backgroundImageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1920&q=85',
  backgroundGradient: 'linear-gradient(135deg, #EC008C 0%, #700042 100%)',
  backgroundOverlayColor: '#1e1b4b',
  backgroundOverlayOpacity: 45,
  backgroundBlurPx: 0,
  cardStyle: 'solid_white',
  cardBlurAmount: 16,
  cardBorderRadius: '2xl',
  cardShadow: '2xl',
  authCardCornerRadius: 16,
  authCardElevation: 'high',
  authCardBackgroundOpacity: 100,
  authCardBlur: 16,
  primaryColor: '#EC008C',
  tenantColor: '#EC008C',
  accentColor: '#C40072',
  textColor: '#0f172a',
  backgroundColor: '#f8fafc',
  darkBackgroundColor: '#0f172a',
  primaryFont: 'Plus Jakarta Sans',
  headingFont: 'Plus Jakarta Sans',
  fontSizeScale: 'normal',
  buttonStyle: 'rounded',
  buttonGradientEnabled: true,
  enableSsoGoogle: true,
  enableSsoMicrosoft: true,
  enableSsoOkta: true,
  enableSsoSaml: false,
  enablePasswordLogin: true,
  enableRememberMe: true,
  enableForgotPassword: true,
  enableSelfRegistration: true,
  supportContactEmail: 'learning.support@brac.net',
  supportContactPhone: '+880 2 2222 81265',
  helpdeskUrl: 'https://helpdesk.brac.net',
  copyrightText: '© 2026 BRAC. All Rights Reserved.',
  privacyPolicyUrl: 'https://brac.net/privacy-policy',
  termsOfServiceUrl: 'https://brac.net/terms',
  showLanguagePicker: true,
  defaultLanguage: 'English',
  announcementBanner: {
    enabled: true,
    text: 'Scheduled system maintenance on Sunday at 02:00 UTC. SSO logins will remain uninterrupted.',
    type: 'info',
    style: 'floating_pill',
    dismissible: true,
  },
  sidePanel: {
    badgeText: 'ENTERPRISE PORTAL',
    badgeIcon: 'verified_user',
    theme: 'glass',
    bullets: [
      {
        id: 'b1',
        icon: 'shield_lock',
        title: 'Protected by Cloud Security Shield',
        description: '256-bit AES encryption & adaptive threat radar',
      },
      {
        id: 'b2',
        icon: 'auto_awesome',
        title: 'Adaptive AI Learning Path',
        description: 'Real-time skill cluster mapping and smart recommendations',
      },
      {
        id: 'b3',
        icon: 'sync_saved_locally',
        title: 'Real-time Transcript Sync',
        description: 'Instant credentials and verifiable digital certificates',
      },
    ],
    showSecurityShield: true,
    showStatsRow: true,
    stat1Value: '24,500+',
    stat1Label: 'Active Learners',
    stat2Value: '99.99%',
    stat2Label: 'SSO Uptime',
  },
  securityBadges: {
    showSslBadge: true,
    showSoc2Badge: true,
    showIsoBadge: true,
  },
  customHtml: ONE_LMS_CUSTOM_HTML,
  customCss: ONE_LMS_CUSTOM_CSS,
  useCustomContentPanel: true,
  status: 'Published',
  version: 2.4,
  lastUpdatedBy: 'Farhana Ahmed (System Admin)',
  lastUpdatedAt: '2026-03-09 14:30',
  updatedAt: '2026-03-09 14:30',
  publishedAt: '2026-03-09 14:30',
};

export const TWO_LMS_LOGIN_BRANDING: LoginBrandingConfig = {
  id: 'branding-corporate-default',
  tenantId: 'tenant-corporate',
  pageTitle: 'Corporate Academy | Enterprise Single Sign-On',
  headline: 'Welcome to Corporate Academy',
  subheadline: 'Sign in to access your role-based learning pathways, executive programs, and skill assessments.',
  tagline: 'Accelerating Enterprise Workforce Excellence & Leadership',
  organizationName: 'Corporate Academy',
  logoUrlLight: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&auto=format&fit=crop&q=80',
  logoUrlDark: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&auto=format&fit=crop&q=80',
  logoUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&auto=format&fit=crop&q=80',
  logoHeightPx: 48,
  logoHeight: 48,
  logoWidth: 150,
  logoShape: 'square',
  faviconUrl: '',
  layout: 'split_right',
  splitPosition: 'right',
  authCardPosition: 'right',
  authCardAlignment: 'center',
  backgroundType: 'gradient',
  backgroundGradient: 'linear-gradient(135deg, #0D9488 0%, #042F2E 100%)',
  backgroundOverlayColor: '#042F2E',
  backgroundOverlayOpacity: 50,
  backgroundBlurPx: 0,
  cardStyle: 'solid_white',
  cardBlurAmount: 12,
  cardBorderRadius: 'xl',
  cardShadow: 'xl',
  authCardCornerRadius: 12,
  authCardElevation: 'high',
  authCardBackgroundOpacity: 100,
  authCardBlur: 0,
  primaryColor: '#0D9488',
  tenantColor: '#0D9488',
  accentColor: '#14B8A6',
  textColor: '#0f172a',
  backgroundColor: '#F0FDFA',
  darkBackgroundColor: '#042F2E',
  primaryFont: 'Inter',
  headingFont: 'Inter',
  fontSizeScale: 'compact',
  buttonStyle: 'rounded',
  buttonGradientEnabled: false,
  enableSsoGoogle: false,
  enableSsoMicrosoft: true,
  enableSsoOkta: true,
  enableSsoSaml: true,
  enablePasswordLogin: true,
  enableRememberMe: true,
  enableForgotPassword: true,
  enableSelfRegistration: false,
  supportContactEmail: 'support@corporateacademy.com',
  supportContactPhone: '+1 (800) 555-0199',
  helpdeskUrl: 'https://help.corporateacademy.com',
  copyrightText: '© 2026 Corporate Academy Global. Proprietary & Confidential.',
  privacyPolicyUrl: 'https://corporateacademy.internal/privacy',
  termsOfServiceUrl: 'https://corporateacademy.internal/terms',
  showLanguagePicker: false,
  defaultLanguage: 'English',
  announcementBanner: {
    enabled: true,
    text: 'Mandatory Q3 enterprise compliance refresher must be completed before Oct 1st.',
    type: 'warning',
    style: 'top_bar',
    dismissible: false,
  },
  sidePanel: {
    badgeText: 'ENTERPRISE TALENT SUITE',
    badgeIcon: 'business_center',
    theme: 'gradient',
    headline: 'Upskill corporate leaders with intelligent role-based career paths.',
    bullets: [
      {
        id: 'b1',
        icon: 'workspace_premium',
        title: 'Competency Badging',
        description: 'Automated verification of role skills and enterprise compliance standards.',
      },
      {
        id: 'b2',
        icon: 'leaderboard',
        title: 'Executive Dashboards',
        description: 'Real-time analytics for department heads and HR business partners.',
      },
      {
        id: 'b3',
        icon: 'cloud_sync',
        title: 'HRIS & Entra ID Sync',
        description: 'Automated provisioning with Microsoft Azure AD integration.',
      },
    ],
    showSecurityShield: true,
    showStatsRow: true,
    stat1Value: '48,000+',
    stat1Label: 'Global Employees',
    stat2Value: '99.98%',
    stat2Label: 'Platform Availability',
  },
  securityBadges: {
    showSslBadge: true,
    showSoc2Badge: true,
    showIsoBadge: true,
  },
  useCustomContentPanel: false,
  status: 'Published',
  version: 1.8,
  lastUpdatedBy: 'Admin (HR Tech Operations)',
  lastUpdatedAt: '2026-03-01 10:15',
  updatedAt: '2026-03-01 10:15',
  publishedAt: '2026-03-01 10:15',
};

export const THREE_LMS_LOGIN_BRANDING: LoginBrandingConfig = {
  id: 'branding-clinical-default',
  tenantId: 'tenant-clinical',
  pageTitle: 'Clinical & Healthcare Institute | Single Sign-On',
  headline: 'Welcome to Clinical & Healthcare Institute',
  subheadline: 'Sign in to access CME accredited modules, medical simulations, and clinical compliance records.',
  tagline: 'Evidence-Based Clinical Education & Patient Safety Certifications',
  organizationName: 'Healthcare & Clinical Institute',
  logoUrlLight: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&auto=format&fit=crop&q=80',
  logoUrlDark: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&auto=format&fit=crop&q=80',
  logoUrl: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=300&auto=format&fit=crop&q=80',
  logoHeightPx: 46,
  logoHeight: 46,
  logoWidth: 145,
  logoShape: 'rounded',
  faviconUrl: '',
  layout: 'centered_card',
  splitPosition: 'left',
  authCardPosition: 'center',
  authCardAlignment: 'center',
  backgroundType: 'image',
  backgroundImageUrl: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1920&q=85',
  backgroundGradient: 'linear-gradient(135deg, #0284C7 0%, #082F49 100%)',
  backgroundOverlayColor: '#082F49',
  backgroundOverlayOpacity: 60,
  backgroundBlurPx: 4,
  cardStyle: 'glass_morphism',
  cardBlurAmount: 20,
  cardBorderRadius: '3xl',
  cardShadow: '2xl',
  authCardCornerRadius: 20,
  authCardElevation: 'floating',
  authCardBackgroundOpacity: 98,
  authCardBlur: 12,
  primaryColor: '#0284C7',
  tenantColor: '#0284C7',
  accentColor: '#0369A1',
  textColor: '#0f172a',
  backgroundColor: '#F0F9FF',
  darkBackgroundColor: '#082F49',
  primaryFont: 'Plus Jakarta Sans',
  headingFont: 'Plus Jakarta Sans',
  fontSizeScale: 'comfortable',
  buttonStyle: 'rounded',
  buttonGradientEnabled: true,
  enableSsoGoogle: true,
  enableSsoMicrosoft: true,
  enableSsoOkta: true,
  enableSsoSaml: true,
  enablePasswordLogin: true,
  enableRememberMe: true,
  enableForgotPassword: true,
  enableSelfRegistration: true,
  supportContactEmail: 'clinical.helpdesk@healthcare-lms.edu',
  supportContactPhone: '+1 (888) 425-4642',
  helpdeskUrl: 'https://helpdesk.healthcare-lms.edu',
  copyrightText: '© 2026 Healthcare & Clinical Institute. HIPAA Certified.',
  privacyPolicyUrl: 'https://clinical-lms.health/privacy',
  termsOfServiceUrl: 'https://clinical-lms.health/terms',
  showLanguagePicker: true,
  defaultLanguage: 'English',
  announcementBanner: {
    enabled: true,
    text: 'Emergency Protocol & Infection Control CME module now live for hospital medical staff.',
    type: 'alert',
    style: 'card_embedded',
    dismissible: true,
  },
  sidePanel: {
    badgeText: 'CLINICAL ACCREDITATION BOARD',
    badgeIcon: 'medical_services',
    theme: 'glass',
    headline: 'Accredited medical learning designed for clinicians, physicians, and nursing personnel.',
    bullets: [
      {
        id: 'b1',
        icon: 'health_and_safety',
        title: 'CME Credits Tracking',
        description: 'Automated direct reporting to national medical license boards.',
      },
      {
        id: 'b2',
        icon: 'biotech',
        title: 'Clinical Simulations',
        description: 'High-fidelity interactive diagnostic triage scenarios and case studies.',
      },
      {
        id: 'b3',
        icon: 'security',
        title: 'HIPAA Compliant',
        description: 'End-to-end zero-knowledge security with strict patient health safeguards.',
      },
    ],
    showSecurityShield: true,
    showStatsRow: true,
    stat1Value: '12,200+',
    stat1Label: 'Licensed Clinicians',
    stat2Value: '100%',
    stat2Label: 'HIPAA Verified',
  },
  securityBadges: {
    showSslBadge: true,
    showSoc2Badge: true,
    showIsoBadge: true,
  },
  useCustomContentPanel: false,
  status: 'Published',
  version: 3.1,
  lastUpdatedBy: 'Dr. S. Rahman (Medical Dean)',
  lastUpdatedAt: '2026-03-05 09:40',
  updatedAt: '2026-03-05 09:40',
  publishedAt: '2026-03-05 09:40',
};

export const FOUR_LMS_LOGIN_BRANDING: LoginBrandingConfig = {
  id: 'branding-executive-default',
  tenantId: 'tenant-executive',
  pageTitle: 'Executive Leadership Institute | Single Sign-On',
  headline: 'Welcome to Executive Leadership Institute',
  subheadline: 'Sign in to access C-suite masterclasses, board governance briefings, and confidential peer roundtables.',
  tagline: 'Cultivating Executive Agility, Global Governance & Transformative Strategy',
  organizationName: 'Executive Leadership Institute',
  logoUrlLight: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&auto=format&fit=crop&q=80',
  logoUrlDark: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&auto=format&fit=crop&q=80',
  logoUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&auto=format&fit=crop&q=80',
  logoHeightPx: 48,
  logoHeight: 48,
  logoWidth: 160,
  logoShape: 'circle',
  faviconUrl: '',
  layout: 'modern_bento',
  splitPosition: 'left',
  authCardPosition: 'left',
  authCardAlignment: 'center',
  backgroundType: 'gradient',
  backgroundGradient: 'linear-gradient(135deg, #7C3AED 0%, #2E1065 100%)',
  backgroundOverlayColor: '#2E1065',
  backgroundOverlayOpacity: 65,
  backgroundBlurPx: 8,
  cardStyle: 'dark_glass',
  cardBlurAmount: 24,
  cardBorderRadius: '3xl',
  cardShadow: '2xl',
  authCardCornerRadius: 24,
  authCardElevation: 'floating',
  authCardBackgroundOpacity: 90,
  authCardBlur: 16,
  primaryColor: '#7C3AED',
  tenantColor: '#7C3AED',
  accentColor: '#5B21B6',
  textColor: '#0f172a',
  backgroundColor: '#FAF5FF',
  darkBackgroundColor: '#2E1065',
  primaryFont: 'Plus Jakarta Sans',
  headingFont: 'Plus Jakarta Sans',
  fontSizeScale: 'normal',
  buttonStyle: 'rounded',
  buttonGradientEnabled: true,
  enableSsoGoogle: true,
  enableSsoMicrosoft: true,
  enableSsoOkta: true,
  enableSsoSaml: true,
  enablePasswordLogin: true,
  enableRememberMe: true,
  enableForgotPassword: true,
  enableSelfRegistration: false,
  supportContactEmail: 'concierge@executive-strategy.edu',
  supportContactPhone: '+1 (800) 902-8877',
  helpdeskUrl: 'https://concierge.executive-strategy.edu',
  copyrightText: '© 2026 Executive Institute of Strategy. All Rights Reserved.',
  privacyPolicyUrl: 'https://executive-strategy.edu/privacy',
  termsOfServiceUrl: 'https://executive-strategy.edu/terms',
  showLanguagePicker: true,
  defaultLanguage: 'English',
  announcementBanner: {
    enabled: true,
    text: 'Global Executive Roundtable with distinguished fellows begins tomorrow at 14:00 EST.',
    type: 'security',
    style: 'floating_pill',
    dismissible: true,
  },
  sidePanel: {
    badgeText: 'EXECUTIVE FELLOWSHIP',
    badgeIcon: 'military_tech',
    theme: 'dark',
    headline: 'Mastering geopolitical shifts, corporate governance, and AI-driven growth.',
    bullets: [
      {
        id: 'b1',
        icon: 'stars',
        title: 'C-Level Masterclasses',
        description: 'Case studies curated by Fortune 500 board chairs and directors.',
      },
      {
        id: 'b2',
        icon: 'groups',
        title: 'Confidential Peer Cohorts',
        description: 'Chatham House Rule collaborative discussions and roundtables.',
      },
      {
        id: 'b3',
        icon: 'fingerprint',
        title: 'Hardware Key MFA (FIDO2)',
        description: 'Hardware YubiKey token required for all executive portal sessions.',
      },
    ],
    showSecurityShield: true,
    showStatsRow: true,
    stat1Value: '3,800+',
    stat1Label: 'Fellow Alumni',
    stat2Value: '99.99%',
    stat2Label: 'Zero-Trust Uptime',
  },
  securityBadges: {
    showSslBadge: true,
    showSoc2Badge: true,
    showIsoBadge: true,
  },
  useCustomContentPanel: false,
  status: 'Published',
  version: 2.1,
  lastUpdatedBy: 'Dean of Executive Education',
  lastUpdatedAt: '2026-03-08 17:00',
  updatedAt: '2026-03-08 17:00',
  publishedAt: '2026-03-08 17:00',
};

export const DEFAULT_LOGIN_BRANDING: LoginBrandingConfig = ONE_LMS_LOGIN_BRANDING;

export const LMS_LOGIN_BRANDING_EXAMPLES: Record<string, LoginBrandingConfig> = {
  'one-lms': ONE_LMS_LOGIN_BRANDING,
  'two-lms': TWO_LMS_LOGIN_BRANDING,
  'three-lms': THREE_LMS_LOGIN_BRANDING,
  'four-lms': FOUR_LMS_LOGIN_BRANDING,
};

export function normalizeLoginBrandingId(raw?: string): string {
  if (!raw) return 'default';
  const trimmed = raw.toLowerCase().trim().replace(/,/g, '-').replace(/_/g, '-');
  if (trimmed === 'one' || trimmed === '1' || trimmed === 'one-lms' || trimmed === 'tenant-one-lms' || trimmed === 'branding-brac-default') return 'one-lms';
  if (trimmed === 'two' || trimmed === '2' || trimmed === 'two-lms' || trimmed === 'tenant-two-lms' || trimmed === 'branding-corporate-default') return 'two-lms';
  if (trimmed === 'three' || trimmed === '3' || trimmed === 'three-lms' || trimmed === 'tenant-three-lms' || trimmed === 'branding-clinical-default') return 'three-lms';
  if (trimmed === 'four' || trimmed === '4' || trimmed === 'four-lms' || trimmed === 'tenant-four-lms' || trimmed === 'branding-executive-default') return 'four-lms';
  return trimmed;
}

const HEX_COLOR_REGEX = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
const VALID_CARD_POSITIONS = ['left', 'center', 'right'];
const VALID_CARD_ALIGNMENTS = ['center', 'top', 'bottom'];
const VALID_CARD_ELEVATIONS = ['none', 'subtle', 'medium', 'high', 'floating'];
const VALID_FONT_SIZES = ['compact', 'normal', 'comfortable'];
const VALID_BANNER_TYPES = ['info', 'warning', 'alert', 'success', 'security'];
const VALID_BANNER_STYLES = ['floating_pill', 'top_bar', 'card_embedded'];

export class LoginBrandingService {
  /**
   * Returns all 4 predefined LMS branding examples
   */
  getAllExamples(): Record<string, LoginBrandingConfig> {
    return LMS_LOGIN_BRANDING_EXAMPLES;
  }

  /**
   * Resolves default config for an ID (either one of the 4 examples, or system default)
   */
  getDefaultConfigForId(rawId: string = 'default'): LoginBrandingConfig {
    const id = normalizeLoginBrandingId(rawId);
    if (LMS_LOGIN_BRANDING_EXAMPLES[id]) {
      return LMS_LOGIN_BRANDING_EXAMPLES[id];
    }
    return DEFAULT_LOGIN_BRANDING;
  }

  /**
   * Validate configuration fields
   */
  validateConfig(config: Partial<LoginBrandingConfig>): string | null {
    if (config.primaryColor !== undefined && !HEX_COLOR_REGEX.test(config.primaryColor)) {
      return 'Validation failed: primaryColor must be a valid 6-character hex color code.';
    }
    if (config.tenantColor !== undefined && !HEX_COLOR_REGEX.test(config.tenantColor)) {
      return 'Validation failed: tenantColor must be a valid hex color code.';
    }
    if (config.accentColor !== undefined && !HEX_COLOR_REGEX.test(config.accentColor)) {
      return 'Validation failed: accentColor must be a valid hex color code.';
    }
    if (config.backgroundColor !== undefined && !HEX_COLOR_REGEX.test(config.backgroundColor)) {
      return 'Validation failed: backgroundColor must be a valid hex color code.';
    }
    if (config.darkBackgroundColor !== undefined && !HEX_COLOR_REGEX.test(config.darkBackgroundColor)) {
      return 'Validation failed: darkBackgroundColor must be a valid hex color code.';
    }
    if (config.authCardCornerRadius !== undefined && (typeof config.authCardCornerRadius !== 'number' || config.authCardCornerRadius < 0)) {
      return 'Validation failed: authCardCornerRadius must be a non-negative number.';
    }
    if (
      config.authCardBackgroundOpacity !== undefined &&
      (typeof config.authCardBackgroundOpacity !== 'number' ||
        config.authCardBackgroundOpacity < 0 ||
        config.authCardBackgroundOpacity > 100)
    ) {
      return 'Validation failed: authCardBackgroundOpacity must be a number between 0 and 100.';
    }
    if (config.authCardBlur !== undefined && (typeof config.authCardBlur !== 'number' || config.authCardBlur < 0)) {
      return 'Validation failed: authCardBlur must be a non-negative number.';
    }
    if (config.authCardPosition !== undefined && !VALID_CARD_POSITIONS.includes(config.authCardPosition)) {
      return `Validation failed: authCardPosition must be one of: ${VALID_CARD_POSITIONS.join(', ')}.`;
    }
    if (config.authCardAlignment !== undefined && !VALID_CARD_ALIGNMENTS.includes(config.authCardAlignment)) {
      return `Validation failed: authCardAlignment must be one of: ${VALID_CARD_ALIGNMENTS.join(', ')}.`;
    }
    if (config.authCardElevation !== undefined && !VALID_CARD_ELEVATIONS.includes(config.authCardElevation)) {
      return `Validation failed: authCardElevation must be one of: ${VALID_CARD_ELEVATIONS.join(', ')}.`;
    }
    if (config.fontSizeScale !== undefined && !VALID_FONT_SIZES.includes(config.fontSizeScale)) {
      return `Validation failed: fontSizeScale must be one of: ${VALID_FONT_SIZES.join(', ')}.`;
    }
    if (config.announcementBanner !== undefined) {
      const banner = config.announcementBanner;
      if (banner.type !== undefined && !VALID_BANNER_TYPES.includes(banner.type)) {
        return `Validation failed: announcementBanner.type must be one of: ${VALID_BANNER_TYPES.join(', ')}.`;
      }
      if (banner.style !== undefined && !VALID_BANNER_STYLES.includes(banner.style)) {
        return `Validation failed: announcementBanner.style must be one of: ${VALID_BANNER_STYLES.join(', ')}.`;
      }
    }

    return null;
  }

  /**
   * Validate announcement banner standalone payload
   */
  validateAnnouncement(banner: Partial<AnnouncementBannerConfig>): string | null {
    if (banner.text !== undefined && typeof banner.text !== 'string') {
      return 'Validation failed: text must be a string.';
    }
    if (banner.type !== undefined && !VALID_BANNER_TYPES.includes(banner.type)) {
      return `Validation failed: type must be one of: ${VALID_BANNER_TYPES.join(', ')}.`;
    }
    if (banner.style !== undefined && !VALID_BANNER_STYLES.includes(banner.style)) {
      return `Validation failed: style must be one of: ${VALID_BANNER_STYLES.join(', ')}.`;
    }
    return null;
  }

  /**
   * Retrieve or initialize the login branding record in the database for a specific ID
   */
  private async getOrCreateSetting(rawId: string = 'default') {
    const id = normalizeLoginBrandingId(rawId);
    let setting = await prisma.loginBrandingSetting.findUnique({
      where: { id },
    });

    const defaultTemplate = this.getDefaultConfigForId(id);

    if (!setting) {
      const initialConfigStr = JSON.stringify(defaultTemplate);
      setting = await prisma.loginBrandingSetting.create({
        data: {
          id,
          liveConfigJson: initialConfigStr,
          draftConfigJson: initialConfigStr,
        },
      });
    } else {
      // Check if existing record is from previous minimal schema, and upgrade if needed
      try {
        const parsed = JSON.parse(setting.liveConfigJson);
        if (!parsed.pageTitle) {
          const updatedStr = JSON.stringify({ ...defaultTemplate, ...parsed });
          setting = await prisma.loginBrandingSetting.update({
            where: { id },
            data: {
              liveConfigJson: updatedStr,
              draftConfigJson: updatedStr,
            },
          });
        }
      } catch (e) {
        // ignore parse errors
      }
    }

    return setting;
  }

  /**
   * GET /api/login-branding (or /api/login-branding/:id)
   * Retrieves live or draft configuration for a specific ID
   */
  async getConfig(rawId: string = 'default', isDraft = false): Promise<LoginBrandingConfig> {
    const setting = await this.getOrCreateSetting(rawId);
    const configJson = isDraft ? setting.draftConfigJson : setting.liveConfigJson;
    return JSON.parse(configJson);
  }

  /**
   * PUT /api/login-branding (or /api/login-branding/:id)
   * Updates and saves draft configuration for a specific ID
   */
  async saveDraft(rawId: string = 'default', updates: Partial<LoginBrandingConfig>): Promise<LoginBrandingConfig> {
    const validationError = this.validateConfig(updates);
    if (validationError) {
      throw new Error(validationError);
    }

    const id = normalizeLoginBrandingId(rawId);
    const currentDraft = await this.getConfig(id, true);
    const updatedDraft: LoginBrandingConfig = {
      ...currentDraft,
      ...updates,
      announcementBanner: updates.announcementBanner !== undefined
        ? { ...currentDraft.announcementBanner, ...updates.announcementBanner } as AnnouncementBannerConfig
        : currentDraft.announcementBanner,
      sidePanel: updates.sidePanel !== undefined
        ? { ...currentDraft.sidePanel, ...updates.sidePanel }
        : currentDraft.sidePanel,
      securityBadges: updates.securityBadges !== undefined
        ? { ...currentDraft.securityBadges, ...updates.securityBadges }
        : currentDraft.securityBadges,
      updatedAt: new Date().toISOString(),
    };

    const defaultTemplate = this.getDefaultConfigForId(id);

    await prisma.loginBrandingSetting.upsert({
      where: { id },
      update: {
        draftConfigJson: JSON.stringify(updatedDraft),
      },
      create: {
        id,
        liveConfigJson: JSON.stringify(defaultTemplate),
        draftConfigJson: JSON.stringify(updatedDraft),
      },
    });

    return updatedDraft;
  }

  /**
   * POST /api/login-branding/publish (or /api/login-branding/:id/publish)
   * Promotes draft configuration to live for a specific ID
   */
  async publish(rawId: string = 'default', updates?: Partial<LoginBrandingConfig>): Promise<LoginBrandingConfig> {
    const id = normalizeLoginBrandingId(rawId);
    let draftToPublish: LoginBrandingConfig;

    if (updates && Object.keys(updates).length > 0) {
      draftToPublish = await this.saveDraft(id, updates);
    } else {
      draftToPublish = await this.getConfig(id, true);
    }

    const now = new Date().toISOString();
    const publishedConfig: LoginBrandingConfig = {
      ...draftToPublish,
      updatedAt: now,
      publishedAt: now,
    };

    const publishedJson = JSON.stringify(publishedConfig);

    await prisma.loginBrandingSetting.upsert({
      where: { id },
      update: {
        liveConfigJson: publishedJson,
        draftConfigJson: publishedJson,
      },
      create: {
        id,
        liveConfigJson: publishedJson,
        draftConfigJson: publishedJson,
      },
    });

    return publishedConfig;
  }

  /**
   * POST /api/login-branding/reset (or /api/login-branding/:id/reset)
   * Resets both draft and live configurations to the variant default template
   */
  async reset(rawId: string = 'default'): Promise<LoginBrandingConfig> {
    const id = normalizeLoginBrandingId(rawId);
    const template = this.getDefaultConfigForId(id);

    const resetJson = JSON.stringify(template);

    await prisma.loginBrandingSetting.upsert({
      where: { id },
      update: {
        liveConfigJson: resetJson,
        draftConfigJson: resetJson,
      },
      create: {
        id,
        liveConfigJson: resetJson,
        draftConfigJson: resetJson,
      },
    });

    return template;
  }

  /**
   * PATCH /api/login-branding/announcement (or /api/login-branding/:id/announcement)
   * Fast-update or toggle announcement callout banner for a specific ID
   */
  async updateAnnouncement(rawId: string = 'default', banner: AnnouncementBannerConfig): Promise<AnnouncementBannerConfig> {
    const validationError = this.validateAnnouncement(banner);
    if (validationError) {
      throw new Error(validationError);
    }

    const id = normalizeLoginBrandingId(rawId);
    const now = new Date().toISOString();
    const liveConfig = await this.getConfig(id, false);
    const draftConfig = await this.getConfig(id, true);

    const updatedAnnouncement: AnnouncementBannerConfig = {
      ...(liveConfig.announcementBanner || {
        enabled: true,
        text: '',
        type: 'info',
        style: 'floating_pill',
        dismissible: true,
      }),
      ...banner,
    };

    const updatedLive: LoginBrandingConfig = {
      ...liveConfig,
      announcementBanner: updatedAnnouncement,
      updatedAt: now,
    };

    const updatedDraft: LoginBrandingConfig = {
      ...draftConfig,
      announcementBanner: updatedAnnouncement,
      updatedAt: now,
    };

    await prisma.loginBrandingSetting.upsert({
      where: { id },
      update: {
        liveConfigJson: JSON.stringify(updatedLive),
        draftConfigJson: JSON.stringify(updatedDraft),
      },
      create: {
        id,
        liveConfigJson: JSON.stringify(updatedLive),
        draftConfigJson: JSON.stringify(updatedDraft),
      },
    });

    return updatedAnnouncement;
  }
}

export const loginBrandingService = new LoginBrandingService();
