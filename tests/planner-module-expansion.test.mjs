import assert from 'node:assert/strict';
import test from 'node:test';
import {moduleExpansion} from '../src/planner-module-expansion.mjs';
import {safeSourceURL} from '../src/hardware-links.mjs';

// Separate transcription from the manufacturer pin tables. Review each new
// SKU individually. In particular, a chip name does not determine its address.
const vectors = [
  // Supply first. Unused trailing contacts aren't needed for these checks.
  ['3V3 GND SCL SDA', {
    'dfrobot-sen0693': [0x69],
    'dfrobot-sen0695': [0x69, 0x15],
    'dfrobot-sen0697': [0x69, 0x15, 0x47],
    'dfrobot-sen0515': [0x53],
    'dfrobot-sen0344': [0x57]
  }],
  ['VCC GND SCL SDA', {
    'dfrobot-sen0629': [0x76], 'dfrobot-sen0527': [0x38], 'dfrobot-sen0516': [0x63],
    'dfrobot-sen0365': [0x39], 'dfrobot-sen0371': [0x76], 'dfrobot-sen0372': [0x76],
    'dfrobot-sen0373': [0x68], 'dfrobot-sen0375': [0x76], 'dfrobot-sen0378': [0x29],
    'dfrobot-sen0403': [0x39], 'dfrobot-sen0414': [0x70], 'dfrobot-sen0427': [0x29],
    'dfrobot-sen0428': [0x44], 'dfrobot-sen0435': [0x1F], 'dfrobot-dfr0998': [0x32],
    'dfrobot-sen0330': [0x45], 'dfrobot-sen0331': [0x45], 'dfrobot-sen0332': [0x45],
    'dfrobot-sen0333': [0x45]
  }],
  ['Vcc GND SCL SDA', {'adafruit-ina260': [0x40]}],
  ['VIN GND SCL SDA', {'adafruit-rv-8803': [0x32]}],
  ['VIN 3Vo GND SCL SDA', {'adafruit-stcc4': [0x64], 'adafruit-emc2101': [0x4C]}],
  ['VDD VIN GND SDA SCL', {'pololu-vl6180x': [0x29], 'pololu-vl53l0x': [0x29]}],
  ['SCL SDA GND VIN VDD', {'pololu-minimu-9': [0x6B, 0x1E]}]
];

test('additional modules keep exact board supply contacts, header order and all I²C addresses', () => {
  const tested = new Set();
  for (const [header, entries] of vectors) {
    for (const [id, addresses] of Object.entries(entries)) {
      const m = moduleExpansion.find(item => item.id === id);
      assert.ok(m, id);
      assert.equal(m.bus, 'I²C', id);
      const power = id.startsWith('pololu-') ? 'VIN' : header.split(' ')[0];
      assert.deepEqual(m.contacts, {power, gnd: 'GND', sda: 'SDA', scl: 'SCL'}, id);
      assert.ok(m.note.includes(header), id);
      assert.match(m.setup, /3\.3 V/);
      assert.match(m.setup, /pull-up/);
      assert.match(m.address, /^0x[0-9A-F]{2}$/);
      assert.equal(Number(m.address), addresses[0], id);
      assert.deepEqual((m.addresses || [m.address]).map(Number), addresses, id);
      for (const addr of m.addresses || [m.address]) assert.ok(m.setup.includes(addr), id);
      assert.ok(m.sources.length > 0, id);
      for (const [label, url] of m.sources) {
        assert.ok(label && safeSourceURL(url) && url.startsWith('https://'), id + ' ' + url);
      }
      assert.ok(!tested.has(id));
      tested.add(id);
    }
  }
  assert.equal(tested.size, moduleExpansion.length);
});

test('version-specific restrictions are visible for ambiguous sensor and supply labels', () => {
  const module = id => moduleExpansion.find(m => m.id === id);
  assert.match(module('dfrobot-sen0629').spare, /R3.*SDO low/);
  assert.match(module('dfrobot-sen0428').spare, /AD1B/);
  assert.match(module('dfrobot-sen0435').spare, /A0.*A1.*A2 high/);
  assert.match(module('dfrobot-sen0515').note, /lower four/);
  assert.match(module('dfrobot-sen0344').note, /V2\.0.*Left edge/);
  assert.match(module('dfrobot-sen0378').note, /Back face/);
  assert.match(module('adafruit-stcc4').spare, /private bus/);
  assert.match(module('adafruit-emc2101').spare, /Do not connect a fan/);
  assert.match(module('adafruit-ina260').spare, /current terminals disconnected/);
  assert.equal(module('adafruit-rv-8803').type, 'Clock');
  assert.equal(module('dfrobot-dfr0998').type, 'Clock');
});
