import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

test('GET starts with an empty list', () => {
  const app = createApp();
  assert.deepEqual(app('GET', '/watchlist'), { status: 200, body: { items: [] } });
});

test('POST creates an item that GET can find', () => {
  const app = createApp();
  const result = app('POST', '/watchlist', { symbol: 'AAPL' });
  assert.equal(result.status, 201);
  assert.deepEqual(result.body.item, { id: '1', symbol: 'AAPL', status: 'watching' });
  assert.deepEqual(app('GET', '/watchlist').body.items, [result.body.item]);
});

test('POST rejects invalid input without changing data', () => {
  const app = createApp();
  for (const body of [undefined, {}, { symbol: '' }, { symbol: 'aapl' }, { symbol: 123 }, { symbol: 'ABCDEF' }]) {
    assert.deepEqual(app('POST', '/watchlist', body), { status: 400, body: { error: 'INVALID_SYMBOL' } });
  }
  assert.deepEqual(app('GET', '/watchlist').body.items, []);
});

test('duplicate POST returns 409', () => {
  const app = createApp();
  app('POST', '/watchlist', { symbol: 'AAPL' });
  assert.deepEqual(app('POST', '/watchlist', { symbol: 'AAPL' }), {
    status: 409, body: { error: 'ALREADY_EXISTS' },
  });
});

test('duplicate POST leaves the original data unchanged', () => {
  const app = createApp();
  app('POST', '/watchlist', { symbol: 'AAPL' });
  const before = app('GET', '/watchlist').body.items;
  app('POST', '/watchlist', { symbol: 'AAPL' });
  assert.deepEqual(app('GET', '/watchlist').body.items, before);
});

test('DELETE removes an existing item and preserves other items', () => {
  const app = createApp();
  const first = app('POST', '/watchlist', { symbol: 'AAPL' }).body.item;
  const second = app('POST', '/watchlist', { symbol: 'MSFT' }).body.item;
  assert.deepEqual(app('DELETE', `/watchlist/${first.id}`), { status: 204 });
  assert.deepEqual(app('GET', '/watchlist').body.items, [second]);
});

test('missing DELETE returns 404 and preserves existing data', () => {
  const app = createApp();
  app('POST', '/watchlist', { symbol: 'AAPL' });
  const before = app('GET', '/watchlist').body.items;
  assert.deepEqual(app('DELETE', '/watchlist/999'), { status: 404, body: { error: 'ITEM_NOT_FOUND' } });
  assert.deepEqual(app('GET', '/watchlist').body.items, before);
});

test('missing DELETE after an earlier deletion returns 404', () => {
  const app = createApp();
  const item = app('POST', '/watchlist', { symbol: 'AAPL' }).body.item;
  app('DELETE', `/watchlist/${item.id}`);
  assert.equal(app('DELETE', `/watchlist/${item.id}`).status, 404);
});

test('unknown route returns 404', () => {
  assert.deepEqual(createApp()('GET', '/unknown'), { status: 404, body: { error: 'NOT_FOUND' } });
});
