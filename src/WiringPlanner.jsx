import React,{useEffect,useRef,useState} from 'react';
import {ArrowUpRight,Cable,Search,Download,Maximize2,Minus,Plus,RotateCcw,TriangleAlert} from 'lucide-react';
import {hosts,modules,blockedReason,planWiring,routeFor,arrows} from './wiring-planner.mjs';
import {Kicker} from './Theme.jsx';
import useReferenceNavigation from './useReferenceNavigation.js';
import {webEdition} from './runtime.mjs';
import './wiring-planner.css';

export function initialPair(){
  const params=new URLSearchParams(location.search);
  if(params.get('tab')==='planner'&&(params.has('host')||params.has('module'))){
    const one=(key,list)=>params.getAll(key).length===1?list.find(x=>x.id===params.get(key))?.id||'':'';
    return [one('host',hosts),one('module',modules)];
  }
  return ['esp32','cc1101-sma'];
}

const sorted = list => list.slice().sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true}));
const boards=sorted(hosts);
const groups=[...new Set(modules.map(x=>x.type))].sort().map(type=>[type,sorted(modules.filter(x=>x.type===type))]);
const normalize = value => value.toLowerCase().replaceAll('²','2').replace(/[^a-z0-9]/g,'');
function matches(item,query){
  const index=normalize([item.name,item.record,item.type,item.bus,item.address,item.id].join(' '));
  return query.toLowerCase().split(/\s+/).every(token=>index.includes(normalize(token)));
}

export default function WiringPlanner({pair,setPair,openBoard,openPart,catalog,SourceLink,onProtocols}){
  const [h,m]=pair;
  const plan=planWiring(h,m);
  const [query,setQuery]=useState('');
  const [compatible,setCompatible]=useState(false);
  const available=React.useMemo(()=>new Set(modules.filter(x=>!h||!blockedReason(h,x.id)).map(x=>x.id)),[h]);
  const visible=x=>!compatible||available.has(x.id);
  const results=query.trim()?[...boards,...modules.filter(visible)].filter(x=>matches(x,query)):[];
  function choose(item){
    setPair(item.contacts?[h,item.id]:[item.id,compatible&&blockedReason(item.id,m)?'':m]);
    setQuery('');
  }
  useEffect(()=>{
    if(!webEdition)return;
    const url=new URL(location.href);
    url.search=routeFor(h,m);
    history.replaceState(null,'',url);
  },[h,m]);
  return <div className="planner">
    <header><Kicker>Workbench</Kicker><div className="wp-heading">
      <h1>Wiring planner</h1>
      <button className="text-link" onClick={onProtocols}>Wiring & protocols <ArrowUpRight size={16}/></button>
    </div>
    <p>Match both model numbers before wiring. Each diagram connects one module to an otherwise free board.</p></header>
    <div className="wp-search">
      <label><Search size={17} aria-hidden="true"/>
        <input type="search" aria-label="Find a wiring model" value={query}
          placeholder={'Search '+hosts.length+' boards and '+modules.length+' modules'}
          onChange={e=>setQuery(e.target.value)}
          onKeyDown={e=>{if(e.key==='Escape')setQuery('');if(e.key==='Enter'&&results.length===1)choose(results[0]);}}/>
      </label>
      <label><input type="checkbox" checked={compatible} onChange={e=>{
        setCompatible(e.target.checked);
        if(e.target.checked&&m&&!available.has(m))setPair([h,'']);
      }}/>Compatible modules only ({available.size})</label>
    </div>
    {query.trim()&&<div className="wp-results" aria-label="Wiring model matches">
      <div role="status">{results.length?results.length+' matches':'No matching profiles. Check the model or clear the filter.'}
        <button className="text-link" onClick={()=>setQuery('')}>Close</button>
      </div>
      {results.map(x=><button key={x.id} onClick={()=>choose(x)}>
        <span>{x.name}</span><small>{x.bus?x.bus+' · '+x.type:'Board or device'}</small>
      </button>)}
    </div>}
    <div className="wp-pickers">
      <label><span>01 &nbsp; Board or device</span>
        <select value={h} onChange={e=>{
          const next=e.target.value;
          setPair([next,compatible&&next&&blockedReason(next,m)?'':m]);setQuery('');
        }}>
          <option value="">Choose your board</option>
          {boards.map(b=><option value={b.id} key={b.id}>{b.name}</option>)}
        </select>
      </label>
      <Cable aria-hidden="true" size={24}/>
      <label><span>02 &nbsp; Module or display</span>
        <select value={m} onChange={e=>{setPair([h,e.target.value]);setQuery('');}}>
          <option value="">Choose your module</option>
          {groups.map(([type,items])=>items.some(visible)&&<optgroup key={type} label={type}>
            {items.filter(visible).map(x=><option key={x.id} value={x.id}>{x.name}</option>)}
          </optgroup>)}
        </select>
      </label>
    </div>
    {!query.trim()&&(plan?<Connections key={h+'/'+m} plan={plan} SourceLink={SourceLink}
      board={catalog.boards.find(x=>x.id===plan.host.record)} part={catalog.makerParts.find(x=>x.id===plan.module.record)}
      openBoard={openBoard} openPart={openPart}/>:
      <div className="wp-stop" role="status"><div>{blockedReason(h,m)}
        {h&&available.size===1&&<button className="text-link wp-single" onClick={()=>choose(modules.find(x=>available.has(x.id)))}>Select Waveshare 0.91″ OLED</button>}
      </div></div>)}
  </div>;
}

function Connections({plan,board,part,openBoard,openPart,SourceLink}){
  const {host,module,rows,bus,checks,sources}=plan;
  const [done,setDone]=useState([]),[focus,setFocus]=useState(''),[zoom,setZoom]=useState(1);
  const [error,setError]=useState('');
  const stage=useRef(null);
  const [compact,setCompact]=useState(false);
  React.useLayoutEffect(()=>{
    setCompact(stage.current.clientWidth<630);
    const observer=new ResizeObserver(([entry])=>setCompact(entry.contentRect.width<630));
    observer.observe(stage.current);
    return ()=>observer.disconnect();
  },[]);
  useReferenceNavigation(stage,zoom,setZoom,{resetKey:host.id+module.id});
  const required=rows.filter(r=>!r.optional);
  const finished=required.filter(r=>done.includes(r.role)).length;
  function toggle(role){
    setDone(prev=>prev.includes(role)?prev.filter(r=>r!==role):[...prev,role]);
    setFocus(role);
  }
  function download(){
    try {
      const svg=stage.current.querySelector('svg').cloneNode(true);
      svg.removeAttribute('style');
      svg.querySelectorAll('[data-wire]').forEach(g=>g.removeAttribute('opacity'));
      const url=URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)],{type:'image/svg+xml'}));
      const a=document.createElement('a');
      a.download='Black-Wire-'+host.id+'-'+module.id+'.svg';a.href=url;a.click();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    } catch {setError('Save failed. Try the full-screen guide.');}
  }
  return <>
    <div className="wp-stop"><TriangleAlert aria-hidden="true" size={20}/><div><strong>Power off before wiring.</strong> {plan.ext?'SKU 14657 only. Use 5VOUT for VCC and 3.3 V for signals. Verify U2 and both pull-ups first.':'Use regulated 3.3 V only. Never connect 5 V to these lines.'} Check available current and both pin labels.</div></div>
    <section className="wp-panel" aria-label="Connection diagram">
      <div className="wp-bar">
        <div className="wp-meta" role="status"><strong>{bus}</strong><span>{required.length} wires{rows.length>required.length?' + '+(rows.length-required.length)+' optional':''}</span></div>
        <div className="wp-tools">
          <button className="icon-button" aria-label="Zoom out" disabled={zoom<=.5} onClick={()=>setZoom(Math.max(.5,zoom-.5))}><Minus size={17}/></button>
          <output>{Math.round(zoom*100)}%</output>
          <button className="icon-button" aria-label="Zoom in" disabled={zoom>=6} onClick={()=>setZoom(Math.min(6,zoom+.5))}><Plus size={17}/></button>
          <button className="icon-button" aria-label="Fit diagram" onClick={()=>setZoom(1)}><Maximize2 size={17}/></button>
          <button className="secondary-button" onClick={download}><Download size={16}/>Save SVG</button>
        </div>
      </div>
      <div ref={stage} tabIndex={0} className="wp-stage" aria-label="Pin connections. Pinch or use plus and minus to zoom.">
        {compact?<CompactDrawing plan={plan} focus={focus} zoom={zoom}/>:<Drawing plan={plan} focus={focus} zoom={zoom}/>}
      </div>
      <div className="wp-caption"><span>Pinch or Ctrl + scroll to zoom. Drag to pan. Dashed wires depend on your driver.</span>
        {focus&&<button className="text-link" onClick={()=>setFocus('')}>Show all wires</button>}
      </div>
      {error&&<p role="alert">{error}</p>}
    </section>
    <div className="wp-pair">
      <section><h2>Find the board pins</h2><p>{host.note}</p>
        {board&&<button className="text-link" onClick={()=>openBoard(board)}>Board pinout <ArrowUpRight size={15}/></button>}
      </section>
      <section><h2>{module.connector}</h2><p>{module.note}</p>
        {module.layout&&<div className="wp-footprint" aria-label="Module pad positions">{module.layout.map((row,i)=>
          <div key={i}>{row.map(n=>{
            const contact=rows.find(x=>x.pin.startsWith(n+' ·'));
            return <span key={n} style={{borderColor:contact.color}}>{contact.pin}</span>;
          })}</div>)}</div>}
        {part&&<button className="text-link" onClick={()=>openPart(part)}>Module reference <ArrowUpRight size={15}/></button>}
      </section>
    </div>
    <section className="wp-panel" aria-label="Wire checklist">
      <div className="wp-bar">
        <h2>Wire by wire</h2>
        <span role="status">{finished} of {required.length} required checked</span>
        <button className="text-link" disabled={!done.length&&!focus} onClick={()=>{setDone([]);setFocus('');}}><RotateCcw size={15}/>Reset</button>
      </div>
      <div className="wp-progress"><div style={{width:100*finished/required.length+'%'}}/></div>
      <div className="wp-lines">
        {rows.map(r=><label key={r.role} className={focus===r.role?'wp-current':''}>
          <input type="checkbox" checked={done.includes(r.role)} onChange={()=>toggle(r.role)}/>
          <span className="wp-board">{r.board}<small>{r.location}</small></span>
          <span className="wp-direction" aria-label={{in:'To host',out:'To module',both:'Bidirectional',rail:'Shared connection'}[r.dir]}>{arrows[r.dir]}</span>
          <b>{r.pin}</b>
          <span className="wp-role"><i style={{background:r.color}}/>{r.purpose}{r.optional&&<em>Optional</em>}</span>
        </label>)}
      </div>
      <div className="wp-caption">{finished===required.length?'Required wires checked. Review optional lines and power checks before applying power.':'Check a row to mark the wire and highlight its path. Changing either model clears these checks.'}</div>
    </section>
    <div className="wp-pair">
      <section><h2>Driver setup</h2><p>{module.setup}</p><p>{module.spare}</p>
        <p>Set the listed pins explicitly in your driver. These are example assignments for this pair. Other libraries may choose different defaults.</p></section>
      <section><h2>Before switching on</h2><ol>{checks.map(s=><li key={s}>{s}</li>)}</ol></section>
    </div>
    <section className="wp-evidence">
      <h2>Manufacturer references</h2>
      <p>Checked against documentation · 17 Dec 2026 · No bench test. The wire colors are visual aids.</p>
      {sources.map(([label,url])=><SourceLink key={url} url={url}>{label}</SourceLink>)}
      {webEdition&&<a href={routeFor(host.id,module.id)}>Link to this wiring plan <ArrowUpRight size={14}/></a>}
    </section>
  </>;
}

function CompactDrawing({plan:{host,module,rows,bus,power,ext},focus,zoom}){
  const end=96+rows.length*56;
  const title=host.name+' to '+module.name;
  return <svg xmlns="http://www.w3.org/2000/svg" data-zoom-content="" role="img" aria-label={title}
    fontFamily="Arial, sans-serif" viewBox={'0 0 420 '+(end+91)} width="420" height={end+91}
    style={{width:zoom*100+'%',height:'auto',display:'block'}}>
    <title>{title}</title>
    <rect width="100%" height="100%" fill="#f8fafb"/>
    <g fontSize="16" fontWeight="700" fill="#132c3e">
      <text x="12" y="25">{host.name}</text><text x="12" y="48">{module.name}</text>
      <text x="12" y="78" fontSize="13">BOARD</text><text x="210" y="78" textAnchor="middle">{bus} · {ext?'5 V VCC':'3.3 V'}</text>
      <text x="408" y="78" fontSize="13" textAnchor="end">MODULE</text>
    </g>
    {rows.map((r,i)=>{
      const y=115+i*56;
      return <g key={r.role} data-wire={r.role} opacity={focus&&focus!==r.role?0.43:1}>
        <rect x="8" y={y-24} width="120" height="48" rx="7" fill="#172631"/>
        <rect x="278" y={y-24} width="134" height="48" rx="7" fill="#163636"/>
        <line x1="128" x2="278" y1={y} y2={y} stroke={r.color} strokeWidth="4" strokeDasharray={r.optional?'7 4':undefined}/>
        <rect x="153" y={y-16} width="100" height="32" rx="16" fill={r.color}/>
        <g textAnchor="middle" fontSize="17" fontWeight="700" fill="#fff">
          <text x="68" y={y-2}>{r.board}</text>
          <text x="68" y={y+16} fontSize="14" fontWeight="400">{r.location}</text>
          <text x="203" y={y+6}>{r.signal} {arrows[r.dir]}</text>
          <text x="345" y={y+(r.optional?-2:6)} fontSize={r.pin.length>11?13:r.pin.length>9?15:17}>{r.pin}</text>
          {r.optional&&<text x="345" y={y+15} fontSize="11">OPTIONAL</text>}
        </g>
      </g>;
    })}
    <g fill="#172631" fontSize="14">
      <text x="12" y={end+12} fontWeight="700">Power off · {power}{!ext&&' · Check available current.'}</text>
      <text x="12" y={end+33}>Use labels. Rows do not show physical order.</text>
      <text x="12" y={end+54}>{ext?'SKU 14657 only. Check U2 and 3.3 V pull-ups.':'Dashed wires depend on the driver.'}</text>
      <text x="12" y={end+76} fontSize="12">Black Wire · Valleytech Solutions · 2026 · No bench test</text>
    </g>
  </svg>;
}

function Drawing({plan:{host,module,rows,bus,power,ext},focus,zoom}){
  const end=96+rows.length*50;
  const title=host.name+' to '+module.name;
  return <svg xmlns="http://www.w3.org/2000/svg" data-zoom-content="" role="img" aria-label={title}
    fontFamily="Arial, sans-serif" viewBox={'0 0 880 '+(end+80)} width="880" height={end+80}
    style={{width:zoom*100+'%',height:'auto',display:'block'}}>
    <title>{title}</title><desc>Match printed labels. Rows show logical connections, not physical pin order. Disconnect power before wiring.</desc>
    <rect width="100%" height="100%" fill="#f8fafb"/>
    <rect x="18" y="18" width="316" height={end-13} rx="13" fill="#172631"/>
    <rect x="546" y="18" width="316" height={end-13} rx="13" fill="#163636"/>
    <g fontSize="12" fontWeight="700" letterSpacing="1.7">
      <text x="38" y="43" fill="#bacbd9">01 / BOARD</text>
      <text x="566" y="43" fill="#9fdacc">02 / {module.type.toUpperCase()}</text>
    </g>
    <g fill="#fff" fontSize="16" fontWeight="700">
      <text x="38" y="68" fontSize={host.name.length>27?15:16}>{host.name}</text><text x="566" y="68" fontSize={module.name.length>30?14:16}>{module.name}</text>
    </g>
    <text x="440" y="52" fontSize="18" fontWeight="700" textAnchor="middle" fill="#253946">{bus} · {ext?'5 V VCC':'3.3 V'}</text>
    {rows.map((r,i)=>{
      const y=111+i*50;
      return <g key={r.role} data-wire={r.role} opacity={focus&&focus!==r.role?0.43:1}>
        <rect x="29" y={y-20} width="294" height="40" rx="6" fill="#293c4b"/>
        <rect x="557" y={y-20} width="294" height="40" rx="6" fill="#24504d"/>
        <g fontSize="18" fill="#fff" fontWeight="700">
          <text x="45" y={y+6}>{r.board}</text>
          <text x="590" y={y+6}>{r.pin}</text>
        </g>
        {r.board!==r.location&&<text x="273" y={y+5} fontSize="15" textAnchor="end" fill="#d3e2ec">{r.location}</text>}
        {r.optional&&<text x="837" y={y+5} fontSize="13" textAnchor="end" fill="#d4eee8">OPTIONAL</text>}
        <line x1="305" x2="575" y1={y} y2={y} stroke={r.color} strokeWidth="5" strokeDasharray={r.optional?'8 5':undefined}/>
        {[305,575].map(x=><circle key={x} cx={x} cy={y} r="8" fill={r.color} stroke="white" strokeWidth="3"/>)}
        <rect x="382" y={y-16} width="116" height="32" rx="16" fill={r.color}/>
        <text x="440" y={y+6} textAnchor="middle" fontWeight="700" fill="white" fontSize="17">{r.signal} {arrows[r.dir]}</text>
      </g>;
    })}
    <g fill="#263a48" fontSize="14">
      <text x="20" y={end+28} fontWeight="700">POWER OFF   /   {power.toUpperCase()}   /   Follow labels, not row order. {ext?'SKU 14657 only. Check U2 and pull-ups.':'Dashed lines depend on your driver.'}</text>
      <text x="20" y={end+49}>Confirm the exact revision, spare current and common ground. Configure your driver to match these pins.</text>
      <text x="20" y={end+68} fontSize="12">BLACK WIRE   /   Valleytech Solutions   ·   2026   ·   Documentation review only   ·   No bench test</text>
    </g>
  </svg>;
}
