const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('README keeps the three sentences the weekly job rewrites', () => {
  const readme = fs.readFileSync('README.md', 'utf8');
  const windowSentence = '**2026-08-30 → 2026-11-30** 共 **1501** 个相关仓';
  const tableSentence = 'Hub 上 1501 仓分类全表';
  const englishSentence = '(1501 repos, 2026-08-30 → 2026-11-30)';
  for (const sentence of [windowSentence, tableSentence, englishSentence]) {
    assert.equal(readme.split(sentence).length - 1, 1, sentence);
  }
  for (const kept of [
    'docs/principles.md',
    'docs/community-versions.md',
    'docs/hf-last-3-months.md',
    'hf_last3m.json',
    'H3-Context-IR',
    'H3-Regenerate-2K',
    'FL2VA',
    'Ref2VA',
    'Qwen3-VL-32B',
    'sglang serve',
  ]) {
    assert.match(readme, new RegExp(kept.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
});

test('automation files are still the canonical documents', () => {
  const principles = fs.readFileSync('docs/principles.md', 'utf8');
  assert.match(principles, /文档版本-v1\.2\.0/);
  assert.match(principles, /\*\*v1\.2\.0\*\*/);
  assert.match(principles, /2026-11-27/);
  const handbook = fs.readFileSync('docs/community-versions.md', 'utf8');
  assert.match(handbook, /## 15\. 2026-11-30 周更/);
  assert.match(handbook, /未公开\/待核|未公开/);
  const index = fs.readFileSync('docs/hf-last-3-months.md', 'utf8');
  assert.match(index, /2026-08-30 → 2026-11-30/);
  assert.match(index, /\*\*1501\*\*/);
  const rows = JSON.parse(fs.readFileSync('hf_last3m.json', 'utf8'));
  assert.equal(rows.length, 1501);
  assert.equal(rows[0].id, 'MiniMaxAI/MiniMax-H3');
});
