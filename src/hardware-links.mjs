export const documentKinds={datasheet:'Datasheet','hardware-guide':'Hardware guide',schematic:'Schematic','connector-reference':'Connector reference','design-files':'Design files'};
export function availabilityLabel(availability){
 if(!availability)return '';
 const labels={'reachable':'Link responded; document identity is a separate check','not-found':'Link returned not found','access-limited':'Automated access was restricted','connection-error':'Link could not be reached during the check','deferred-host-errors':'Not checked: publisher site repeatedly timed out','server-error':'Publisher server reported an error','unexpected-content':'Expected PDF was not returned','content-needs-review':'Response needs manual review'};
 const text=labels[availability.status];return text?text+(availability.checked?' · '+String(availability.checked).slice(0,10):''):'';
}
export function safeSourceURL(url){try{const u=new URL(url);return ['https:','http:'].includes(u.protocol)&&!u.username&&!u.password;}catch{return false;}}
export function safeLibraryPath(file){return typeof file==='string'&&/^media\/[a-f0-9]{64}\.(pdf|png|jpg|jpeg|svg|webp)$/i.test(file);}

// Only newly reviewed diagram links carry the physicalPinout boolean.
export function onlineDiagrams(record) {
 return (record.documentation?.resources || []).filter(resource =>
  resource.kind === 'connector-reference' && typeof resource.physicalPinout === 'boolean' &&
  !resource.file && safeSourceURL(resource.url));
}
export function hasBoardReference(record) {
 return Boolean(record.assets?.length || onlineDiagrams(record).length);
}
export function hasOnlinePinout(record) {
 return onlineDiagrams(record).some(resource => resource.physicalPinout);
}

// Some earlier imports kept the original search placeholder after a diagram
// was reviewed. Derive only missing details, keeping specific revision warnings.
export function boardReferenceSummary(record) {
 const diagrams=onlineDiagrams(record);
 const maps=diagrams.filter(d=>d.physicalPinout);
 const revisions=[...new Set(diagrams.map(d=>d.revision?.trim()).filter(Boolean))];
 let {revision,coverage}=record;
 if((!revision || revision==='Not identified') && revisions.length){
  revision=revisions.length===1 ? revisions[0] : 'Match the revision on each diagram to your hardware.';
 }
 if(coverage==='Pinout search pending' || (maps.length && coverage==='Board labels only; pinout needed')){
  if(record.assets?.some(a=>a.type==='pinout image')) coverage='Open the saved pinout and check the connector orientation.';
  else if(maps.length) coverage=(maps.length===1 && maps[0].label ? maps[0].label+'. ' : 'Physical pinout available online. ')+'Use only the contacts shown. Check other connectors separately.';
  else if(diagrams.length) coverage='Supporting diagram available online. Physical pin order is still unconfirmed.';
 }
 return {revision,coverage};
}

export function diagramLocator({pdfPage, figure}) {
 const page = Number.isSafeInteger(pdfPage) && pdfPage > 0 ? 'PDF page ' + pdfPage : '';
 const caption = typeof figure === 'string' ? figure.trim() : '';
 return [page, caption].filter(Boolean).join(' · ');
}

// Resources are explicitly typed by the researcher. Neither a filename nor a
// chip datasheet is evidence that the exact board has a datasheet.
export function hardwareLinks(record){
 const d=record.documentation||{},seen=new Set();
 const website=d.website&&safeSourceURL(d.website.url)?[{...d.website,kind:'website',label:d.website.label||'Original manufacturer website'}]:[];
 const resources=(d.resources||[]).filter(s=>safeSourceURL(s.url)).map(s=>({...s,label:s.label||documentKinds[s.kind]||'Hardware document',file:safeLibraryPath(s.file)?s.file:undefined,kind:s.kind||'source'}));
 const specs=(record.specifications||[]).filter(s=>safeSourceURL(s.url)).map(s=>({...s,label:s.label||'Specifications & hardware guide',kind:'specification'}));
 const sources=(record.sources||[]).map(s=>typeof s==='string'?{url:s}:s).filter(s=>safeSourceURL(s?.url)).map(s=>({...s,label:'Hardware source documentation',kind:'source'}));
 // Keep model-specific references in the first visible group. A document
 // can also have an untyped source entry with the very same URL.
 const priority=s=>s.kind==='datasheet' && s.scope==='board' ? 0
   : s.kind==='hardware-guide' && s.scope==='board' ? 1
   : s.kind==='datasheet' ? 2 : 3;
 resources.sort((a,b)=>priority(a)-priority(b));
 // Keep a typed datasheet even when its HTML URL is also the original website.
 return [...website,...resources,...specs,...sources].filter(s=>{const key=s.url+'|'+(s.kind==='website'?'website':'document');if(seen.has(key))return false;seen.add(key);return true;});
}
export function documentationSummary(record){
 const links=hardwareLinks(record),resources=record.documentation?.resources||[];
 const boardDatasheet=resources.some(s=>s.kind==='datasheet'&&s.scope==='board'&&safeSourceURL(s.url));
 const visualCount=record.documentationCoverage?.visualCount??(record.assets||[]).filter(a=>a.type!=='chip-package reference'&&(a.thumb||['png','jpg','jpeg','webp','svg','gif'].includes(a.extension))).length;
 return {boardDatasheet,website:links.some(s=>s.kind==='website'),visualCount,hardwareGuide:resources.some(s=>s.kind==='hardware-guide'&&s.scope==='board'&&safeSourceURL(s.url))};
}

// Keep historical catalog provenance intact while opening its public mirror.
export function referenceSourceURL(url){
 if(typeof url!=='string')return url;
 return url.replace(/^https:\/\/raw\.githubusercontent\.com\/valleytechsolutions\/black-wire-pinouts\/([a-f0-9]{40})\/(library\/media\/[a-f0-9]{64}\.[a-z0-9]+)(?=$|[?#])/i,
  'https://git.churchofmalware.org/Valleytech/black-wire-pinouts/raw/commit/$1/$2');
}
