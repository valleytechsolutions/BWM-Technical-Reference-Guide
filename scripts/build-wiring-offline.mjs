// Usage: node scripts/build-wiring-offline.mjs <absolute-output.html>
import {build} from 'vite';
import {createHash} from 'node:crypto';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {dirname,join,isAbsolute,extname} from 'node:path';

const output=process.argv[2];
if(process.argv.length!==3||!isAbsolute(output)||extname(output).toLowerCase()!=='.html')
  throw Error('Supply an absolute path to an output HTML file.');
const root=fileURLToPath(new URL('../',import.meta.url));
const read=file=>readFile(join(root,file),'utf8');
const result=await build({
  root,mode:'offline',configFile:false,publicDir:false,envDir:false,base:'./',
  define:{'process.env.NODE_ENV':JSON.stringify('production')},
  build:{
    write:false,cssCodeSplit:false,assetsInlineLimit:Infinity,sourcemap:false,
    rolldownOptions:{
      input:join(root,'src/OfflineWiring.jsx'),
      output:{format:'iife',codeSplitting:false}
    }
  }
});
const files=result.output;
const js=files.filter(x=>x.type==='chunk');
const sheets=files.filter(x=>x.type==='asset'&&x.fileName.endsWith('.css'));
if(js.length!==1||js[0].imports.length||js[0].dynamicImports.length||
   sheets.length!==1||files.length!==2)throw Error('Offline build requires one script and one stylesheet.');
const script=js[0].code.replace(/\r\n?/g,'\n').replace(/<\/script/gi,'<\\/script');
const css=String(sheets[0].source);
if(/@import|<\/style|url\(\s*["']?(?!data:)/i.test(css))throw Error('Unexpected stylesheet reference.');
const integrity=createHash('sha256').update(script).digest('base64');
const mark=(await readFile(join(root,'public/brand/black-wire-red.png'))).toString('base64');
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const notices=await Promise.all([
  ['Creator credit and reuse','NOTICE.md'],
  ['License scope and artwork','LICENSING.md'],
  ['Original application code · MIT','LICENSE'],
  ['Original editorial material · CC BY 4.0','LICENSES/CC-BY-4.0.txt'],
  ['Third-party software notices','public/THIRD_PARTY_NOTICES.txt']
].map(async ([title,path])=>'<details><summary>'+title+'</summary><pre>'+escape(await read(path))+'</pre></details>'));

const html=`<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#0a0808">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${integrity}'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; object-src 'none'; form-action 'none'">
<title>Black Wire · Offline wiring planner</title>
<link rel="icon" type="image/png" href="data:image/png;base64,${mark}">
<style>
${css}
#root,.offline-notices{max-width:1148px;margin:0 auto;padding:0 24px}
#root main{margin:0;padding:0}
.offline-head,.offline-brand,.offline-links{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.offline-head{padding:20px 0;border-bottom:1px solid var(--line-strong);margin-bottom:24px}
.offline-brand{margin-right:auto;gap:12px;flex-wrap:nowrap}
.offline-brand img{object-fit:contain}
.offline-brand strong,.offline-brand span{display:block}
.offline-brand strong{font-size:22px;letter-spacing:-.04em;line-height:1.2}
.offline-brand span,.offline-mode{font:12px/1.5 var(--mono);color:var(--gold-ink)}
.offline-mode{border:1px solid var(--gold-line);border-radius:6px;padding:5px 10px}
.offline-links{justify-content:space-between;padding:16px 0;border-top:1px solid var(--line-strong)}
.offline-links a,.offline-protocols a{color:var(--accent-ink)}
.offline-links p,.offline-notices p,.offline-protocols p{color:var(--ink-2)}
.offline-notices{padding-bottom:36px;overflow-wrap:anywhere}
.offline-notices pre{white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.6 var(--mono);max-height:55vh;overflow:auto}
.offline-notices summary{cursor:pointer;color:var(--gold-ink);padding:10px 0}
.offline-notices details{border-top:1px solid var(--line);margin-top:8px}
.offline-protocols{width:min(92vw,540px);max-height:88vh;background:var(--surface);color:var(--ink);border:1px solid var(--line-strong);border-radius:15px;padding:24px}
.offline-protocols form{display:flex;justify-content:flex-end;margin-bottom:8px}
.offline-protocols::backdrop{background:#0009}
.offline-protocols p{margin:8px 0 18px}
@media(max-width:580px){
 #root,.offline-notices{padding-inline:12px}
 .offline-head{gap:10px;margin-bottom:16px}
 .offline-brand{flex-basis:100%}
 .offline-head .theme-control{margin-left:auto}
 .offline-notices pre{font-size:12px}
}
</style>
</head>
<body>
<div id="root"><noscript>Enable JavaScript to run the offline wiring planner.</noscript></div>
<footer class="offline-notices">
<p>Black Wire Technical Reference Guide · First Edition 2026 · Kal (Your Pal Kal) / Valleytech Solutions</p>
<details><summary>Credits and licenses</summary>
<p>Keep the MIT notice with the code. Credit Kal / Valleytech Solutions for original guide material, link CC BY 4.0 and identify any changes. Manufacturer references retain their own terms.</p>
${notices.join('\n')}
</details>
</footer>
<script>${script}</script>
</body>
</html>`;
if(/(?:file:\/\/|[a-z]:[\\/]Users[\\/]|[a-z]:[\\/]BlackWireBuild|localhost:\d+|127\.0\.0\.1:|sourceMappingURL=)/i.test(html))
  throw Error('A private path or development reference was found in the generated file.');
await mkdir(dirname(output),{recursive:true});
await writeFile(output,html,'utf8');
console.log('Offline wiring planner saved ·',Buffer.byteLength(html),'bytes · SHA-256',createHash('sha256').update(html).digest('hex'));
