import test from 'node:test';
import assert from 'node:assert/strict';
import {makerAssets,makerSourceAssets} from '../src/maker-assets.mjs';
import {searchMakerParts,makerWords} from '../src/maker-search.mjs';
test('maker gallery deduplicates linked originals and prefers physical references',()=>{
 const photo={file:'a.jpg',type:'identification photo'},pinout={file:'b.png',type:'pinout image'};
 assert.deepEqual(makerAssets({assets:[photo],boardIds:['board']},{boards:[{id:'board',assets:[photo,pinout]}]}),[pinout,photo]);
});
test('Linked asset lookup keeps catalog order and isolates replaced catalogs',()=>{
 const a={file:'a.png',type:'pinout image'},b={file:'b.png',type:'pinout image'};
 const part={boardIds:['b','missing','a','a']},catalog={boards:[{id:'a',assets:[a]},{id:'b',assets:[b]}]};
 assert.deepEqual(makerAssets(part,catalog),[a,b]);
 assert.deepEqual(makerAssets(part,{boards:[{id:'a',assets:[b]}]}),[b]);
});
function drawing(prefix){
 const hash='ae'.repeat(32);
 const file=prefix+'media/'+hash+'.svg';
 const url='https://raw.githubusercontent.com/valleytechsolutions/black-wire-pinouts/main/library/'+file;
 return {id:prefix+'drawing',file,url,hash,thumb:prefix+'thumbs/'+hash+'.webp',
  type:'pinout image',editorial:true,label:'J2',sources:['https://example.org/board'],
  provenance:{kind:'original-editorial',sourceSha256:hash,sourceUrl:url,sourcePage:'https://example.org/board'}};
}
test('maker view shows a mirrored drawing once while source counts retain both files',()=>{
 for(const compact of [false,true]){
  const maker=drawing('maker-'),board=drawing('');
  if(compact){delete maker.provenance;delete board.provenance;}
  const part={assets:[maker],boardIds:['board']},catalog={boards:[{id:'board',assets:[board]}]};
  assert.deepEqual(makerAssets(part,catalog),[maker]);
  assert.deepEqual(makerSourceAssets(part,catalog),[maker,board]);
 }
});
test('matching hashes alone never hide distinct pages, views or provenance',()=>{
 const maker=drawing('maker-'),board=drawing('');
 const part={assets:[maker],boardIds:['board']};
 for(const changed of [{pdfPage:2},{figure:'B'},{view:'back'},{label:'J3'},{thumb:'crop.webp'},
   {sources:['https://example.org/other']},{editorial:false},{hash:undefined},
   {provenance:{...board.provenance,sourceSha256:'b'.repeat(64)}},
   {provenance:{...board.provenance,sourcePage:'https://example.org/different'}}]){
  const other={...board,...changed};
  const expected = other.editorial ? [maker,other] : [other,maker];
  assert.deepEqual(makerAssets(part,{boards:[{id:'board',assets:[other]}]}),expected);
 }
});
test('power search recognizes step-up and step-down without conflating exact charger numbers',()=>{
 assert.deepEqual(makerWords('step up'),makerWords('boost'));assert.deepEqual(makerWords('stepdown'),makerWords('buck'));
 assert.deepEqual(makerWords('step–down'),makerWords('step-down'));assert.deepEqual(makerWords('I²C e–paper'),makerWords('I2C epaper'));
 const parts=['TP4056','TP4057'].map((name,i)=>({id:name,name,brand:'Test',category:'Power & charging',aliases:[],tags:['charger'],imageCount:i}));
 assert.deepEqual(searchMakerParts(parts,{query:'TP 4057'}).map(p=>p.id),['TP4057']);
 assert.deepEqual(searchMakerParts(parts,{imagesOnly:true}).map(p=>p.id),['TP4057']);
});
