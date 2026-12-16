const assert = require('node:assert/strict');
const test = require('node:test');
const request = require('supertest');
const app = require('../src/app');

test('GET /api/health returns the API health status', async () => {
  const response = await request(app).get('/api/health');

  assert.equal(response.status, 200);
  assert.deepEqual(response.body, { status: 'ok' });
});

test('unknown routes return a JSON 404 response', async () => {
  const response = await request(app).get('/api/unknown');

  assert.equal(response.status, 404);
  assert.deepEqual(response.body, {
    error: { message: 'Not Found: GET /api/unknown' },
  });
});
