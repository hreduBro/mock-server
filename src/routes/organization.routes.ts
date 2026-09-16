import { Router } from 'express';
import { organizationController } from '../controllers/organization.controller';
import { dashboardController } from '../controllers/dashboard.controller';
import { lmsInstanceController } from '../controllers/lmsInstance.controller';
import { personnelController } from '../controllers/personnel.controller';
import { auditLogController } from '../controllers/auditLog.controller';
import draftRoutes from './draft.routes';

const router = Router();

// Drafts Sub-router under /api/organizations/drafts
router.use('/drafts', draftRoutes);

// Dashboard Catalog: GET /api/organizations/dashboard/catalog
router.get('/dashboard/catalog', (req, res) => dashboardController.getCatalog(req, res));

// 1. Organization Lifecycle Endpoints
router.get('/', (req, res) => organizationController.listOrganizations(req, res));
router.post('/', (req, res) => organizationController.createOrganization(req, res));
router.get('/:id', (req, res) => organizationController.getOrganizationById(req, res));
router.put('/:id', (req, res) => organizationController.updateOrganization(req, res));
router.patch('/:id', (req, res) => organizationController.updateOrganization(req, res));
router.patch('/:id/status', (req, res) => organizationController.updateStatus(req, res));
router.delete('/:id', (req, res) => organizationController.deleteOrganization(req, res));

// 2. Organization Branding & SSO
router.get('/:id/branding', (req, res) => organizationController.getBranding(req, res));
router.put('/:id/branding', (req, res) => organizationController.updateBranding(req, res));

// 3. Organization Dashboard Layout
router.get('/:id/dashboard-layout', (req, res) => dashboardController.getLayout(req, res));
router.post('/:id/dashboard-layout', (req, res) => dashboardController.saveLayout(req, res));

// 4. Dependent APIs: Child LMS Instances
router.get('/:orgId/lms-instances', (req, res) => lmsInstanceController.listInstances(req, res));
router.post('/:orgId/lms-instances', (req, res) => lmsInstanceController.createInstance(req, res));
router.get('/:orgId/capacity-snapshot', (req, res) => lmsInstanceController.getCapacitySnapshot(req, res));

// 5. Dependent APIs: Organization Personnel & Admin Management
router.get('/:orgId/users', (req, res) => personnelController.listUsers(req, res));
router.post('/:orgId/users', (req, res) => personnelController.createUser(req, res));
router.post('/:orgId/invite-admin', (req, res) => personnelController.inviteAdmin(req, res));

// 6. Dependent APIs: Scoped Audit Logs
router.get('/:orgId/audit-logs', (req, res) => auditLogController.getAuditLogs(req, res));

export default router;
