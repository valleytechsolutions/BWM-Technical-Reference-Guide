export const coverageLabels={'pinout-source':'Pinout source','linked-pinout':'Online pinout','linked-reference':'Online GPIO reference','functions-only':'Pin functions · map needed','reference-only':'Pinout needed','missing':'Documentation needed'};
// Share the catalog's repeated warnings across listings. Preserve the exact
// source text and any listing-specific caveat when reconstructing a record.
const needsMap='A physical pinout and per-pin purpose reference are still needed. Photos and other supporting documents do not establish pin order.';
export const coverageScopes=Object.freeze({
  'pinout-source':'Source pinout available; check its connector scope and revision. All-pin completeness has not been independently approved.',
  'reference-only':needsMap,
  missing:needsMap,
  'linked-pinout':'Manufacturer-hosted physical diagram available online.',
  'functions-only':'Pin functions documented; use the matching source image to locate the connector. Physical order is not established by a function table.',
  'linked-reference':'Manufacturer-hosted peripheral signal reference available online. Physical connector order still needs a source.',
});
export function pinCoverage(record){
  const data=record.pinoutCoverage;
  if(!data)return {status:record.assets?.some(a=>a.type==='pinout image')?'pinout-source':'reference-only',scope:'Check source coverage and exact board revision.',physicalCount:record.assets?.filter(a=>a.type==='pinout image').length||0,purposeRows:0};
  if(data.scope!==undefined||!Object.hasOwn(coverageScopes,data.status))return data;
  return {...data,scope:coverageScopes[data.status]};
}
// A cable legend describes a connection, not the layout of the device.
// Recognize older offline copies that still classified these sheets as pinouts.
export function connectorOnly(a) {
  return a.editorial===true && (a.type==='connector reference' ||
    /\bcable (?:view|pinout)\b|\bHY2\.0-4P pinout$/i.test(a.label));
}
export function pinPriority(a) {
  if(connectorOnly(a)) return 9;
  if(a.type==='pinout image' && a.editorial && a.label==='CardputerZero · GPIO · EXT 14-pin socket and JP3') return -1;
  if(a.type==='pinout image') return a.editorial ? 1 : 0;
  if(/physical board pinout|prettypin/i.test(a.label)) return 2;
  if(/photo|board labeling image|GPIO reference image/i.test(a.type)) return 3;
  if(a.type==='pin function reference') return 4;
  if(a.extension==='pdf') return /manufacturer hardware guide/i.test(a.label) ? 6 : 7;
  return 5;
}
export function orderedAssets(assets){return [...assets].sort((a,b)=>pinPriority(a)-pinPriority(b));}
