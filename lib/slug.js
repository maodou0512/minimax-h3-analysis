'use strict';

// GitHub-style heading ids: punctuation is removed, each space becomes a hyphen,
// and a repeated slug gets -1, -2, … The principles / handbook TOCs were written
// against this algorithm.
function slug(text) {
  // Drop punctuation, keep underscores (GitHub slugger does), and turn each
  // space into a hyphen without collapsing the doubles left by a removed slash.
  return String(text)
    .trim()
    .toLowerCase()
    .replace(/[^\p{Letter}\p{Number}\s_-]/gu, '')
    .replace(/ /g, '-');
}

function uniqueSlug(text, used) {
  let base = slug(text);
  if (!base) base = 'section';
  const n = used.get(base) || 0;
  used.set(base, n + 1);
  return n === 0 ? base : `${base}-${n}`;
}

function headingIds(markdown) {
  const used = new Map();
  const ids = [];
  for (const match of String(markdown).matchAll(/^#{1,6}\s+(.+)$/gm)) {
    ids.push(uniqueSlug(match[1].trim(), used));
  }
  return ids;
}

module.exports = { slug, uniqueSlug, headingIds };
