import { Request, Response } from 'express';
import { utilityService } from '../services/utility.service';

export class UtilityController {
  /**
   * GET /api/utilities/geography/bangladesh
   */
  getBangladeshGeography(_req: Request, res: Response): void {
    const geo = utilityService.getBangladeshGeography();
    res.status(200).json(geo);
  }

  /**
   * GET /api/utilities/timezones
   */
  getTimezones(_req: Request, res: Response): void {
    const timezones = utilityService.getTimezones();
    res.status(200).json(timezones);
  }

  /**
   * POST /api/utilities/upload/org-logo
   */
  uploadOrgLogo(req: Request, res: Response): void {
    const file = req.file;

    if (!file) {
      // Mock fallback if form-data didn't include actual file binary
      const mockTimestamp = Date.now();
      const mockFileName = `logo_${mockTimestamp}.png`;
      res.status(200).json({
        success: true,
        url: `https://cdn.domain.com/uploads/org-logos/${mockFileName}`,
        fileName: mockFileName,
        sizeBytes: 32410,
        mime: 'image/png',
      });
      return;
    }

    res.status(200).json({
      success: true,
      url: `/uploads/org-logos/${file.filename || file.originalname}`,
      fileName: file.filename || file.originalname,
      sizeBytes: file.size,
      mime: file.mimetype,
    });
  }
}

export const utilityController = new UtilityController();
