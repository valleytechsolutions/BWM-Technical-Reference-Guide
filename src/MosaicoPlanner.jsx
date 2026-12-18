import React,{useState} from 'react';
import {ArrowUpRight,TriangleAlert} from 'lucide-react';
import {expansions,expansion,slots,slotPlan,padNumber} from './mosaico-plan.mjs';
import {mosaicoBoard} from './mosaico-boards.mjs';
import './mosaico.css';

const locationName={H2:'Front left',H1:'Front right'};
const sideName={H2:'REAR RIGHT',H1:'REAR LEFT'};
const slotColor={H2:'#036e78',H1:'#634194'};
const socketName=(s)=>s==='H2'?'0x50':'0x51';
function tone({pin,slot,contact}){
  if(pin===20)return '#313c48';
  if(pin>=17)return '#ae3228';
  if(pin===14||pin===16)return '#065a9f';
  if(contact?.signal==='NC')return '#536578';
  return slotColor[slot];
}
function padText(row){
  if(row.contact)return row.contact.signal;
  if(row.card)return 'Unknown';
  if(row.pin===14)return 'SCL';
  if(row.pin===16)return 'SDA';
  if(row.pin===10)return 'Slot select';
  if(row.pin>=17)return ['Input','Switched','Switched','Ground'][row.pin-17];
  if(row.slot==='H1'&&row.pin<=9&&row.pin%2)return 'I²S shared';
  if(row.pin===13)return row.slot==='H1'?'UART0 RX':'USB JTAG D−';
  if(row.pin===15)return row.slot==='H1'?'UART0 TX':'USB JTAG D+';
  if(row.pin===12)return row.slot==='H1'?'DAC 1':'DAC 0';
  if(row.detail.startsWith('ADC'))return row.detail.split(' ')[0];
  if(row.detail.startsWith('Touch'))return row.detail.split(' · ')[0];
  return 'GPIO';
}

function HeaderDrawing({plan,slot,x,y,focus}){
  const card=plan.cards.find(item=>item.slot===slot)?.card;
  const pins=plan.rows.filter(r=>r.slot===slot);
  return <g transform={'translate('+x+' '+y+')'} data-slot={slot}>
    <rect width="464" height="581" fill="white" rx="12"/>
    <rect width="464" height="69" fill={slotColor[slot]} rx="10"/>
    <text x="16" y="23" fill="white" fontSize="14" fontWeight="bold">{slot}   /   {sideName[slot]}   ·   PIN 1 {slot==='H2'?'UPPER LEFT':'LOWER RIGHT'}</text>
    <text x="16" y="51" fontSize="18" fontWeight="bold" fill="white">{card?.name||'Unoccupied header'}</text>
    <rect x="185" y="79" width="94" height="460" rx="9" fill="#142d40"/>
    {Array.from({length:20},(_,index)=>{
      const right=index%2,row=Math.floor(index/2);
      const number=padNumber(slot,row,right),p=pins[number-1],id=slot+'-'+number;
      const by=row*46+102,bx=right?254:210,tx=right?286:8;
      return <g key={id} data-wire={id} opacity={!focus||focus===id?1:.32}>
        <rect x={tx} y={by-19} width="170" height="39" rx="6" fill="#eaf0f4"/>
        <rect x={tx+(right?0:165)} y={by-19} width="5" height="39" rx="2" fill={tone(p)}/>
        <text x={tx+85} y={by-3} fontSize="15" fontWeight="bold" textAnchor="middle" fill="#182f43">{p.signal}</text>
        <text x={tx+85} y={by+14} fontSize="14" fontWeight="bold" textAnchor="middle" fill={tone(p)}>{padText(p)}</text>
        <rect x={bx-16} y={by-16} width="32" height="32" rx={number===1?3:16}
          fill={number===1?'#ffce5c':'#e4edf3'} stroke={number===1?'#fff':'#99b2c6'} strokeWidth="2"/>
        <text x={bx} y={by+5} fontSize="16" textAnchor="middle" fontWeight="bold" fill="#172835">{number}</text>
      </g>;
    })}
    <text x="15" y="565" fontSize="14" fill="#162e43">{card?'Module EEPROM '+socketName(slot)+'  ·  ':''}{slot==='H1'?'Rotate 180° relative to H2':card?.id.includes('camera')?'Camera H1 mates here':'H2 · front left slot'}</text>
  </g>;
}

function MapDrawing({plan,compact,zoom,focus}){
  const partial=plan.cards.some(c=>c.card.partial);
  const w=compact?488:964,footer=compact?1280:682,height=footer+154;
  const order=compact?[plan.header,slots.find(s=>s!==plan.header)]:['H1','H2'];
  return <svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label={plan.board.name+' rear pad map, H1 and H2'}
    data-zoom-content="" width={w} height={height} viewBox={'0 0 '+w+' '+height} fontFamily="Arial, sans-serif" style={{width:zoom*100+'%',height:'auto',display:'block'}}>
    <title>{plan.board.name} · BaseBoard-A expansion sockets</title>
    <desc>Rear view with lettering upright. Each contact shows the host label above the module signal. Read the numbered contacts, including the rotated H1.</desc>
    <rect width={w} height={height} fill="#e1e9ef"/>
    <rect width={w} height="78" fill="#122938"/>
    <text x="16" y="23" fontSize="13" fontWeight="bold" letterSpacing="1" fill="#a2d8df">BLACK WIRE   /   {partial?'DRIVER SIGNALS ONLY':'REAR VIEW   /   BASEBOARD-A'}</text>
    <text x="16" y="54" fontSize="21" fontWeight="bold" fill="white">{plan.board.name}   ·   ESP32-S31</text>
    {order.map((s,i)=><HeaderDrawing key={s} plan={plan} slot={s} x={12+(compact?0:476*i)} y={90+(compact?595*i:0)} focus={focus}/>)}
    <g transform={'translate(16 '+footer+')'} fontSize="14" fill="#162e43">
      <text y="16" fontWeight="bold">Rear view · BaseBoard-A text upright · square = pin 1</text>
      <text y="36">Host above, function below. NC means unused by that module.</text>
      <text y="56">{partial?'Unverified contacts and module supply. Do not wire from this map.':'Power off before insertion. 5V_IN and 5V_OUT must stay separate.'}</text>
      <text y="76">3.3 V logic · GPIO60 low enables the switched outputs.</text>
      <text y="96">{plan.board.revision==='v1.0'?'Shared I²C0':'External I²C1'} · GPIO0 SDA / GPIO1 SCL · H2 0x50 / H1 0x51</text>
      <text y="116">{plan.cards.some(c=>c.card.id.includes('camera'))?'H2 camera uses GPIO14, 33 and 34. Release USB Serial/JTAG.':'H1 shares audio pins. Keep GPIO37 undriven at reset.'}</text>
      <text y="138" fontSize="12">Kal / Valleytech Solutions · Documentation review · No bench test</text>
    </g>
  </svg>;
}

export function SlotPicker({pair,setPair}){
  const [h,h2='',h1='',header='H2']=pair;
  const current=header==='H2'?h2:h1;
  const board=mosaicoBoard(h);
  function assign(id){
    setPair([h,header==='H2'?id:h2,header==='H1'?id:h1,header]);
  }
  const allowed=m=>!!m.slots[header]&&(!board||m.revisions.includes(board.revision));
  return <div className="mos-picker">
    <div className="mos-tabs" aria-label="Select expansion header">
      {slots.map((s,i)=>{
        const id=i?h1:h2;
        return <button type="button" key={s} aria-pressed={header===s}
          onClick={()=>setPair([h,h2,h1,s])}>
          <strong>{s} · {locationName[s]}</strong>
          <span>{expansion(id)?.name||(id?'Unknown module':'Empty')}</span>
        </button>;
      })}
    </div>
    <label><span>02 &nbsp; Expansion on {header}</span>
      <select value={current} onChange={e=>assign(e.target.value)}>
        <option value="">Empty · view host pins</option>
        {current&&!expansion(current)&&<option value={current}>Unknown module · remove</option>}
        {[false,true].map(partial=><optgroup key={String(partial)} label={partial?'Driver signals only · incomplete':'Verified connector maps'}>
          {expansions.filter(m=>!!m.partial===partial).map(m=>
            <option key={m.id} value={m.id} disabled={!allowed(m)}>{m.name}{!allowed(m)?' · H2 only':''}</option>)}
        </optgroup>)}
      </select>
    </label>
  </div>;
}

export default function MosaicoPlanner({pair,setPair,Viewer,SourceLink,openBoard,catalog}){
  const [host,h2='',h1='',header='H2']=pair;
  const plan=slotPlan(...pair);
  const [focus,setFocus]=useState('');
  const active=plan.cards.find(c=>c.slot===header)?.card;
  const board=catalog.boards.find(b=>b.id===plan.board?.record);
  const partial=plan.cards.some(c=>c.card.partial);
  return <div className="mos-planner">
    <div className="mos-actions">
      <span>Both cameras require H2. The rear view reverses the slot positions.</span>
      {(h1||h2)&&<button className="text-link" onClick={()=>setPair([host,'','',header])}>Clear both slots</button>}
    </div>
    {plan.reason?<div className="wp-stop" role="alert">{plan.reason}</div>:<>
      <div className="wp-stop" role="status"><TriangleAlert size={20}/><div>
        {partial?<><strong>Driver signals only.</strong> The full module connector and power circuit are unverified. Do not use this view to wire or power a module.</>:
          <><strong>Power off before inserting modules.</strong> Use 3.3 V logic. Check both rail budgets. GPIO60 low enables both switched supplies. Never bridge pins 17 and 18.</>}
        {' '}{plan.layout.notes[1]}
      </div></div>
      <Viewer filename={[host,h2||'empty',h1||'empty'].join('-')} bus="H1 + H2" meta="40 contacts · rear view"
        focus={focus} setFocus={setFocus} caption="Pinch or Ctrl + scroll to zoom. The square contact marks pin 1.">
        {({zoom,compact})=><MapDrawing plan={plan} zoom={zoom} compact={compact} focus={focus}/>}
      </Viewer>
      <div className="wp-pair">
        <section><h2>Before connecting</h2>
          <ul>{plan.layout.notes.filter((_,i)=>i!==1).map(note=><li key={note}>{note}</li>)}</ul>
          {board&&openBoard&&<button className="text-link" onClick={()=>openBoard(board)}>Board pinout <ArrowUpRight size={16}/></button>}
        </section>
        <section><h2>Expansion setup</h2>
          {plan.cards.length===0&&<p>Select a header above, then choose a module for that socket. Each card plugs into a whole header. Use the numbers on the rear drawing to trace its signals.</p>}
          {plan.cards.map(({slot,card})=><div key={slot}><h3>{slot} · {card.name}</h3>
            <ul>{card.notes.map(note=><li key={note}>{note}</li>)}</ul></div>)}
          <p>Checked against the linked documents. No physical bench test. Confirm your firmware and available current before use.</p>
        </section>
      </div>
      <section className="wp-panel">
        <div className="wp-bar"><h2>{header} · {active?.name||'Host contacts'}</h2>
          <button className="text-link" onClick={()=>setPair([host,h2,h1,header==='H2'?'H1':'H2'])}>Inspect {header==='H2'?'H1':'H2'}</button>
        </div>
        <div className="mos-table">
          {plan.rows.filter(r=>r.slot===header).map(r=>{
            const key=r.slot+'-'+r.pin;
            return <button type="button" data-pad={key} key={key} aria-pressed={focus===key}
              onClick={e=>{
                setFocus(focus===key?'':key);
                const target=e.currentTarget.closest('.mos-planner').querySelector('[data-wire="'+key+'"]');
                target?.scrollIntoView({block:'center',inline:'nearest'});
              }}>
              <strong>{header}.{r.pin}</strong><span><b>{r.signal}</b> · {r.detail}</span>
              <span><b>{padText(r)}</b>{r.contact?' · '+r.contact.detail:active?' · Module connection unverified':''}</span>
            </button>;
          })}
        </div>
      </section>
      <section className="wp-evidence"><h2>Manufacturer documentation</h2>
        {plan.sources.map(([label,url])=><SourceLink key={url} url={url}>{label} ↗</SourceLink>)}
      </section>
    </>}
  </div>;
}
