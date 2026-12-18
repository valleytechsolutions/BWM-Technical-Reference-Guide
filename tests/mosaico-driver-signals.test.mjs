import assert from 'node:assert/strict';
import test from 'node:test';
import {mosaicoDriverSignals} from '../src/mosaico-driver-signals.mjs';
import {mosaicoHeaders} from '../src/mosaico-headers.mjs';

// Driver GPIO inputs from the pinned BSP. Translate both slots independently
// of the header data so a swapped board or connector definition fails here.
const common=[[10,14,39,'EEPROM A0'],[14,1,1,'SCL'],[16,0,0,'SDA']];
const expected={
  joystick:[[4,48,47,'X axis'],[2,53,46,'Y axis'],[9,16,40,'Button B'],
    [12,4,5,'Button 1'],[11,15,38,'Button 2'],[8,12,10,'Button 3'],[6,13,11,'Button 4']],
  relay:[[2,53,46,'CH1'],[4,48,47,'CH2'],[6,13,11,'CH3'],[8,12,10,'CH4']],
  thermal:[],
  'matrix-led':[[4,48,47,'LED data']],
  'tof-vl53l4cd':[[4,48,47,'XSHUT']],
  'tof-vl53l0x':[[4,48,47,'XSHUT']]
};

for(const [id,rows] of Object.entries(expected)){
  test('Mosaico · partial BSP signals for '+id,()=>{
    const p=mosaicoDriverSignals.find(card=>card.id==='mosaico-'+id);
    assert.ok(p.partial);
    assert.deepEqual(p.revisions,['v1.0','v1.2']);
    assert.match(p.notes[0],/power.*unverified/);
    for(const [label,url] of p.sources){
      assert.ok(label.length);
      assert.match(url,/^https:\/\/github\.com\/esp-mosaico\/esp-mosaico-bsp\/blob\/[a-f0-9]{40}\//);
    }
    for(const [i,slot] of ['H2','H1'].entries()){
      const contacts=p.slots[slot];
      const signals=[...rows,...common].sort(([a],[b])=>a-b).map(r=>[r[0],r[1+i],r[3]]);
      assert.deepEqual(contacts.map(r=>[r.pin,r.gpio,r.signal]),signals);
      assert.match(contacts.find(r=>r.pin===10).detail,i?/high.*0x51/:/low.*0x50/);
      for(const row of contacts){
        assert.ok(row.signal.length<=12&&row.detail.length>0);
        assert.ok(row.pin<=16&&Number.isInteger(row.gpio));
        for(const rev of p.revisions)assert.equal(mosaicoHeaders[rev][slot][row.pin-1].gpio,row.gpio);
      }
    }
    if(id==='joystick'){
      for(const row of p.slots.H1.filter(r=>r.signal.startsWith('Button')))
        assert.match(row.detail,row.pin===9?/high/:/low/);
    }
    if(id.startsWith('tof'))assert.match(p.notes.join(' '),/0x29/);
    if(id==='thermal')assert.match(p.notes.join(' '),/0x33/);
  });
}
