import { Router } from 'express';
import organizationRoutes from './organization.routes';
import platformRoutes from './platform.routes';
import utilityRoutes from './utility.routes';
import configRoutes from './config.routes';
import loginBrandingRoutes from './loginBranding.routes';

const router = Router();

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Organization Domain APIs
router.use('/organizations', organizationRoutes);
router.use('/tenants', organizationRoutes); // Alias for compatibility

// Platform Capacity APIs
router.use('/platform', platformRoutes);

// System Utilities & Reference Data APIs
router.use('/utilities', utilityRoutes);

// Config endpoints (for domain-based branding resolution)
router.use('/config', configRoutes);
router.use('/v1/config', configRoutes);

// Login Branding & Authentication Experience APIs
router.use('/login-branding', loginBrandingRoutes);


export default router;
