// The guide loads transcriptions on demand for the pin sheet and breadboard.
// Split them into pin-connectors.json (loaded on demand) and leave a small pinCount on each record so
// the catalog can still say which boards arrive with pins.
// Ingestion metadata, editorial counters and gap lists stay in library/catalog.json.
// The viewer keeps the source links, credits, scope, coverage status, review notes and hash.
import {generatedSearchText} from '../src/board-search-text.mjs';
import {coverageScopes} from '../src/pin-coverage.mjs';
import {assetTextFields, standardThumbnail, visitReferenceText} from '../src/asset-notes.mjs';
export const PIN_FILE = 'pin-connectors.json';

// The viewer shows only the source check date. Keep the audit timestamp
// in the full library and preserve the publisher's calendar date here.
function compactLink(link) {
  const checked = link?.availability?.checked;
  if (typeof checked !== 'string') return link;
  const timestamp = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.test(checked);
  const date = timestamp ? checked.slice(0, 10) : checked;
  // Almost every link carries the same three fields. Shorten only the
  // exact HTTP 200 case so redirects, errors and extra evidence survive.
  const {availability, ...rest} = link;
  if (availability.status === 'reachable' && availability.http === 200 &&
      Object.keys(availability).length === 3 && /^\d{4}-\d{2}-\d{2}$/.test(date) &&
      !Object.hasOwn(link, 'reachableOn')) {
    if (link.checked === date && !Object.hasOwn(link, 'checkedOkOn')) {
      const {checked: checkedOkOn, ...other} = rest;
      return {...other, checkedOkOn};
    }
    return {...rest, reachableOn: date};
  }
  return timestamp ? {...link, availability: {...availability, checked: date}} : link;
}

// Store only exact repetitions long enough to offset the dictionary entry
// and its indexes. Preserve the two existing asset dictionaries on disk.
function textDictionary(minimumLength, frequentLength = minimumLength) {
  const counts = new Map();
  const count = value => {
    if (typeof value === 'string' && value.length >= frequentLength) {
      counts.set(value, (counts.get(value) || 0) + 1);
    }
  };
  function indexes() {
    const ids = new Map();
    for (const [value, n] of counts) {
      // A shorter string can also pay for its dictionary slot if it recurs
      // often. Keep short, infrequent strings directly on the record.
      if (n >= 8 || (n > 1 && value.length >= minimumLength)) ids.set(value, ids.size);
    }
    return ids;
  }
  return {count, indexes};
}

function stringList(field, value) {
  return (field === 'sources' || field === 'notes') &&
    Array.isArray(value) && value.every(v => typeof v === 'string');
}

export function splitCatalog(catalog) {
  const pins = {};
  const notes = textDictionary(60);
  const text = textDictionary(28, 13);
  const references = textDictionary(20, 13);
  for (const group of [catalog.boards, catalog.makerParts]) {
    if (!Array.isArray(group)) continue;
    for (const record of group) {
      if (!catalog.sharedReferenceText) {
        visitReferenceText(record, (item, field) => {
          const value = item[field];
          if (stringList(field, value)) value.forEach(references.count);
          else references.count(value);
        });
      }
      if (catalog.sharedAssetNotes || catalog.sharedAssetText) continue;
      for (const asset of record.assets || []) {
        notes.count(asset.notes);
        for (const field of assetTextFields) text.count(asset[field]);
      }
    }
  }
  const noteIds = notes.indexes();
  const textIds = text.indexes();
  const referenceIds = references.indexes();
  const strip = (record, maker = false) => {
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
      if (asset.thumb && asset.thumb === standardThumbnail(asset.hash, maker)) {
        asset.deriveThumb = true;
        delete asset.thumb;
      }
      return asset;
    }) : null;
    const lean = {...record};
    if (assets) lean.assets = assets;
    if (assets && record.preview) {
      const index = record.assets.findIndex(a => a.thumb === record.preview);
      if (index >= 0) {
        lean.previewIndex = index;
        delete lean.preview;
      }
    }
    if (record.documentation) {
      const docs = {...record.documentation};
      if (docs.website) docs.website = compactLink(docs.website);
      if (Array.isArray(docs.resources)) docs.resources = docs.resources.map(compactLink);
      lean.documentation = docs;
    }
    if (referenceIds.size) {
      // The input can contain shared link or pin objects. Keep all changes on
      // the served copy, including when an entire list of strings is indexed.
      for (const field of ['sources', 'documentation', 'specifications', 'pinReferences']) {
        if (lean[field]) lean[field] = structuredClone(lean[field]);
      }
      visitReferenceText(lean, (item, field) => {
        const value = item[field];
        if (referenceIds.has(value)) {
          item[field + 'Index'] = referenceIds.get(value);
        } else if (stringList(field, value) && value.some(v => referenceIds.has(v))) {
          item[field + 'Index'] = value.map(v => referenceIds.get(v) ?? v);
        } else return;
        delete item[field];
      });
    }
    // The transport can omit repeated keys on plain rows. Keep enriched rows
    // as objects so no per-pin evidence, warnings or extra fields are lost.
    if (Array.isArray(lean.pinReferences)) {
      lean.pinReferences = lean.pinReferences.map(table => !Array.isArray(table.pins) ? table : {
        ...table,
        pins: table.pins.map(pin => {
          if (typeof pin.position !== 'string' || typeof pin.label !== 'string' ||
              Object.keys(pin).length !== 3) return pin;
          if (typeof pin.purpose === 'string') return [pin.position, pin.label, pin.purpose];
          if (Number.isSafeInteger(pin.purposeIndex) && pin.purposeIndex >= 0) {
            return [pin.position, pin.label, pin.purposeIndex];
          }
          return pin;
        })
      });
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
  // Resolve the search-text decision with full paths first. Compress only the
  // transport copy and keep the filename and the exact original separators.
  const boards = catalog.boards?.map(stripBoard);
  const makerParts = catalog.makerParts?.map(record => strip(record, true));
  const directories = textDictionary(28);
  const prefix = path => typeof path === 'string' && path.match(/^[^/]+\/[^/]+\//)?.[0];
  if (!catalog.originalDirectories) {
    const assets = [...(boards || []), ...(makerParts || [])].flatMap(record => record.assets || []);
    for (const asset of assets) {
      if (Array.isArray(asset.originals)) asset.originals.forEach(path => directories.count(prefix(path)));
    }
    const indexes = directories.indexes();
    for (const asset of assets) {
      if (!Array.isArray(asset.originals)) continue;
      asset.originals = asset.originals.map(path => {
        const dir = prefix(path);
        return indexes.has(dir) ? [indexes.get(dir), path.slice(dir.length)] : path;
      });
    }
  }
  const originalDirectories = [...directories.indexes().keys()];
  return {catalog: {
    ...catalog,
    ...(noteIds.size ? {sharedAssetNotes: [...noteIds.keys()]} : {}),
    ...(textIds.size ? {sharedAssetText: [...textIds.keys()]} : {}),
    ...(referenceIds.size ? {sharedReferenceText: [...referenceIds.keys()]} : {}),
    ...(originalDirectories.length ? {originalDirectories} : {}),
    ...(boards ? {boards} : {}),
    ...(makerParts ? {makerParts} : {})
  }, pins};
}
