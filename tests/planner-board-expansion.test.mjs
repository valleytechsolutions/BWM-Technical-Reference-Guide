import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {boardExpansion} from '../src/planner-board-expansion.mjs';
const byId = new Map(boardExpansion.map(h=>[h.id,h]));
const signals = 'sda scl miso mosi sck cs aux extra busy tx rx'.split(' ');
const check = (h, expected) => {
  assert.ok(h);
  assert.deepEqual(signals.map(key=>h.pins[key]?.[0] || '-'), expected.split(' '),h.id);
};

test('each expansion board has a distinct route, catalog record and usable contacts',()=>{
  const file = new URL('../library/catalog.json',import.meta.url);
  const catalog = existsSync(file) && new Map(JSON.parse(readFileSync(file,'utf8')).boards.map(x=>[x.id,x]));
  assert.equal(byId.size,boardExpansion.length);
  assert.equal(new Set(boardExpansion.map(b=>b.record)).size,boardExpansion.length);
  for(const h of boardExpansion){
    assert.match(h.id,/^[a-z0-9-]+$/);
    assert.ok(h.name.length<=32,h.id);
    assert.ok(h.sources.every(([caption,url])=>caption && new URL(url).protocol==='https:'));
    if(catalog)assert.ok(catalog.get(h.record)?.assets.length,h.record);
    assert.match(h.pins.power[0],/^\+?3V3$/);
    assert.equal(h.pins.gnd[0],'GND');
    const pins=Object.values(h.pins);
    for(const i of [0,1])assert.equal(new Set(pins.map(pin=>pin[i])).size,pins.length,h.id);
    for(const addr of h.reservedAddresses)assert.match(addr,/^0x[0-7][0-9A-F]$/);
  }
});

test('Pico boards and Ethernet variants leave the GP16–21 group unused',()=>{
  for(const h of boardExpansion.filter(x=>x.pins.power[1]==='Pin 36')){
    check(h,'GP4 GP5 GP8 GP11 GP10 GP9 GP12 GP13 GP14 GP0 GP1');
    assert.equal(h.busNames.SPI,'SPI1');
    assert.equal(h.pins.gnd[1],'Pin 38');
    assert.deepEqual(signals.map(s=>h.pins[s][1]),[6,7,11,15,14,12,16,17,19,1,2].map(x=>'Pin '+x));
  }
  assert.equal(byId.get('wiznet-w55rp20-evb-pico').pins.miso[1],'Pin 11');
});

test('Pimoroni Tiny and compact Waveshare boards use the two side rows',()=>{
  for(const h of boardExpansion.filter(x=>x.pins.power[1]==='Left 3')){
    check(h,'GP2 GP3 GP4 GP7 GP6 GP5 GP26 GP27 GP28 GP0 GP1');
    assert.equal(h.busNames['I²C'],'I²C1');
    assert.equal(h.pins.gnd[1],'Left 2');
    assert.deepEqual([h.pins.aux[1],h.pins.extra[1],h.pins.busy[1]],['Left 7','Left 6','Left 5']);
  }
});

test('Arduino MKR and Nano edge labels follow each family and Serial1 direction',()=>{
  for(const h of boardExpansion.filter(x=>x.id.startsWith('arduino-mkr'))){
    check(h,'D11 D12 D10 D8 D9 D2 D3 D4 D5 D14 D13');
    assert.equal(h.pins.power[1],'Right 3');
    assert.equal(h.pins.gnd[1],'Right 4');
  }
  for(const h of boardExpansion.filter(x=>x.id.startsWith('arduino-nano'))){
    check(h,'A4 A5 D12 D11 D13 D10 D9 D8 D7 D0 D1');
    assert.equal(h.pins.gnd[1],'Left 14');
  }
  check(byId.get('arduino-rp2040-nano-rp2040-connect'),'A4 A5 D12 D11 D13 D10 D9 D8 D7 D1 D0');
  assert.deepEqual(byId.get('arduino-mkr-wifi-1010').reservedAddresses,['0x60','0x6B']);
});

test('Feather variants retain their own SPI controller and reserved interfaces',()=>{
  check(byId.get('adafruit-feather-rp2040'),'GP2 GP3 GP20 GP19 GP18 GP10 GP9 GP11 GP12 GP0 GP1');
  check(byId.get('adafruit-feather-rp2040-adalogger'),'GP2 GP3 GP8 GP15 GP14 GP10 GP9 GP11 GP12 GP0 GP1');
  check(byId.get('adafruit-feather-rp2350'),'GP2 GP3 GP20 GP23 GP22 GP10 GP9 GP11 GP4 GP0 GP1');
  for(const key of ['can-bus','rfm69','rfm95'])check(byId.get('adafruit-feather-rp2040-'+key),'GP2 GP3 - - - - - - - GP0 GP1');
  assert.deepEqual(byId.get('adafruit-feather-rp2040-prop-maker').reservedAddresses,['0x18']);
  check(byId.get('adafruit-qt-py-rp2040'),'GP24 GP25 GP4 GP3 GP6 GP29 GP28 GP27 GP26 - -');
  check(byId.get('adafruit-kb2040'),'GP2 GP3 GP20 GP19 GP18 GP4 GP5 GP6 GP7 GP0 GP1');
  check(byId.get('adafruit-itsybitsy-rp2040'),'GP2 GP3 GP20 GP19 GP18 GP8 GP7 GP9 GP10 GP0 GP1');
  check(byId.get('adafruit-qt-py-samd21'),'SDA SCL MISO MOSI SCK A0 A1 A2 A3 TX RX');
});
