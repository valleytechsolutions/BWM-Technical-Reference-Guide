// The guide loads transcriptions on demand for the pin sheet and breadboard.
// Split them into pin-connectors.json (loaded on demand) and leave a small pinCount on each record so
// the catalog can still say which boards arrive with pins.
// Ingestion metadata, editorial counters and gap lists stay in library/catalog.json.
// The viewer keeps the source links, credits, scope, coverage status, review notes and hash.
import {generatedSearchText} from '../src/board-search-text.mjs';
import {coverageScopes} from '../src/pin-coverage.mjs';
import {assetTextFields} from '../src/asset-notes.mjs';
export const PIN_FILE = 'pin-connectors.json';

// The viewer shows only the source check date. Keep the audit timestamp
// in the full library and preserve the publisher's calendar date here.
function compactLink(link) {
  const checked = link?.availability?.checked;
  if (typeof checked !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(checked)) return link;
  return {...link, availability: {...link.availability, checked: checked.slice(0, 10)}};
}

export function splitCatalog(catalog) {
  const pins = {};
  // Thousands of source images share long, identical editorial notes. Store
  // each repeated note once. Unique revision and safety text stays inline.
  const noteCounts = new Map();
  const sharedAssetNotes = [];
  const noteIds = new Map();
  const textCounts = new Map();
  const sharedAssetText = [];
  const textIds = new Map();
  if (!catalog.sharedAssetNotes && !catalog.sharedAssetText) {
    for (const group of [catalog.boards, catalog.makerParts]) {
      if (!Array.isArray(group)) continue;
      for (const record of group) {
        for (const asset of record.assets || []) {
          const {notes} = asset;
          if (typeof notes === 'string' && notes.length >= 60) noteCounts.set(notes, (noteCounts.get(notes) || 0) + 1);
          for (const field of assetTextFields) {
            const value = asset[field];
            if (typeof value === 'string' && value.length >= 28) textCounts.set(value, (textCounts.get(value) || 0) + 1);
          }
        }
      }
    }
    for (const [note, count] of noteCounts) {
      if (count > 1) noteIds.set(note, sharedAssetNotes.push(note) - 1);
    }
    for (const [value, count] of textCounts) {
      if (count > 1) textIds.set(value, sharedAssetText.push(value) - 1);
    }
  }
  const strip = record => {
    const assets = Array.isArray(record.assets) ? record.assets.map(({provenance, collected, ...asset}) => {
      if (noteIds.has(asset.notes)) {
        asset.noteIndex = noteIds.get(asset.notes);
        delete asset.notes;
      }
      for (const field of assetTextFields) {
        if (!textIds.has(asset[field])) continue;
        asset[field + 'Index'] = textIds.get(asset[field]);
        delete asset[field];
      }
      return asset;
    }) : null;
    const lean = {...record};
    if (assets) lean.assets = assets;
    if (record.documentation) {
      const docs = {...record.documentation};
      if (docs.website) docs.website = compactLink(docs.website);
      if (Array.isArray(docs.resources)) docs.resources = docs.resources.map(compactLink);
      lean.documentation = docs;
    }
    if (record.pinoutCoverage) {
      const {missing, functionTableCount, functionSheetCount, completeDeviceApproved, ...coverage} = record.pinoutCoverage;
      if (coverage.scope === coverageScopes[coverage.status]) delete coverage.scope;
      lean.pinoutCoverage = coverage;
    }
    if (record.documentationCoverage) {
      const {missing, websiteStatus, hardwareGuides, schematics, componentDatasheets, ...coverage} = record.documentationCoverage;
      lean.documentationCoverage = coverage;
    }
    if (!record.pinConnectors) return lean;
    const {pinConnectors, ...rest} = lean;
    pins[record.id] = pinConnectors;
    return {...rest, pinCount: pinConnectors.connectors.reduce((n, c) => n + c.pins.length, 0)};
  };
  const stripBoard = board => {
    const lean = strip(board);
    // Keep the editorial status in the source catalog. The app uses the
    // actual specification links, revision, and coverage fields.
    delete lean.specificationStatus;
    if (lean.searchText && lean.searchText === generatedSearchText(lean)) {
      delete lean.searchText;
      lean.deriveSearchText = true;
    }
    return lean;
  };
  return {catalog: {
    ...catalog,
    ...(sharedAssetNotes.length ? {sharedAssetNotes} : {}),
    ...(sharedAssetText.length ? {sharedAssetText} : {}),
    ...(Array.isArray(catalog.boards) ? {boards: catalog.boards.map(stripBoard)} : {}),
    ...(Array.isArray(catalog.makerParts) ? {makerParts: catalog.makerParts.map(strip)} : {})
  }, pins};
}
