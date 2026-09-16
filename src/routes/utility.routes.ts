import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { utilityController } from '../controllers/utility.controller';

const router = Router();

// Configure multer storage
const uploadDir = path.join(process.cwd(), 'uploads', 'org-logos');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, uploadDir);
  },
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `logo_${uniqueSuffix}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB max
  fileFilter: (_req, file, cb) => {
    const allowedMimes = ['image/png', 'image/jpeg', 'image/svg+xml', 'image/webp'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Allowed: png, jpeg, svg, webp'));
    }
  },
});

// GET /api/utilities/geography/bangladesh
router.get('/geography/bangladesh', (req, res) => utilityController.getBangladeshGeography(req, res));

// GET /api/utilities/timezones
router.get('/timezones', (req, res) => utilityController.getTimezones(req, res));

// POST /api/utilities/upload/org-logo
router.post('/upload/org-logo', (req, res, next) => {
  upload.single('logo')(req, res, (err) => {
    if (err) {
      res.status(400).json({ success: false, message: err.message });
      return;
    }
    utilityController.uploadOrgLogo(req, res);
  });
});

export default router;
