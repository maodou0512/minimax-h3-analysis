const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { spawn } = require('node:child_process');
const net = require('node:net');
const search = require('../web/search.js');
const { listEntries, resolveArticle } = require('../lib/catalog');
const { renderMarkdown } = require('../lib/render');
const { headingIds } = require('../lib/slug');

function freePort() {
  return new Promise((resolve, reject) => {
    const probe = net.createServer();
    probe.listen(0, '127.0.0.1', () => {
      const { port } = probe.address();
      probe.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

test('catalog lists every current note and keeps automation paths', () => {
  const files = listEntries().map((entry) => entry.file);
  for (const required of [
    'README.md',
    '知识框架索引.md',
    '资料核查与使用说明.md',
    'docs/principles.md',
    'docs/architecture.md',
    'docs/variants.md',
    'docs/capabilities.md',
    'docs/deployment.md',
    'docs/comparison.md',
    'docs/community-versions.md',
    'docs/hf-last-3-months.md',
    'docs/sources.md',
    'docs/snapshots/README.md',
    'CONTRIBUTING.md',
  ]) {
    assert.ok(files.includes(required), required);
  }
  const principles = listEntries().find((entry) => entry.file === 'docs/principles.md');
  assert.equal(principles.date, '2026-11-27');
  assert.ok(principles.categories.includes('原理与架构'));
  assert.match(principles.text, /v1\.2\.0/);
});

test('article resolver rejects paths outside the library', () => {
  assert.equal(resolveArticle('docs/principles.md') !== null, true);
  for (const bad of [
    '../server.js',
    'docs/../server.js',
    '/etc/passwd',
    'server.js',
    'hf_last3m.json',
    'docs/principles.md/../../server.js',
    'web/app.js',
    'node_modules/marked/package.json',
    '',
  ]) {
    assert.equal(resolveArticle(bad), null, bad);
  }
});

test('rendered principles keep alerts, anchors and drop scripts', () => {
  const html = renderMarkdown([
    '# 标题',
    '',
    '> [!IMPORTANT]',
    '> **核心**：任务泛化。',
    '',
    '<script>alert(1)</script>',
    '',
    '<img src=x onerror="alert(1)">',
    '',
    '[点我](javascript:alert(1))',
    '',
    '## 1. 一句话抓住核心',
  ].join('\n'));
  assert.match(html, /gh-alert-important/);
  assert.match(html, /class="gh-alert-title"/);
  assert.match(html, /重要/);
  assert.match(html, /id="1-一句话抓住核心"/);
  assert.doesNotMatch(html, /<script/i);
  assert.doesNotMatch(html, /onerror/i);
  assert.doesNotMatch(html, /href\s*=\s*["']javascript:/i);
});

test('principle heading ids match the in-document table of contents', () => {
  const fs = require('node:fs');
  const markdown = fs.readFileSync('docs/principles.md', 'utf8');
  const ids = new Set(headingIds(markdown));
  const anchors = [...markdown.matchAll(/\]\(#([^)\s]+)\)/g)].map((match) => decodeURIComponent(match[1]));
  assert.ok(anchors.length >= 13);
  for (const anchor of anchors) assert.ok(ids.has(anchor), anchor);
});

test('reader serves searchable articles and blocks traversal', async () => {
  const port = await freePort();
  const user = 'user-' + crypto.randomBytes(4).toString('hex');
  const pass = 'pass-' + crypto.randomBytes(6).toString('hex');
  const proc = spawn(process.execPath, ['server.js'], {
    env: { ...process.env, PORT: String(port), HOST: '127.0.0.1', LEARNING_AUTH_USER: user, LEARNING_AUTH_PASSWORD: pass },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const auth = { Authorization: 'Basic ' + Buffer.from(`${user}:${pass}`).toString('base64') };
  try {
    const base = `http://127.0.0.1:${port}`;
    const started = Date.now();
    let ready = false;
    while (Date.now() - started < 5000) {
      if (proc.exitCode !== null) throw new Error('server exited');
      try {
        if ((await fetch(base + '/api/docs', { headers: auth })).status === 200) { ready = true; break; }
      } catch { /* not up yet */ }
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    assert.equal(ready, true);
    const docs = await (await fetch(base + '/api/docs', { headers: auth })).json();
    const hub = docs.find((doc) => doc.file === 'docs/hf-last-3-months.md');
    const principles = docs.find((doc) => doc.file === 'docs/principles.md');
    assert.ok(hub && principles);
    const terms = search.parseQuery('FastH3 MiniMax-H3-Image');
    assert.equal(search.matches(search.plainText(hub.search), terms), true);
    const handbook = docs.find((doc) => doc.file === 'docs/community-versions.md');
    assert.equal(search.matches(search.plainText(handbook.search), search.parseQuery('FastH3 未公开')), true);
    const article = await (await fetch(base + '/api/article?file=' + encodeURIComponent('docs/principles.md'), { headers: auth })).json();
    assert.match(article.html, /gh-alert-important/);
    assert.match(article.html, /id="12-知识更新日志"/);
    assert.match(article.html, /v1\.2\.0/);
    for (const file of ['../server.js', 'docs/../../hf_last3m.json', 'package.json']) {
      assert.equal((await fetch(base + '/api/article?file=' + encodeURIComponent(file), { headers: auth })).status, 404);
    }
    assert.equal((await fetch(base + '/server.js', { headers: auth })).status, 404);
    assert.equal((await fetch(base + '/hf_last3m.json', { headers: auth })).status, 404);
    assert.equal((await fetch(base + '/package.json', { headers: auth })).status, 404);
  } finally {
    proc.kill();
    await new Promise((resolve) => proc.once('exit', resolve));
  }
});
