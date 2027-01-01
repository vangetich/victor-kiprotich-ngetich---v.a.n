import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';
import { isCloudinaryConfigured, isPlaceholderValue } from '../config/env.js';

describe('V.A.N API — Offline Contract & Auth Guard Tests', () => {
  let server;
  let baseUrl;
  const originalEnv = { ...process.env };

  before(async () => {
    process.env.JWT_SECRET = 'test-secret-key-at-least-32-characters-long';
    process.env.CLOUDINARY_CLOUD_NAME = 'your_cloud_name';
    process.env.CLOUDINARY_API_KEY = 'your_api_key';
    process.env.CLOUDINARY_API_SECRET = 'your_api_secret';

    const app = createApp();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    Object.keys(process.env).forEach((k) => {
      if (!(k in originalEnv)) delete process.env[k];
    });
    Object.assign(process.env, originalEnv);
  });

  it('detects placeholder env values and unconfigured Cloudinary', () => {
    assert.equal(isPlaceholderValue('<user>:<password>'), true);
    assert.equal(isPlaceholderValue('replace_with_64_char_random_hex_string'), true);
    assert.equal(isPlaceholderValue('your_cloud_name'), true);
    assert.equal(isPlaceholderValue('real-production-value'), false);
    assert.equal(isCloudinaryConfigured(), false);
  });

  it('GET /api/health returns degraded 503 JSON when MongoDB is disconnected', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 503);
    assert.equal(body.status, 'degraded');
    assert.equal(body.database, 'disconnected');
    assert.equal(body.cloudinaryConfigured, false);
  });

  it('returns JSON 404 for unknown /api routes', async () => {
    const res = await fetch(`${baseUrl}/api/does-not-exist`);
    const body = await res.json();
    assert.equal(res.status, 404);
    assert.equal(body.error, 'API endpoint not found.');
  });

  it('blocks unauthenticated access to protected auth, CMS, and upload endpoints', async () => {
    const protectedRequests = [
      ['GET', '/api/auth/me'],
      ['POST', '/api/auth/change-password'],
      ['GET', '/api/inquiries'],
      ['PATCH', '/api/inquiries/507f1f77bcf86cd799439011'],
      ['DELETE', '/api/inquiries/507f1f77bcf86cd799439011'],
      ['POST', '/api/projects'],
      ['PATCH', '/api/projects/507f1f77bcf86cd799439011'],
      ['DELETE', '/api/projects/507f1f77bcf86cd799439011'],
      ['PATCH', '/api/profile'],
      ['POST', '/api/upload/single'],
      ['POST', '/api/upload/gallery'],
      ['DELETE', '/api/upload'],
    ];

    for (const [method, path] of protectedRequests) {
      const res = await fetch(`${baseUrl}${path}`, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: ['POST', 'PATCH', 'DELETE'].includes(method) ? JSON.stringify({}) : undefined,
      });
      assert.equal(res.status, 401, `Expected 401 for ${method} ${path}, got ${res.status}`);
    }
  });

  it('rejects malformed auth cookie with 401', async () => {
    const res = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Cookie: 'van_token=not-a-valid-jwt' },
    });
    assert.equal(res.status, 401);
  });

  it('validates login and inquiry payloads with 400 before hitting DB', async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'not-an-email', password: '123' }),
    });
    assert.equal(loginRes.status, 400);

    const inquiryRes = await fetch(`${baseUrl}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'A', email: 'bad', scope: 'Invalid', message: 'short' }),
    });
    assert.equal(inquiryRes.status, 400);
  });

  it('returns 400 on invalid JSON body', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{invalid-json',
    });
    assert.equal(res.status, 400);
  });
});
