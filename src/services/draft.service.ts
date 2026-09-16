import { prisma } from './organization.service';

export class DraftService {
  /**
   * Save or update an organization provisioning draft
   */
  async saveDraft(payload: any) {
    const id = payload.id || payload.numericId || payload.basicInfo?.organizationId || Math.floor(1000 + Math.random() * 9000).toString();
    const lastCompletedStep = payload.lastCompletedStep || 'basic-info';

    const draft = await prisma.organizationDraft.upsert({
      where: { id },
      update: {
        numericId: id,
        status: payload.status || 'In-Progress',
        isDraft: true,
        lastCompletedStep,
        basicInfoJson: payload.basicInfo ? JSON.stringify(payload.basicInfo) : undefined,
        resourcesJson: payload.resources ? JSON.stringify(payload.resources) : undefined,
        adminJson: payload.admin ? JSON.stringify(payload.admin) : undefined,
        previewJson: payload.preview ? JSON.stringify(payload.preview) : undefined,
        updatedAt: new Date(),
      },
      create: {
        id,
        numericId: id,
        status: payload.status || 'In-Progress',
        isDraft: true,
        lastCompletedStep,
        basicInfoJson: payload.basicInfo ? JSON.stringify(payload.basicInfo) : null,
        resourcesJson: payload.resources ? JSON.stringify(payload.resources) : null,
        adminJson: payload.admin ? JSON.stringify(payload.admin) : null,
        previewJson: payload.preview ? JSON.stringify(payload.preview) : null,
      },
    });

    return {
      success: true,
      message: `Draft saved at step '${lastCompletedStep}'`,
      data: {
        id: draft.id,
        updatedAt: draft.updatedAt.toISOString(),
      },
    };
  }

  /**
   * List all drafts
   */
  async listDrafts() {
    const drafts = await prisma.organizationDraft.findMany({
      orderBy: { updatedAt: 'desc' },
    });

    const parsed = drafts.map((d) => ({
      id: d.id,
      numericId: d.numericId,
      status: d.status,
      isDraft: d.isDraft,
      lastCompletedStep: d.lastCompletedStep,
      basicInfo: d.basicInfoJson ? JSON.parse(d.basicInfoJson) : null,
      resources: d.resourcesJson ? JSON.parse(d.resourcesJson) : null,
      admin: d.adminJson ? JSON.parse(d.adminJson) : null,
      preview: d.previewJson ? JSON.parse(d.previewJson) : null,
      createdAt: d.createdAt.toISOString(),
      updatedAt: d.updatedAt.toISOString(),
    }));

    return {
      success: true,
      data: parsed,
    };
  }

  /**
   * Get draft by ID
   */
  async getDraftById(id: string) {
    const d = await prisma.organizationDraft.findUnique({
      where: { id },
    });

    if (!d) return null;

    return {
      success: true,
      data: {
        id: d.id,
        numericId: d.numericId,
        status: d.status,
        isDraft: d.isDraft,
        lastCompletedStep: d.lastCompletedStep,
        basicInfo: d.basicInfoJson ? JSON.parse(d.basicInfoJson) : null,
        resources: d.resourcesJson ? JSON.parse(d.resourcesJson) : null,
        admin: d.adminJson ? JSON.parse(d.adminJson) : null,
        preview: d.previewJson ? JSON.parse(d.previewJson) : null,
        createdAt: d.createdAt.toISOString(),
        updatedAt: d.updatedAt.toISOString(),
      },
    };
  }

  /**
   * Discard draft
   */
  async deleteDraft(id: string) {
    const existing = await prisma.organizationDraft.findUnique({
      where: { id },
    });
    if (!existing) return false;

    await prisma.organizationDraft.delete({
      where: { id },
    });
    return true;
  }
}

export const draftService = new DraftService();
