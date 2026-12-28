import { gc, UI_STRINGS, getLangMeta, normalizeLang, ps } from './i18n.js';

export const PRINTABLE_TEMPLATES = [
  { id: 'alphabet', icon: '🔤', minLevel: 1 },
  { id: 'numbers', icon: '🔢', minLevel: 1 },
  { id: 'colors_shapes', icon: '🎨', minLevel: 1 }
];

export function renderPrintablePreviewHtml(templateId, child) {
  const learnLang = normalizeLang(child?.learning_language || 'en-US');
  const level = child?.age_level || 1;
  const meta = getLangMeta(learnLang);
  const content = gc(learnLang);
  const dict = UI_STRINGS[learnLang] || UI_STRINGS['en-US'];
  const levelInfo = ps(learnLang, 'levels')[level] || ps(learnLang, 'levels')[1];

  let body = '';
  let title = '';

  if (templateId === 'alphabet') {
    title = `${ps(learnLang, 'categories').language} — ${levelInfo.name}`;
    const items = content.alphabet.slice(0, level === 1 ? 6 : 10);
    body = `
      <div class="print-grid">
        ${items
          .map(
            (item) => `
          <div class="print-card">
            <div class="print-big">${item.letter}</div>
            <div class="print-emoji">${item.emoji}</div>
            <div class="print-word">${item.word}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else if (templateId === 'numbers') {
    title = `${ps(learnLang, 'categories').math} — ${levelInfo.name}`;
    const max = level === 1 ? 5 : level === 2 ? 10 : 12;
    const nums = Array.from({ length: max }, (_, i) => i + 1);
    body = `
      <div class="print-grid">
        ${nums
          .map(
            (n) => `
          <div class="print-card">
            <div class="print-big">${content.numGlyphs[n] || n}</div>
            <div class="print-dots">${'● '.repeat(Math.min(n, 10))}</div>
            <div class="print-word">${content.numWords[n] || n}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  } else {
    title = `${ps(learnLang, 'categories').sensorial} — ${levelInfo.name}`;
    const colorKeys = Object.keys(dict.colors).slice(0, 6);
    const shapeKeys = Object.keys(dict.shapes).slice(0, 6);
    body = `
      <div class="print-grid">
        ${colorKeys
          .map(
            (ck, idx) => `
          <div class="print-card">
            <div class="print-word"><strong>${dict.colors[ck]}</strong></div>
            <div class="print-word">${dict.shapes[shapeKeys[idx]]}</div>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  return `
    <div class="printable-sheet" dir="${meta.dir}" lang="${meta.code}">
      <div class="print-header">
        <strong>🌱 MontiSprout</strong>
        <span>${meta.flag} ${meta.native} · ${levelInfo.ages}</span>
      </div>
      <h2 class="print-title">${title}</h2>
      ${body}
    </div>
  `;
}

export function printWorksheet(templateId, child) {
  const html = renderPrintablePreviewHtml(templateId, child);
  const meta = getLangMeta(child?.learning_language || 'en-US');
  const win = window.open('', '_blank', 'width=840,height=720');
  if (!win) {
    window.print();
    return;
  }
  win.document.write(`<!doctype html>
  <html lang="${meta.code}" dir="${meta.dir}">
  <head>
    <meta charset="utf-8" />
    <title>MontiSprout Printable</title>
    <style>
      body { font-family: system-ui, -apple-system, sans-serif; margin: 24px; color: #1e293b; }
      .print-header { display: flex; justify-content: space-between; border-bottom: 2px solid #cbd5e1; padding-bottom: 8px; margin-bottom: 16px; }
      .print-title { margin: 0 0 16px; font-size: 22px; }
      .print-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
      .print-card { border: 2px dashed #94a3b8; border-radius: 12px; padding: 16px; text-align: center; }
      .print-big { font-size: 40px; font-weight: 900; }
      .print-emoji { font-size: 36px; margin: 8px 0; }
      .print-dots { font-size: 14px; color: #16a34a; margin: 6px 0; }
      .print-word { font-size: 16px; font-weight: 700; }
      @media print { body { margin: 12px; } }
    </style>
  </head>
  <body>
    ${html}
    <script>window.onload = () => { window.print(); };</script>
  </body>
  </html>`);
  win.document.close();
}
