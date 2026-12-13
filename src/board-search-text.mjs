// Older imports concatenated these fields in this exact order. Only replace a
// stored string if we can reproduce it verbatim, including punctuation and spaces.
export function generatedSearchText(board) {
  return [
    board.name, board.brand, board.family, board.processor, ...(board.aliases || []),
    ...(board.assets || []).flatMap(a => [a.label, a.type, ...(a.aliases || []), ...(a.originals || [])]),
  ].join(' ');
}

export function boardSearchText(board) {
  return board.deriveSearchText ? generatedSearchText(board) : board.searchText;
}
