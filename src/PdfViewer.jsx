import React,{useEffect,useRef,useState} from 'react';
import {getDocument,GlobalWorkerOptions} from 'pdfjs-dist';
import {appAsset} from './runtime.mjs';
import {pdfGeometry} from './pdf-geometry.mjs';
import useReferenceNavigation from './useReferenceNavigation.js';
import workerURL from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
GlobalWorkerOptions.workerSrc=workerURL;

export default function PdfViewer({url,verifiedFile,label,zoom=1,setZoom,rotation=0,initialPage=1}){
 const scroll=useRef(null),canvasHost=useRef(null);
 const [doc,setDoc]=useState(null),[pageNumber,setPageNumber]=useState(1),[pageInput,setPageInput]=useState('1');
 const [width,setWidth]=useState(0),[error,setError]=useState(''),[rendered,setRendered]=useState(false),[attempt,setAttempt]=useState(0);
 const [page,setPage]=useState(null);
 const natural=page?.getViewport({scale:1,rotation:((page.rotate+rotation)%360+360)%360});
 const geometry=natural&&width?pdfGeometry(natural.width,natural.height,width,zoom,window.devicePixelRatio||1):null;
 useReferenceNavigation(scroll,zoom,setZoom,{resetKey:url+':'+pageNumber});
 useEffect(()=>{
  const node=scroll.current;
  const resize=()=>setWidth(Math.max(1,node.clientWidth-24));
  resize();const observer=new ResizeObserver(resize);observer.observe(node);
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{
  let stopped=false,task;const abort=new AbortController();
  setDoc(null);setPage(null);setError('');setRendered(false);setPageNumber(1);canvasHost.current.replaceChildren();
  (async()=>{
   try{
    const r=verifiedFile||await fetch(url,{signal:abort.signal});if(!verifiedFile&&!r.ok)throw new Error('PDF file could not be opened.');
    const data=new Uint8Array(await r.arrayBuffer());if(stopped)return;
    task=getDocument({data,cMapUrl:appAsset('pdf/cmaps/'),cMapPacked:true,standardFontDataUrl:appAsset('pdf/standard_fonts/'),wasmUrl:appAsset('pdf/wasm/'),isEvalSupported:false});
    const next=await task.promise;
    if(!stopped){
     const validPage=Number.isInteger(initialPage)&&initialPage>=1&&initialPage<=next.numPages;
     setPageNumber(validPage?initialPage:1);
     setDoc(next);
    }
   }catch(e){if(!stopped)setError(e.message||'Document unavailable.');}
  })();
  return()=>{stopped=true;abort.abort();task?.destroy().catch(()=>{});};
 },[url,attempt,initialPage,verifiedFile]);
 useEffect(()=>{setPageInput(String(pageNumber));scroll.current.scrollTo(0,0);},[pageNumber,url]);
 useEffect(()=>{
  setPage(null);setRendered(false);canvasHost.current.replaceChildren();
  if(!doc)return;let stopped=false;
  doc.getPage(pageNumber).then(next=>{if(!stopped)setPage(next);}).catch(e=>{if(!stopped)setError(e.message||'Page unavailable.');});
  return()=>{stopped=true;};
 },[doc,pageNumber]);
 useEffect(()=>{
  if(!page||!width)return;let stopped=false,renderTask;setRendered(false);setError('');
  // Preserve and scale the last canvas while a gesture settles; never allocate per pointer move.
  const timer=setTimeout(async()=>{try{
   const angle=((page.rotate+rotation)%360+360)%360;
   const natural=page.getViewport({scale:1,rotation:angle});
   const geometry=pdfGeometry(natural.width,natural.height,width,zoom,window.devicePixelRatio||1);
   const viewport=page.getViewport({scale:geometry.scale,rotation:angle});
   // A cancelled render never shares its canvas with the next page.
   const node=document.createElement('canvas');node.width=geometry.pixelWidth;node.height=geometry.pixelHeight;
   node.style.width='100%';node.style.height='100%';
   node.setAttribute('role','img');node.setAttribute('aria-label',`${label}, page ${pageNumber}`);
   renderTask=page.render({canvasContext:node.getContext('2d'),viewport});await renderTask.promise;
   if(!stopped){node.dataset.rendered='true';canvasHost.current.replaceChildren(node);setRendered(true);}
  }catch(e){if(!stopped&&e.name!=='RenderingCancelledException')setError(e.message||'Page unavailable.');}},120);
  return()=>{stopped=true;clearTimeout(timer);renderTask?.cancel();};
 },[page,pageNumber,width,zoom,rotation,label]);
 function changePage(next){if(doc)setPageNumber(Math.max(1,Math.min(doc.numPages,next)));}
 // Handle local actions directly: the store iframe deliberately disallows form submission.
 function go(e){e.preventDefault();if(!e.currentTarget.form.reportValidity())return;if(/^\d+$/.test(pageInput))changePage(Number(pageInput));else setPageInput(String(pageNumber));}
 return <div className="pdf-viewer" onPointerDown={e=>e.stopPropagation()}>
  <div className="pdf-page-controls">
   <button className="secondary-button" disabled={!doc||pageNumber<=1} onClick={()=>changePage(pageNumber-1)}>Previous page</button>
   <form onSubmit={e=>e.preventDefault()}><label>Page <input aria-label="PDF page number" inputMode="numeric" type="number" min="1" max={doc?.numPages||1} value={pageInput} disabled={!doc} onChange={e=>setPageInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter')go(e);}}/></label><button className="secondary-button" disabled={!doc} type="button" onClick={go}>Go</button></form>
   <span role="status">{doc?`Page ${pageNumber} of ${doc.numPages}`:error?'Document unavailable':'Opening document…'}</span>
   <button className="secondary-button" disabled={!doc||pageNumber>=doc.numPages} onClick={()=>changePage(pageNumber+1)}>Next page</button>
  </div>
  {error&&<div className="pdf-error" role="alert"><p>The PDF preview could not load: {error}</p><button className="secondary-button" onClick={()=>setAttempt(n=>n+1)}>Retry PDF</button><p>You can also use Save original to open the document separately.</p></div>}
  <div ref={scroll} className="pdf-scroll" tabIndex={0} aria-label="PDF page; pinch or Ctrl+scroll to zoom, drag to pan" aria-busy={!rendered&&!error}>
   <div ref={canvasHost} data-zoom-content className="pdf-canvas-host" style={geometry?{width:geometry.cssWidth,height:geometry.cssHeight}:undefined}/>
   {!rendered&&!error&&<p className="pdf-loading">Rendering reference page…</p>}
  </div>
 </div>;
}
