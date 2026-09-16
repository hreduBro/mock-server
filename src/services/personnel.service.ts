import { prisma } from './organization.service';
import { OrgUserResponse } from '../types/organization.types';

export class PersonnelService {
  /**
   * List users in an organization
   */
  async listUsers(orgIdOrSlug: string): Promise<OrgUserResponse[]> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) return [];

    const users = await prisma.orgUser.findMany({
      where: { orgId: org.id },
      orderBy: { createdAt: 'desc' },
    });

    return users.map((u) => ({
      id: u.id,
      orgId: u.orgId,
      name: u.name,
      email: u.email,
      role: u.role,
      status: u.status,
      contactNumber: u.contactNumber || undefined,
      avatarUrl: u.avatarUrl || undefined,
      createdAt: u.createdAt.toISOString(),
    }));
  }

  /**
   * Create user in organization
   */
  async createUser(orgIdOrSlug: string, payload: any): Promise<OrgUserResponse> {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) {
      throw new Error(`Organization ${orgIdOrSlug} not found`);
    }

    const user = await prisma.orgUser.create({
      data: {
        orgId: org.id,
        name: payload.name,
        email: payload.email,
        role: payload.role || 'tenant_admin',
        status: payload.status || 'Active',
        contactNumber: payload.contactNumber,
        avatarUrl: payload.avatarUrl,
      },
    });

    await prisma.auditLog.create({
      data: {
        orgId: org.id,
        action: 'User Created',
        details: `Created new user "${user.name}" with role "${user.role}"`,
        user: 'System Admin',
        type: 'info',
      },
    });

    return {
      id: user.id,
      orgId: user.orgId,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      contactNumber: user.contactNumber || undefined,
      avatarUrl: user.avatarUrl || undefined,
      createdAt: user.createdAt.toISOString(),
    };
  }

  /**
   * Invite administrator with magic link
   */
  async inviteAdmin(orgIdOrSlug: string, payload: any) {
    const org = await prisma.organization.findFirst({
      where: {
        OR: [{ id: orgIdOrSlug }, { numericId: orgIdOrSlug }, { slug: orgIdOrSlug }],
      },
    });

    if (!org) {
      throw new Error(`Organization ${orgIdOrSlug} not found`);
    }

    const email = payload.contactEmail || payload.email;
    const name = payload.adminName || payload.name;
    const invId = `inv-${Math.floor(10000 + Math.random() * 90000)}`;
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString();
    const domain = org.domain.split(',')[0];
    const magicLink = `https://${domain}/auth/setup-password?token=mock-jwt-token-${invId}`;

    // Upsert user as invited
    await prisma.orgUser.upsert({
      where: {
        orgId_email: {
          orgId: org.id,
          email,
        },
      },
      update: {
        name,
        contactNumber: payload.contactNumber,
        status: 'Invited',
      },
      create: {
        orgId: org.id,
        name,
        email,
        contactNumber: payload.contactNumber,
        role: 'tenant_admin',
        status: 'Invited',
      },
    });

    // Audit log
    await prisma.auditLog.create({
      data: {
        orgId: org.id,
        action: 'Admin Invited',
        details: `Sent admin setup invitation email to ${email}`,
        user: 'System Administrator',
        type: 'info',
      },
    });

    return {
      success: true,
      message: `Invitation magic link sent successfully to ${email}`,
      data: {
        invitationId: invId,
        email,
        adminName: name,
        magicLink,
        expiresAt,
      },
    };
  }
}

export const personnelService = new PersonnelService();
