// Expand the freshly parsed catalog once, before exposing any board to the UI.
export function restoreAssetNotes(catalog) {
  const notes = catalog.sharedAssetNotes;
  if (!notes) return catalog;
  for (const group of [catalog.boards, catalog.makerParts]) {
    for (const record of group || []) {
      for (const asset of record.assets || []) {
        if (!Object.hasOwn(asset, 'noteIndex')) continue;
        const index = asset.noteIndex;
        if (!Number.isInteger(index) || typeof notes[index] !== 'string') {
          throw new Error('Missing source note for ' + record.id);
        }
        asset.notes = notes[index];
        delete asset.noteIndex;
      }
    }
  }
  delete catalog.sharedAssetNotes;
  return catalog;
}
