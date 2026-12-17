import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {canRequest,matchBundledDiagrams,verifyDiagram} from '../src/diagram-files.mjs';
import {pinPriority} from '../src/pin-coverage.mjs';

const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jRhcAAAAASUVORK5CYII=','base64');
const digest=data=>createHash('sha256').update(data).digest('hex');
const hash=digest(png);
const original={kind:'connector-reference',physicalPinout:true,url:'https://example.org/pin.png',label:'Exact revision',sha256:hash};
test('A reviewed binary must match both digest and format',async()=>{
 for(const [bytes,type]of [[png,'image/png'],[Buffer.from([255,216,255]),'image/jpeg'],[Buffer.from('%PDF-1.7'),'application/pdf'],[Buffer.from('<svg></svg>'),'image/svg+xml']]){
  assert.equal((await verifyDiagram(new Blob([bytes]),digest(bytes))).type,type);
 }
 const html=Buffer.from('<html></html>');
 await assert.rejects(verifyDiagram(new Blob([html]),hash),/differs/);
 await assert.rejects(verifyDiagram(new Blob([html]),digest(html)),/format/);
 await assert.rejects(verifyDiagram(new Blob(),hash),/original/);
});
test('Only approved HTTPS hosts with a known digest can load',()=>{
 assert.ok(canRequest(original,['example.org']));
 for(const url of ['http://example.org','https://example.org:8000','https://example.org.extra.com','data:,test','https://name@example.org']){
  assert.equal(canRequest({...original,url},['example.org']),false);
 }
 assert.equal(canRequest({...original,sha256:undefined},['example.org']),false);
});
test('Exact digest reuses the original with the target model’s label and leaves the source unchanged',()=>{
 const file='media/'+hash+'.png';
 const prior={hash,file,extension:'png',label:'Other board',thumb:'thumb'};
 const record={id:'b',assets:[],documentation:{resources:[{...original}]}};
 const wrong={id:'c',assets:[],documentation:{resources:[{...original,sha256:'a'.repeat(64)}]}};
 const catalog={boards:[{assets:[prior]},record],makerParts:[wrong]};
 matchBundledDiagrams(matchBundledDiagrams(catalog));
 assert.equal(record.assets.length,1);
 assert.equal(record.assets[0].file,file);
 assert.equal(record.assets[0].label,original.label);
 assert.equal(prior.label,'Other board');
 assert.equal(wrong.assets.length,0);
});
test('CardputerZero opens on the reviewed socket diagram',()=>{
 const map={type:'pinout image',editorial:true,label:'CardputerZero · GPIO · EXT 14-pin socket and JP3'};
 assert.ok(pinPriority(map)<pinPriority({type:'pinout image',editorial:false}));
});
