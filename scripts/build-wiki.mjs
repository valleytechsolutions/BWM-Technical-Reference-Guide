import fs from 'node:fs/promises';
import path from 'node:path';
import {articles, makerIntros} from '../data/wiki.mjs';
import {hardwareLinks,documentationSummary,availabilityLabel,referenceSourceURL} from '../src/hardware-links.mjs';
const appVersion=JSON.parse(await fs.readFile(new URL('../package.json',import.meta.url),'utf8')).version;
import {coverageLabels} from '../src/pin-coverage.mjs';
import {restoreAssetNotes} from '../src/asset-notes.mjs';
import {wiringHTML,wiringMarkdown} from './wiring-wiki.mjs';
import {slotPlan,slotRoute,readSlots} from '../src/mosaico-plan.mjs';
import {maxModules,planProject,planRoute,readPlan} from '../src/planner-project.mjs';

const site='https://valleytech-black-wire-guide.pages.dev';
const title="The Black Wire Maker's Technical Reference Guide";
const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const link=(url,label)=>`<a href="${escape(referenceSourceURL(url))}">${escape(label)}</a>`;
const list=(items,ordered=false)=>{const tag=ordered?'ol':'ul';return `<${tag}>${items.map(s=>`<li>${escape(s)}</li>`).join('')}</${tag}>`;};
const plannerExamples = [
 ['esp32', 'cc1101-sma', 'ESP32 + CC1101'],
 ['esp32', 'nrf24', 'ESP32 + nRF24L01+'],
 ['esp32', 'oled-091', 'ESP32 + I²C OLED'],
 ['esp32', 'ips-154', 'ESP32 + SPI IPS display'],
 ['pi-4-model-b', 'adafruit-ads1115', 'Raspberry Pi 4 B + ADS1115'],
 ['pico-2-w', 'tel0157', 'Pico 2 W + TEL0157 GNSS'],
 ['esp32-s3', 'ws-d0854e2e3aac', 'ESP32-S3 + 1.54″ e-Paper (B)'],
 ['cardputer-zero', 'oled-091', 'CardputerZero + Waveshare OLED']
];
const projectExamples = [
 ['pico-2-w', ['bme280','oled-091','adafruit-ds3231','tel0157'], 'Pico 2 W field station'],
 ['esp32', ['nrf24','ips-154','adafruit-ads1115'], 'ESP32 radio and display']
];
function plannerSection(base, formatLink) {
 const route = base + '?tab=planner';
 const open = formatLink(route, 'Open the wiring planner');
 function example([host, selection, label]) {
  const ids = Array.isArray(selection) ? selection : [selection];
  const {reason} = planProject(host, ids);
  if (reason) throw new Error(`Unavailable wiki plan for ${label} (${reason})`);
  const query = planRoute(host, ids);
  const [board,...modules] = readPlan(query);
  if (board !== host || modules.length !== ids.length || modules.some((id,i) => id !== ids[i]))
   throw new Error(`Wiki link changed the selected hardware for ${label}`);
  return formatLink(base + query, label);
 }
 function socket(host,h2,h1,header,label){
  const query=slotRoute([host,h2,h1,header]);
  const selection=readSlots(query);
  if(slotPlan(...selection).reason||slotRoute(selection)!==query)throw Error('Invalid Mosaico example');
  return formatLink(base+query,label);
 }
 const mosaic10=socket('esp-mosaico-v1-0','mosaico-camera-v1-2','','H2','ESP-Mosaico V1.0 with OV3640');
 const mosaic12=socket('esp-mosaico-v1-2','mosaico-camera-v1-4','mosaico-interaction','H1','ESP-Mosaico V1.2 with SC101IOT and Interaction');
 const examples = plannerExamples.map(example);
 const [fieldStation,radio] = projectExamples.map(example);
 return [
  `${open} and choose your exact board and first module. Select “Add module” to combine up to ${maxModules} distinct modules where supported. Select a letter to change that module or use the × beside it to remove it. Turn on “Compatible modules only” to filter choices for that slot.`,
  'Supported hosts include selected ESP32 and ESP8266 boards, Raspberry Pi computers and Picos, Seeed XIAO, Teensy, M5Stack, LILYGO, Heltec and Flipper Zero. Check the hardware revision before choosing a plan.',
  `For ESP-Mosaico, read the CoreBoard and camera revisions separately. Compare ${mosaic10} and ${mosaic12}. Choose H2 (front left) or H1 (front right) before selecting a card. Both camera versions require host H2. Interaction fits either slot. Turn off power first.`,
  'The rear drawing shows H1 on the left with pin 1 at lower right and H2 on the right with pin 1 at upper left. Keep BaseBoard-A upright. The square marks pin 1. Select a numbered contact to trace its GPIO. V1.0 shares I²C0 with onboard hardware. V1.2 uses external I²C1.',
  'Driver signal references for the joystick, relay controls, thermal imager, LED matrix and two ranging sensors cover one socket only. Unknown module connections stay unassigned. Verify the PCB and supply separately before wiring.',
  `${fieldStation} shares I²C across a BME280 sensor, OLED and DS3231 clock. A TEL0157 GNSS receiver uses UART. Select a shared connection to highlight every branch.`,
  `${radio} pairs an nRF24L01+ radio and a write-only IPS display on SPI, with an ADS1115 on I²C. Use the display control pins shown in this project when configuring the driver. They differ from the single-display plan.`,
  'Disconnect power and batteries before wiring. Follow the printed labels and connector orientation. Zoom in and check off each wire. Arrows show signal direction. Cross UART TX and RX. For e-paper, BUSY goes from the display to a host input.',
  'For a multi-module project, open “Check the power budget”. Enter the current available on the 3.3 V rail after the board’s own load and the peak draw of each module in mA. Missing values leave the estimate unverified. The diagram is hidden if the combined peaks reach or exceed the budget. Allow for startup peaks and regulator heating. Changing hardware resets these entries.',
  'Use a common ground and keep regulator outputs separate. Confirm I²C addresses are free and check the combined pull-ups to 3.3 V. The planner checks factory addresses and known onboard conflicts. It reserves both 0x3C and 0x3D for OLED models with either setting.',
  'Projects support one UART pair. Only boards with a second set of control pins can use two SPI devices. One must be a write-only display. Only one device may return data on MISO. Some boards have single-module plans only.',
  'Cardputer-Adv and CardputerZero support only the Waveshare 0.91″ OLED (SKU 14657) in this planner. Check that 0x3C is free. Connect EXT.6 (5VOUT) to OLED VCC only. Leave EXT.2 (5VIN) open. This OLED has onboard 3.3 V pull-ups. Never apply 5 V to the data or clock line.',
  'Check the linked manufacturer sources before applying power. The plans are based on documentation. The combinations have not been bench tested. Web project links share the hardware selection only.',
  `Radio and display plans · ${examples.slice(0,4).join(' · ')}`,
  `More wiring plans · ${examples.slice(4).join(' · ')}`
 ];
}

export async function buildWiki(out,base='/') {
 const catalog=restoreAssetNotes(JSON.parse(await fs.readFile('public/catalog.json','utf8')));
 const paths=[];
 const page=async(route,name,description,body,type='WebPage')=>{
  const url=site+base+route;
  const schema={'@context':'https://schema.org','@type':type,name,description,url,isPartOf:{'@type':'WebSite',name:title,url:site+'/'}};
  // Kicker label and active navigation item come from the route.
  const section=route.startsWith('wiki/wiring/')?'Wiring':route.startsWith('wiki/boards/')?'Boards':route.startsWith('wiki/modules/')?'Modules':route==='wiki/'?'Wiki':'Guide';
  const nav=[['wiki/','Wiki',['Wiki','Guide']],['wiki/wiring/','Wiring',['Wiring']],['wiki/boards/','Boards',['Boards']],['wiki/modules/','Modules',['Modules']]].map(([href,label,sections])=>`<a href="${base+href}"${sections.includes(section)?' aria-current="page"':''}>${label}</a>`).join('');
  const html=`<!doctype html><html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(name)} | Black Wire</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#0a0808"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:title" content="${escape(name)} | Black Wire"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${site}/brand/social-card.png"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="${base}brand/black-wire-red.png"><script src="${base}theme-init.js"></script><link rel="stylesheet" href="${base}wiki.css"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g,'\\u003c')}</script><script defer src="${base}wiki.js"></script></head><body><a class="skip-link" href="#content">Skip to content</a><header class="wiki-header"><a class="wiki-brand" href="${base}" aria-label="${escape(title)}"><img src="${base}brand/black-wire-red.png" alt="" width="30" height="34"><span><b>Black Wire</b><small>Maker's Technical Reference</small></span></a><nav aria-label="Wiki navigation">${nav}<a class="open-guide" href="${base}">Open guide</a><button class="wiki-theme" aria-label="Toggle light and dark mode" hidden>Light mode</button></nav></header><main id="content"><header class="page-header"><p class="kicker"><span class="kicker-lead" aria-hidden="true"></span>BWM Reference<span class="kicker-sep" aria-hidden="true">/</span><span>${section}</span></p><h1>${escape(name)}</h1><p class="intro">${escape(description)}</p></header>${body}</main><footer><div class="colophon-brand"><img src="${base}brand/black-wire-red.png" alt="" width="24" height="28"><div><b>${escape(title)}</b><span>App ${escape(appVersion)} · Collection ${escape(catalog.editionInfo.snapshot)} · Original guide text by Kal / Valleytech Solutions. Source artwork retains its own rights.</span></div></div><nav aria-label="Wiki resources">${link(base+'wiki/coverage-and-sources/','Coverage & sources')}${link(base+'wiki/contributing/','Contribute')}${link('https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases','Desktop downloads')}</nav></footer></body></html>`;
  const dest=path.join(out,route,'index.html');await fs.mkdir(path.dirname(dest),{recursive:true});await fs.writeFile(dest,html);paths.push(url);
 };
 const cards=items=>`<div class="wiki-grid">${items.map(({url,title,description})=>`<a class="wiki-card" href="${escape(referenceSourceURL(url))}"><h2>${escape(title)} <span aria-hidden="true">↗</span></h2><p>${escape(description)}</p></a>`).join('')}</div>`;
await page('wiki/','The maker reference wiki','Find a reference, understand its limits and get back to building. Guides and catalog directories you can read without opening the app.',cards([{url:base+'wiki/wiring/',title:'Wiring & protocols',description:'Plan a multi-module project or browse wiring diagrams for Ethernet, phone jacks, serial buses, debugging and RFID/NFC.'},...articles.map(a=>({...a,url:base+'wiki/'+a.slug+'/'}))])+`<h2>Browse the catalog</h2>`+cards([{url:base+'wiki/boards/',title:'Board & device directory',description:`${catalog.boards.length.toLocaleString('en-US')} board and device listings, grouped by family, with documentation status.`},{url:base+'wiki/modules/',title:'Displays, sensors & modules',description:`${catalog.makerParts.length} maker records, grouped by purpose, including power and charging.`}])+`<p class="note">These counts include family records and documentation gaps. They are not a count of fully verified pinouts. ${link(base+'wiki/coverage-and-sources/','Read the coverage policy')}.</p>`);
 const planner = plannerSection(base, link).map(text => `<p>${text}</p>`).join('');
 await page('wiki/wiring/','Wiring & protocols','Connection diagrams, signal tables and practical checks. Each guide states its scope and original sources.',planner+cards((catalog.wiringGuides||[]).map(g=>({url:base+'wiki/wiring/'+g.id+'/',title:g.name,description:g.summary})))+`<p class="note">Original Black Wire diagrams explain connections. They are not additional physical board pinouts or independent electrical certifications.</p>`,'CollectionPage');
 for(const g of catalog.wiringGuides||[])await page('wiki/wiring/'+g.id+'/',g.name,g.summary,wiringHTML(g,catalog,base));
 for(const a of articles){
  const content=a.sections.map(s=>`<section><h2>${escape(s.heading)}</h2>${s.text?`<p>${escape(s.text)}</p>`:''}${s.items?list(s.items):''}${s.steps?list(s.steps,true):''}${(s.links||[]).map(([label,url])=>`<p class="source-link">${link(url,label)} ↗</p>`).join('')}</section>`).join('');
  await page('wiki/'+a.slug+'/',a.title,a.description,`<article>${content}</article><p class="next-link">${link(base,'Open the reference guide →')} · ${link(base+'wiki/','All wiki topics')}</p>`);
 }
 const makerIds=new Set(catalog.makerParts.map(r=>r.id));
 const recordTable=(records)=>`<label class="directory-search" hidden>Filter this directory <input type="search" placeholder="Model, brand or interface" aria-label="Filter this directory"></label><p class="directory-count" role="status"></p><div class="directory-table"><table><thead><tr><th scope="col">Model / manufacturer</th><th scope="col">Family / interface</th><th scope="col">Reference coverage</th></tr></thead><tbody>${[...records].sort((a,b)=>(a.brand+' '+a.name).localeCompare(b.brand+' '+b.name)).map(r=>{
  const kind=makerIds.has(r.id)?'maker':'board';
  return `<tr><td>${link(base+(kind==='maker'?'?tab=makers&part=':'?board=')+encodeURIComponent(r.id),r.name)}<small>${escape(r.brand)} · ${escape(r.revision||'Revision not identified')}</small>${hardwareLinks(r).length?`<details><summary>Datasheets & original links</summary>${hardwareLinks(r).map(s=>`<small>${link(s.url,s.label)}${s.scope==='component'?' (chip/component)':''}${availabilityLabel(s.availability)?' · '+escape(availabilityLabel(s.availability)):''}</small>`).join('')}</details>`:''}</td><td>${escape(kind==='maker'?(r.interfaces||[]).join(' / ')||r.technology||'See record':r.processor||r.family)}${kind==='maker'&&r.resolution?`<small>${escape(r.resolution)}</small>`:''}</td><td><span class="status">${escape(coverageLabels[r.pinoutCoverage?.status]||'Documentation needed')}</span><small>${r.assets?.length||0} reference files · ${(r.pinoutCoverage?.purposeRows)||0} documented purpose rows</small><small>Board datasheet: ${documentationSummary(r).boardDatasheet?'recorded':'not yet recorded'} · Original website: ${documentationSummary(r).website?'linked':'not yet identified'} · Visual: ${documentationSummary(r).visualCount?'available':'still needed'}</small></td></tr>`;}).join('')}</tbody></table></div>`;
 const boardIntros={CYD:'ESP32 display boards commonly grouped under CYD. Connector and display revisions differ; match the complete model code.',ESP32:'ESP32 and ESP8266 development boards. Match the module, board revision and USB or header layout.',RP2040:'RP2040 development boards and products. A shared microcontroller does not mean a shared header.',RP2350:'RP2350 development boards and products. Compare the exact board and revision.',Teensy:'Teensy boards and reference documents. Use the exact version, including any suffix.','Raspberry Pi SBC':'Raspberry Pi computers. Physical header numbering and GPIO signal numbers are different.','Other SBC':'Single-board computers from additional manufacturers. Connector assignments are model-specific.',Expansion:'I/O carriers, GPIO expanders, adapter and radio boards. Read host compatibility and connector scope.','GPIO device':'Devices exposing pins or GPIO. Match connector orientation and model revision.',FPGA:'FPGA development boards. Match the device, connector and I/O bank voltage before connecting external hardware.',Other:'Additional development boards. Search within this directory by model or manufacturer.','Source collection':'Manufacturer source records awaiting more detailed identification or review. A source record does not mean a complete pinout.','Chip reference':'Chip-package references. These locate contacts on the IC package and must not be treated as development-board header maps.'};
 const makerCategories=new Set(catalog.makerParts.map(r=>r.category)),sharedGroups=new Set(catalog.boards.map(r=>r.family).filter(g=>makerCategories.has(g)));
 for(const [kind,records,field,root,label,intros,noun] of [['board',catalog.boards,'family','boards','Board & device directory',boardIntros,'board'],['maker',catalog.makerParts,'category','modules','Displays, sensors & modules',makerIntros,'module']]){
  const byGroup=new Map();
  for(const record of records){
   const group=record[field];
   if(!byGroup.has(group))byGroup.set(group,[]);
   byGroup.get(group).push(record);
  }
  // Keep family bookmarks stable even when a board moves to a broader category.
  if(kind==='board'){
   for(const family of ['ESP32-C5','ESP32-S31']){
    const pattern=new RegExp('ESP[-_ ]?32[-_ ]?'+family.slice(6)+'(?![0-9])','i');
    const matches=[...catalog.boards,...catalog.makerParts].filter(r=>
     [r.name,r.processor,...(r.controllers||[]),...(r.aliases||[])].some(v=>v&&pattern.test(v)));
    const rows=[...new Set([...(byGroup.get(family)||[]),...matches])];
    if(!rows.length)continue;
    byGroup.set(family,rows);
    intros[family]='Includes boards, devices and modules with this processor, including multi-chip designs. Check which processor owns the connector.';
   }
  }
  const groups=[...byGroup.keys()].sort();
  await page(`wiki/${root}/`,label,`Browse ${records.length.toLocaleString('en-US')} catalog listings with source coverage and direct links to their references.${kind==='board'?' Processor indexes also include related modules and may overlap.':''}`,cards(groups.map(g=>({url:base+`wiki/${root}/${slug(g)}/`,title:g,description:`${byGroup.get(g).length} records. ${intros[g]||'Compare the exact model and revision.'}`})))+`<p class="note">A listing may be an exact model, a family, or an identification task. Coverage is shown for each record; no all-device completeness is implied.</p>`,'CollectionPage');
  for(const g of groups)await page(`wiki/${root}/${slug(g)}/`,g+(sharedGroups.has(g)?` ${noun}`:'')+' references',intros[g]||`Find ${g} references in the Black Wire guide.`,recordTable(byGroup.get(g))+`<p class="note">Physical source availability does not establish all-pin completeness or electrical compatibility. ${link(base+'wiki/coverage-and-sources/','Read the coverage labels')}.</p>`,'CollectionPage');
 }
 await fs.writeFile(path.join(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[site+base,...paths].map(url=>`<url><loc>${escape(url)}</loc></url>`).join('')}</urlset>`);
 await fs.writeFile(path.join(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${site}${base}sitemap.xml\n`);
 const index=path.join(out,'index.html');
 if(base!=='/')await fs.writeFile(index,(await fs.readFile(index,'utf8')).replaceAll('href="/wiki/',`href="${base}wiki/`).replaceAll('src="/theme-init.js"',`src="${base}theme-init.js"`).replaceAll(site+'/',site+base));
 console.log(`Built ${paths.length} static wiki and directory pages with sitemap.`);
 return paths;
}

export async function buildWikiMarkdown(out='docs/wiki') {
 await fs.mkdir(out,{recursive:true});
 const catalog=restoreAssetNotes(JSON.parse(await fs.readFile('public/catalog.json','utf8')));
 const guides=catalog.wiringGuides||[];
 for(const g of guides)await fs.writeFile(path.join(out,'wiring-'+g.id+'.md'),wiringMarkdown(g,catalog));
 await fs.writeFile(path.join(out,'Wiring.md'),`# Wiring & protocols\n\n${plannerSection(site + '/', (url, label) => `[${label}](${url})`).join('\n\n')}\n\n## Protocol guides\n\nOriginal connection diagrams, signal tables, practical checks and manufacturer sources. These guides are distinct from physical board pinouts and are not bench certifications.\n\n${guides.map(g=>`- [${g.name}](wiring-${g.id}.md) — ${g.summary}`).join('\n')}\n\n[Open the wiring desk](${site}/?tab=wiring)\n`);
 for(const a of articles){
  const text=`# ${a.title}\n\n${a.description}\n\n`+a.sections.map(s=>`## ${s.heading}\n\n${s.text?s.text+'\n\n':''}${(s.items||s.steps||[]).map((t,i)=>(s.steps?`${i+1}. `:'- ')+t).join('\n')}${(s.items||s.steps)?'\n\n':''}${(s.links||[]).map(([t,u])=>`[${t}](${u})`).join(' · ')}`).join('\n\n')+`\n\n[Read the public wiki](${site}/wiki/${a.slug}/) · [Open the guide](${site}/)\n`;
  await fs.writeFile(path.join(out,a.slug+'.md'),text);
 }
 await fs.writeFile(path.join(out,'Home.md'),`# The Black Wire Maker's Technical Reference Guide\n\nBoard pinouts, manufacturer source files and power data. Every reference keeps its source, revision and review status.\n\n[Open the guide](${site}/) · [Public reference wiki](${site}/wiki/) · [Windows downloads](https://github.com/valleytechsolutions/BWM-Technical-Reference-Guide/releases)\n\n- [Wiring planner](${site}/?tab=planner) — Combine compatible modules, trace shared pins and check the power budget.\n- [Wiring & protocols](Wiring.md) — Original connection diagrams and practical guides.\n${articles.map(a=>`- [${a.title}](${a.slug}.md) — ${a.description}`).join('\n')}\n\n[Board directory](${site}/wiki/boards/) · [Displays, sensors & modules](${site}/wiki/modules/)\n\nFirst Edition / 2026. Coverage includes incomplete and family records; see the coverage policy.\n`);
}
