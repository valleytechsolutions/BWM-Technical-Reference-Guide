import test from 'node:test';
import assert from 'node:assert/strict';
import {mosaicoHeaders} from '../src/mosaico-headers.mjs';

// Transcribed by physical row from Espressif's matching BaseBoard-A rear photos.
// Odd pin 1 starts at lower right on H1 and upper left on H2.
const rear={
  H1:[
    ['GND','3V3'],['5V_OUT','5V_IN'],[0,58],[1,59],[5,38],
    [39,40],[10,37],[11,54],[47,52],[46,49]
  ],
  H2:[
    [55,53],[19,48],[18,13],[17,12],[16,14],
    [15,4],[33,1],[34,0],['5V_IN','5V_OUT'],['3V3','GND']
  ]
};

for(const v of ['v1.0','v1.2']){
  const profile=mosaicoHeaders[v];
  test('Mosaico '+v+' · every numbered contact agrees with the rear view',()=>{
    for(const id of ['H1','H2']){
      const pins=profile[id];
      assert.equal(pins.length,20);
      assert.equal(new Set(pins.map(c=>c.signal)).size,20);
      for(const [i,value] of rear[id].flat().entries()){
        const n=id==='H1'?20-i:i+1;
        const c=pins[n-1],gpio=typeof value==='number'?value:null;
        assert.equal(c.pin,n);
        assert.equal(c.gpio,gpio);
        assert.equal(c.signal,gpio===null?value:'GPIO'+value);
        assert.ok(c.detail.trim());
      }
      for(const n of [14,16])assert.match(pins[n-1].detail,v==='v1.0'?/shared I²C0/:/external I²C1/);
      assert.match(pins[16].detail,/input/);
      for(const n of [18,19])assert.match(pins[n-1].detail,/output.*GPIO60 low/);
    }
    assert.equal(new Set(profile.sources.map(row=>row[1])).size,profile.sources.length);
    for(const [,url] of profile.sources)assert.equal(new URL(url).protocol,'https:');
    assert.ok(profile.sources.some(([,url])=>url.includes(v==='v1.0'?'BaseBoard_A_V1_0':'BaseBoard_A_V1_2')));
  });
  test('Mosaico '+v+' · shared resources and disputed alternate functions',()=>{
    const {H1,H2}=profile;
    for(const pin of [1,3,5,7,9])assert.match(H1[pin-1].detail,/codec I²S/);
    assert.match(H1[6].detail,/strap/);
    assert.match(H1[9].detail,/0x51/);
    assert.match(H2[9].detail,/camera D4/);
    assert.match(H1[12].detail,/RX/);
    assert.match(H1[14].detail,/TX/);
    assert.match(H2[12].detail,/D−/);
    assert.match(H2[14].detail,/D\+/);
    for(const c of [H1[9],H2[2]]){
      assert.match(c.detail,/disputed/);
      assert.doesNotMatch(c.detail,/adc|touch|comparator/i);
    }
  });
}
