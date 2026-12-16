import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {pinSheetHtml, pinSheetName} from '../src/pin-sheet-export.mjs';

const drawing = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
const hash = createHash('sha256').update(drawing).digest('hex');
const asset = {editorial:true, file:'maker-media/'+hash+'.svg', hash, label:'J1',
  creator:'Kal / Valleytech Solutions', license:'https://creativecommons.org/licenses/by/4.0/'};
const record = {name:'R&D / Sensor', brand:'Maker', assets:[asset]};
const group = {name:'J1', scope:'Header only', orientation:'Top down', review:'Reviewed',
  source:{url:'https://example.org/drawing', locator:'Figure 2', sha256:hash},
  pins:[{position:'Entry 1', label:'GND', notes:'Return'}, {position:'Entry 2', label:'3V3', purpose:'Supply'}]};

test('a printable pin list preserves source order, scope and review with one verified diagram',async()=>{
  const html = await pinSheetHtml(record, [group,group], {read:async file=>{
    assert.equal(file, asset.file);
    return drawing;
  }});
  assert.equal(html.match(/<figure>/g).length,1);
  assert.ok(html.includes(drawing.toString('base64')));
  assert.equal(html.match(/<tbody>/g).length,2);
  assert.equal(html.match(/<th colspan="3">R&amp;D \/ Sensor · J1<\/th>/g).length,2);
  assert.ok(html.indexOf('Entry 1') < html.indexOf('Entry 2'));
  for (const value of ['Top down','Header only','Reviewed','Return','Supply','Figure 2','CC BY 4.0','R&amp;D','4 entries'])
    assert.ok(html.includes(value));
  assert.equal(pinSheetName(record),'Black-Wire-Maker-R-D-Sensor-pin-sheet.html');
});

test('a missing or mismatched diagram retains labels and warns, third-party art stays linked',async()=>{
  for (const read of [async()=>Buffer.from('wrong bytes'),async()=>{throw Error('Offline');}]) {
    const html = await pinSheetHtml(record,[group],{read,missing:true});
    assert.match(html,/Drawing unavailable/);
    assert.match(html,/Some pin labels are unavailable/);
    assert.match(html,/GND/);
    assert.doesNotMatch(html,/data:image/);
  }
  const html = await pinSheetHtml({...record, assets:[{...asset,editorial:false}]}, [group], {read:async()=>drawing});
  assert.doesNotMatch(html,/<figure>/);
  assert.match(html,/href="https:\/\/example.org\/drawing"/);
});

test('offline pin sheets escape source text, restrict source links and reject empty sheets',async()=>{
  const html = await pinSheetHtml({...record,name:'</title><script>'}, [{...group,
    source:{url:'javascript:alert(1)',locator:'<img>'},pins:[{label:'A<&B',notes:'</td><script>'}]}]);
  assert.doesNotMatch(html,/<script>|<img>|javascript:/);
  assert.match(html,/A&lt;&amp;B/);
  await assert.rejects(pinSheetHtml(record,[]),/No pin labels/);
});
