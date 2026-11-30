const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { headingIds } = require('../lib/slug');

function markdownFiles(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) markdownFiles(full, acc);
    else if (name.endsWith('.md')) acc.push(full);
  }
  return acc;
}

test('relative markdown links resolve, including heading anchors', () => {
  const root = path.resolve(__dirname, '..');
  const problems = [];
  for (const full of markdownFiles(root)) {
    const rel = path.relative(root, full).split(path.sep).join('/');
    const raw = fs.readFileSync(full, 'utf8');
    const ids = new Set(headingIds(raw));
    const body = raw.replace(/```[\s\S]*?```/g, '');
    for (const match of body.matchAll(/(!?)\[(?:[^\]]*)\]\(([^)\s]+)\)/g)) {
      const url = match[2];
      if (/^(https?:|mailto:)/i.test(url)) continue;
      if (url.startsWith('#')) {
        const anchor = decodeURIComponent(url.slice(1));
        if (!ids.has(anchor)) problems.push(`${rel} -> ${url}`);
        continue;
      }
      const hashAt = url.indexOf('#');
      const pathPart = decodeURIComponent(hashAt === -1 ? url : url.slice(0, hashAt));
      const hash = hashAt === -1 ? '' : decodeURIComponent(url.slice(hashAt + 1));
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(rel), pathPart));
      const target = path.resolve(root, resolved);
      if (!target.startsWith(root + path.sep) && target !== root) {
        problems.push(`${rel} escapes via ${url}`);
        continue;
      }
      if (!fs.existsSync(target)) {
        problems.push(`${rel} missing ${resolved}`);
        continue;
      }
      if (hash && resolved.endsWith('.md')) {
        const targetIds = new Set(headingIds(fs.readFileSync(target, 'utf8')));
        if (!targetIds.has(hash)) problems.push(`${rel} bad anchor ${url}`);
      }
    }
  }
  assert.deepEqual(problems, []);
});
