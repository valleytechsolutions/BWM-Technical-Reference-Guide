import React,{Suspense,useEffect,useRef,useState} from 'react';
import hosts from '../electron/diagram-hosts.json';
import {canRequest,localDiagram,requestDiagram,verifyDiagram} from './diagram-files.mjs';
import ReferenceImage from './ReferenceImage.jsx';
import useReferenceNavigation,{clampZoom} from './useReferenceNavigation.js';
import './diagram-reader.css';

const PdfViewer=React.lazy(()=>import('./PdfViewer.jsx'));

function Sheet({diagram:d,blob}){
 const stage=useRef(null);
 const [zoom,setZoom]=useState(1),[src,setSrc]=useState(null),[failed,setFailed]=useState(false);
 const pdf=blob.type==='application/pdf';
 useReferenceNavigation(stage,zoom,setZoom,{enabled:!pdf,resetKey:d.sha256});
 useEffect(()=>{
  if(pdf)return;
  const url=URL.createObjectURL(blob);
  setSrc(url);
  return()=>URL.revokeObjectURL(url);
 },[blob,pdf]);
 return <>
  <div className="diagram-actions">
   <button className="secondary-button" aria-label="Zoom diagram out" onClick={()=>setZoom(v=>clampZoom(v-.25))}>−</button>
   <button className="secondary-button" onClick={()=>setZoom(1)}>Fit · {Math.round(100*zoom)}%</button>
   <button className="secondary-button" aria-label="Zoom diagram in" onClick={()=>setZoom(v=>clampZoom(v+.25))}>+</button>
  </div>
  {pdf?<Suspense fallback={<p>Opening PDF…</p>}><PdfViewer label={d.label} verifiedFile={blob}
   url={d.sha256} zoom={zoom} setZoom={setZoom} initialPage={d.pdfPage||Number(new URL(d.url).hash.match(/^#page=(\d+)$/)?.[1])||1}/></Suspense>:
   <div ref={stage} className="diagram-canvas">{failed?<p>Image could not be decoded.</p>:src&&
    <ReferenceImage src={src} alt={d.label} rotation={0} zoom={zoom} onError={()=>setFailed(true)}/>}</div>}
 </>;
}

function Reader({diagram:d,close,SourceLink}){
 const ref=useRef(null),picker=useRef(null),pending=useRef(null);
 const [blob,setBlob]=useState(null),[saved,setSaved]=useState(false);
 const [busy,setBusy]=useState(true),[error,setError]=useState('');
 const remote=canRequest(d,hosts);
 const load=async(file)=>{
  pending.current?.abort();
  const job=new AbortController();
  pending.current=job;
  setBusy(true);setError('');
  const timer=setTimeout(()=>job.abort(),30000);
  try{
   const copy=file||await localDiagram(d.sha256).catch(()=>null);
   if(job.signal.aborted)return;
   if(!file&&copy)setSaved(true);
   if(!copy&&!remote)return;
   const verified=copy?await verifyDiagram(copy,d.sha256):await requestDiagram(d,hosts,job.signal);
   if(!job.signal.aborted)setBlob(verified);
  }catch(err){
   if(pending.current===job)setError(err instanceof TypeError||job.signal.aborted?
    'This host did not allow a direct preview. Choose a permitted copy of the original file below.':err.message);
  }finally{
   clearTimeout(timer);
   if(pending.current===job)setBusy(false);
  }
 };
 useEffect(()=>{
  const dialog=ref.current;
  dialog.showModal();
  load();
  return()=>{pending.current?.abort();pending.current=null;dialog.close();};
 },[]);
 async function toggle(){
  setBusy(true);
  try{
   await localDiagram(d.sha256,saved?'delete':'put',blob);
   setSaved(!saved);setError('');
  }catch{setError('Storage unavailable. Check space and local storage permissions.');}
  finally{setBusy(false);}
 }
 return <dialog ref={ref} className="diagram-reader" aria-label="Diagram viewer"
  onCancel={e=>{e.preventDefault();e.stopPropagation();close();}} onClick={e=>e.stopPropagation()}>
  <div className="diagram-actions"><strong>{d.label}</strong>
   <button type="button" className="secondary-button" onClick={close}>Close diagram</button></div>
  {busy&&<p role="status">Checking file…</p>}
  {error&&<p role="alert">{error}</p>}
  {blob?<Sheet diagram={d} blob={blob}/>:!busy&&<div>
   <p>Use the original file from <SourceLink url={d.url}>{new URL(d.url).hostname}</SourceLink>. The file stays on your device. The guide checks its SHA-256 before displaying it.</p>
   <input ref={picker} type="file" hidden accept=".png,.jpg,.jpeg,.webp,.svg,.pdf" onChange={e=>{const f=e.target.files[0];e.target.value='';if(f)load(f);}}/>
   <button className="secondary-button" onClick={()=>picker.current.click()}>Choose original file</button>
   {remote&&<button className="text-link" onClick={()=>load()}>Retry online</button>}
  </div>}
  <div className="diagram-actions">
   <small>{blob?'Matches reviewed file · ':''}{saved?'Saved on this device · ':''}{d.creator||new URL(d.url).hostname}</small>
   {(saved||blob)&&<button disabled={busy} className="secondary-button" onClick={toggle}>{saved?'Remove local copy':'Keep a personal copy offline'}</button>}
  </div>
  <small>{d.revision} · Check permitted use before saving. Browser data can be cleared.</small>
 </dialog>;
}

export default function DiagramReader({diagram,SourceLink}){
 const [open,setOpen]=useState(false);
 if(!/^[a-f0-9]{64}$/.test(diagram.sha256))return null;
 return <div className="diagram-open">
  <button type="button" className="secondary-button" onClick={()=>setOpen(true)}>View in guide</button>
  <small>{canRequest(diagram,hosts)?'Uses your copy first, then contacts '+new URL(diagram.url).hostname:'Choose a local copy'}</small>
  {open&&<Reader diagram={diagram} SourceLink={SourceLink} close={()=>setOpen(false)}/>}
 </div>;
}
