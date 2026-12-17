import {pinTone} from './pin-sheet.mjs';

const escape = value => String(value ?? '').replace(/[&<>"']/g, c =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'})[c]);

function cite(source) {
  const label = escape(source?.locator || 'Source drawing');
  if (!source?.url) return source?.locator ? label : '';
  try {
    const url = new URL(source.url);
    if (url.protocol === 'https:' && !url.username && !url.password)
      return '<a rel="noreferrer" href="' + escape(url.href) + '">' + label + '</a>';
  } catch { /* An incomplete citation can still identify a drawing. */ }
  return label;
}

export function pinSheetName(record) {
  const name = [record.brand, record.name].join(' ').replace(/[^\p{L}\p{N}_.-]+/gu, '-')
    .slice(0, 100).replace(/^[.-]+|[.-]+$/g, '');
  return 'Black-Wire-' + (name || 'reference') + '-pin-sheet.html';
}

// Include only our own drawings for these connectors. Keep third-party sources as links.
// Read the library copy and verify its content before embedding it as an inert image.
async function artwork(record, groups, read) {
  const hashes = new Set(groups.map(group => group.source?.sha256));
  const figures = new Map();
  for (const asset of record.assets || []) {
    if (!asset.editorial || asset.creator !== 'Kal / Valleytech Solutions' ||
      asset.license !== 'https://creativecommons.org/licenses/by/4.0/' ||
      !(hashes.has(asset.hash) || asset.pinSourceHashes?.some(h => /^[a-f0-9]{64}$/.test(h) && hashes.has(h))) ||
      figures.has(asset.hash) ||
      !/^(maker-)?media\/[a-f0-9]{64}\.svg$/.test(asset.file) ||
      !asset.file.endsWith('/' + asset.hash + '.svg')) continue;
    let image;
    try {
      const bytes = new Uint8Array(await read(asset.file));
      const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
      const hash = Array.from(digest, n => n.toString(16).padStart(2, '0')).join('');
      if (hash !== asset.hash) throw Error('Unverified drawing');
      let binary = '';
      for (let i=0; i<bytes.length; i+=8192) binary += String.fromCharCode(...bytes.subarray(i, i+8192));
      image = '<img alt="' + escape(asset.label) + '" src="data:image/svg+xml;base64,' + btoa(binary) + '">';
    } catch {
      image = '<p class="notice">Drawing unavailable for this copy. Check the original before wiring.</p>';
    }
    figures.set(asset.hash, '<figure>' + image + '<figcaption>' + escape(asset.label) +
      ' · Kal / Valleytech Solutions · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></figcaption></figure>');
  }
  return Array.from(figures.values()).join('');
}

const style = '@page{margin:14mm}*{box-sizing:border-box}body{max-width:900px;margin:auto;padding:22px;color:#172d40;font:16px/1.5 system-ui,sans-serif;overflow-wrap:anywhere}'
 + 'header{border-top:6px solid #08776e;padding:16px 0}header b{font-size:.82em;letter-spacing:.08em;color:#00655f}h1,h2,p{margin:0 0 8px}h1{line-height:1.16}h2{font-size:1.25em}'
 + '.notice{background:#fff3d6;border-left:4px solid #ab5b02;padding:10px 14px;color:#6f3a05}figure{margin:24px auto;break-inside:avoid}img{display:block;max-width:100%;max-height:80vh;margin:auto}'
 + 'section{margin:26px 0}section div,h2,thead{break-after:avoid}figcaption,small,footer{display:block;font-size:.86em;color:#435664}a{color:#00655f}table{width:100%;border-collapse:collapse;table-layout:fixed;margin-top:10px;text-align:left}'
 + 'tr{break-inside:avoid}th,td{padding:8px 10px;vertical-align:top;border-bottom:1px solid #c4d6da}thead{color:#fff;background:#183449}thead th:first-child{width:18%}thead th:nth-child(2){width:31%}tbody tr:nth-child(even){background:#eef5f6}'
 + 'code{font:bold 1em/1.35 ui-monospace,monospace;color:#00655f}.rail{color:#ad2634}.ground{color:#162a3e}.nc{color:#5b6171}footer{border-top:2px solid #08776e;padding-top:14px}'
 + '@media screen and (max-width:540px){body{font-size:14px;padding:10px}th,td{padding:6px 4px}thead th:first-child{width:23%}}'
 + '.paper{display:none}@media print{.paper{display:table-row;font-size:9pt}body{font-size:10pt;padding:0}header{padding:6pt 0}h1{font-size:16pt}.notice{padding:4pt 8pt}'
 + 'thead{display:table-header-group;color:#162a3e;background:white;border-top:2px solid #08776e}th,td{padding:3.5pt 6pt}'
 + 'section{margin:14px 0}footer{padding-top:7px;break-inside:avoid}tbody tr:last-child{break-before:avoid}'
 + 'figure{margin:8pt auto}img{max-height:160mm}figure+figure,figure+section{break-before:page}figure+figure img{max-height:205mm}}';

export async function pinSheetHtml(record, groups, {missing=false, read}={}) {
  const count = groups.reduce((sum, group) => sum + group.pins.length, 0);
  if (!count) throw Error('No pin labels available');
  const figures = await artwork(record, groups, read);
  const tables = groups.map(g => '<section><div><h2>' + escape(g.name) + '</h2><p>' +
    escape([g.scope, g.orientation].filter(Boolean).join(' ')) + '</p><small>' +
    [escape(g.review), cite(g.source)].filter(Boolean).join(' · ') +
    '</small></div><table><thead><tr><th>Position</th><th>Label</th><th>Function / notes</th></tr>' +
    '<tr class="paper"><th colspan="3">' + escape([record.name, g.name].filter(Boolean).join(' · ')) + '</th></tr></thead><tbody>' +
    g.pins.map(p => '<tr><th scope="row">' + escape(p.position) + '</th><td><code class="' + pinTone(p.label) + '">' +
      escape(p.label) + '</code></td><td>' + escape(p.purpose || 'See source drawing') +
      (p.notes ? '<small>' + escape(p.notes) + '</small>' : '') + '</td></tr>').join('') +
    '</tbody></table></section>').join('');
  return '<!doctype html><html lang="en"><meta charset="utf-8">' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; img-src data:; style-src \'unsafe-inline\'">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1"><title>' + escape(record.name) +
    ' · Black Wire pin sheet</title><style>' + style + '</style><body><header><b>BLACK WIRE   /   PIN REFERENCE</b><h1>' +
    escape(record.name) + '</h1>' + escape(record.brand) + ' · ' + escape(record.revision || 'Check revision') +
    '<small>' + count + ' entries · ' + groups.length + ' connector groups</small></header>' +
    '<p class="notice">' + (missing ? '<strong>Some pin labels are unavailable.</strong> ' : '') +
    'Only the listed positions are covered. Entry numbers can differ from physical pin numbers. Check orientation, revision and voltage before wiring.</p>' +
    figures + tables + '<footer>Black Wire Technical Reference Guide · Kal / Valleytech Solutions · ' +
    escape(record.id) + '<br>Hardware and source materials belong to their respective creators.</footer></body></html>';
}
