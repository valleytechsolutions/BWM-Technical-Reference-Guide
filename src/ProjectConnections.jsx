import React,{useState} from 'react';
import {ArrowUpRight,RotateCcw,TriangleAlert} from 'lucide-react';
import {currentBudget} from './planner-project.mjs';
import {arrows} from './wiring-planner.mjs';
import {webEdition} from './runtime.mjs';
import './project-connections.css';

const moduleColor=['#115f78','#7746a2','#9a4a0b','#0c7661','#9e395e','#374d9a'];
function Badge({index,x,y}){
  return <g>
    <rect x={x} y={y-11} width="22" height="22" rx="5" fill={moduleColor[index]}/>
    <text x={x+11} y={y+5} fill="white" textAnchor="middle" fontSize="14" fontWeight="bold">{'ABCDEF'[index]}</text>
  </g>;
}

// Draw one terminal per physical host pin. Every branch ends at an exact
// module contact. Export uses the same elements and geometry as the screen.
function ProjectDrawing({project,focus,zoom,compact}){
  const {host,parts,nets}=project;
  const w=compact?440:880, left=compact?128:236, right=compact?260:542;
  const middle=(left+right)/2, hub=right-(compact?16:58);
  const columns=compact?1:2;
  const start=86+Math.ceil(parts.length/columns)*46;
  const stride=compact?34:38;
  let offset=start;
  const groups=nets.map(net=>{
    const height=Math.max(50,net.ends.length*stride+8),center=offset+height/2;
    offset+=height+5;
    return {net,height,center};
  });
  const end=offset+93;
  const title=host.name+' · '+parts.map(p=>p.module.name).join(' + ');
  return <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label={title} data-zoom-content=""
    width={w} height={end} viewBox={'0 0 '+w+' '+end} fontFamily="Arial, sans-serif"
    style={{width:zoom*100+'%',height:'auto',display:'block'}}>
    <title>{title}</title>
    <desc>Connect each board terminal to every matching lettered module contact. Follow pin labels. Switch off and verify total peak current and voltage before wiring.</desc>
    <rect width={w} height={end} fill="#f1f5f7"/>
    <rect width={w} height="58" fill="#152835"/>
    <text x="14" y="20" fill="#acd8db" fontSize="12" fontWeight="bold" letterSpacing="1">BLACK WIRE   /   {parts.length} MODULES   /   3.3 V</text>
    <text x="14" y="44" fill="white" fontSize="18" fontWeight="bold">{host.name}</text>
    {parts.map(({module,bus,addresses,secondary},i)=>{
      const x=14+i%columns*(w/columns),y=80+Math.floor(i/columns)*46;
      return <g key={module.id}>
        <Badge index={i} x={x} y={y}/>
        <text x={x+30} y={y-1} fontWeight="bold" fill="#142837" fontSize="15">{module.name}</text>
        <text x={x+30} y={y+15} fill="#3f5366" fontSize="13">{bus}{addresses.length?' · '+addresses.join(' / '):''}{secondary?' · second control group':''}</text>
      </g>;
    })}
    <g fill="#455a6d" fontWeight="bold" fontSize="12" letterSpacing="1">
      <text x="14" y={start-7}>BOARD PIN</text>
      <text x={middle} y={start-7} textAnchor="middle">SIGNAL</text>
      <text x={right+6} y={start-7}>MODULE PIN</text>
    </g>
    {groups.map(({net:n,center:cy,height})=>{
      const first=cy-(n.ends.length-1)*stride/2;
      const badge=compact?78:106;
      return <g key={n.board} data-wire={n.board} opacity={focus&&focus!==n.board?0.35:1}>
        <rect x="7" width={w-14} height={height} y={cy-height/2} rx="8" fill="white"/>
        <rect x="9" y={cy-23} rx="6" width={left-9} height="46" fill="#1b3346"/>
        <text x={left/2+4} y={cy-2} fontSize="16" textAnchor="middle" fontWeight="bold" fill="white">{n.board}</text>
        <text x={left/2+4} y={cy+15} fontSize="13" textAnchor="middle" fill="#c4dae9">{n.location}</text>
        <path d={'M'+left+' '+cy+' H'+hub+' M'+hub+' '+first+' V'+(2*cy-first)} stroke={n.color} strokeWidth="3.5" strokeDasharray={n.optional?'7 4':undefined} fill="none"/>
        <rect x={middle-badge/2} y={cy-14} width={badge} height="28" rx="14" fill={n.color}/>
        <text x={middle} y={cy+5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="white">{n.signal} {arrows[n.dir]}</text>
        {n.ends.map((e,j)=>{
          const y=first+j*stride;
          return <g key={e.letter} data-contact={e.letter+'-'+e.role}>
            <path d={'M'+hub+' '+y+' H'+right} strokeWidth="3.5" stroke={e.color} strokeDasharray={e.optional?'7 4':undefined}/>
            {n.ends.length>1&&<circle cx={hub} cy={y} r="4.5" fill={e.color}/>}
            <rect x={right} y={y-15} width={w-right-9} height="30" rx="6" fill="#deedeb"/>
            <Badge index={e.letter.charCodeAt(0)-65} x={right+6} y={y}/>
            <text x={right+36} y={y+5} fill="#152e37" fontSize={compact?14:16} fontWeight="bold">{e.pin}</text>
            {!compact&&e.optional&&<text x={w-21} y={y+4} fontSize="12" textAnchor="end" fill="#41555e">OPTIONAL</text>}
          </g>;
        })}
      </g>;
    })}
    <g fill="#203744" fontSize="13">
      <text x="14" y={offset+17} fontWeight="bold">POWER OFF · Verify 3.3 V and combined peak current.</text>
      <text x="14" y={offset+36}>Dots mark shared lines. Dashed wires are optional.</text>
      <text x="14" y={offset+55}>Check all I²C pull-ups and select one SPI device at a time.</text>
      <text x="14" y={offset+76} fontSize="12">Kal / Valleytech Solutions · 2026 · No physical bench test</text>
    </g>
  </svg>;
}

function CurrentCheck({project,values,setValues,budget}){
  function field(i,label){
    return <label key={i}>{label}<input inputMode="decimal" autoComplete="off" maxLength={10} placeholder="mA" value={values[i]}
      onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/></label>;
  }
  return <details className="wp-current-check">
    <summary>Check the power budget</summary>
    <p>Enter the available current after the board’s own load and each module’s peak current. Use rated or measured values. These entries stay on this screen and reset when you change the hardware.</p>
    <div>{field(0,'Spare on 3.3 V rail')}{project.parts.map((p,i)=>field(i+1,p.letter+' · '+p.module.name))}</div>
    <p role="status">{budget.message}</p>
  </details>;
}

export default function ProjectConnections({project,route,Viewer,catalog,openBoard,openPart,SourceLink}){
  const {host,parts,nets,checks,sources}=project;
  const [values,setValues]=useState(()=>Array(parts.length+1).fill(''));
  const [done,setDone]=useState([]),[focus,setFocus]=useState('');
  const budget=currentBudget(values[0],values.slice(1));
  const lines=nets.flatMap(n=>n.ends.map(e=>({...e,id:e.letter+'-'+e.role})));
  const required=lines.filter(x=>!x.optional),finished=required.filter(x=>done.includes(x.id)).length;
  const board=catalog.boards.find(x=>x.id===host.record);
  const buses=[...new Set(parts.map(x=>x.bus))].join(' + ');
  const shared=nets.filter(x=>x.ends.length>1);
  return <>
    <div className="wp-stop" role="status"><TriangleAlert size={20}/><div><strong>Power off before wiring.</strong> 3.3 V only. {budget.message} {parts.filter(p=>p.module.bus==='I²C').length>1&&'Check combined I²C pull-ups against the weakest device before using this bus.'}</div></div>
    <CurrentCheck {...{project,values,setValues,budget}}/>
    {budget.status!=='stop'&&<>
      <Viewer count={required.length} optional={lines.length-required.length} bus={buses}
        focus={focus} setFocus={setFocus} filename={host.id+'-project-'+parts.length}>
        {({compact,zoom})=><ProjectDrawing {...{project,compact,zoom,focus}}/>}
      </Viewer>
      <div className="wp-pair">
        <section><h2>Shared connections</h2><p>Each branch goes to the module marked with its letter. Follow the board labels and check the connector orientation.</p>
          <div className="wp-shared">{shared.map(net=><button key={net.board} aria-pressed={focus===net.board}
            onClick={()=>setFocus(focus===net.board?'':net.board)}>{net.board} · {net.signal} <b>{net.ends.map(e=>e.letter).join(' + ')}</b></button>)}</div>
        </section>
        <section><h2>{host.name}</h2><p>{host.note}</p>
          {board&&<button className="text-link" onClick={()=>openBoard(board)}>Board pinout <ArrowUpRight size={15}/></button>}
          {webEdition&&<a className="wp-project-link" href={route}>Link to this project <ArrowUpRight size={14}/></a>}
        </section>
      </div>
      <section className="wp-panel" aria-label="Project wire checklist">
        <div className="wp-bar"><h2>Wire by wire</h2><span role="status">{finished} of {required.length} required checked</span>
          <button className="text-link" onClick={()=>{setDone([]);setFocus('');}}><RotateCcw size={15}/>Reset</button></div>
        <div className="wp-progress"><div style={{width:100*finished/required.length+'%'}}/></div>
        {parts.map(({letter,module,addresses,bus,secondary})=><div key={letter} className="wp-lines">
          <h3>{letter} · {module.name} <small>{bus} {addresses.join(' / ')} {secondary?'· Alternate controls':''}</small></h3>
          {lines.filter(x=>x.letter===letter).map(row=><label key={row.id} className={focus===row.board?'wp-current':''}>
            <input type="checkbox" checked={done.includes(row.id)} onChange={()=>{
              setDone(d=>d.includes(row.id)?d.filter(x=>x!==row.id):[...d,row.id]);setFocus(row.board);
            }}/>
            <span className="wp-board">{row.board}<small>{row.location}</small></span>
            <span className="wp-direction">{arrows[row.dir]}</span>
            <b>{row.pin}</b>
            <span className="wp-role"><i style={{background:row.color}}/>{row.purpose}{row.optional&&<em>Optional</em>}</span>
          </label>)}
        </div>)}
      </section>
    </>}
    <section className="wp-evidence"><h2>Before switching on</h2><ol>{checks.map(s=><li key={s}>{s}</li>)}</ol>
      {parts.map(({module,letter,secondary})=>{
        const record=catalog.makerParts.find(x=>x.id===module.record);
        return <details key={letter} className="wp-module-note">
          <summary>{letter} · {module.name} · {module.connector}</summary>
          {secondary&&<p><strong>Use this project’s second control group in the driver.</strong></p>}
          <p>{module.note}</p><p>{module.setup}</p><p>{module.spare}</p>
          {record&&<button className="text-link" onClick={()=>openPart(record)}>Module reference <ArrowUpRight size={15}/></button>}
        </details>;
      })}
    </section>
    <section className="wp-evidence"><h2>Manufacturer references</h2>
      <p>Reviewed against documentation. Combinations have not been bench tested. Verify the driver, power and bus settings on your hardware.</p>
      {sources.map(([label,url])=><SourceLink key={url} url={url}>{label}</SourceLink>)}
    </section>
  </>;
}
