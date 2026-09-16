# One LMS Multi-Tenant Backend & Mock Server

A robust, enterprise-grade multi-tenant LMS backend server built with **Node.js**, **Express**, **TypeScript**, and **Prisma ORM** (SQLite). It implements the complete Organization (Tenant) domain lifecycle, provisioning drafts wizard, platform capacity management, customizable dashboard widgets, child LMS instances, personnel management, audit logging, system utilities, and automatic domain-based client configuration.

---

## 🌟 Architecture & Key Features

1. **Organization (Tenant) Management**:
   - Paginated, searchable, and filtered listing (`GET /api/organizations`)
   - Complete organization CRUD (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`)
   - Lifecycle state transitions (`PATCH /api/organizations/:id/status`)
   - Scoped branding and SSO provider configuration (`GET`/`PUT /api/organizations/:id/branding`)

2. **Provisioning Stepper Wizard & Drafts**:
   - Multi-step auto-save draft endpoints (`POST /api/organizations/drafts`)
   - Resume and discard draft workflows

3. **Platform Infrastructure & Capacity Management**:
   - Global database & file storage capacity monitor (`GET /api/platform/capacity`)
   - Proposed resource quota validation (`POST /api/platform/capacity/validate`)

4. **Customizable Dashboard Layouts & Widgets**:
   - Organization layout customization with column/row spans (`GET`/`POST /api/organizations/:id/dashboard-layout`)
   - Widget catalog and enterprise layout presets (`GET /api/organizations/dashboard/catalog`)

5. **Child LMS Instances & Personnel**:
   - Provision child LMS instances under parent organizations with quota isolation (`GET`/`POST /api/organizations/:orgId/lms-instances`)
   - Parent organization capacity snapshot (`GET /api/organizations/:orgId/capacity-snapshot`)
   - Organization personnel directory & admin magic link invite (`POST /api/organizations/:orgId/invite-admin`)
   - Scoped audit logging (`GET /api/organizations/:orgId/audit-logs`)

6. **System Utilities & Reference Data**:
   - Bangladesh geographic divisions & districts hierarchy (`GET /api/utilities/geography/bangladesh`)
   - Global timezone catalog (`GET /api/utilities/timezones`)
   - Organization logo & asset upload endpoint (`POST /api/utilities/upload/org-logo`)

7. **Dynamic Domain-Based Config API & LMS Variants**:
   - `GET /api/config` (or `/config`, `/api/v1/config`) automatically resolves calling domain/subdomain from HTTP headers (`Origin`, `Host`, `X-Forwarded-Host`, `X-Tenant-Domain`, `?domain=`) and serves matching `TenantBranding`.
   - Supports query params: `?tenant=one-lms` ... `?tenant=six-lms` (also accepts aliases: `tenant1`..`tenant6`, `1`..`6`, `1-lms`..`6-lms`).
   - Supports path params: `/config/:slug` (e.g., `/config/three-lms`, `/api/config/six-lms`).
   - `GET /api/config/variants` (or `/config/variants`) returns all 6 variants (`one-lms` through `six-lms`).
   - Pre-configured variants:
     1. **`one-lms`**: BRAC Learning Management System (`#EC008C`, Google Workspace)
     2. **`two-lms`**: Corporate Academy (`#0D9488`, Azure AD)
     3. **`three-lms`**: Healthcare & Clinical Institute (`#0284C7`, Okta)
     4. **`four-lms`**: Executive Leadership & Strategy (`#7C3AED`, SAML 2.0)
     5. **`five-lms`**: Innovation, Engineering & STEM Academy (`#EA580C`, Google Workspace)
     6. **`six-lms`**: Banking, FinTech & Risk Management (`#059669`, Azure AD)

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Database Sync & Seed
```bash
npx prisma db push
npx prisma db seed
```

### 3. Start Dev Server
```bash
npm run dev
```
Server runs on: `http://localhost:3000` (available under both `/api` and `/api/v1`).

---

## 📚 API Reference Overview

### Organization APIs
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/organizations` | List organizations (search, status, plan, geo, pagination, sorting) |
| `GET` | `/api/organizations/:id` | Get organization details by ID/numericId/slug |
| `POST` | `/api/organizations` | Provision a new enterprise organization |
| `PUT` | `/api/organizations/:id` | Update organization details |
| `PATCH` | `/api/organizations/:id/status` | Activate / Suspend / Restore organization |
| `DELETE` | `/api/organizations/:id` | Decommission organization (`?force=true` supported) |
| `GET/PUT` | `/api/organizations/:id/branding` | Get / Update visual theme and SSO configuration |

### Provisioning Drafts
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/organizations/drafts` | Save / update auto-save draft |
| `GET` | `/api/organizations/drafts` | List all active drafts |
| `GET` | `/api/organizations/drafts/:id` | Get specific draft by 4-digit ID |
| `DELETE` | `/api/organizations/drafts/:id` | Discard draft |

### Platform Capacity
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/platform/capacity` | Global platform database & storage capacity |
| `POST` | `/api/platform/capacity/validate` | Validate requested DB & file storage quotas |

### Dashboard & Widgets
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/organizations/:id/dashboard-layout` | Get org custom layout |
| `POST` | `/api/organizations/:id/dashboard-layout` | Save/publish org custom layout |
| `GET` | `/api/organizations/dashboard/catalog` | Get widget catalog and layout presets |

### Child LMS Instances & Personnel
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/organizations/:orgId/lms-instances` | List child LMS instances |
| `POST` | `/api/organizations/:orgId/lms-instances` | Provision child LMS instance |
| `GET` | `/api/organizations/:orgId/capacity-snapshot` | Get parent Org remaining capacity pool |
| `GET` | `/api/organizations/:orgId/users` | List organization users |
| `POST` | `/api/organizations/:orgId/users` | Create organization user |
| `POST` | `/api/organizations/:orgId/invite-admin` | Send admin setup magic link |
| `GET` | `/api/organizations/:orgId/audit-logs` | Get organization audit trail |

### Utilities
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/utilities/geography/bangladesh` | Bangladesh divisions & districts mapping |
| `GET` | `/api/utilities/timezones` | Timezone catalog |
| `POST` | `/api/utilities/upload/org-logo` | Upload organization logo |

### Login Branding & Authentication Experience
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/login-branding/examples` | List all 4 pre-configured LMS variant examples |
| `GET` | `/api/login-branding/:id` | Retrieve branding configuration by ID (`one-lms`, `two-lms`, `three-lms`, `four-lms`) |
| `PUT` | `/api/login-branding/:id` | Save draft or update branding configuration for an ID |
| `POST` | `/api/login-branding/:id/publish` | Publish current draft configuration to live for an ID |
| `POST` | `/api/login-branding/:id/reset` | Reset configuration back to variant template for an ID |
| `PATCH` | `/api/login-branding/:id/announcement` | Fast-update or toggle announcement callout banner for an ID |
| `GET` | `/api/login-branding` | Retrieve default branding configuration (`?id=`, `?draft=true` supported) |
| `PUT` | `/api/login-branding` | Save draft or update default branding configuration |
| `POST` | `/api/login-branding/publish` | Publish current draft configuration to live |
| `POST` | `/api/login-branding/reset` | Reset configuration back to system default template |
| `PATCH` | `/api/login-branding/announcement` | Fast-update or toggle announcement callout banner |

