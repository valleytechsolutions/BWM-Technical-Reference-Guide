// Preserve the order and notations on each source. Position is a transcription
// index unless the source explicitly assigns physical numbers to the contacts.
export function pinGroups(record, transcription) {
  const groups = (record.pinReferences || []).filter(r => r.pins?.length).map(r => ({
    name: r.connector, scope: r.scope, orientation: r.orientation, source: r.source,
    review: r.review, pins: r.pins,
  }));
  const levels = {'ocr-checked':'OCR checked', 'single-entry':'Single reading', 'double-entry':'Two readings',
    'ocr-arbitrated':'Two readings with OCR comparison', partial:'Partial transcription', reviewed:'Reviewed'};
  for (const connector of transcription?.connectors || []) {
    const asset = record.assets?.find(a => a.file === connector.image);
    const proof = transcription.images?.find(i => i.file === connector.image);
    if (!asset || !proof || asset.hash !== proof.sha256 || !connector.pins?.length) continue;
    groups.push({
      name: connector.name || connector.id, file: asset.file, source: {url: asset.url, locator: asset.label},
      review: levels[transcription.review] || 'Transcribed from a drawing',
      scope: 'Entry numbers follow the transcription and may run in reverse order from the physical pin numbers. Check pin 1 and orientation on the drawing.',
      pins: connector.pins.map(pin => ({
        position: 'Entry ' + pin.position, label: pin.label,
        purpose: (pin.functions || []).join(' / '), notes: pin.notes,
      })),
    });
  }
  return groups;
}

const fold = s => String(s ?? '').toLowerCase().replace(/[\s._-]/g, '');
export function filterPinGroups(groups, query) {
  const term = fold(query);
  if (!term) return groups;
  return groups.map(group => fold(group.name).includes(term) ? group : {
    ...group, pins: group.pins.filter(pin =>
      [pin.position, pin.label, pin.purpose, pin.notes].some(field => fold(field).includes(term))),
  }).filter(group => group.pins.length);
}

export function pinTone(label) {
  const s = String(label).trim().toUpperCase();
  if (/^(?:GND|AGND|DGND|GROUND|VSS)$/.test(s)) return 'ground';
  if (/^(?:VCC|VDD|5V|3V3|3\.3V|VIN|VBUS|VSYS|5VIN|5VOUT)$/.test(s)) return 'rail';
  if (/^(?:NC|N\/C|DNC|RESERVED|\?)$/.test(s)) return 'nc';
  return 'signal';
}
