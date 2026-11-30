// The guide's first load fetches catalog.json; transcribed pin lists are only needed by the breadboard.
// Split them into pin-connectors.json (loaded on demand) and leave a small pinCount on each record so
// the catalog can still say which boards arrive with pins.
// Ingestion provenance and the editor's per-record gap lists stay in library/catalog.json.
// The viewer keeps the source links, credits, scope, coverage status, review notes and hash.
export const PIN_FILE = 'pin-connectors.json';
export function splitCatalog(catalog) {
  const pins = {};
  const strip = record => {
    const assets = Array.isArray(record.assets) ? record.assets.map(({provenance, ...asset}) => asset) : null;
    const lean = {...record};
    if (assets) lean.assets = assets;
    for (const key of ['pinoutCoverage', 'documentationCoverage']) {
      if (Array.isArray(record[key]?.missing)) {
        const {missing, ...coverage} = record[key];
        lean[key] = coverage;
      }
    }
    if (!record.pinConnectors) return lean;
    const {pinConnectors, ...rest} = lean;
    pins[record.id] = pinConnectors;
    return {...rest, pinCount: pinConnectors.connectors.reduce((n, c) => n + c.pins.length, 0)};
  };
  return {catalog: {...catalog, ...(Array.isArray(catalog.boards) ? {boards: catalog.boards.map(strip)} : {}), ...(Array.isArray(catalog.makerParts) ? {makerParts: catalog.makerParts.map(strip)} : {})}, pins};
}
