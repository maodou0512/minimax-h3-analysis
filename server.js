'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { listEntries, resolveArticle, resolveStatic } = require('./lib/catalog');
const { renderMarkdown } = require('./lib/render');

const username = process.env.LEARNING_AUTH_USER;
const password = process.env.LEARNING_AUTH_PASSWORD;
if (!username || !password) {
  console.error('请设置 LEARNING_AUTH_USER 和 LEARNING_AUTH_PASSWORD 后启动。');
  process.exit(1);
}

const expectedAuth = crypto.createHash('sha256').update(`${username}:${password}`).digest();

function authorized(req) {
  const value = req.headers.authorization || '';
  if (!/^Basic [A-Za-z0-9+/]+={0,2}$/i.test(value)) return false;
  const actual = crypto.createHash('sha256').update(Buffer.from(value.slice(6), 'base64')).digest();
  return actual.length === expectedAuth.length && crypto.timingSafeEqual(expectedAuth, actual);
}

function send(res, status, body, type) {
  const payload = Buffer.from(body);
  res.writeHead(status, {
    'Content-Type': type,
    'Content-Length': payload.length,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
  });
  res.end(payload);
}

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
};

const server = http.createServer((req, res) => {
  if (!authorized(req)) {
    res.writeHead(401, {
      'WWW-Authenticate': 'Basic realm="H3 Learning Library", charset="UTF-8"',
      'Cache-Control': 'no-store',
      'Content-Type': 'text/plain; charset=utf-8',
      'X-Content-Type-Options': 'nosniff',
    });
    res.end('请登录后访问');
    return;
  }
  try {
    const url = new URL(req.url, 'http://localhost');
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD', 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Method not allowed');
      return;
    }
    if (url.pathname === '/api/docs') {
      const docs = listEntries().map(({ text, ...doc }) => ({ ...doc, search: text }));
      send(res, 200, JSON.stringify(docs), 'application/json; charset=utf-8');
      return;
    }
    if (url.pathname === '/api/article') {
      const file = url.searchParams.get('file') || '';
      const full = resolveArticle(file);
      if (!full) {
        send(res, 404, 'Not found', 'text/plain; charset=utf-8');
        return;
      }
      const html = renderMarkdown(fs.readFileSync(full, 'utf8'));
      send(res, 200, JSON.stringify({ html }), 'application/json; charset=utf-8');
      return;
    }
    const staticPath = resolveStatic(url.pathname);
    if (!staticPath) {
      send(res, 404, 'Not found', 'text/plain; charset=utf-8');
      return;
    }
    const type = TYPES[path.extname(staticPath).toLowerCase()] || 'application/octet-stream';
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    });
    if (req.method === 'HEAD') {
      res.end();
      return;
    }
    fs.createReadStream(staticPath).pipe(res);
  } catch (error) {
    console.error(error && error.stack ? error.stack : error);
    if (!res.headersSent) send(res, 500, 'Internal error', 'text/plain; charset=utf-8');
  }
});

const port = Number(process.env.PORT) || 4173;
const host = process.env.HOST || '127.0.0.1';
server.listen(port, host, () => {
  console.log(`学习库已启动，端口：${port}`);
});
