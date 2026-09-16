import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Initializing clean database (0 organizations)...');

  // 1. Clean all existing records
  await prisma.auditLog.deleteMany();
  await prisma.orgUser.deleteMany();
  await prisma.lmsInstance.deleteMany();
  await prisma.dashboardLayout.deleteMany();
  await prisma.organizationDraft.deleteMany();
  await prisma.organization.deleteMany();
  await prisma.platformCapacity.deleteMany();

  // 2. Initialize Platform Infrastructure Capacity baseline
  await prisma.platformCapacity.create({
    data: {
      id: 'global-capacity',
      dbTotalGb: 10000,
      fileTotalGb: 50000,
    },
  });

  // 3. Seed sample one-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-one-lms',
      numericId: '1001',
      name: 'One LMS - BRAC Education',
      slug: 'one-lms',
      domain: 'one-lms.local.test,one-lms.localhost',
      realm: 'one-lms',
      primaryColor: '#EC008C',
      accentColor: '#C40072',
      tagline: 'BRAC Learning Management System - One LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
      faviconUrl: 'https://freelogopng.com/images/all_img/1679820004brac-icon.png',
      customCssEnabled: true,
      themePreset: 'solid',
      ssoProvider: 'Google Workspace',
      plan: 'Enterprise',
      status: 'Active',
      isDefault: true,
    },
  });

  // 4. Seed sample two-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-two-lms',
      numericId: '1002',
      name: 'Two LMS - Corporate Academy',
      slug: 'two-lms',
      domain: 'two-lms.local.test,two-lms.localhost',
      realm: 'two-lms',
      primaryColor: '#0D9488',
      accentColor: '#14B8A6',
      tagline: 'NextGen Corporate Academy - Two LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
      faviconUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=32&q=80',
      customCssEnabled: true,
      themePreset: 'glassmorphism',
      ssoProvider: 'Azure AD',
      plan: 'Enterprise',
      status: 'Active',
    },
  });

  // 5. Seed sample three-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-three-lms',
      numericId: '1003',
      name: 'Three LMS - Healthcare & Clinical Institute',
      slug: 'three-lms',
      domain: 'three-lms.local.test,three-lms.localhost',
      realm: 'three-lms',
      primaryColor: '#0284C7',
      accentColor: '#38BDF8',
      tagline: 'Clinical Excellence & Medical Training - Three LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
      faviconUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=32&q=80',
      customCssEnabled: true,
      themePreset: 'solid',
      ssoProvider: 'Okta',
      plan: 'Enterprise',
      status: 'Active',
    },
  });

  // 6. Seed sample four-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-four-lms',
      numericId: '1004',
      name: 'Four LMS - Executive Leadership Institute',
      slug: 'four-lms',
      domain: 'four-lms.local.test,four-lms.localhost',
      realm: 'four-lms',
      primaryColor: '#7C3AED',
      accentColor: '#A78BFA',
      tagline: 'Executive Leadership & Strategy - Four LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=200&q=80',
      faviconUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=32&q=80',
      customCssEnabled: true,
      themePreset: 'neumorphic',
      ssoProvider: 'SAML 2.0',
      plan: 'Enterprise',
      status: 'Active',
    },
  });

  // 7. Seed sample five-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-five-lms',
      numericId: '1005',
      name: 'Five LMS - STEM & Engineering Academy',
      slug: 'five-lms',
      domain: 'five-lms.local.test,five-lms.localhost',
      realm: 'five-lms',
      primaryColor: '#EA580C',
      accentColor: '#FB923C',
      tagline: 'Innovation, Engineering & STEM Academy - Five LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=200&q=80',
      faviconUrl: 'https://images.unsplash.com/photo-1535378620166-273708d44e4c?auto=format&fit=crop&w=32&q=80',
      customCssEnabled: true,
      themePreset: 'solid',
      ssoProvider: 'Google Workspace',
      plan: 'Enterprise',
      status: 'Active',
    },
  });

  // 8. Seed sample six-lms organization
  await prisma.organization.create({
    data: {
      id: 'tenant-six-lms',
      numericId: '1006',
      name: 'Six LMS - Banking & FinTech Institute',
      slug: 'six-lms',
      domain: 'six-lms.local.test,six-lms.localhost',
      realm: 'six-lms',
      primaryColor: '#059669',
      accentColor: '#34D399',
      tagline: 'Banking, FinTech & Risk Management - Six LMS',
      bannerUrl: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=1200&q=80',
      logoUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=80',
      faviconUrl: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=32&q=80',
      customCssEnabled: true,
      themePreset: 'solid',
      ssoProvider: 'Azure AD',
      plan: 'Enterprise',
      status: 'Active',
    },
  });

  console.log('✅ Database seeded with one-lms through six-lms.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
