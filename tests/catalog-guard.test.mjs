import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {catalogMismatches, prepareCatalog} from '../scripts/catalog-guard.mjs';
import {splitCatalog} from '../scripts/catalog-split.mjs';
import {coverageScopes,pinCoverage} from '../src/pin-coverage.mjs';
import {availabilityLabel, hardwareLinks} from '../src/hardware-links.mjs';
import {restoreAssetNotes} from '../src/asset-notes.mjs';

test('ordinary pin rows pack losslessly alongside independent evidence and unnumbered contacts', () => {
  const pins = [
    {position: '01', label: 'GND', purpose: 'Ground return common to this group of pins'},
    {position: 'A2', label: 'SDA', purpose: 'I²C data'},
    {position: 'A3', label: 'SCL', purpose: 'Clock', evidence: {page: 7}},
    {label: 'TP', purpose: 'Check revision'}
  ];
  const original = {boards: [{id: 'a', pinReferences: [{pins}]}],
    makerParts: [{id: 'b', pinReferences: [{pins: [pins[0]]}, {pins: []}]}]};
  const copy = structuredClone(original);
  const {catalog} = splitCatalog(original);
  assert.deepEqual(original, copy);
  const rows = catalog.boards[0].pinReferences[0].pins;
  assert.equal(typeof rows[0][2], 'number');
  assert.deepEqual(rows[1], ['A2', 'SDA', 'I²C data']);
  assert.equal(rows[2].evidence.page, 7);
  assert.equal(rows[3].label, 'TP');
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  const result = restoreAssetNotes(JSON.parse(JSON.stringify(catalog)));
  assert.deepEqual(result.boards, copy.boards);
  assert.deepEqual(restoreAssetNotes(result).makerParts, copy.makerParts);
});

test('malformed compact pin rows never produce a plausible signal assignment', () => {
  for (const bad of [['1','VCC'], [3,'SDA','Data'], ['J1','TX',-1], ['1','RX',9], ['1','A',null]]) {
    const board = {id: 'bad-pin', pinReferences: [{pins: [bad]}]};
    assert.throws(() => restoreAssetNotes({boards: [board]}), /bad-pin/);
  }
});

test('repeated attribution and revision fields survive splitting without a notes table', () => {
  const asset = {
    rights: 'Use under the terms provided by the original manufacturer.',
    revision: 'For the first PCB revision only.',
    review: 'Physical orientation derived from the top view.'
  };
  const original = {boards:[{id:'a',assets:[asset]}],makerParts:[{id:'b',assets:[{...asset, notes:'J1 only'}]}]};
  const copy = structuredClone(original);
  const {catalog} = splitCatalog(copy);
  assert.deepEqual(copy, original);
  assert.equal(catalog.sharedAssetNotes, undefined);
  assert.equal(catalog.sharedAssetText.length, 3);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), original);
  assert.throws(() => restoreAssetNotes({...catalog, sharedAssetText: undefined}), /Missing source rights/);
  for (const revisionIndex of [-1, 0.5, 5, '0']) {
    const bad = structuredClone(catalog);
    bad.boards[0].assets[0].revisionIndex = revisionIndex;
    assert.throws(() => restoreAssetNotes(bad), /Missing source revision/);
  }
});

test('shared source notes round-trip for boards and maker parts, including revision warnings', () => {
  const notes = 'Check the PCB revision before using the labeled pads. Some contacts are reserved.';
  const original = {boards:[{id:'a',assets:[{notes},{notes:'V2 only'}]}],makerParts:[{id:'b',assets:[{notes},{}]}]};
  const full = structuredClone(original);
  const {catalog} = splitCatalog(full);
  assert.deepEqual(full, original);
  assert.deepEqual(catalog.sharedAssetNotes, [notes]);
  assert.deepEqual(catalog.boards[0].assets, [{noteIndex:0},{notes:'V2 only'}]);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  const served = restoreAssetNotes(JSON.parse(JSON.stringify(catalog)));
  assert.deepEqual(restoreAssetNotes(served),original);
  assert.throws(()=>restoreAssetNotes({...catalog,sharedAssetNotes:[]}),/Missing source note/);
});

test('indexed sources, hardware links and pin notes round-trip across records without changing the audit', () => {
  const url = 'https://example.org/boards/model-1/hardware-guide.pdf#page=4';
  const warning = 'Check JP2 first. Revision B swaps the two signal contacts.';
  const guide = {url, label: 'Board specifications and connector locations', kind: 'hardware-guide',
    scope: 'board', availability: {status: 'reachable', http: 200, checked: '2026-12-01'}};
  const common = {
    revision: warning, coverage: warning, assets: [{url, sources: [url, 'unique']}],
    documentation: {note: warning, website: {url}, resources: [guide]},
    pinReferences: [{connector: 'J1', source: {url}, scope: warning,
      pins: [{label: 'SCL', position: 'White', notes: warning, evidence: {row: 1}}]}]
  };
  const source = {
    boards: [{id: 'b', ...common, sources: [url], specifications: [guide]}],
    makerParts: [{id: 'm', ...common, sources: [{url, locator: warning}], notes: ['A', warning]}]
  };
  const original = structuredClone(source);
  const {catalog} = splitCatalog(source);
  assert.deepEqual(source, original);
  const wire = JSON.stringify(catalog);
  assert.ok(Buffer.byteLength(wire) < Buffer.byteLength(JSON.stringify(source)));
  assert.equal(wire.split(url).length - 1, 1);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  assert.equal(catalog.boards[0].coverage, warning);
  assert.equal(catalog.boards[0].pinReferences[0].pins[0].position, 'White');
  const served = restoreAssetNotes(JSON.parse(wire));
  assert.deepEqual(restoreAssetNotes(served), original);
  for (const key of ['boards', 'makerParts']) {
    assert.deepEqual(hardwareLinks(served[key][0]), hardwareLinks(original[key][0]));
  }
  const missing = JSON.parse(wire);
  delete missing.sharedReferenceText;
  assert.throws(() => restoreAssetNotes(missing), /Missing source/);
  for (const index of [-1, 0.5, 99, '0']) {
    const bad = JSON.parse(wire);
    bad.boards[0].documentation.website.urlIndex = index;
    assert.throws(() => restoreAssetNotes(bad), /Missing source url for b/);
  }
});

test('thumbnail paths and preview choices are derived only when the match is exact', () => {
  const hash = 'c'.repeat(64);
  const thumb = 'thumbs/' + hash + '.webp';
  const page = 'thumbs/' + hash + '-p7.webp';
  const source = {
    boards: [
      {id: 'b', assets: [{hash, thumb: page}, {hash, thumb}], preview: thumb},
      {id: 'custom', assets: [{hash, thumb: 'maker-' + thumb}], preview: 'cover.png'},
      {id: 'empty', assets: [{hash, thumb: ''}], preview: ''}
    ],
    makerParts: [{id: 'm', assets: [{hash, thumb: 'maker-' + thumb}], preview: 'maker-' + thumb}]
  };
  const {catalog} = splitCatalog(source);
  assert.equal(catalog.boards[0].previewIndex, 1);
  assert.equal(catalog.boards[0].assets[1].deriveThumb, true);
  assert.equal(catalog.boards[0].assets[0].thumb, page);
  assert.equal(catalog.makerParts[0].assets[0].deriveThumb, true);
  assert.deepEqual(catalog.boards.slice(1), source.boards.slice(1));
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), source);
  const badHash = structuredClone(catalog);
  badHash.boards[0].assets[1].hash = '../';
  assert.throws(() => restoreAssetNotes(badHash), /Invalid thumbnail hash for b/);
  const badIndex = structuredClone(catalog);
  badIndex.makerParts[0].previewIndex = 2;
  assert.throws(() => restoreAssetNotes(badIndex), /Missing preview for m/);
});

test('splitting preserves link evidence and displayed dates without changing the audit', () => {
  const website = {url: 'https://example.org', availability: {status: 'reachable', checked: '2026-10-01T00:04:00.012345+05:30'}};
  const drawing = {sha256: 'a'.repeat(64), rights: 'CC BY-SA', availability: {status: 'not-found', checked: '2026-09-27T19:05:01Z'}};
  const custom = {availability: {status: 'access-limited', checked: 'pending review'}};
  const documentation = {website, resources: [drawing, custom, {}]};
  const input = {boards: [{documentation}], makerParts: [{documentation}]};
  const original = structuredClone(input);
  const {catalog} = splitCatalog(input);
  for (const group of ['boards', 'makerParts']) {
    const docs = catalog[group][0].documentation;
    assert.deepEqual(docs.website, {...website, availability: {...website.availability, checked: '2026-10-01'}});
    assert.deepEqual(docs.resources, [{...drawing, availability: {...drawing.availability, checked: '2026-09-27'}}, custom, {}]);
    assert.equal(availabilityLabel(docs.website.availability), availabilityLabel(website.availability));
    assert.equal(availabilityLabel(docs.resources[0].availability), availabilityLabel(drawing.availability));
  }
  assert.deepEqual(input, original);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
});

test('compact successful checks restore every displayed field and preserve exceptions', () => {
  const checked = '2026-10-01';
  const ok = {status: 'reachable', http: 200, checked};
  const website = {url: 'https://example.org', availability: {...ok, checked: checked + 'T00:04:00+05:30'}};
  const resources = [ok, {...ok, http: 206}, {...ok, note: 'manual check'},
    {...ok, status: 'access-limited'}, {...ok, checked: 'pending'}].map(availability => ({availability}));
  const documentation = {website, resources};
  const input = {boards: [{documentation}], makerParts: [{documentation}]};
  const before = structuredClone(input);
  const {catalog} = splitCatalog(input);
  assert.deepEqual(before, input);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  for (const [row] of [catalog.boards, catalog.makerParts]) {
    assert.deepEqual(row.documentation.website, {url: website.url, reachableOn: checked});
    assert.deepEqual(row.documentation.resources, [{reachableOn: checked}, ...resources.slice(1)]);
  }
  const served = restoreAssetNotes(JSON.parse(JSON.stringify(catalog)));
  before.boards[0].documentation.website.availability.checked = checked;
  assert.deepEqual(served, before);
  assert.deepEqual(restoreAssetNotes(served), before);
  catalog.boards[0].documentation.website.reachableOn = 'pending';
  assert.throws(() => restoreAssetNotes(catalog), /Invalid link check date/);
});

test('compact coverage keeps custom connector warnings and restores standard scope exactly',()=>{
  const examples=Object.entries(coverageScopes).map(([status,scope])=>({pinoutCoverage:{status,scope,physicalCount:1}}));
  const unique={pinoutCoverage:{status:'linked-pinout',scope:'J1 only. Verify the revision.'}};
  const input={boards:[...examples,unique],makerParts:[...examples,unique]};
  const {catalog}=splitCatalog(input);
  for(const group of ['boards','makerParts']){
    assert.deepEqual(catalog[group].map(pinCoverage),input[group].map(r=>r.pinoutCoverage));
    assert.equal(catalog[group][0].pinoutCoverage.scope,undefined);
    assert.deepEqual(catalog[group].at(-1),unique);
  }
  assert.deepEqual(splitCatalog(catalog).catalog,catalog);
});
import {boardSearchText} from '../src/board-search-text.mjs';
import {searchBoards} from '../src/domain.mjs';

const source = {snapshot: '2026.09.13', references: 3, makerRecords: 1, wiringGuides: 2, wiringDiagrams: 2};
const catalog = (extra = {}) => ({editionInfo: {snapshot: '2026.09.13'}, stats: {referenceEntries: 3, makerRecords: 1, wiringGuides: 2, wiringDiagrams: 2}, makerParts: [{}], wiringGuides: [{}, {}], ...extra});

test('a catalog without the pinned wiring guides or snapshot is reported, not shipped', () => {
  assert.deepEqual(catalogMismatches(catalog(), source), []);
  const stale = catalog({wiringGuides: undefined, stats: {referenceEntries: 3, makerRecords: 1}});
  assert.match(catalogMismatches(stale, source).join(' '), /wiringGuides missing, expected 2.*0 wiring guides loaded/);
  assert.match(catalogMismatches(catalog({editionInfo: {snapshot: '2026.09.10'}}), source)[0], /snapshot 2026.09.10/);
});
test('the build refreshes a stale public catalog from the imported library and stops when neither matches', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'bw-catalog-')), file = name => path.join(dir, name);
  await fs.writeFile(file('source.json'), JSON.stringify(source));
  await fs.writeFile(file('public.json'), JSON.stringify(catalog({wiringGuides: []})));
  const options = {library: file('library.json'), target: file('public.json'), sourceFile: file('source.json')};
  await assert.rejects(prepareCatalog(options), /0 wiring guides loaded, expected 2[\s\S]*pnpm library:import/);
  await fs.writeFile(file('library.json'), JSON.stringify(catalog()));
  await prepareCatalog(options);
  assert.deepEqual(JSON.parse(await fs.readFile(file('public.json'), 'utf8')), catalog());
  await fs.rm(dir, {recursive: true});
});
test('pin lists are split out of the first-load catalog and leave a pin count behind', async () => {
  const pins = {review: 'ocr-checked', connectors: [{id: 'J1', pins: [{position: 1, label: 'GND'}, {position: 2, label: '3V3'}]}]};
  const {catalog: lean, pins: file} = splitCatalog({boards: [{id: 'a', pinConnectors: pins}, {id: 'b'}], makerParts: [{id: 'm', pinReferences: []}]});
  assert.deepEqual(lean.boards, [{id: 'a', pinCount: 2}, {id: 'b'}]); assert.deepEqual(file, {a: pins}); assert.deepEqual(lean.makerParts, [{id: 'm', pinReferences: []}]);
  assert.deepEqual(splitCatalog(lean).pins, {});
});

test('first load reconstructs only exact duplicate search strings and preserves unique aliases', () => {
  const base = {
    name: 'C5 Mini', brand: 'Example', family: 'ESP32', processor: 'ESP32-C5', aliases: ['Kit'],
    assets: [{label: 'Headers', type: 'pinout image', aliases: ['V2'], originals: ['Header map.pdf']}],
    searchText: 'C5 Mini Example ESP32 ESP32-C5 Kit Headers pinout image V2 Header map.pdf',
    documentationCoverage: {visualCount: 1, hardwareGuides: 2, boardDatasheets: 1},
  };
  const boards = [{...base, id: 'a'}, {...base, id: 'b', searchText: base.searchText + ' TinyDev'}, {id: 'c'}];
  const {catalog} = splitCatalog({boards});
  assert.equal(catalog.boards[0].searchText, undefined);
  assert.equal(catalog.boards[1].searchText, boards[1].searchText);
  assert.deepEqual(catalog.boards.map(boardSearchText), boards.map(b => b.searchText));
  assert.deepEqual(catalog.boards[0].documentationCoverage, {visualCount: 1, boardDatasheets: 1});
  assert.equal(base.documentationCoverage.hardwareGuides, 2);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  const ids = (rows, query) => searchBoards(rows, {query}).map(b => b.id);
  for (const query of ['ESP32–C5', 'kitheaders', 'header map', 'TinyDev']) {
    assert.deepEqual(ids(catalog.boards, query), ids(boards, query));
  }
  assert.deepEqual(ids(catalog.boards, 'TinyDev'), ['b']);
});

test('first-load catalogs omit ingestion metadata while retaining source credits and the full library', async () => {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'bw-provenance-')), file = name => path.join(dir, name);
  const asset = {id: 'original', file: 'media/original.webp', hash: 'source-hash', sources: ['https://example.com/board'], url: 'https://example.com/pinout.webp', rights: 'Original creator retains rights', review: 'Revision review pending', notes: 'Match this PCB revision', originals: ['Manufacturer pinout'], provenance: {kind: 'user-supplied-original', sourceSha256: 'source-hash', reviewed: '2026-11-07'}};
  const fields = {
    assets: [{...asset, collected: '2026-11-07'}], searchText: 'Older model alias',
    pinoutCoverage: {status: 'partial', scope: 'Expansion header only', functionTableCount: 0, functionSheetCount: 1, completeDeviceApproved: false, missing: ['Baseboard connector']},
    documentationCoverage: {visualCount: 1, boardDatasheets: 0, missing: ['Board datasheet']},
  };
  const full = catalog({boards: [{id: 'b', ...fields}], makerParts: [{id: 'm', ...fields}]});
  const original = JSON.stringify(full);
  try {
    await fs.writeFile(file('source.json'), JSON.stringify(source));
    await fs.writeFile(file('library.json'), original);
    await prepareCatalog({library: file('library.json'), target: file('public.json'), sourceFile: file('source.json')});
    const lean = restoreAssetNotes(JSON.parse(await fs.readFile(file('public.json'), 'utf8')));
    const {provenance, ...visible} = asset;
    for (const record of [lean.boards[0], lean.makerParts[0]]) {
      assert.deepEqual(record.assets[0], visible);
      assert.deepEqual(record.pinoutCoverage, {status: 'partial', scope: 'Expansion header only'});
      assert.deepEqual(record.documentationCoverage, {visualCount: 1, boardDatasheets: 0});
      assert.equal(record.searchText, fields.searchText);
    }
    assert.equal(await fs.readFile(file('library.json'), 'utf8'), original);
    assert.equal(JSON.stringify(full), original);
    assert.deepEqual(JSON.parse(original).boards[0].assets[0].provenance, provenance);
  } finally { await fs.rm(dir, {recursive: true, force: true}); }
});

test('a current pin cannot hide a stale collection label', () => {
  const source = {snapshot: '2026.12.17'};
  const catalog = {editionInfo: {snapshot: source.snapshot}, edition: 'First Edition · 2026 · Collection 2026.12.16'};
  assert.match(catalogMismatches(catalog, source)[0], /Displayed collection/);
  catalog.edition = 'First Edition · 2026 · Collection 2026.12.17';
  assert.deepEqual(catalogMismatches(catalog, source), []);
});

test('shared original directories and diagram credits survive a catalog round trip', () => {
  const coverage = 'Check the hardware revision and connector orientation before use.';
  const license = 'https://creativecommons.org/licenses/by/4.0/';
  const creator = 'Kal / Valleytech Solutions and original contributors';
  const original = {boards: ['a','b'].map(id => ({id, coverage, assets: [{id, creator, license, originals: ['Pinouts and Reference Sheets/03 ESP32/' + id + '/model.png', 'loose.pdf']}]}))};
  const input = structuredClone(original);
  const {catalog} = splitCatalog(input);
  assert.deepEqual(input, original);
  assert.equal(catalog.boards[0].coverage, coverage);
  assert.deepEqual(catalog.boards[0].assets[0].originals, [[0, 'a/model.png'], 'loose.pdf']);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  assert.ok(Number.isInteger(catalog.boards[0].assets[0].licenseIndex));
  assert.ok(Number.isInteger(catalog.boards[1].assets[0].creatorIndex));
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), original);
});

test('shared board and module notes round-trip without losing revision warnings', () => {
  const coverage = 'Two connector assignments disagree. Leave them disconnected.';
  const revision = 'PCB revision 1.1 only. Check the lower silkscreen.';
  const source = {boards: [{id:'a', coverage, revision}], makerParts: [{id:'b', coverage, revision}]};
  const {catalog} = splitCatalog(source);
  assert.ok(Number.isInteger(catalog.boards[0].revisionIndex));
  assert.equal(catalog.boards[0].revisionIndex, catalog.makerParts[0].revisionIndex);
  assert.equal(source.boards[0].coverage, coverage);
  const invalid = structuredClone(catalog);
  invalid.boards[0].revisionIndex = 999;
  assert.throws(() => restoreAssetNotes(invalid), /Invalid|Missing/);
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), source);
});

test('link review and availability share a date only when both checks agree', () => {
  const checked = '2026-12-29';
  const resource = {checked, availability: {status: 'reachable', http: 200, checked}};
  const website = {...resource, checked: '2026-11-01'};
  const docs = {website, resources: [resource, {...resource, checkedOkOn: 'custom'}]};
  const source = {boards: [{documentation: docs}], makerParts: [{documentation: docs}]};
  const original = structuredClone(source);
  const {catalog} = splitCatalog(source);
  assert.deepEqual(source, original);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  const {resources} = catalog.makerParts[0].documentation;
  assert.deepEqual(resources[0], {checkedOkOn: checked});
  assert.equal(catalog.boards[0].documentation.website.reachableOn, checked);
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), original);
  resources[0].checkedOkOn = 'invalid';
  assert.throws(() => restoreAssetNotes(catalog), /Invalid link check date/);
});

test('common short review text round-trips while rare wording stays inline', () => {
  const review = 'Revision B only';
  const source = {boards: Array.from({length: 8}, (_, i) => ({
    id: 'r' + i, assets: [{review, revision: 'One-off revision ' + i}],
    documentation: {resources: [{label: review}]}
  }))};
  const {catalog} = splitCatalog(source);
  assert.equal(catalog.boards[0].assets[0].revision, 'One-off revision 0');
  assert.equal(catalog.sharedAssetText[catalog.boards[0].assets[0].reviewIndex], review);
  assert.equal(catalog.sharedReferenceText[catalog.boards[0].documentation.resources[0].labelIndex], review);
  assert.deepEqual(splitCatalog(catalog).catalog, catalog);
  assert.deepEqual(restoreAssetNotes(JSON.parse(JSON.stringify(catalog))), source);
});
