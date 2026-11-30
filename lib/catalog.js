'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');

// Sidebar order. 知识框架 / 资料核查 are opened directly from the nav, not as filters.
const CATEGORIES = [
  '原理与架构',
  '系统与变体',
  '部署与选型',
  '社区版本',
  'Hub 索引',
  '历史快照',
  '核查与资料',
];

// Dates: principles / weekly handbook / Hub index use the date written in the
// document. Shorter notes use the date of their latest git commit as of this
// reorganization (2026-11-30). They are filing dates, not a fresh fact-check.
const FILE_META = {
  '知识框架索引.md': {
    date: '2026-11-30',
    categories: ['知识框架'],
    tags: ['导航', '阅读路径'],
  },
  '资料核查与使用说明.md': {
    date: '2026-11-30',
    categories: ['核查与资料'],
    tags: ['核查', '未公开', '使用说明'],
  },
  'README.md': {
    date: '2026-11-30',
    categories: ['知识框架'],
    tags: ['导航', '规格'],
  },
  'CONTRIBUTING.md': {
    date: '2026-09-11',
    categories: ['核查与资料'],
    tags: ['贡献'],
  },
  'docs/principles.md': {
    date: '2026-11-27',
    categories: ['原理与架构'],
    tags: ['任务泛化', 'Context-IR', 'VAE', 'Omni-Transformer', 'In-Context 2K', '待核实'],
  },
  'docs/architecture.md': {
    date: '2026-09-23',
    categories: ['原理与架构'],
    tags: ['架构', 'VAE', 'Omni-Transformer', 'Context-IR'],
  },
  'docs/variants.md': {
    date: '2026-09-11',
    categories: ['系统与变体'],
    tags: ['FL2VA', 'Ref2VA'],
  },
  'docs/capabilities.md': {
    date: '2026-09-11',
    categories: ['系统与变体'],
    tags: ['能力边界', 'Context-IR', '提示'],
  },
  'docs/deployment.md': {
    date: '2026-09-11',
    categories: ['部署与选型'],
    tags: ['部署', 'SGLang', 'ComfyUI'],
  },
  'docs/comparison.md': {
    date: '2026-09-11',
    categories: ['部署与选型'],
    tags: ['对比', '未公开'],
  },
  'docs/community-versions.md': {
    date: '2026-11-30',
    categories: ['社区版本'],
    tags: ['社区版本', '量化', 'GGUF', 'Turbo', 'FastH3', 'ControlNet', '硬件'],
  },
  'docs/hf-last-3-months.md': {
    date: '2026-11-30',
    categories: ['Hub 索引'],
    tags: ['Hub 索引', '快照'],
  },
  'docs/snapshots/README.md': {
    date: '2026-11-30',
    categories: ['历史快照'],
    tags: ['历史快照', 'Hub 索引'],
  },
  'docs/sources.md': {
    date: '2026-09-23',
    categories: ['核查与资料'],
    tags: ['来源', '许可'],
  },
};

const ORDER = Object.keys(FILE_META);

const ROOT_DOCS = new Set([
  'README.md',
  '知识框架索引.md',
  '资料核查与使用说明.md',
  'CONTRIBUTING.md',
]);

const tagRules = [
  ['任务泛化', /任务泛化|模态边界/],
  ['Context-IR', /Context-IR|Contextual Omni/i],
  ['VAE', /\bVAE\b|VisualVAE|AudioVAE/],
  ['Omni-Transformer', /Omni-Transformer|Omni Transformer/i],
  ['In-Context 2K', /In-Context|Regenerate-2K|再生成/],
  ['FL2VA', /FL2VA/],
  ['Ref2VA', /Ref2VA/],
  ['量化', /量化|GGUF|NVFP4|INT8|NF4/],
  ['Turbo', /Turbo|少步/],
  ['FastH3', /FastH3/],
  ['ControlNet', /ControlNet|Controlnet/],
  ['部署', /部署|SGLang|ComfyUI|vLLM/],
  ['Hub 索引', /Hugging Face|近 3 个月/],
  ['历史快照', /快照/],
  ['待核实', /未公开|待核|待发布|待核实/],
  ['许可', /License|许可/],
];

const categoryRules = [
  ['原理与架构', /原理|架构|VAE|Transformer/],
  ['系统与变体', /FL2VA|Ref2VA|变体|能力/],
  ['部署与选型', /部署|硬件|对比/],
  ['社区版本', /社区|发行|LoRA|量化/],
  ['Hub 索引', /Hugging Face|全量索引/],
  ['历史快照', /快照/],
];

function plainExcerpt(markdown) {
  return markdown
    .replace(/<[^>]*>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/[#*|>`\[\]]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 350);
}

function titleOf(markdown, fallback) {
  const match = markdown.match(/^#\s+(.+)$/m);
  if (!match) return fallback;
  return match[1].replace(/<[^>]*>/g, '').replace(/\*\*/g, '').replace(/\s+/g, ' ').trim();
}

function walkDocs(dir, rel, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const childRel = rel ? `${rel}/${entry.name}` : entry.name;
    const child = path.join(dir, entry.name);
    if (entry.isDirectory()) walkDocs(child, childRel, out);
    else if (entry.isFile() && entry.name.endsWith('.md')) out.push(`docs/${childRel}`);
  }
}

function discoverFiles() {
  const files = [];
  for (const name of ROOT_DOCS) {
    if (fs.existsSync(path.join(root, name))) files.push(name);
  }
  const docsDir = path.join(root, 'docs');
  if (fs.existsSync(docsDir)) walkDocs(docsDir, '', files);
  return files;
}

function inferMeta(file, markdown) {
  const known = FILE_META[file];
  if (known) return known;
  const sample = `${titleOf(markdown, file)}\n${markdown.slice(0, 1200)}`;
  const categories = categoryRules.filter(([, re]) => re.test(sample)).map(([name]) => name);
  const tags = tagRules.filter(([, re]) => re.test(sample)).map(([name]) => name);
  return {
    date: '',
    categories: categories.length ? categories : ['核查与资料'],
    tags,
  };
}

function listEntries() {
  return discoverFiles()
    .map((file) => {
      const markdown = fs.readFileSync(path.join(root, file), 'utf8');
      const meta = inferMeta(file, markdown);
      const title = titleOf(markdown, path.basename(file));
      return {
        file,
        date: meta.date,
        title,
        excerpt: plainExcerpt(markdown),
        categories: meta.categories,
        tags: meta.tags,
        text: markdown,
      };
    })
    .sort((a, b) => {
      const ia = ORDER.indexOf(a.file);
      const ib = ORDER.indexOf(b.file);
      const ra = ia === -1 ? ORDER.length : ia;
      const rb = ib === -1 ? ORDER.length : ib;
      if (ra !== rb) return ra - rb;
      return a.file.localeCompare(b.file, 'zh-CN');
    });
}

function safeResolve(rel) {
  if (typeof rel !== 'string' || !rel || rel.length > 500) return null;
  if (rel.includes('\0') || rel.includes('\\')) return null;
  let decoded = rel;
  try {
    decoded = decodeURIComponent(rel);
  } catch {
    return null;
  }
  if (decoded.includes('\0') || decoded.includes('\\') || path.posix.isAbsolute(decoded) || path.win32.isAbsolute(decoded)) {
    return null;
  }
  const segments = decoded.split('/');
  if (segments.some((part) => part === '' || part === '.' || part === '..')) return null;
  const full = path.resolve(root, decoded);
  const relative = path.relative(root, full);
  if (relative.startsWith('..') || path.isAbsolute(relative)) return null;
  return { relative: relative.split(path.sep).join('/'), full };
}

function resolveArticle(rel) {
  const located = safeResolve(rel);
  if (!located || !located.relative.endsWith('.md')) return null;
  const allowed = ROOT_DOCS.has(located.relative) || located.relative.startsWith('docs/');
  if (!allowed) return null;
  try {
    if (!fs.statSync(located.full).isFile()) return null;
  } catch {
    return null;
  }
  return located.full;
}

function resolveStatic(pathname) {
  let rel = null;
  if (pathname === '/') return path.join(root, 'web', 'index.html');
  try {
    if (pathname.startsWith('/web/')) rel = decodeURIComponent(pathname.slice(1));
    else if (/^\/docs\/(?:[^/]+\/)*images\/[^/]+\.(?:png|jpe?g|gif|svg|webp)$/i.test(pathname)) {
      rel = decodeURIComponent(pathname.slice(1));
    }
  } catch {
    return null;
  }
  if (!rel) return null;
  const located = safeResolve(rel);
  if (!located) return null;
  const okWeb = located.relative.startsWith('web/');
  const okImage = /^docs\/(?:[^/]+\/)*images\/[^/]+\.(?:png|jpe?g|gif|svg|webp)$/i.test(located.relative);
  if (!okWeb && !okImage) return null;
  try {
    if (!fs.statSync(located.full).isFile()) return null;
  } catch {
    return null;
  }
  return located.full;
}

module.exports = {
  root,
  CATEGORIES,
  FILE_META,
  listEntries,
  resolveArticle,
  resolveStatic,
  safeResolve,
};
