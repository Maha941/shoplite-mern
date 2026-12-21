const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const app = require('../server');

describe('ShopLite API Endpoints', () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET / returns API metadata', async () => {
    const res = await fetch(`${baseUrl}/`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.name, 'ShopLite API');
    assert.equal(body.projectCode, 'MERN07');
  });

  it('GET /api/health returns status ok', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'ShopLite API');
  });

  it('POST /api/auth/logout succeeds', async () => {
    const res = await fetch(`${baseUrl}/api/auth/logout`, { method: 'POST' });
    const body = await res.json();
    assert.equal(res.status, 200);
    assert.equal(body.success, true);
  });

  it('POST /api/auth/register validates missing fields (400)', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com' }),
    });
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.success, false);
  });

  it('POST /api/auth/login validates missing credentials (400)', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'test@example.com' }),
    });
    const body = await res.json();
    assert.equal(res.status, 400);
    assert.equal(body.success, false);
  });

  it('Protected routes reject unauthenticated requests with 401', async () => {
    const protectedEndpoints = [
      { method: 'GET', path: '/api/auth/me' },
      { method: 'GET', path: '/api/cart' },
      { method: 'POST', path: '/api/orders' },
      { method: 'GET', path: '/api/orders' },
      { method: 'GET', path: '/api/orders/my' },
      { method: 'POST', path: '/api/products' },
    ];

    for (const ep of protectedEndpoints) {
      const res = await fetch(`${baseUrl}${ep.path}`, { method: ep.method });
      assert.equal(res.status, 401, `${ep.method} ${ep.path} should return 401`);
    }
  });

  it('Unknown routes return 404 JSON response', async () => {
    const res = await fetch(`${baseUrl}/api/non-existent-route`);
    const body = await res.json();
    assert.equal(res.status, 404);
    assert.equal(body.success, false);
  });
});
