import {appAsset} from './runtime.mjs';

// Transcribed pin lists ship separately from catalog.json so the guide's first load stays small.
// Shared by the pin sheet and breadboard. Allow another attempt after a failed request.
let request;
export function loadPinConnectors() {
  request ||= fetch(appAsset('pin-connectors.json')).then(r => { if (!r.ok) throw Error('Missing pin data'); return r.json(); }).catch(() => { request=undefined; return {}; });
  return request;
}
export function withPinConnectors(record, pins) {
  return record && !record.pinConnectors && pins?.[record.id] ? {...record, pinConnectors: pins[record.id]} : record;
}
