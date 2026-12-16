import test from 'node:test';
import assert from 'node:assert/strict';
import {pinGroups,filterPinGroups,pinTone} from '../src/pin-sheet.mjs';

const record={assets:[{file:'drawing.svg',hash:'same',label:'Side view'}]};
const connectors={
  review:'single-entry',images:[{file:'drawing.svg',sha256:'same'}],
  connectors:[{name:'J3',image:'drawing.svg',pins:[
    {position:1,label:'GND',functions:[]},{position:2,label:'IO_12',functions:['SDA','ALT']},
  ]}],
};
test('transcribed label sheets require a matching source asset and preserve source order',()=>{
 const groups=pinGroups(record,connectors);
 assert.deepEqual(groups[0].pins.map(p=>p.label),['GND','IO_12']);
 assert.equal(groups[0].pins[1].position,'Entry 2');
 assert.equal(groups[0].review,'Single reading');
 assert.equal(filterPinGroups(groups,'io-12')[0].pins[0].purpose,'SDA / ALT');
 assert.equal(filterPinGroups(groups,'sda')[0].pins.length,1);
 assert.equal(filterPinGroups(groups,'j3')[0].pins.length,2);
 assert.deepEqual(pinGroups(record,{...connectors,images:[{file:'drawing.svg',sha256:'other'}]}),[]);
 assert.deepEqual(pinGroups({},connectors),[]);
});
test('wire color and source position remain searchable, without treating loose labels as a diagram',()=>{
 const pins=[{position:'Yellow',label:'G2',purpose:'GPIO 2'}];
 const groups=pinGroups({pinReferences:[{connector:'HY2',pins}]});
 assert.equal(filterPinGroups(groups,'yellow')[0].pins[0].label,'G2');
 assert.equal(filterPinGroups(groups,'GPIO2')[0].pins[0].position,'Yellow');
 assert.deepEqual(filterPinGroups(groups,'RX'),[]);
 assert.deepEqual(pinGroups({pinLabels:['TX','RX']}),[]);
 assert.deepEqual(['GND','G3','5VIN','3V3','NC','G15'].map(pinTone),['ground','signal','rail','rail','nc','signal']);
});
import {orderedAssets} from '../src/pin-coverage.mjs';
import {makerAssets} from '../src/maker-assets.mjs';

test('device and header artwork lead the gallery while cable diagrams stay accessible last',()=>{
 const cable={file:'c.svg',type:'connector reference',editorial:true,label:'PORT.A'};
 const old={file:'old.svg',type:'pinout image',editorial:true,label:'Unit · PORT.A cable pinout'};
 const device={file:'d.jpg',type:'source reference',extension:'jpg',label:'Dimensions'};
 const manual={file:'m.pdf',type:'reference PDF',extension:'pdf',label:'Manual'};
 const header={file:'h.svg',type:'pinout image',editorial:true,label:'14-pin EXT and Grove pinout'};
 const part={boardIds:['linked'],assets:[cable]};
 const boards=[{id:'linked',assets:[old,manual,device]}];
 assert.deepEqual(makerAssets(part,{boards}),[device,manual,cable,old]);
 assert.deepEqual(orderedAssets([old,header,device]),[header,device,old]);
 assert.deepEqual(orderedAssets([cable]),[cable]);
});
import {splitCatalog} from '../scripts/catalog-split.mjs';

test('the viewer opens the original pinout first and keeps the header map and credits',()=>{
 const map={editorial:true,type:'pinout image',label:'Contact labels',creator:'Illustrator',hash:'map',rights:'CC BY 4.0'};
 const original={type:'pinout image',label:'Rear label',hash:'original'};
 const drawing={type:'dimensions',label:'Dimensions'};
 const board={id:'example',specificationStatus:'Documented',specifications:[{url:'https://example.org/'}],
   assets:[drawing,original,map],pinReferences:[{connector:'J1',pins:[{label:'SDA'}]}]};
 const {catalog:{boards:[lean]}}=splitCatalog({boards:[board]});
 assert.deepEqual(orderedAssets(lean.assets),[original,map,drawing]);
 assert.deepEqual(lean.specifications,board.specifications);
 assert.deepEqual(lean.pinReferences,board.pinReferences);
 assert.equal(board.specificationStatus,'Documented');
 assert.equal(lean.specificationStatus,undefined);
});
