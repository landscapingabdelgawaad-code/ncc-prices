#!/usr/bin/env node
'use strict';
/* NCC prices site build
   1) يشيل السطر الفاضي في آخر ملفات parts (زي ما كان)
   2) يزامن كل رقم على الموقع (العنوان، الوصف، الأرقام الظاهرة، JSON-LD، llms.txt، صفحات الأقسام)
      مع api/v1/index.json — الرقم مكتوب في مكان واحد بس ومحدش بيكتبه بإيده. */

const fs = require('fs');

const changed = [];
const notes = [];

// ---------- 1) parts bundles ----------
['parts', 'cs/parts'].forEach(dir => {
  let files = [];
  try { files = fs.readdirSync(dir); } catch (e) { return; }
  files.forEach(f => {
    const p = dir + '/' + f;
    try {
      const s = fs.readFileSync(p, 'utf8');
      if (s.endsWith('\n')) fs.writeFileSync(p, s.slice(0, -1));
    } catch (e) { /* ignore */ }
  });
});

// ---------- 2) الأرقام من الـAPI ----------
let idx;
try {
  idx = JSON.parse(fs.readFileSync('api/v1/index.json', 'utf8'));
} catch (e) {
  console.log('[build] api/v1/index.json مقروءش — الأرقام زي ما هي:', e.message);
  process.exit(0);
}
const ITEMS = idx.items, PRICES = idx.prices, SECS = idx.sections || [];
const SECTIONS = SECS.length;
const fmt = v => Number(v).toLocaleString('en-US');
console.log(`[build] من الـAPI: ${ITEMS} صنف · ${PRICES} سعر · ${SECTIONS} قسم`);

function edit(file, fn) {
  let s;
  try { s = fs.readFileSync(file, 'utf8'); } catch (e) { notes.push('مش موجود: ' + file); return; }
  let out;
  try { out = fn(s); } catch (e) { notes.push('خطأ في ' + file + ': ' + e.message); return; }
  if (out !== s) { fs.writeFileSync(file, out); changed.push(file); }
}

// ---------- 3) الصفحة الرئيسية ----------
edit('landing2.html', s => {
  let hits = 0;
  // <title> و og:title
  s = s.replace(/(—\s*)[\d,]+(\s*سعر · )[\d,]+(\s*صنف)/g, (m, a, b, c) => { hits++; return a + fmt(PRICES) + b + fmt(ITEMS) + c; });
  // meta description و og:description
  s = s.replace(/قائمة أسعار NCC الكاملة: [\d,]+ صنف و[\d,]+ سعر في [\d,]+ قسمًا/g, () => { hits++; return `قائمة أسعار NCC الكاملة: ${fmt(ITEMS)} صنف و${fmt(PRICES)} سعر في ${SECTIONS} قسمًا`; });
  // الأرقام الظاهرة فوق
  s = s.replace(/<div><b>[\d,]+<\/b><span>سعر معلن<\/span><\/div><div><b>[\d,]+<\/b><span>صنف<\/span><\/div><div><b>[\d,]+<\/b><span>قسم<\/span><\/div>/,
    () => { hits++; return `<div><b>${fmt(PRICES)}</b><span>سعر معلن</span></div><div><b>${fmt(ITEMS)}</b><span>صنف</span></div><div><b>${SECTIONS}</b><span>قسم</span></div>`; });
  // الفقرة التعريفية
  s = s.replace(/[\d,]+ صنفًا و[\d,]+ سعرًا في [\d,]+ قسمًا/g, () => { hits++; return `${fmt(ITEMS)} صنفًا و${fmt(PRICES)} سعرًا في ${SECTIONS} قسمًا`; });
  // JSON-LD بتاع الأقسام
  s = s.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (m, body) => {
    if (body.indexOf('"@type":"ItemList"') === -1) return m;
    let obj;
    try { obj = JSON.parse(body); } catch (e) { notes.push('ItemList مش JSON سليم — ما اتلمسش'); return m; }
    const clean = t => String(t).replace(/^أسعار\s+/, '').replace(/\s*—\s*مشتل الشروق النموذجي.*$/, '').replace(/\s*\([^)]*ج\.م\)\s*$/, '').trim();
    const have = new Set();
    const list = [];
    (obj.itemListElement || []).forEach(e => {
      const slug = String(e.url || '').split('/s/')[1];
      if (!slug || have.has(slug)) return;
      if (!fs.existsSync('s/' + slug + '.html')) return;
      have.add(slug);
      list.push({ '@type': 'ListItem', position: 0, name: e.name, url: 'https://ncc-prices.pages.dev/s/' + slug });
    });
    SECS.forEach(x => {
      if (!x || !x.slug || have.has(x.slug) || !fs.existsSync('s/' + x.slug + '.html')) return;
      have.add(x.slug);
      list.push({ '@type': 'ListItem', position: 0, name: clean(x.title), url: 'https://ncc-prices.pages.dev/s/' + x.slug });
    });
    list.forEach((e, i) => { e.position = i + 1; });
    obj.itemListElement = list;
    obj.numberOfItems = obj.itemListElement.length;
    obj.description = `قائمة أسعار NCC: ${fmt(ITEMS)} صنف و${fmt(PRICES)} سعر في ${SECTIONS} قسمًا — الأرقام محدَّثة من /api/v1/index.json`;
    hits++;
    return '<script type="application/ld+json">' + JSON.stringify(obj) + '</script>';
  });
  if (!hits) notes.push('landing2.html: مفيش نمط اتطابق — راجع الصياغة');
  return s;
});

// ---------- 4) llms.txt ----------
edit('llms.txt', s => s.replace(/- قائمة الأسعار الكاملة \([\d,]+ صنف، [\d,]+ سعر، [\d,]+ قسمًا\)/g,
  `- قائمة الأسعار الكاملة (${fmt(ITEMS)} صنف، ${fmt(PRICES)} سعر، ${SECTIONS} قسمًا)`));

// ---------- 5) صفحات الأقسام ----------
let secFixed = 0;
SECS.forEach(sec => {
  if (!sec || !sec.slug) return;
  const page = 's/' + sec.slug + '.html';
  if (!fs.existsSync(page)) return;
  let data;
  try { data = JSON.parse(fs.readFileSync('api/v1/s/' + sec.slug + '.json', 'utf8')); } catch (e) { return; }
  const items = Array.isArray(data) ? data : (data.items || []);
  const mins = items.map(i => i.price_min).filter(v => typeof v === 'number' && v > 0);
  const maxs = items.map(i => i.price_max).filter(v => typeof v === 'number' && v > 0);
  if (!mins.length || !maxs.length) return;
  const lo = Math.min.apply(null, mins), hi = Math.max.apply(null, maxs);
  edit(page, s => {
    const out = s.replace(/[\d,]+ صنف بأسعار من [\d,]+ إلى [\d,]+ جنيه/g,
      `${fmt(items.length)} صنف بأسعار من ${fmt(lo)} إلى ${fmt(hi)} جنيه`);
    if (out !== s) secFixed++;
    return out;
  });
});

console.log(`[build] اتغيّر ${changed.length} ملف${changed.length ? ': ' + changed.slice(0, 12).join(', ') + (changed.length > 12 ? ' …' : '') : ''}`);
if (secFixed) console.log(`[build] صفحات أقسام اتظبطت: ${secFixed}`);
if (notes.length) console.log('[build] ملاحظات: ' + notes.join(' | '));
