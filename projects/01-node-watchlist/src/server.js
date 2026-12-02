import http from 'node:http';
import { createApp } from './app.js';

const dispatch = createApp();
const server = http.createServer(async (req, res) => {
  try {
    let raw = '';
    for await (const chunk of req) {
      raw += chunk;
      if (Buffer.byteLength(raw) > 16384) {
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'BODY_TOO_LARGE' }));
        return;
      }
    }
    let body;
    try { body = raw ? JSON.parse(raw) : undefined; }
    catch {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'INVALID_JSON' }));
      return;
    }
    const path = new URL(req.url, 'http://localhost').pathname;
    const result = dispatch(req.method, path, body);
    res.writeHead(result.status, { 'Content-Type': 'application/json' });
    res.end(result.body === undefined ? undefined : JSON.stringify(result.body));
  } catch (error) {
    console.error(error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'INTERNAL_ERROR' }));
  }
});
server.listen(Number(process.env.PORT ?? 3000), '127.0.0.1', () => {
  console.log(`Watchlist API: http://127.0.0.1:${server.address().port}`);
});
