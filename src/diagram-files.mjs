import {onlineDiagrams} from './hardware-links.mjs';

const digestPattern=/^[a-f0-9]{64}$/;
const limit=64*1024*1024;

// An original referenced by another model can already be present in the
// installed library. Use only the exact bytes and the requesting model's labels.
export function matchBundledDiagrams(catalog){
 const models=[...(catalog.boards||[]),...(catalog.makerParts||[])];
 const files=new Map();
 for(const record of models)for(const asset of record.assets||[]){
  if(digestPattern.test(asset.hash)&&/^(?:maker-)?media\/[a-f0-9]{64}\.(png|jpe?g|webp|pdf|svg)$/i.test(asset.file)&&
    asset.file.split('/').pop().split('.')[0]===asset.hash&&!asset.previewError)files.set(asset.hash,asset);
 }
 for(const record of models)for(const d of onlineDiagrams(record)){
  const file=files.get(d.sha256);
  if(!d.physicalPinout||!file||(file.extension==='pdf'&&file.pdfPage!==d.pdfPage))continue;
  const assets=record.assets||=[];
  const existing=assets.find(a=>a.hash===d.sha256&&a.pdfPage===d.pdfPage);
  const sheet={id:existing?.id||'matched-'+d.sha256,file:file.file,hash:d.sha256,bytes:file.bytes,
   thumb:file.thumb,extension:file.extension,width:file.width,height:file.height,pdfPage:d.pdfPage,
   type:'pinout image',partial:true,label:d.label,creator:d.creator,rights:d.rights,url:d.url,
   revision:d.revision,notes:d.description,review:d.review,sources:[d.sourcePage,d.rightsSource].filter(Boolean)};
  if(existing)Object.assign(existing,sheet);
  else assets.push(sheet);
  d.file=sheet.file;
  record.pinouts=assets.filter(a=>a.type==='pinout image').length;
  if(record.pinoutCoverage){
   const c=record.pinoutCoverage;
   if(c.status==='linked-pinout'){
    c.status='pinout-source';
    c.scope='Matching diagram in the library. Check connector scope and revision before use.';
    if(c.missing)c.missing=c.missing.filter(item=>item!=='Offline physical pinout');
   }
   c.physicalCount=record.pinouts;
   c.linkedPhysicalCount=onlineDiagrams(record).filter(item=>item.physicalPinout).length;
  }
  record.preview||=sheet.thumb;
 }
 return catalog;
}

export function canRequest(d,hosts){
 try{
  const u=new URL(d.url);
  return digestPattern.test(d.sha256)&&u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&hosts.includes(u.hostname);
 }catch{return false;}
}

export async function verifyDiagram(file,sha256){
 if(!digestPattern.test(sha256)||!file.size||file.size>limit)throw Error('Choose the original file, up to 64 MiB.');
 const data=await file.arrayBuffer();
 const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data));
 if([...digest].map(v=>v.toString(16).padStart(2,'0')).join('')!==sha256)
  throw Error('The file differs from the reviewed diagram. Check the model and revision before wiring.');
 const start=String.fromCharCode(...new Uint8Array(data,0,Math.min(data.byteLength,1024)));
 const mime=start.startsWith('%PDF-')?'application/pdf':start.startsWith('\x89PNG\r\n\x1a\n')?'image/png':
  start.startsWith('\xff\xd8\xff')?'image/jpeg':/^RIFF....WEBP/s.test(start)?'image/webp':
  /^\s*(?:<\?xml[^>]*>\s*)?(?:<!--[\s\S]*?-->\s*)*(?:<!DOCTYPE[^>]*>\s*)?<svg[\s>]/i.test(new TextDecoder().decode(data.slice(0,8192)))?'image/svg+xml':null;
 if(!mime)throw Error('This file format cannot be displayed safely in the guide.');
 return new Blob([data],{type:mime});
}

// Keep remote data out of documents, frames and scripts. No cross-site
// credentials, redirect following, uploads, tracking referrers or auto-fetch.
export async function requestDiagram(d,hosts,signal){
 if(!canRequest(d,hosts))throw Error('Choose a local copy of the original.');
 const r=await fetch(d.url,{signal,credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',cache:'no-store'});
 if(!r.ok||!r.body)throw Error('Source unavailable. You can choose a local copy instead.');
 const reader=r.body.getReader(),chunks=[];
 let bytes=0;
 try{
  for(;;){
   const {done,value}=await reader.read();
   if(done)break;
   bytes+=value.byteLength;
   if(bytes>limit){await reader.cancel();throw Error('This diagram exceeds the 64 MiB preview limit.');}
   chunks.push(value);
  }
 }finally{reader.releaseLock();}
 return verifyDiagram(new Blob(chunks),d.sha256);
}

// User-selected copies remain origin-local and separate from the public manifest.
export async function localDiagram(hash,action='get',file){
 if(!digestPattern.test(hash))throw Error('Missing diagram identity.');
 const db=await new Promise((resolve,reject)=>{
  const open=indexedDB.open('black-wire-private-diagrams',1);
  open.onupgradeneeded=()=>open.result.createObjectStore('copies');
  open.onsuccess=()=>resolve(open.result);
  open.onerror=()=>reject(open.error);
 });
 try{
  return await new Promise((resolve,reject)=>{
   const tx=db.transaction('copies',action==='get'?'readonly':'readwrite');
   const store=tx.objectStore('copies');
   const request=action==='get'?store.get(hash):action==='put'?store.put(file,hash):store.delete(hash);
   tx.oncomplete=()=>resolve(request.result);
   tx.onabort=()=>reject(tx.error);
  });
 }finally{db.close();}
}
