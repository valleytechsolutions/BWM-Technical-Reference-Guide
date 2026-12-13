// Limit concurrent reads of large originals. Keep index entries in manifest
// order even when a thumbnail finishes before a PDF.
export async function mapLibraryFiles(names, map) {
  const results = new Array(names.length);
  const queue = names.entries();
  let failure;
  async function worker() {
    for (const [index, name] of queue) {
      if (failure) return;
      try { results[index] = await map(name); }
      catch (error) { failure ??= error; return; }
    }
  }
  await Promise.all(Array.from({length: Math.min(8, names.length)}, worker));
  if (failure) throw failure;
  return results;
}
