import assert from 'node:assert/strict';
import test from 'node:test';
import {espExpansion} from '../src/planner-esp-expansion.mjs';

// Reviewed GPIO numbers in bus order. Revisions only share a row where the
// relevant signal numbers agree. Physical contacts are checked separately.
const roles = ['sda','scl','sck','mosi','miso','cs','aux','extra','busy'];
const reviewed = new Map();
function check(family,boards,gpios,uart=[]){
  for(const board of boards.split(' ')){
    const id = family+'-'+board;
    assert.ok(!reviewed.has(id));
    reviewed.set(id,{gpios,uart});
  }
}
const heltec=(...args)=>check('heltec',...args);
heltec('wifi-lora-32-v1',[21,22]);
heltec('wifi-lora-32-v2 wifi-lora-32-v2-1',[23,22]);
heltec('wifi-kit-32-v1',[21,22,18,23,19,27,26,14,22]);
heltec('wifi-kit-32-v2 wifi-kit-32-v2-1',[17,22,18,23,19,27,26,14,22]);
heltec('wifi-lora-32-v3 wifi-lora-32-v3-2 wifi-kit-32-v3 wireless-stick-v3',[4,5,6,7,2,48,47,38,4]);
heltec('wireless-stick-lite-v3',[4,5,6,7,2,48,47,38,4],[17,18]);
heltec('wifi-lora-32-v4 wifi-lora-32-v4-r8',[4,6]);
heltec('wireless-tracker',[4,5]);
heltec('esp32-c3-devboard',[4,5,6,7,3,10,4,5,0]);
heltec('ht-vme213 ht-vme290',[39,38]);
heltec('ht-vmt190',[2,1]);

const m5=(...args)=>check('m5stack',...args);
m5('stamp-s3 stamp-s3a stamp-s3-pin1-27',[13,15,12,11,9,10,4,5,6]);
m5('stamp-s3-pin2-54',[13,15]);
m5('stamp-c5 stamp-c5-dip',[8,9,6,8,9,10,5,1]);
m5('stamp-s3bat stamp-s3bat-dip',[4,5,6,7,8,9,10,11,1]);
m5('m5stamp-c3',[4,5,6,7,1,10,4,5,0]);
m5('stamp-c3u',[4,5,6,7,3,10,4,5,0]);
m5('stamp-pico',[21,22,18,26,36,19,21,22,25]);
m5('atom-matrix-esp32',[23,19]);
m5('atom-echo-smart-speaker',[25,21]);

const lily=(...args)=>check('lilygo',...args);
lily('t-display',[21,22,25,26,27,17,21,22,13]);
lily('t-display-s3',[18,17,12,11,13,10,1,2,21]);
lily('t-display-s3-amoled',[1,2,12,11,13,10,14,1,2]);
lily('t-beam-v1-1',[13,14]);
lily('t-qt-pro-n4r2',[16,48],[17,18]);
lily('t7-c5',[0,1,6,8,9,10,23,24,4]);
lily('t7-c6',[22,23,6,7,18,14,19,20,21]);
lily('t8-c3',[3,5]);
lily('t8-s3',[8,9,6,7,5,14,1,2,21],[17,18]);
lily('t7-s3',[8,5,6,7,4,10,9,11,21]);
lily('lora32-v1-0 lora32-v1-3',[13,23]);
lily('lora32-v2-1-6-t3-v1-6-1 t3-v1-8-sx1280-2-4ghz',[21,22]);
lily('t3-s3-v1-2 t3-s3-v1-3 t3-s3-lr1121',[47,48]);

const ada=(...args)=>check('adafruit',...args);
ada(['feather-esp32-s2','feather-esp32-s2-with-bme280-sensor','feather-esp32-s3-4mb-flash-2mb-psram',
  'feather-esp32-s3-8mb-flash-no-psram','feather-esp32-s2-with-tft','feather-esp32-s3-tft-psram',
  'esp32-s2-reverse-tft-feather','esp32-s3-reverse-tft-feather'].join(' '),[5,6,12,11,6,10,9,8,14],[17,18]);
ada('feather-esp32-c6-4mb-flash-no-psram',[19,18,21,22,23,14,7,3,2]);
ada('feather-huzzah32',[23,22,14,18,19,27,26,25,21],[17,16]);
ada('feather-esp32-v2',[22,20,14,19,21,27,26,25,4]);
ada('feather-huzzah-esp8266',[4,5]);
ada('huzzah32-breakout',[21,22,18,23,19,27,26,25,4],[17,16]);
ada('itsybitsy-esp32',[25,27,19,21,22,14,25,26,27]);
ada('qt-py-esp32-c3',[5,6,10,7,3,4,5,6,1]);
ada('qt-py-esp32-s2-including-ufl-version',[7,6,36,35,37,8,9,7,6],[17,18]);
ada('qt-py-esp32-pico',[4,33,14,13,27,26,25,4,33]);
ada('metro-esp32-s2',[33,34,12,11,9,10,8,7,6],[17,18]);
ada('metro-esp32-s3',[47,48,12,11,9,10,8,7,6],[17,18]);

const wave=(...args)=>check('waveshare',...args);
wave('esp32-c3-zero',[4,5,6,7,3,1,4,5,0]);
wave('esp32-c6-zero esp32-c6-zero-b',[18,19,20,21,2,14,3,22,18]);
wave('esp32-h2-zero esp32-h2-dev-kit-n4',[10,11,4,5,0,1,10,11,12]);
wave('esp32-s3-zero',[8,9,12,11,13,10,4,5,6]);
wave('esp32-s3-tiny esp32-s3-pico esp32-s3-dev-kit-n8r8',[8,9,12,11,13,10,4,5,6],[17,18]);
wave('esp32-s2-pico',[6,7,10,11,12,13,4,5,8],[2,3]);
wave('esp32-c6-dev-kit-n8',[18,19,6,7,2,10,20,21,22]);
check('dfrobot','beetle-esp32-c3',[4,5,4,6,5,7,1,0,3]);
check('dfrobot','firebeetle-2-esp32-s3',[1,2,17,15,16,14,6,5,4]);
check('dfrobot','firebeetle-2-esp32-c5-dfr1222',[9,10,23,24,8,6,4,5,9]);
check('sunton-cyd','2432s028r',[27,22]);

test('ESP expansion profiles have unique review and catalog keys',()=>{
  assert.deepEqual(espExpansion.map(h=>h.id).sort(),[...reviewed.keys()].sort());
  assert.equal(new Set(espExpansion.map(h=>h.record)).size,reviewed.size);
});
for(const {id,pins,sources} of espExpansion){
  test(id+' uses the reviewed signals and separate rail contacts',()=>{
    const {gpios,uart}=reviewed.get(id);
    const expected={};
    gpios.forEach((n,i)=>{expected[roles[i]]='GPIO'+n;});
    uart.forEach((n,i)=>{expected[i?'rx':'tx']='GPIO'+n;});
    assert.match(pins.power[0],/^3V3?$/);
    assert.equal(pins.gnd[0],'GND');
    const {power,gnd,...actual}=pins;
    assert.deepEqual(Object.fromEntries(Object.entries(actual).map(([k,[v]])=>[k,v])),expected);
    for(const keys of [roles.slice(0,2),roles.slice(2),['tx','rx']]){
      const bus=[power,gnd,...keys.map(k=>pins[k]).filter(Boolean)];
      for(const i of [0,1])assert.equal(new Set(bus.map(c=>c[i])).size,bus.length);
    }
    for(const [,url] of sources)assert.equal(new URL(url).protocol,'https:');
  });
}

const entry=id=>espExpansion.find(h=>h.id===id);
function positions(id,expected){
  const pins=entry(id).pins;
  const keys=['power','gnd',...roles,'tx','rx'];
  assert.deepEqual(keys.filter(k=>pins[k]).map(k=>pins[k][1]),expected.split('/'));
}
test('Board revisions preserve connector orientation',()=>{
  positions('sunton-cyd-2432s028r','CN1 row 4/CN1 row 1/CN1 row 3/P3 row 3');
  positions('heltec-wifi-lora-32-v3-2','J3.2/J3.1/J3.15/J3.16/J3.17/J3.18/J3.13/J2.14/J2.13/J3.11/J3.15');
  positions('heltec-wifi-kit-32-v3','J3.2/J3.1/J2.15/J2.14/J2.13/J2.12/J2.17/J3.5/J3.6/J3.12/J2.15');
  positions('m5stack-stamp-s3-pin2-54','Right 1/Right 6/Left 8/Left 9');
  positions('m5stack-stamp-s3-pin1-27','Right 1/Right 11/Left 15/Left 17/Left 14/Left 12/Left 9/Left 10/Left 4/Left 5/Left 6');
  positions('m5stack-atom-echo-smart-speaker','Left 1/Right 4/Right 2/Right 1');
  positions('lilygo-t7-s3','Inner L8/Outer L1/Inner L6/Inner L7/Outer R10/Inner R10/Outer R6/Inner L10/Outer L9/Outer L10/Outer L8');
  positions('waveshare-esp32-s3-pico','Pin 36/Pin 38/Pin 32/Pin 34/Pin 2/Pin 1/Pin 4/Pin 35/Pin 26/Pin 27/Pin 29/Pin 9/Pin 10');
  positions('adafruit-esp32-s2-reverse-tft-feather','3V/GND/D5/D6/D12/D11/D6/D10/D9/A5/A4/A1/A0');
  positions('dfrobot-firebeetle-2-esp32-c5-dfr1222','3V3/GND/SDA/SCL/SCK/MO/D2/D12/A3/A4/SDA');
});
test('Shared OLED and battery monitor addresses remain reserved',()=>{
  for(const id of ['lilygo-lora32-v2-1-6-t3-v1-6-1','lilygo-t3-v1-8-sx1280-2-4ghz'])
    assert.deepEqual(entry(id).reservedAddresses,['0x3C']);
  assert.deepEqual(entry('adafruit-metro-esp32-s2').reservedAddresses,['0x36','0x0B']);
  for(const id of ['adafruit-feather-esp32-c6-4mb-flash-no-psram','adafruit-metro-esp32-s3'])
    assert.deepEqual(entry(id).reservedAddresses,['0x36']);
});
