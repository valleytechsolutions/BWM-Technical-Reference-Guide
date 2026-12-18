import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mosaicoExpansions} from '../src/mosaico-expansions.mjs';

// Numeric host contact order from the ESP-Mosaico BaseBoard-A drawings.
// The four rails at the end are never GPIOs, including when the PCB is NC.
const host={
  H1:[49,46,52,47,54,11,37,10,40,39,38,5,59,1,58,0,null,null,null,null],
  H2:[55,53,19,48,18,13,17,12,16,14,15,4,33,1,34,0,null,null,null,null]
};
const byId=new Map(mosaicoExpansions.map(m=>[m.id,m]));

test('Mosaico expansion references identify both hosts and all twenty contacts on each supported slot',()=>{
  assert.equal(mosaicoExpansions.length,3);
  assert.equal(byId.size,3);
  for(const m of mosaicoExpansions){
    assert.deepEqual(m.revisions,['v1.0','v1.2']);
    assert.ok(m.sources.some(([,link])=>link.endsWith('.pdf')));
    for(const [label,link] of m.sources){
      assert.ok(label);
      const url=new URL(link);
      assert.equal(url.protocol,'https:');
      assert.ok(['docs.espressif.com','dl.espressif.com'].includes(url.hostname)||
        (url.hostname==='github.com' && url.pathname.startsWith('/esp-mosaico/esp-mosaico-bsp/blob/')));
    }
    for(const [slot,rows] of Object.entries(m.slots)){
      assert.deepEqual(rows.map(r=>r.pin),Array.from({length:20},(_,i)=>i+1));
      assert.deepEqual(rows.map(r=>r.gpio),host[slot]);
      assert.ok(rows.every(r=>r.signal && r.detail));
      assert.deepEqual(rows.slice(18).map(r=>r.signal),['VCC_3V3','GND']);
      assert.equal(rows[16].signal,'NC');
    }
  }
});

for(const [id,sensor,mhz] of [['mosaico-camera-v1-2','OV3640',24],['mosaico-camera-v1-4','SC101IOT',20]]){
  test(sensor+' uses the H2 DVP and SCCB map, with no GPIO for XCLK or 5 V load',()=>{
    const m=byId.get(id);
    assert.ok(m.name.includes(sensor));
    assert.ok(m.notes.join(' ').includes(mhz+' MHz'));
    assert.ok(m.sources.some(([,link])=>link.includes(sensor+'_CameraBoard') && link.endsWith('.pdf')));
    assert.deepEqual(Object.keys(m.slots),['H2']);
    const rows=m.slots.H2;
    assert.deepEqual(rows.map(r=>r.signal),[
      'VSYNC','RESET','DE / HREF','PWDN','DVP_D6','DVP_D7','PCLK','DVP_D5','DVP_D0','DVP_D4',
      'DVP_D1','DVP_D3','DVP_D2','SCCB_SCL','FLASH','SCCB_SDA','NC','NC','VCC_3V3','GND'
    ]);
    // Confirm the data bus in bit order, independently of header numbering.
    assert.deepEqual(Array.from({length:8},(_,bit)=>rows.find(r=>r.signal==='DVP_D'+bit).gpio),
      [16,15,33,4,14,12,18,13]);
    assert.match(rows[14].detail,/open-drain/i);
    assert.match(m.notes.join(' '),/fixed at 0x50/);
    assert.match(m.notes.join(' '),/USB Serial\/JTAG/);
  });
}

test('Interaction V1.0 preserves CN1 numbering after rotation and uses separate LED power',()=>{
  const m=byId.get('mosaico-interaction');
  assert.deepEqual(Object.keys(m.slots).sort(),['H1','H2']);
  const signals=['NC','LDR','NC','IR','NC','KEY_L','NC','KEY_R','NC','EEPROM A0',
    'WS2812','PIR','NC','SCL','NC','SDA','NC','5V_OUT','VCC_3V3','GND'];
  const observed={};
  for(const [slot,rows] of Object.entries(m.slots)){
    assert.deepEqual(rows.map(r=>r.signal),signals);
    observed[slot]=rows.filter(r=>r.signal!=='NC'&&r.gpio!==null).map(r=>r.gpio);
    assert.match(rows[17].detail,/LED/);
  }
  assert.deepEqual(observed.H2,[53,48,13,12,14,15,4,1,0]);
  assert.deepEqual(observed.H1,[46,47,11,10,39,38,5,1,0]);
  assert.match(m.slots.H2[9].detail,/Low.*0x50/);
  assert.match(m.slots.H1[9].detail,/High.*0x51/);
  // All supported pairings share only the intended clock and data lines.
  for(const left of mosaicoExpansions){
    const used=left.slots.H2.filter(r=>r.signal!=='NC').map(r=>r.gpio);
    assert.deepEqual(observed.H1.filter(io=>used.includes(io)),[1,0]);
  }
});
