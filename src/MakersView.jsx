import HardwareLinks from './HardwareLinks.jsx';
import {hasBoardReference,hasOnlinePinout,onlineDiagrams} from './hardware-links.mjs';
import React,{useEffect,useMemo,useRef,useState} from 'react';
import {Monitor,Search,ArrowUpRight,X,SlidersHorizontal,ExternalLink,BookOpen,Layers,CircuitBoard} from 'lucide-react';
import {searchMakerParts,makerSuggestions} from './maker-search.mjs';
import {webEdition,libraryURL} from './runtime.mjs';
import {makerAssets,hasVisual} from './maker-assets.mjs';
import {Kicker} from './Theme.jsx';
import MakerGallery from './MakerGallery.jsx';
import PinReference,{CoverageBadge,CoverageSummary} from './PinReference.jsx';

const kinds={'product-reference':'Product reference','manufacturer-family':'Manufacturer guide / family','collection-reference':'Existing collection reference','generic-family':'Generic family / identify first'};
const unique=(parts,key)=>[...new Set(parts.flatMap(p=>Array.isArray(p[key])?p[key]:[p[key]]).filter(v=>v!==undefined&&v!==null&&v!==''))].sort((a,b)=>typeof a==='number'?a-b:String(a).localeCompare(String(b)));
function facts(p){return [p.technology,...p.controllers,...p.interfaces,p.diagonalInches!=null?p.diagonalInches+' in':'',p.resolution].filter(Boolean);}

import useWiringProfile from './useWiringProfile.js';
export default function MakersView({openPlanner,requestedPart,onRequestedPartHandled,catalog,query,setQuery,openBoard,SourceLink,onAddToBreadboard}){
 const parts=catalog.makerParts||[];
 const visuals=useMemo(()=>new Map(parts.map(p=>[p.id,makerAssets(p,catalog)])),[parts,catalog]);
 const [filters,setFilters]=useState({}),[limit,setLimit]=useState(30);
 const [selected,setSelected]=useState(()=>parts.find(p=>p.id===new URLSearchParams(location.search).get('part'))||null);
 useEffect(()=>{if(requestedPart){pick(requestedPart);onRequestedPartHandled();}},[requestedPart]);
 const matches=useMemo(()=>searchMakerParts(parts,{...filters,query}),[parts,filters,query]);
 const suggestions=useMemo(()=>matches.length?[]:makerSuggestions(parts,query),[parts,query,matches.length]);
 useEffect(()=>setLimit(30),[filters,query]);
 function pick(p){setSelected(p);if(webEdition){const u=new URL(location.href);u.searchParams.set('tab','makers');if(p)u.searchParams.set('part',p.id);else u.searchParams.delete('part');history.replaceState(null,'',u);}}
 const set=(key,value)=>setFilters(s=>({...s,[key]:value}));
 const controls=[['Manufacturer','brand',unique(parts,'brand')],['Display technology','technology',unique(parts,'technology')],['Interface','interface',unique(parts,'interfaces')],['Display size (inches)','size',unique(parts,'diagonalInches')]];
 return <div className="makers-page">
  <section className="makers-hero"><div><Kicker>Parts</Kicker><h1>Displays & modules</h1><p>Displays, sensors, buttons and breakout modules. Identify a part by the markings on its PCB, then match the manufacturer and revision before trusting a pin map.</p><div className="maker-examples">{['OLED','ST7789','BME280','TP4056','buck-boost'].map(q=><button key={q} onClick={()=>{setFilters({});setQuery(q);}}>{q}<ArrowUpRight size={13}/></button>)}</div></div><div className="maker-coverage"><span>REFERENCE COLLECTION</span><strong>{parts.length.toLocaleString()}</strong><p>product, family & source records</p><dl><dt>Manufacturer documents recorded</dt><dd>{catalog.stats.makerDocumented}</dd><dt>Records with pinout sources</dt><dd>{catalog.pinoutAudit?.summary.maker['pinout-source']||0}</dd><dt>Generic families to identify</dt><dd>{catalog.stats.makerGenericFamilies}</dd></dl></div></section>
  <section className="maker-library"><div className="section-heading"><div><h2>Browse parts</h2></div><span className="tag-outline">FIRST EDITION / 2026</span></div>
   <div className="maker-categories" aria-label="Maker categories">{['',...unique(parts,'category')].map(cat=><button key={cat} aria-pressed={(filters.category||'')===cat} onClick={()=>set('category',cat)}>{cat||'All parts'}<span>{parts.filter(p=>!cat||p.category===cat).length}</span></button>)}</div>
   <div className="maker-filter-grid">{controls.map(([label,key,options])=><label key={key}><span>{label}</span><select aria-label={'Maker '+label.toLowerCase()} value={filters[key]||''} onChange={e=>set(key,e.target.value)}><option value="">All recorded values</option>{options.map(o=><option key={o} value={o}>{o}</option>)}</select></label>)}</div>
   <div className="maker-options"><label><input type="checkbox" checked={!!filters.pinoutsOnly} onChange={e=>set('pinoutsOnly',e.target.checked)}/>With pinout sources</label><label><input type="checkbox" checked={!!filters.imagesOnly} onChange={e=>set('imagesOnly',e.target.checked)}/>With images</label><label><input type="checkbox" checked={!!filters.documentedOnly} onChange={e=>set('documentedOnly',e.target.checked)}/>Manufacturer documents recorded</label><button className="text-link" onClick={()=>{setFilters({});setQuery('');}}><SlidersHorizontal size={14}/>Reset search & filters</button></div>
   <p className="search-hint">Try a controller, function, exact size or resolution. “I²C” and “IIC” match I2C; “e-ink” matches e-paper. Unknown specifications are excluded when you filter by them.</p>
   <div className="result-toolbar"><span role="status"><b>{matches.length.toLocaleString()}</b> maker records{query&&<> matching <strong>“{query}”</strong></>}</span><span>Products, families and review tasks are labeled separately.</span></div>
   {matches.length?<div className="maker-grid">{matches.slice(0,limit).map(p=><article key={p.id} className="maker-card"><button className="maker-preview" onClick={()=>pick(p)} aria-label={'View images for '+p.name}>{visuals.get(p.id).find(hasVisual)?<><img loading="lazy" src={libraryURL((visuals.get(p.id).find(hasVisual).thumb||visuals.get(p.id).find(hasVisual).file))} alt={p.name+' reference preview'}/><span>{visuals.get(p.id).find(hasVisual).type} · {visuals.get(p.id).length} files</span></>:<span className="maker-image-gap"><Monitor size={28}/>{onlineDiagrams(p).length?'Online diagram':'Image needed · source review pending'}</span>}</button><CoverageBadge record={p}/><div className="maker-card-top"><span>{p.category}</span><span className={'maker-record-kind '+(p.identityKind==='generic-family'?'needs-id':'')}>{kinds[p.identityKind]}</span></div><div className="card-brand">{p.brand}</div><h3><button onClick={()=>pick(p)}>{p.name}<ArrowUpRight size={16}/></button></h3><div className="maker-facts">{facts(p).map((fact,i)=><span key={i}>{fact}</span>)}</div><div className="maker-card-bottom"><span>{p.documentationStatus}</span><button onClick={()=>pick(p)} aria-label={'Open maker record '+p.name}>Pinouts, pins & sources<ArrowUpRight size={14}/></button></div></article>)}</div>:<div className="empty-state"><Search size={30}/><h3>No matching maker records yet.</h3><p>Try fewer terms or clear a filter. This collection is growing; a missing result does not establish that a part does not exist.</p>{suggestions.length>0&&<div className="maker-examples"><span>Similar recorded codes:</span>{suggestions.map(s=><button key={s} onClick={()=>setQuery(s)}>{s}</button>)}</div>}</div>}
   {matches.length>limit&&<div className="load-more"><button className="secondary-button" onClick={()=>setLimit(n=>n+30)}>Show 30 more</button><span>Showing {limit} of {matches.length}</span></div>}
  </section>
  <aside className="maker-method"><Layers size={22}/><div><h3>A useful reference starts with the exact hardware.</h3><p>Records connect to their original sources. Generic names may cover different pin orders and voltage circuits. A document or pin-label list is not a verified physical pinout; missing facts stay visible while each variant is reviewed.</p><SourceLink url="https://git.churchofmalware.org/Valleytech/black-wire-pinouts/src/branch/main/docs/MAKER_ROADMAP.md">Coverage roadmap & contribution process</SourceLink></div></aside>
  {selected&&<MakerDialog openPlanner={openPlanner} onAddToBreadboard={onAddToBreadboard} part={selected} catalog={catalog} close={()=>pick(null)} openBoard={b=>{pick(null);openBoard(b);}} SourceLink={SourceLink}/>}
 </div>;
}

function MakerDialog({part:p,catalog,close,openBoard,SourceLink,onAddToBreadboard,openPlanner}){
 const wiringModule=useWiringProfile('modules',p.id);
 const ref=useRef(null);
 useEffect(()=>{const dialog=ref.current;dialog.showModal();return()=>dialog.close();},[]);
 const linked=catalog.boards.filter(b=>p.boardIds.includes(b.id)&&hasBoardReference(b));
 const assets=makerAssets(p,catalog);
 const match=linked.length===1&&linked[0].brand===p.brand&&linked[0].name===p.name?linked[0]:null;
 const pinRecord=match?.pinReferences?.length&&!p.pinReferences?.length?{...p,pinReferences:match.pinReferences}:p;
 const url=new URL(location.href);url.search='';url.searchParams.set('tab','makers');url.searchParams.set('part',p.id);
 return <dialog className="maker-dialog" ref={ref} aria-labelledby="maker-detail-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===ref.current)close();}}><div className="maker-dialog-inner"><header><span className="eyebrow">{p.category} / {kinds[p.identityKind]}</span><button className="icon-button" aria-label="Close maker record" onClick={close}><X size={20}/></button></header><div className="card-brand">{p.brand}</div><h2 id="maker-detail-title">{p.name}</h2>{wiringModule&&<button className="secondary-button" onClick={()=>{close();openPlanner('',wiringModule.id);}}>Plan wiring</button>}<button className="secondary-button" onClick={()=>{close();onAddToBreadboard(p);}}><CircuitBoard size={16}/>Add to breadboard</button><div className="maker-facts">{facts(p).map((f,i)=><span key={i}>{f}</span>)}</div><HardwareLinks record={p} SourceLink={SourceLink}/><CoverageSummary record={pinRecord} SourceLink={SourceLink}/>{(assets.length>0||!onlineDiagrams(p).length)&&<MakerGallery part={p} assets={assets} SourceLink={SourceLink}/>}<PinReference record={p} SourceLink={SourceLink}/><dl className="maker-detail-facts"><dt>Documentation</dt><dd>{p.documentationStatus}</dd><dt>Exact PCB revision</dt><dd>{p.revision}</dd><dt>Interface</dt><dd>{p.interfaces.join(' / ')||'Not recorded'}</dd><dt>Controller</dt><dd>{p.controllers.join(' / ')||'Not recorded'}</dd><dt>Physical pinout</dt><dd>{assets.filter(a=>a.type==='pinout image').length?'Physical pinout references available; check partial-map and revision labels':hasOnlinePinout(p)?'Manufacturer-hosted physical pinout':'Supporting images only; complete physical pinout still needed'}</dd></dl>
  {p.pinLabels.length>0&&<section><h3>Documented pin labels</h3><p>Labels only; this is not the physical order or a wiring diagram.</p><div className="maker-pin-labels">{p.pinLabels.map(label=><code key={label}>{label}</code>)}</div></section>}
  <section><h3>Before connecting</h3>{p.notes.map((note,i)=><p key={i}>{note}</p>)}<p>Power input, GPIO logic voltage and current limits need separate confirmation. Sharing a controller name does not establish board compatibility.</p></section>
  {linked.length>0&&<section><h3>Related board references</h3>{linked.map(b=><button key={b.id} className="secondary-button" onClick={()=>openBoard(b)}><BookOpen size={16}/>{b.name} · {b.assets.length?b.assets.length+' files':'Online diagram'}</button>)}</section>}
  <section><h3>Source evidence</h3>{p.sources.length?p.sources.map((s,i)=><div className="maker-source" key={i}><SourceLink url={s.url}>{s.title}</SourceLink><span>{s.locator} · checked {s.checked}</span>{s.sha256&&<details><summary>Source fingerprint</summary><code>SHA-256 {s.sha256}</code></details>}</div>):<p>Exact manufacturer documentation has not been recorded for this family. Identify your module before selecting a source.</p>}</section>
  {webEdition&&<a className="text-link" href={url.href}>Link to this record<ExternalLink size={14}/></a>}
 </div></dialog>;
}
