'use strict';

const { marked } = require('marked');
const sanitize = require('sanitize-html');
const { uniqueSlug } = require('./slug');

const ALERT_TITLES = {
  IMPORTANT: '重要',
  NOTE: '说明',
  WARNING: '警告',
  TIP: '提示',
  CAUTION: '注意',
};

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function promoteAlerts(html) {
  return html.replace(/<blockquote>([\s\S]*?)<\/blockquote>/g, (full, inner) => {
    if (inner.includes('<blockquote')) return full;
    const match = inner.match(/^\s*<p>\[!(IMPORTANT|NOTE|WARNING|TIP|CAUTION)\]\s*/);
    if (!match) return full;
    const kind = match[1];
    const rest = inner.replace(/^\s*<p>\[!(IMPORTANT|NOTE|WARNING|TIP|CAUTION)\]\s*/, '<p>');
    return (
      `<div class="gh-alert gh-alert-${kind.toLowerCase()}">` +
      `<p class="gh-alert-title">${ALERT_TITLES[kind]}</p>${rest}</div>`
    );
  });
}

function addHeadingIds(html) {
  const used = new Map();
  return html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (full, level, inner) => {
    const text = decodeEntities(inner.replace(/<[^>]+>/g, ''));
    const id = uniqueSlug(text, used);
    return `<h${level} id="${id}">${inner}</h${level}>`;
  });
}

function renderMarkdown(markdown) {
  const raw = marked.parse(String(markdown), { gfm: true, breaks: false });
  const withAlerts = addHeadingIds(promoteAlerts(raw));
  return sanitize(withAlerts, {
    allowedTags: sanitize.defaults.allowedTags.concat([
      'img', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
      'font', 'del', 'input', 'details', 'summary', 'span', 'div',
    ]),
    allowedAttributes: {
      ...sanitize.defaults.allowedAttributes,
      img: ['src', 'alt', 'title'],
      a: ['href', 'name', 'target', 'rel'],
      font: ['color'],
      p: ['align', 'class'],
      th: ['align'],
      td: ['align'],
      div: ['class'],
      span: ['class'],
      code: ['class'],
      pre: ['class'],
      h1: ['id'],
      h2: ['id'],
      h3: ['id'],
      h4: ['id'],
      h5: ['id'],
      h6: ['id'],
      input: ['type', 'checked', 'disabled'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowProtocolRelative: false,
  });
}

module.exports = { renderMarkdown, promoteAlerts, addHeadingIds };
