import test from 'node:test';
import assert from 'node:assert/strict';
import {slotPlan,readSlots,slotRoute,expansions,slots,padNumber} from '../src/mosaico-plan.mjs';
import {mosaicoBoards,pendingBoard} from '../src/mosaico-boards.mjs';

test('every Mosaico selection preserves the exact revision, active header and mating contacts',()=>{
  const choices=['',...expansions.map(c=>c.id)];
  assert.equal(choices.length,10);
  let full=0,partial=0,held=0;
  for(const board of mosaicoBoards)for(const left of choices)for(const right of choices)for(const header of slots){
    const selection=[board.id,left,right,header];
    assert.deepEqual(readSlots(slotRoute(selection)),selection);
    const p=slotPlan(...selection);
    const incomplete=[left,right].some(id=>id&&!['mosaico-camera-v1-2','mosaico-camera-v1-4','mosaico-interaction'].includes(id));
    const conflict=right.startsWith('mosaico-camera')||(left&&right&&incomplete);
    if(conflict){
      held++;
      assert.ok(p.reason);
      assert.deepEqual(p.rows,[]);
      continue;
    }
    if(incomplete)partial++;else full++;
    assert.equal(p.reason,'');
    assert.equal(p.board.revision,board.revision);
    assert.equal(p.rows.length,40);
    assert.equal(new Set(p.rows.map(r=>r.slot+'.'+r.pin)).size,40);
    for(const r of p.rows){
      if(r.card&&!r.card.partial)assert.ok(r.contact);
      if(r.contact){
        assert.equal(r.gpio,r.contact.gpio);
        assert.equal(r.pin,r.contact.pin);
      }
      if(r.card?.partial&&r.pin>=17)assert.equal(r.contact,undefined);
    }
    assert.ok(p.sources.length>=4);
    assert.equal(new Set(p.sources.map(x=>x[1])).size,p.sources.length);
  }
  assert.deepEqual({full,partial,held},{full:32,partial:48,held:320});
});

test('rear faces are opposing 2 × 10 connectors with unambiguous pin 1',()=>{
  const rear=s=>Array.from({length:20},(_,i)=>padNumber(s,Math.floor(i/2),i%2));
  assert.deepEqual(rear('H1'),[20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]);
  assert.deepEqual(rear('H2'),[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20]);
});

test('unknown, ambiguous and incompatible deep links never imply a replacement plan',()=>{
  const route='?tab=planner&host=esp-mosaico-v1-0';
  for(const tail of ['&host=esp32','&header=x','&h2=a&h2=b','&h1=mosaico-camera-v1-4','&h1=unknown','&module=bme280','&add=oled-091','&tab=planner']){
    const result=slotPlan(...readSlots(route+tail));
    assert.ok(result.reason,tail);
    assert.equal(result.rows.length,0);
  }
  assert.ok(slotPlan(pendingBoard).reason);
  assert.equal(readSlots('?tab=planner&host=esp32&module=nrf24'),null);
  assert.equal(readSlots(route+'&h1=mosaico-interaction')[3],'H1');
  assert.equal(slotPlan('esp-mosaico-v1-0','mosaico-interaction','mosaico-interaction').cards.length,2);
});
