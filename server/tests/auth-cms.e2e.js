import 'dotenv/config';
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

const BASE_URL = (process.env.TEST_API_URL || `http://localhost:${process.env.PORT || 5000}`).replace(
  /\/$/,
  ''
);
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

const extractCookie = (res) => {
  const raw = res.headers.getSetCookie?.() || [];
  const tokenCookie = raw.find((c) => c.startsWith('van_token='));
  return tokenCookie ? tokenCookie.split(';')[0] : '';
};

describe(`V.A.N Live Auth & CMS E2E (${BASE_URL})`, () => {
  let cookie = '';
  let createdProjectId = '';
  let createdInquiryId = '';
  const testSlug = `e2e-check-${Date.now()}`;

  it('health endpoint reports connected database', async () => {
    const res = await fetch(`${BASE_URL}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200, `Expected 200 from /api/health, got ${res.status}`);
    assert.equal(body.status, 'ok');
    assert.equal(body.database, 'connected');
  });

  it('rejects unauthenticated access to admin endpoints', async () => {
    const me = await fetch(`${BASE_URL}/api/auth/me`);
    assert.equal(me.status, 401);
    const inq = await fetch(`${BASE_URL}/api/inquiries`);
    assert.equal(inq.status, 401);
  });

  it('rejects invalid admin password with 401', async () => {
    assert.ok(ADMIN_EMAIL, 'ADMIN_EMAIL must be set in server/.env');
    const res = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: ADMIN_EMAIL, password: 'WrongPassword!123' }),
    });
    assert.equal(res.status, 401);
  });

  it('authenticates admin with HttpOnly cookie and verifies /api/auth/me', async () => {
    assert.ok(ADMIN_EMAIL && ADMIN_PASSWORD, 'ADMIN_EMAIL and ADMIN_PASSWORD must be set');
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
    });
    const loginBody = await loginRes.json();
    assert.equal(loginRes.status, 200, loginBody.error || 'Login failed');
    assert.equal(loginBody.authenticated, true);
    assert.equal(loginBody.email, ADMIN_EMAIL.toLowerCase());

    const rawSetCookies = loginRes.headers.getSetCookie?.() || [];
    const vanCookieHeader = rawSetCookies.find((c) => c.startsWith('van_token='));
    assert.ok(vanCookieHeader, 'Expected HttpOnly van_token cookie');
    assert.match(vanCookieHeader, /HttpOnly/i);
    cookie = extractCookie(loginRes);

    const meRes = await fetch(`${BASE_URL}/api/auth/me`, { headers: { Cookie: cookie } });
    const meBody = await meRes.json();
    assert.equal(meRes.status, 200);
    assert.equal(meBody.authenticated, true);
  });

  it('completes Project CRUD lifecycle (create → read → update → delete)', async () => {
    const createRes = await fetch(`${BASE_URL}/api/projects`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({
        title: 'E2E Verification Case Study',
        slug: testSlug,
        category: 'Full-Stack',
        year: '2026',
        role: 'E2E Test Runner',
        timeline: '1 Day',
        coreOutcome: 'Verifies end-to-end CMS persistence',
        summary: 'Temporary project created by the automated E2E verification suite.',
        challenge: 'Confirming authenticated project creation succeeds cleanly against MongoDB.',
        uxApproach: 'Minimal automated payload matching the V.A.N project schema contract.',
        architecture: 'Express REST API backed by Mongoose with Zod validation and HttpOnly JWT.',
        impact: 'Guarantees the Owner CMS can safely publish, edit, and remove case studies.',
        metrics: [{ label: 'Status', value: 'Verified' }],
        techStack: ['Node.js', 'Express', 'MongoDB'],
        heroImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=800&q=80',
        galleryImages: [],
        featured: false,
        order: 99,
      }),
    });
    const created = await createRes.json();
    assert.equal(createRes.status, 201, created.error || 'Create project failed');
    createdProjectId = created._id;

    const readRes = await fetch(`${BASE_URL}/api/projects/${testSlug}`);
    assert.equal(readRes.status, 200);

    const patchRes = await fetch(`${BASE_URL}/api/projects/${createdProjectId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ title: 'E2E Verification Updated' }),
    });
    const patched = await patchRes.json();
    assert.equal(patchRes.status, 200);
    assert.equal(patched.title, 'E2E Verification Updated');

    const delRes = await fetch(`${BASE_URL}/api/projects/${createdProjectId}`, {
      method: 'DELETE',
      headers: { Cookie: cookie },
    });
    assert.equal(delRes.status, 200);
    createdProjectId = '';
  });

  it('completes Inquiry lifecycle (public submit → admin list → update → delete)', async () => {
    const postRes = await fetch(`${BASE_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'E2E Smoke Test',
        email: 'e2e@example.com',
        scope: 'Consultation',
        message: 'Automated inquiry verification message — safe to remove.',
      }),
    });
    const posted = await postRes.json();
    assert.equal(postRes.status, 201, posted.error || 'Inquiry submit failed');
    createdInquiryId = posted.id;

    const listRes = await fetch(`${BASE_URL}/api/inquiries`, { headers: { Cookie: cookie } });
    const list = await listRes.json();
    assert.equal(listRes.status, 200);
    assert.ok(list.some((item) => item._id === createdInquiryId));

    const patchRes = await fetch(`${BASE_URL}/api/inquiries/${createdInquiryId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Cookie: cookie },
      body: JSON.stringify({ status: 'read' }),
    });
    const patched = await patchRes.json();
    assert.equal(patchRes.status, 200);
    assert.equal(patched.status, 'read');

    const delRes = await fetch(`${BASE_URL}/api/inquiries/${createdInquiryId}`, {
      method: 'DELETE',
      headers: { Cookie: cookie },
    });
    assert.equal(delRes.status, 200);
    createdInquiryId = '';
  });

  it('logs out and invalidates access when cookie is cleared', async () => {
    const logoutRes = await fetch(`${BASE_URL}/api/auth/logout`, {
      method: 'POST',
      headers: { Cookie: cookie },
    });
    assert.equal(logoutRes.status, 200);

    const clearedCookie = extractCookie(logoutRes);
    const meRes = await fetch(`${BASE_URL}/api/auth/me`, {
      headers: clearedCookie ? { Cookie: clearedCookie } : {},
    });
    assert.equal(meRes.status, 401);
  });
});
