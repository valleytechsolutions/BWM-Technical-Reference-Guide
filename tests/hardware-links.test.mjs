import test from 'node:test';
import assert from 'node:assert/strict';
import {hardwareLinks,documentationSummary,safeLibraryPath,availabilityLabel,diagramLocator,boardReferenceSummary} from '../src/hardware-links.mjs';
import {searchCatalog} from '../src/global-search.mjs';
import {searchBoards} from '../src/domain.mjs';
test('a scoped online map supersedes a search placeholder without implying complete coverage',()=>{
 const map={kind:'connector-reference',url:'https://example.org/pads.png',physicalPinout:true,label:'Ethernet pad map',revision:'PCB revision unspecified'};
 const record={revision:'Not identified',coverage:'Pinout search pending',documentation:{resources:[{...map,physicalPinout:false},map]}};
 const result=boardReferenceSummary(record);
 assert.equal(result.revision,map.revision);
 assert.match(result.coverage,/Ethernet pad map.*only the contacts shown/);
 assert.equal(record.coverage,'Pinout search pending');
 assert.match(boardReferenceSummary({...record,documentation:{resources:[{...map,physicalPinout:false}]}}).coverage,/still unconfirmed/);
 assert.equal(boardReferenceSummary({...record,documentation:{resources:[{...map,url:'invalid-url'}]}}).coverage,record.coverage);
 assert.match(boardReferenceSummary({...record,documentation:{resources:[map,{...map,revision:'V2'}]}}).revision,/each diagram/);
 const specific={revision:'V1 only',coverage:'No external power pins on J1.'};
 assert.deepEqual(boardReferenceSummary({...record,...specific}),specific);
});
test('online diagram locators retain the recorded page and figure independently',()=>{
 assert.equal(diagramLocator({pdfPage:13,figure:' M5-Bus bottom view '}),'PDF page 13 · M5-Bus bottom view');
 assert.equal(diagramLocator({pdfPage:134}),'PDF page 134');
 assert.equal(diagramLocator({pdfPage:0,figure:'J2 header'}),'J2 header');
 for(const pdfPage of [undefined,-1,1.5,'13']) assert.equal(diagramLocator({pdfPage,figure:' '}),'');
});
test('Link availability never claims document or electrical validation',()=>{
 assert.match(availabilityLabel({status:'reachable',checked:'2026-09-26T00:00:00Z'}),/identity is a separate check.*2026-09-26/);
 assert.match(availabilityLabel({status:'deferred-host-errors'}),/^Not checked/);
 assert.match(availabilityLabel({status:'access-limited'}),/restricted/);
 assert.equal(availabilityLabel({status:'unknown'}),'');
});
test('verified specs lead and duplicate sources are removed',()=>{
 const links=hardwareLinks({specifications:[{url:'https://maker.example/board'}],sources:['https://maker.example/board','https://maker.example/reference','https://maker.example/reference']});
 assert.equal(links.length,2);assert.equal(links[0].kind,'specification');assert.equal(links[1].kind,'source');
});
test('maker object sources work without promoting them to specifications',()=>assert.deepEqual(hardwareLinks({sources:[{url:'https://maker.example/docs'}]}).map(x=>x.kind),['source']));
test('unsafe URLs and credentials never become external links',()=>assert.equal(hardwareLinks({specifications:[{url:'javascript:alert(1)'},{url:'https://user:password@maker.example'}],sources:['file:///private',null]}).length,0));

test('component datasheets and unspecified legacy specs never count as board datasheets',()=>{
 const record={specifications:[{url:'https://maker.example/datasheet.pdf'}],documentation:{resources:[{kind:'datasheet',scope:'component',url:'https://maker.example/chip.pdf'},{kind:'schematic',scope:'board',url:'https://maker.example/schematic.pdf'}]}};
 assert.equal(documentationSummary(record).boardDatasheet,false);
 record.documentation.resources.push({kind:'datasheet',scope:'board',url:'https://maker.example/board.pdf'});
 assert.equal(documentationSummary(record).boardDatasheet,true);
});

test('HTML datasheets retain their document role alongside original website links',()=>{
 const url='https://maker.example/model/datasheet';const links=hardwareLinks({documentation:{website:{url},resources:[{url,kind:'datasheet',scope:'board'}]},sources:[url]});
 assert.deepEqual(links.map(x=>x.kind),['website','datasheet']);
});

test('all document links remain available, including late schematic revisions',()=>{
 assert.equal(hardwareLinks({documentation:{resources:Array.from({length:12},(_,i)=>({url:'https://maker.example/revision/'+i,kind:'schematic'}))}}).length,12);
});

test('a board datasheet takes priority over chip sheets and untyped copies of the same link',()=>{
 const url='https://maker.example/board.pdf';
 const documentation={website:{url:'https://maker.example/model'}, resources:[
  {kind:'source',url}, {kind:'datasheet',scope:'component',url:'https://maker.example/chip'},
  {kind:'hardware-guide',scope:'board',url:'https://maker.example/manual'},
  {kind:'datasheet',scope:'board',url}
 ]};
 const links=hardwareLinks({documentation});
 assert.deepEqual(links.map(s=>[s.kind,s.scope]),[['website',undefined],['datasheet','board'],['hardware-guide','board'],['datasheet','component']]);
 assert.equal(documentation.resources[0].kind,'source');
});

test('saved document navigation rejects traversal and uses linked visual coverage',()=>{
 assert.equal(safeLibraryPath('../private.pdf'),false);assert.equal(safeLibraryPath('media/%2e%2e/private.pdf'),false);
 assert.equal(safeLibraryPath('media/'+'a'.repeat(64)+'.pdf'),true);
 assert.equal(documentationSummary({assets:[],documentationCoverage:{visualCount:3}}).visualCount,3);
 assert.equal(documentationSummary({assets:[{type:'chip-package reference',thumb:'chip.png'}]}).visualCount,0);
});

test('dash-separated alphanumeric model codes match without widening numeric variants',()=>{
 const boards=['RAK13002 WisBlock IO Module','RAK130020 Other Module','NanoPi M6V2'].map((name,i)=>({id:String(i),name,brand:'Maker',family:'Expansion',assets:[{type:'pinout image'}],aliases:[]}));
 assert.deepEqual(searchBoards(boards,{query:'RAK-13002'}).map(b=>b.name),['RAK13002 WisBlock IO Module']);
 assert.deepEqual(searchBoards(boards,{query:'Nano-Pi M6-V2'}).map(b=>b.name),['NanoPi M6V2']);
});
test('SBC and architecture filters preserve ARM, x86 and RISC-V identities',()=>{
 const boards=[['Pi 5','Raspberry Pi SBC','ARM'],['IOTA','Other SBC','x86'],['Mars','Other SBC','RISC-V'],['Pico 2','RP2350','ARM / RISC-V']].map(([name,family,architecture],i)=>({id:String(i),name,family,architecture,brand:'Test',assets:[{type:'pinout image'}],aliases:[]}));
 assert.deepEqual(searchBoards(boards,{family:'SBC'}).map(b=>b.name),['IOTA','Mars','Pi 5']);
 assert.deepEqual(searchBoards(boards,{family:'SBC',architecture:'RISC-V'}).map(b=>b.name),['Mars']);
 assert.deepEqual(searchBoards(boards,{query:'x86'}).map(b=>b.name),['IOTA']);
 assert.deepEqual(searchBoards(boards,{architecture:'ARM'}).map(b=>b.name),['Pi 5','Pico 2']);
 assert.deepEqual(searchBoards(boards,{architecture:'RISC-V'}).map(b=>b.name),['Mars','Pico 2']);
});

test('Reviewed online diagrams appear in the library and stay separate from saved files',()=>{
 const diagram={kind:'connector-reference',physicalPinout:true,url:'https://maker.example/header.png',label:'Expansion header'};
 const board=(id,resource)=>({id,name:'Device '+id,brand:'Maker',family:'Module',assets:[],documentation:{resources:[resource]},device:{category:'Display'}});
 const physical=board('physical',diagram),support=board('support',{...diagram,label:'Bus assignments',physicalPinout:false});
 const legacy=board('legacy',{kind:'connector-reference',url:diagram.url});
 const unsafe=board('unsafe',{...diagram,url:'https://user:pass@maker.example/secret.png'});
 const boards=[physical,support,legacy,unsafe];
 assert.deepEqual(searchBoards(boards,{scope:'reviewed',devicesOnly:true}).map(b=>b.id),['physical','support']);
 assert.deepEqual(searchBoards(boards,{kind:'pinout image'}),[physical]);
 assert.deepEqual(searchBoards(boards,{kind:'GPIO reference image'}),[support]);
 assert.deepEqual(searchBoards(boards,{query:'expansion header'}),[physical]);
 assert.deepEqual(searchCatalog({boards},'Device',{pinoutsOnly:true}).map(x=>x.record.id),['physical']);
 assert.equal(physical.assets.length,0);
});
