import assert from 'node:assert/strict';
import test from 'node:test';
import {espHosts} from '../src/planner-hosts.mjs';

// Independent contact check in signal order. Each role has a board contact
// and a routed GPIO, so changing either requires reviewing the board guide.
// Reuse of I²C pins for SPI controls is safe only for single-peripheral plans.
const order = ['sda','scl','sck','mosi','miso','cs','aux','extra','busy','tx','rx'];
const s2s3 = [8,9,12,11,13,10,4,5,6];
const c3 = [4,5,6,7,3,10,4,5,0];
const c2 = [4,5,6,7,2,10,4,5,3];
const c5 = [23,24,6,8,9,10,23,24,4];
const s31 = [10,11,12,13,14,15,16,17,10];
const xiaoS3 = [[5,6,7,9,8,1,2,4,5],'3V3 GND D4 D5 D8 D10 D9 D0 D1 D3 D4'];
const d1 = [[4,5],'3V3 G D2 D1'];
const node = [[4,5],'3V3 GND D2 D1'];
const fixtures = {
  'esp32-c3-devkitc-02':[c3,'J1.2 J1.1 J1.6 J1.7 J1.8 J1.9 J3.5 J3.7 J1.6 J1.7 J3.2'],
  'esp32-c3-devkitm-1':[c3,'J1.2 J1.1 J3.11 J3.10 J3.9 J3.8 J1.5 J1.11 J3.11 J3.10 J1.9'],
  'esp32-c5-devkitc-1-v1-1':[c5,'J1.1 J1.15 J3.5 J3.4 J1.10 J3.9 J3.8 J3.7 J3.5 J3.4 J1.5'],
  'esp32-c5-devkitc-1-v1-2':[c5,'J1.1 J1.15 J3.5 J3.4 J1.7 J1.9 J1.10 J1.11 J3.5 J3.4 J3.8'],
  'esp32-c6-devkitm-1':[[18,19,6,7,2,14,20,21,18],'J1.1 J1.13 J3.9 J3.8 J1.10 J1.11 J1.3 J1.12 J3.7 J3.6 J3.9'],
  'esp32-c61-devkitc-1-v1-0':[[23,24,6,22,2,4,23,24,5],'J1.1 J1.15 J3.5 J3.4 J1.5 J3.6 J1.12 J1.3 J3.5 J3.4 J1.4'],
  'esp32-c61-devkitc-1-v2-0':[[23,24,6,22,2,25,26,27,28],'J1.1 J1.15 J3.5 J3.4 J1.5 J3.6 J1.12 J3.10 J3.9 J3.8 J3.7'],
  'esp32-s2-devkitc-1':[s2s3,'J1.1 J1.22 J1.12 J1.15 J1.18 J1.17 J1.19 J1.16 J1.4 J1.5 J1.6'],
  'esp32-s2-devkitm-1':[s2s3,'J1.1 J1.21 J1.10 J1.11 J1.14 J1.13 J1.15 J1.12 J1.6 J1.7 J1.8'],
  'esp32-s3-devkitm-1':[[...s2s3,17,18],'J1.1 J1.22 J1.10 J1.11 J1.14 J1.13 J1.15 J1.12 J1.6 J1.7 J1.8 J1.19 J1.20'],
  'esp8684-devkitc-02':[c2,'J1.2 J1.1 J1.6 J1.7 J1.8 J1.9 J3.4 J3.7 J1.6 J1.7 J3.5'],
  'esp8684-devkitm-1-v1-1':[c2,'J1.2 J1.1 J3.11 J3.10 J3.9 J3.8 J1.4 J1.11 J3.11 J3.10 J1.5'],
  'esp32-devkitm-1':[[21,22,18,23,19,27,26,25,21],'2 1 31 30 27 28 29 14 13 12 31','Pin '],
  'esp32-pico-devkitm-2':[[21,22,14,13,19,27,26,25,21],'J2.18 J2.17 J2.2 J2.3 J3.9 J3.11 J2.4 J3.8 J3.5 J3.4 J2.2'],
  'esp32-h2-devkitm-1':[[10,11,4,5,0,1,10,11,12],'J1.1 J1.13 J3.4 J3.5 J1.9 J1.10 J1.3 J1.4 J3.4 J3.5 J3.7'],
  'xiao-c3':[[6,7,6,7,3,10,4,5],'3V3 GND D4 D5 D4 D5 D1 D10 D2 D3'],
  'xiao-c5':[[23,24,8,10,9,1,23,24,0],'3V3 GND D4 D5 D8 D10 D9 D0 D4 D5 D1'],
  'xiao-c6':[[22,23,19,18,20,21,2,22,23],'3V3 GND D4 D5 D8 D10 D9 D3 D2 D4 D5'],
  'xiao-s3-plus':xiaoS3,
  'xiao-s3-sense':xiaoS3,
  'lolin-d1-mini':d1,
  'lolin-d1-mini-lite':d1,
  'lolin-d1-mini-pro':d1,
  'nodemcu-devkit-0-9':node,
  'nodemcu-devkit-1-0':node,
  'weact-s31-a':[s31,'H2.23 H2.24 H1.12 H1.11 H1.14 H1.13 H1.16 H1.15 H1.18 H1.17 H1.12'],
  'wt-s31-tiny':[s31,'18 1 10 11 12 13 14 15 16 17 10','H1 row '],
  'waveshare-c5-mini-kit':[[23,24,4,8,9,10,23,24,5],'3V3 GND IO23 IO24 IO4 IO8 IO9 IO10 IO23 IO24 IO5'],
  'waveshare-c5-pico':[[4,5,1,8,9,10,4,5,0],'3V3 GND GP4 GP5 GP1 GP8 GP9 GP10 GP4 GP5 GP0'],
  'waveshare-c5-zero':[[4,5,6,8,9,10,4,5,0],'3V3 GND IO4 IO5 IO6 IO8 IO9 IO10 IO4 IO5 IO0'],
  'weact-studio-c5-a':[c5,'3V3 G IO23 IO24 IO6 IO8 IO9 IO10 IO23 IO24 IO4'],
  'waveshare-esp32-s31-zero':[[2,3,46,47,48,49,50,51,6],'3V3 G IO2 IO3 IO46 IO47 IO48 IO49 IO50 IO51 IO6']
};

test('ESP board revisions have complete and distinct fixture coverage',()=>{
  assert.deepEqual(espHosts.map(h=>h.id).sort(),Object.keys(fixtures).sort());
});

for(const {id,pins} of espHosts){
  test(id+' routes only reviewed board contacts',()=>{
    const [gpios,positions,prefix='']=fixtures[id];
    const [power,gnd,...signals]=positions.split(' ').map(v=>prefix+v);
    const expected={power:['3V3',power],gnd:['GND',gnd]};
    gpios.forEach((n,i)=>{expected[order[i]]=['GPIO'+n,signals[i]];});
    assert.deepEqual(pins,expected);
    for(const bus of [order.slice(0,2),order.slice(2,9),order.slice(9)]){
      const contacts=['power','gnd',...bus].map(k=>pins[k]).filter(Boolean);
      for(const i of [0,1])assert.equal(new Set(contacts.map(p=>p[i])).size,contacts.length);
    }
  });
}
