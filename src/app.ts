import express, { Application, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import apiRoutes from './routes';
import { configController } from './controllers/config.controller';

const app: Application = express();

// Middleware
app.use(
  cors({
    origin: true, // Reflect request origin to support all tenant subdomains
    credentials: true,
  })
);
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded assets statically
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

// Direct config routes for convenience (GET /config, /config/variants, /config/:slug)
app.get('/config/variants', (req: Request, res: Response) => configController.getVariants(req, res));
app.get('/config/:slug', (req: Request, res: Response) => configController.getConfig(req, res));
app.get('/config', (req: Request, res: Response) => configController.getConfig(req, res));

// API router mounted under /api and /api/v1
app.use('/api/v1', apiRoutes);
app.use('/api', apiRoutes);

// Root route welcome message
app.get('/', (_req: Request, res: Response) => {
  res.json({
    message: 'Multi-Tenant LMS Organization & Backend Server is running',
    version: '1.0.0',
    endpoints: {
      organizations: '/api/organizations (or /api/tenants)',
      drafts: '/api/organizations/drafts',
      platformCapacity: '/api/platform/capacity',
      dashboardCatalog: '/api/organizations/dashboard/catalog',
      utilitiesGeography: '/api/utilities/geography/bangladesh',
      utilitiesTimezones: '/api/utilities/timezones',
      config: '/api/config',
      loginBranding: '/api/login-branding',
      health: '/api/health',
    },
  });
});

// 404 Handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Not Found',
    path: req.originalUrl,
  });
});

// Global Error Handler
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Global Error]', err);
  res.status(500).json({
    success: false,
    error: 'Internal Server Error',
    message: err.message,
  });
});

export default app;
