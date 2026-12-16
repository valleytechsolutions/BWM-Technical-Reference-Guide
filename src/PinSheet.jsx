import React,{useEffect,useRef,useState} from 'react';
import {createPortal} from 'react-dom';
import {CircuitBoard, Download, Minus, Plus, X} from 'lucide-react';
import {libraryURL} from './runtime.mjs';
import {pinSheetHtml, pinSheetName} from './pin-sheet-export.mjs';
import {loadPinConnectors} from './pin-data.mjs';
import {pinGroups,filterPinGroups,pinTone} from './pin-sheet.mjs';
import './pin-sheet.css';

export default function PinSheet({record, SourceLink, openFile}) {
  const [open, setOpen] = useState(false);
  if (!record.pinCount && !record.pinConnectors?.connectors?.length && !record.pinReferences?.some(r => r.pins?.length)) return null;
  return <>
    <button type="button" className="sheet-trigger" aria-haspopup="dialog" onClick={() => setOpen(true)}><CircuitBoard size={17}/>Pin sheet</button>
    {open && createPortal(<PinSheetDialog record={record} openFile={openFile} SourceLink={SourceLink} dismiss={() => setOpen(false)}/>, document.body)}
  </>;
}

function PinSheetDialog({record, SourceLink, openFile, dismiss}) {
  const ref = useRef(null);
  const [transcription,setTranscription] = useState(record.pinConnectors);
  const [query,setQuery] = useState('');
  const [size,setSize] = useState(1);
  const [saving,setSaving] = useState(false);
  const [saveError,setSaveError] = useState(false);
  const [loading,setLoading] = useState(Boolean(record.pinCount && !record.pinConnectors));
  useEffect(() => {
    const dialog=ref.current;
    dialog.showModal();
    let active=true;
    if (record.pinCount && !record.pinConnectors) loadPinConnectors().then(data=>{
      if(active){setTranscription(data[record.id]);setLoading(false);}
    });
    return () => {active=false;dialog.close();};
  },[record.id, record.pinCount, record.pinConnectors]);
  const all=pinGroups(record,transcription), visible=filterPinGroups(all,query);
  const rows=visible.reduce((n,group)=>n+group.pins.length,0);
  const read=transcription?.connectors?.reduce((n,c)=>n+c.pins.length,0) || 0;
  const shown=all.filter(g=>g.file).reduce((n,g)=>n+g.pins.length,0);
  const missing=!loading && (Number(record.pinCount || read)>shown || Boolean(transcription?.pending?.length));
  async function saveSheet() {
    setSaving(true);
    setSaveError(false);
    try {
      const html = await pinSheetHtml(record, all, {missing, read: async file => {
        const response = await fetch(libraryURL(file), {signal: AbortSignal.timeout(12000)});
        if (!response.ok) throw Error('Missing local drawing');
        return response.arrayBuffer();
      }});
      const url = URL.createObjectURL(new Blob([html], {type:'text/html;charset=utf-8'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = pinSheetName(record);
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30000);
    } catch {
      setSaveError(true);
    } finally {
      setSaving(false);
    }
  }
  return <dialog className="gpio-reader" ref={ref} aria-label={record.name+' pin sheet'} onCancel={e=>{e.preventDefault();e.stopPropagation();dismiss();}}>
    <header>
      <div><small>{record.brand} · {record.revision || 'Check revision'}</small><h2>{record.name}</h2></div>
      <button type="button" className="icon-button" aria-label="Close pin sheet" onClick={dismiss}><X size={20}/></button>
    </header>
    <div className="gpio-controls">
      <input type="search" aria-label="Filter pin sheet" placeholder="Pin, color or function" value={query} onChange={e=>setQuery(e.target.value)}/>
      <button className="icon-button" type="button" aria-label="Smaller pin text" disabled={size<=1} onClick={()=>setSize(size-0.25)}><Minus size={17}/></button>
      <button className="icon-button" type="button" aria-label="Larger pin text" disabled={size>=2} onClick={()=>setSize(size+0.25)}><Plus size={17}/></button>
    </div>
    <div className="gpio-body" style={{'--pin-scale':size}} key={query} tabIndex={0}>
      {loading && <p role="status">Opening pin labels…</p>}
      {missing && <p role="alert">Some pin labels are unavailable. Check the source drawing for the missing connections.</p>}
      {all.length>0 && <p role="status">{rows} {rows===1?'entry':'entries'} · Match the hardware revision and check signal voltage before wiring.</p>}
      {!loading && all.length>0 && <div className="gpio-export">
        <button className="sheet-trigger" type="button" disabled={saving} onClick={saveSheet}><Download size={16}/>{saving?'Preparing…':'Save pin sheet'}</button>
        <span>Printable HTML · Includes all available labels, even when filtered.</span>
      </div>}
      {saveError && <p role="alert">Could not save this sheet. Try again or open the source drawing.</p>}
      {!visible.length && !loading && all.length>0 && <p>No matching pin. <button type="button" className="text-link" onClick={()=>setQuery('')}>Clear filter</button></p>}
      {visible.map((g,i)=><section key={i}>
        <h3>{g.name}</h3><p>{g.scope} {g.orientation}</p>
        <div className="gpio-source">
          {g.file && openFile && <button type="button" className="text-link" onClick={()=>{dismiss();openFile(g.file);}}>View source drawing</button>}
          {g.source?.url && <SourceLink url={g.source.url}>{g.source.locator || 'Source'}</SourceLink>}
          <span>{g.review}</span>
        </div>
        <ol>{g.pins.map((pin,j)=><li key={j}>
          <span className="gpio-position">{pin.position}</span><code data-tone={pinTone(pin.label)}>{pin.label}</code>
          <div>{pin.purpose || 'See source drawing'}{pin.notes && <small>{pin.notes}</small>}</div>
        </li>)}</ol>
      </section>)}
    </div>
  </dialog>;
}
