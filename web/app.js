const cats = ['原理与架构', '系统与变体', '部署与选型', '社区版本', 'Hub 索引', '历史快照', '核查与资料'];
const app = document.querySelector('#app');
const crumb = document.querySelector('#crumb');
let docs = [];
let filter = '全部资料';
let query = '';
let date = '';
let tag = '';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

document.querySelector('#categories').innerHTML = cats.map((c) => `<button data-filter="${c}"><span>·</span> ${c}</button>`).join('');
document.querySelector('#menu').onclick = () => document.querySelector('.sidebar').classList.toggle('open');
document.querySelector('.sidebar').addEventListener('click', (e) => {
  const button = e.target.closest('[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  query = '';
  date = '';
  tag = '';
  document.querySelector('.sidebar').classList.remove('open');
  if (filter === '知识框架') openArticle('知识框架索引.md');
  else if (filter === '资料核查') openArticle('资料核查与使用说明.md');
  else {
    location.hash = '#/';
    renderList();
  }
});

function openArticle(file, anchor) {
  const next = '#/article/' + encodeURIComponent(file) + (anchor ? '#' + encodeURIComponent(anchor) : '');
  if (location.hash === next) route();
  else location.hash = next;
}

function activate() {
  document.querySelectorAll('[data-filter]').forEach((button) => button.classList.toggle('active', button.dataset.filter === filter));
  crumb.textContent = filter;
}

function renderList() {
  activate();
  const dates = [...new Set(docs.map((d) => d.date).filter(Boolean))];
  app.innerHTML = `<div class="container"><section class="intro"><div class="eyeline">READ · TRACE · CHECK</div><h1>${filter === '全部资料' ? 'MiniMax H3 知识库' : esc(filter)}</h1><p>搜索全部笔记正文。多个关键词用空格分隔，需同时命中；双引号匹配完整短语。未写明的显存、速度和榜单保持未公开。</p></section><div class="search-wrap"><input id="search" type="search" placeholder="搜索全文，例如 Context-IR、FastH3、未公开" value="${esc(query)}" aria-label="搜索资料"><select id="date" aria-label="按日期筛选"><option value="">所有日期</option>${dates.map((d) => `<option ${date === d ? 'selected' : ''}>${d}</option>`).join('')}</select></div><div class="tag-section"><div class="tag-heading"><strong>关键词标签</strong><span>按文档主题标注，可点击筛选</span></div><div id="tags" class="tags"></div></div><div class="section-head"><h2>资料目录</h2><small id="count" aria-live="polite"></small></div><div id="list"></div></div>`;
  document.querySelector('#search').oninput = (e) => { query = e.target.value; updateList(); };
  document.querySelector('#date').onchange = (e) => { date = e.target.value; updateList(); };
  renderTags();
  updateList();
}

function renderTags() {
  const counts = new Map();
  docs.filter((d) => filter === '全部资料' || d.categories.includes(filter)).forEach((d) => d.tags.forEach((t) => counts.set(t, (counts.get(t) || 0) + 1)));
  document.querySelector('#tags').innerHTML = `<button class="tag ${!tag ? 'selected' : ''}" data-tag="">全部标签</button>` + [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'zh-CN')).map(([t, n]) => `<button class="tag ${tag === t ? 'selected' : ''}" data-tag="${esc(t)}">${esc(t)} <span>${n}</span></button>`).join('');
  document.querySelectorAll('#tags button').forEach((button) => {
    button.onclick = () => { tag = button.dataset.tag; renderTags(); updateList(); };
  });
}

function snippet(doc, terms) {
  const hit = learningSearch.findSnippet(doc.search, terms);
  if (!hit) return esc(doc.excerpt);
  const re = new RegExp('(' + hit.pattern + ')', 'ig');
  return (hit.before ? '…' : '') + hit.text.split(re).map((part, i) => (i % 2 ? '<mark>' + esc(part) + '</mark>' : esc(part))).join('') + (hit.after ? '…' : '');
}

function updateList() {
  const terms = learningSearch.parseQuery(query);
  const found = docs.filter((d) => (filter === '全部资料' || d.categories.includes(filter)) && (!date || d.date === date) && (!tag || d.tags.includes(tag)) && learningSearch.matches(learningSearch.plainText(d.search) + ' ' + d.title, terms));
  document.querySelector('#count').textContent = `${found.length} 篇资料`;
  document.querySelector('#list').innerHTML = found.length
    ? found.map((d) => `<div class="doc" data-file="${esc(d.file)}" role="link" tabindex="0"><div class="doc-date">${esc(d.date || '—')}</div><div><h3>${esc(d.title)}</h3><p>${snippet(d, terms)}</p><div class="doc-tags">${d.tags.map((t) => `<button class="doc-tag" data-tag="${esc(t)}">${esc(t)}</button>`).join('')}</div></div><span class="doc-arrow">›</span></div>`).join('')
    : '<div class="empty">没有找到相关资料，请调整关键词、标签或日期。</div>';
  document.querySelectorAll('.doc').forEach((el) => {
    const open = () => openArticle(el.dataset.file);
    el.onclick = (e) => {
      const button = e.target.closest('.doc-tag');
      if (button) { tag = button.dataset.tag; renderTags(); updateList(); }
      else open();
    };
    el.onkeydown = (e) => { if (e.key === 'Enter' && !e.target.closest('button')) open(); };
  });
}

function parseRoute() {
  const hash = location.hash || '';
  if (!hash.startsWith('#/article/')) return { view: 'list' };
  const rest = hash.slice('#/article/'.length);
  const cut = rest.indexOf('#');
  const filePart = cut === -1 ? rest : rest.slice(0, cut);
  const anchorPart = cut === -1 ? '' : rest.slice(cut + 1);
  let anchor = '';
  try { anchor = anchorPart ? decodeURIComponent(anchorPart) : ''; } catch { anchor = ''; }
  return { view: 'article', file: decodeURIComponent(filePart), anchor };
}

async function renderArticle(file, anchor) {
  const response = await fetch('/api/article?file=' + encodeURIComponent(file));
  if (!response.ok) {
    app.innerHTML = '<div class="container empty">无法打开这篇资料。</div>';
    return;
  }
  const data = await response.json();
  const crumbName = file === '知识框架索引.md' ? '知识框架' : file === '资料核查与使用说明.md' ? '资料核查' : '阅读资料';
  crumb.textContent = crumbName;
  app.innerHTML = `<div class="reader"><div><button class="back">← 返回资料目录</button><div class="reader-meta">${esc(file)} · 阅读资料</div><article class="article">${data.html}</article></div><aside class="toc"><strong>本文目录</strong><div id="toc-links"></div></aside></div>`;
  document.querySelector('.back').onclick = () => { location.hash = '#/'; renderList(); };
  const article = document.querySelector('.article');
  const dir = file.includes('/') ? file.slice(0, file.lastIndexOf('/') + 1) : '';
  article.querySelectorAll('img').forEach((img) => {
    const src = img.getAttribute('src');
    if (src && !/^(https?:|\/)/i.test(src)) img.src = '/' + dir + src;
  });
  article.querySelectorAll('a').forEach((a) => {
    const href = a.getAttribute('href');
    if (!href) return;
    if (/^https?:/i.test(href)) {
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      return;
    }
    if (href.startsWith('#')) {
      a.onclick = (e) => {
        e.preventDefault();
        const id = decodeURIComponent(href.slice(1));
        const target = document.getElementById(id);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
      return;
    }
    if (/\.md(?:#.*)?$/i.test(href)) {
      a.onclick = (e) => {
        e.preventDefault();
        const hashAt = href.indexOf('#');
        const pathPart = hashAt === -1 ? href : href.slice(0, hashAt);
        const anchorPart = hashAt === -1 ? '' : href.slice(hashAt + 1);
        const relative = decodeURIComponent(pathPart);
        const resolved = new URL(relative, 'http://local/' + dir).pathname.slice(1);
        let decodedAnchor = '';
        try { decodedAnchor = anchorPart ? decodeURIComponent(anchorPart) : ''; } catch { decodedAnchor = anchorPart; }
        openArticle(resolved, decodedAnchor);
      };
    }
  });
  const headings = [...article.querySelectorAll('h2, h3')];
  document.querySelector('#toc-links').innerHTML = headings.map((heading) => {
    const id = heading.id;
    return `<a href="#${esc(id)}" data-id="${esc(id)}" style="${heading.tagName === 'H3' ? 'padding-left:10px' : ''}">${esc(heading.textContent)}</a>`;
  }).join('');
  document.querySelectorAll('.toc a').forEach((a) => {
    a.onclick = (e) => {
      e.preventDefault();
      const target = document.getElementById(a.dataset.id);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  });
  renderMermaid(article);
  if (anchor) {
    const target = document.getElementById(anchor);
    if (target) target.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  } else window.scrollTo(0, 0);
}

function renderMermaid(article) {
  const blocks = [...article.querySelectorAll('code.language-mermaid')];
  if (!blocks.length) return;
  const draw = () => {
    if (!window.mermaid) return;
    blocks.forEach((code) => {
      const holder = document.createElement('div');
      holder.className = 'mermaid';
      holder.textContent = code.textContent;
      const pre = code.closest('pre');
      if (pre) pre.replaceWith(holder);
    });
    window.mermaid.initialize({ startOnLoad: false, securityLevel: 'strict', theme: 'neutral' });
    window.mermaid.run({ nodes: [...article.querySelectorAll('.mermaid')] }).catch(() => {});
  };
  if (window.mermaid) {
    draw();
    return;
  }
  const script = document.createElement('script');
  script.src = 'https://cdn.jsdelivr.net/npm/mermaid@11.4.1/dist/mermaid.min.js';
  script.onload = draw;
  script.onerror = () => {};
  document.head.appendChild(script);
}

function route() {
  const parsed = parseRoute();
  if (parsed.view === 'article') renderArticle(parsed.file, parsed.anchor);
  else renderList();
}

window.addEventListener('hashchange', route);
fetch('/api/docs')
  .then((r) => { if (!r.ok) throw new Error('status ' + r.status); return r.json(); })
  .then((data) => { docs = data; route(); })
  .catch(() => { app.innerHTML = '<div class="container empty">资料加载失败，请确认本地服务正在运行，并且已经登录。</div>'; });
