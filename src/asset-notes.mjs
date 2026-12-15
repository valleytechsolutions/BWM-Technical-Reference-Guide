export const assetTextFields = Object.freeze(['rights', 'review', 'revision']);

// Expand the freshly parsed catalog once, before exposing any board to the UI.
export function restoreAssetNotes(catalog) {
  const notes = catalog.sharedAssetNotes;
  const text = catalog.sharedAssetText;
  function restore(asset, key, field, values, id) {
    if (!Object.hasOwn(asset, key)) return;
    const index = asset[key];
    if (!Array.isArray(values) || !Number.isInteger(index) || index < 0 || typeof values[index] !== 'string') {
      throw new Error('Missing source ' + (field === 'notes' ? 'note' : field) + ' for ' + id);
    }
    asset[field] = values[index];
    delete asset[key];
  }
  for (const group of [catalog.boards, catalog.makerParts]) {
    for (const record of group || []) {
      for (const asset of record.assets || []) {
        restore(asset, 'noteIndex', 'notes', notes, record.id);
        for (const field of assetTextFields) restore(asset, field + 'Index', field, text, record.id);
      }
    }
  }
  delete catalog.sharedAssetNotes;
  delete catalog.sharedAssetText;
  return catalog;
}
