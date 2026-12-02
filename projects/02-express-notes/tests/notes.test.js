import test from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { createLimiter } from '../src/rate-limiter.js';
const post = (app, user = 'alice', body = { text: 'hello' }) => request(app).post('/notes').set('x-user-id', user).send(body);

test('identity is required and notes are isolated', async () => {
  const app = createApp();
  assert.equal((await request(app).post('/notes').send({ text: 'x' })).status, 401);
  assert.equal((await post(app)).status, 201);
  assert.equal((await request(app).get('/notes').set('x-user-id', 'bob')).body.items.length, 0);
});
test('valid text is trimmed; invalid text does not create a note', async () => {
  const app = createApp();
  assert.equal((await post(app, 'alice', { text: ' hi ' })).body.item.text, 'hi');
  assert.equal((await post(app, 'alice', { text: ' ' })).status, 400);
  assert.equal((await request(app).get('/notes').set('x-user-id', 'alice')).body.items.length, 1);
});
test('provided limiter expires exactly at the window boundary and isolates users', () => {
  let time = 0;
  const limiter = createLimiter({ limit: 1, now: () => time });
  assert.equal(limiter.allow('a'), true);
  assert.equal(limiter.allow('a'), false);
  assert.equal(limiter.allow('b'), true);
  time = 119999; assert.equal(limiter.allow('a'), false);
  time = 120000; assert.equal(limiter.allow('a'), true);
});
test('11th write is rejected without adding data; another user still writes', async () => {
  const app = createApp({ now: () => 0 });
  for (let i = 0; i < 10; i++) assert.equal((await post(app)).status, 201);
  const denied = await post(app);
  assert.equal(denied.status, 429);
  assert.deepEqual(denied.body, { error: 'RATE_LIMITED' });
  assert.equal((await request(app).get('/notes').set('x-user-id', 'alice')).body.items.length, 10);
  assert.equal((await post(app, 'bob')).status, 201);
});
test('invalid text attempts count; reads do not consume quota', async () => {
  const app = createApp({ now: () => 0 });
  for (let i = 0; i < 10; i++) assert.equal((await post(app, 'alice', {})).status, 400);
  assert.equal((await post(app)).status, 429);
  for (let i = 0; i < 12; i++) assert.equal((await request(app).get('/notes').set('x-user-id', 'bob')).status, 200);
  assert.equal((await post(app, 'bob')).status, 201);
});
test('HTTP writes recover at exactly 120 seconds', async () => {
  let time = 0;
  const app = createApp({ now: () => time });
  for (let i = 0; i < 10; i++) await post(app);
  time = 119999; assert.equal((await post(app)).status, 429);
  time = 120000; assert.equal((await post(app)).status, 201);
});
