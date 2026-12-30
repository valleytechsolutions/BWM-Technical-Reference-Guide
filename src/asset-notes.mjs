export const assetTextFields = Object.freeze(['rights', 'review', 'revision']);

// The splitter and readers must agree on the dictionary fields. Keep identity,
// search, file names, hashes, evidence and connector positions directly readable.
export function visitReferenceText(record, visit) {
  function link(item) {
    if (!item || typeof item !== 'object') return;
    for (const field of ['url', 'label', 'title', 'locator', 'review', 'revision',
      'rights', 'rightsSource', 'description', 'sourcePage', 'originalUrl']) visit(item, field);
  }
  // Repeated board-level revisions share the link dictionary.
  visit(record, 'revision');
  visit(record, 'notes');
  visit(record, 'sources');
  for (const source of record.sources || []) link(source);
  for (const spec of record.specifications || []) link(spec);
  for (const asset of record.assets || []) {
    visit(asset, 'license');
    visit(asset, 'creator');
    visit(asset, 'url');
    visit(asset, 'sources');
  }
  if (record.documentation) {
    visit(record.documentation, 'note');
    link(record.documentation.website);
    for (const resource of record.documentation.resources || []) link(resource);
  }
  for (const table of record.pinReferences || []) {
    for (const field of ['scope', 'orientation', 'review']) visit(table, field);
    link(table.source);
    for (const pin of table.pins || []) {
      visit(pin, 'notes');
      visit(pin, 'purpose');
    }
  }
}

// A page-specific or custom thumbnail must never be inferred from this path.
export function standardThumbnail(hash, maker) {
  if (typeof hash !== 'string' || !/^[a-f0-9]{64}$/.test(hash)) return null;
  return (maker ? 'maker-thumbs/' : 'thumbs/') + hash + '.webp';
}

// Expand the freshly parsed catalog once, before exposing any board to the UI.
export function restoreAssetNotes(catalog) {
  function restoreLink(link) {
    if (!link || Object.hasOwn(link, 'availability')) return;
    // The editorial review and HTTP check sometimes share the same date.
    if (Object.hasOwn(link, 'checkedOkOn') && !Object.hasOwn(link, 'checked') &&
        !Object.hasOwn(link, 'reachableOn')) {
      link.reachableOn = link.checked = link.checkedOkOn;
      delete link.checkedOkOn;
    }
    if (!Object.hasOwn(link, 'reachableOn')) return;
    if (typeof link.reachableOn !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(link.reachableOn)) {
      throw new Error('Invalid link check date');
    }
    link.availability = {status: 'reachable', checked: link.reachableOn, http: 200};
    delete link.reachableOn;
  }
  const notes = catalog.sharedAssetNotes;
  const text = catalog.sharedAssetText;
  const references = catalog.sharedReferenceText;
  function lookup(values, index, field, id) {
    if (!Array.isArray(values) || !Number.isInteger(index) || index < 0 || typeof values[index] !== 'string') {
      throw new Error('Missing source ' + (field === 'notes' ? 'note' : field) + ' for ' + id);
    }
    return values[index];
  }
  function restore(asset, key, field, values, id) {
    if (!Object.hasOwn(asset, key)) return;
    asset[field] = lookup(values, asset[key], field, id);
    delete asset[key];
  }
  for (const group of [catalog.boards, catalog.makerParts]) {
    for (const record of group || []) {
      restoreLink(record.documentation?.website);
      for (const resource of record.documentation?.resources || []) restoreLink(resource);
      for (const table of record.pinReferences || []) {
        if (!Array.isArray(table.pins)) continue;
        table.pins = table.pins.map(pin => {
          if (!Array.isArray(pin)) return pin;
          const [position, label, purpose] = pin;
          if (pin.length !== 3 || typeof position !== 'string' || typeof label !== 'string') {
            throw new Error('Invalid pin row for ' + record.id);
          }
          return {position, label, purpose: typeof purpose === 'string'
            ? purpose : lookup(references, purpose, 'purpose', record.id)};
        });
      }
      visitReferenceText(record, (item, field) => {
        const key = field + 'Index';
        if (!Object.hasOwn(item, key)) return;
        const value = item[key];
        if ((field === 'sources' || field === 'notes') && Array.isArray(value)) {
          item[field] = value.map(v => typeof v === 'string' ? v : lookup(references, v, field, record.id));
          delete item[key];
        } else {
          restore(item, key, field, references, record.id);
        }
      });
      for (const asset of record.assets || []) {
        restore(asset, 'noteIndex', 'notes', notes, record.id);
        for (const field of assetTextFields) restore(asset, field + 'Index', field, text, record.id);
        if (catalog.originalDirectories && Array.isArray(asset.originals)) {
          asset.originals = asset.originals.map(entry => {
            if (typeof entry === 'string') return entry;
            if (!Array.isArray(entry) || entry.length !== 2 || typeof entry[1] !== 'string') {
              throw new Error('Invalid original reference path for ' + record.id);
            }
            return lookup(catalog.originalDirectories, entry[0], 'originals', record.id) + entry[1];
          });
        }
        if (asset.deriveThumb) {
          const thumb = standardThumbnail(asset.hash, group === catalog.makerParts);
          if (!thumb) throw new Error('Invalid thumbnail hash for ' + record.id);
          asset.thumb = thumb;
          delete asset.deriveThumb;
        }
      }
      if (Object.hasOwn(record, 'previewIndex')) {
        const index = record.previewIndex;
        const thumb = record.assets?.[index]?.thumb;
        if (!Number.isInteger(index) || index < 0 || typeof thumb !== 'string' || !thumb) {
          throw new Error('Missing preview for ' + record.id);
        }
        record.preview = thumb;
        delete record.previewIndex;
      }
    }
  }
  delete catalog.originalDirectories;
  delete catalog.sharedAssetNotes;
  delete catalog.sharedAssetText;
  delete catalog.sharedReferenceText;
  return catalog;
}
