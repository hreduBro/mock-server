import { loginBrandingController } from '../src/controllers/loginBranding.controller';
import { Request, Response } from 'express';

// Helper to mock Express Request and Response
function createMockReqRes(options: {
  method?: string;
  url?: string;
  body?: any;
  query?: any;
  params?: any;
} = {}) {
  const req = {
    method: options.method || 'GET',
    url: options.url || '/',
    body: options.body || {},
    query: options.query || {},
    params: options.params || {},
  } as unknown as Request;

  let statusCode = 200;
  let responseData: any = null;

  const res = {
    status(code: number) {
      statusCode = code;
      return res;
    },
    json(data: any) {
      responseData = data;
      return res;
    },
  } as unknown as Response;

  return {
    req,
    res,
    getStatus: () => statusCode,
    getData: () => responseData,
  };
}

async function runTests() {
  console.log('--- Test 1: GET /api/login-branding/examples ---');
  {
    const { req, res, getStatus, getData } = createMockReqRes({ method: 'GET' });
    await loginBrandingController.getExamples(req, res);
    console.log('Status:', getStatus(), 'Count:', getData().count, 'Variants:', getData().variants);
    if (getStatus() !== 200 || getData().count !== 4) {
      throw new Error('Test 1 failed: Expected 4 example variants');
    }
  }

  console.log('--- Test 2: GET /api/login-branding/one-lms ---');
  {
    const { req, res, getStatus, getData } = createMockReqRes({
      method: 'GET',
      params: { id: 'one-lms' },
    });
    await loginBrandingController.getConfig(req, res);
    const data = getData().data;
    console.log('Status:', getStatus(), 'ID:', data.id, 'TenantId:', data.tenantId, 'PageTitle:', data.pageTitle);
    if (getStatus() !== 200 || data.id !== 'branding-brac-default' || data.tenantId !== 'tenant-brac' || data.primaryColor !== '#EC008C') {
      throw new Error('Test 2 failed: Incorrect one-lms branding');
    }
    if (data.pageTitle !== 'BRAC Learning Portal | Single Sign-On' || !data.customHtml || !data.customCss) {
      throw new Error('Test 2 failed: Missing pageTitle or customHtml/Css');
    }
  }

  console.log('--- Test 3: GET /api/login-branding/two-lms ---');
  {
    const { req, res, getStatus, getData } = createMockReqRes({
      method: 'GET',
      params: { id: 'two-lms' },
    });
    await loginBrandingController.getConfig(req, res);
    const data = getData().data;
    console.log('Status:', getStatus(), 'ID:', getData().id, 'Org:', data.organizationName, 'Primary:', data.primaryColor);
    if (getStatus() !== 200 || !data.organizationName.includes('Two LMS') || data.primaryColor !== '#0D9488') {
      throw new Error('Test 3 failed: Incorrect two-lms branding');
    }
  }

  console.log('--- Test 4: GET /api/login-branding/three-lms (and alias three,lms) ---');
  {
    const { req, res, getStatus, getData } = createMockReqRes({
      method: 'GET',
      params: { id: 'three,lms' },
    });
    await loginBrandingController.getConfig(req, res);
    const data = getData().data;
    console.log('Status:', getStatus(), 'ID:', getData().id, 'Org:', data.organizationName, 'Primary:', data.primaryColor);
    if (getStatus() !== 200 || !data.organizationName.includes('Three LMS') || data.primaryColor !== '#0284C7') {
      throw new Error('Test 4 failed: Incorrect three-lms branding');
    }
  }

  console.log('--- Test 5: GET /api/login-branding/four-lms ---');
  {
    const { req, res, getStatus, getData } = createMockReqRes({
      method: 'GET',
      params: { id: 'four-lms' },
    });
    await loginBrandingController.getConfig(req, res);
    const data = getData().data;
    console.log('Status:', getStatus(), 'ID:', getData().id, 'Org:', data.organizationName, 'Primary:', data.primaryColor);
    if (getStatus() !== 200 || !data.organizationName.includes('Four LMS') || data.primaryColor !== '#7C3AED') {
      throw new Error('Test 5 failed: Incorrect four-lms branding');
    }
  }

  console.log('--- Test 6: Scoped Draft & Publish for two-lms ---');
  {
    // Save draft for two-lms
    const { req: reqDraft, res: resDraft, getStatus: getStatusDraft, getData: getDataDraft } = createMockReqRes({
      method: 'PUT',
      params: { id: 'two-lms' },
      body: { tagline: 'Updated Corporate Academy Tagline 2026' },
    });
    await loginBrandingController.saveDraft(reqDraft, resDraft);
    if (getStatusDraft() !== 200 || getDataDraft().data.tagline !== 'Updated Corporate Academy Tagline 2026') {
      throw new Error('Test 6 failed: Failed to save draft for two-lms');
    }

    // Verify draft vs live for two-lms
    const { req: reqLive, res: resLive, getData: getLive } = createMockReqRes({
      method: 'GET',
      params: { id: 'two-lms' },
      query: { draft: 'false' },
    });
    await loginBrandingController.getConfig(reqLive, resLive);

    const { req: reqPending, res: resPending, getData: getPending } = createMockReqRes({
      method: 'GET',
      params: { id: 'two-lms' },
      query: { draft: 'true' },
    });
    await loginBrandingController.getConfig(reqPending, resPending);

    if (getPending().data.tagline !== 'Updated Corporate Academy Tagline 2026') {
      throw new Error('Test 6 failed: Draft did not retain changes');
    }

    // Publish two-lms
    const { req: reqPub, res: resPub, getStatus: getStatusPub, getData: getDataPub } = createMockReqRes({
      method: 'POST',
      params: { id: 'two-lms' },
    });
    await loginBrandingController.publish(reqPub, resPub);
    if (getStatusPub() !== 200 || getDataPub().data.tagline !== 'Updated Corporate Academy Tagline 2026') {
      throw new Error('Test 6 failed: Publish did not succeed');
    }

    // Verify one-lms was not mutated
    const { req: reqOne, res: resOne, getData: getDataOne } = createMockReqRes({
      method: 'GET',
      params: { id: 'one-lms' },
    });
    await loginBrandingController.getConfig(reqOne, resOne);
    if (getDataOne().data.id !== 'branding-brac-default') {
      throw new Error('Test 6 failed: one-lms was unexpectedly mutated');
    }
  }

  console.log('\n=========================================');
  console.log('🎉 ALL ID-BASED & 4 EXAMPLES TESTS PASSED!');
  console.log('=========================================\n');
}

runTests().catch((err) => {
  console.error('Test execution error:', err);
  process.exit(1);
});
