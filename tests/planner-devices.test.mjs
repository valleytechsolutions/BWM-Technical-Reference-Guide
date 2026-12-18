import assert from 'node:assert/strict';
import test from 'node:test';
import {deviceHosts} from '../src/planner-devices.mjs';
import {modules, planWiring} from '../src/wiring-planner.mjs';

// Independent contact lists from the manufacturers' component-face drawings.
// This deliberately uses physical order, unlike the planner's role-first API.
const host = id => {
  const result = deviceHosts.find(h => h.id === id);
  assert.ok(result, id);
  return result;
};

test('Seeed XIAO models use only the documented outer pads and the 3V3 rail', () => {
  // D0 through D10, down the left edge and up the right from the top left with USB up.
  const models = [
    ['rp2040 rp2040-plus', 'GPIO26 GPIO27 GPIO28 GPIO29 GPIO6 GPIO7 GPIO0 GPIO1 GPIO2 GPIO4 GPIO3'],
    ['rp2350', 'GPIO26 GPIO27 GPIO28 GPIO5 GPIO6 GPIO7 GPIO0 GPIO1 GPIO2 GPIO4 GPIO3'],
    ['samd21 samd21-plus', 'PA02 PA04 PA10 PA11 PA08 PA09 PB08 PB09 PA07 PA05 PA06'],
    ['ra4m1', 'P014 P000 P001 P002 P206 P100 P302 P301 P111 P110 P109'],
    ['mg24 mg24-sense', 'PC00 PC01 PC02 PC03 PC04 PC05 PC06 PC07 PA03 PA04 PA05'],
    ['nrf52840 nrf52840-plus nrf52840-sense nrf52840-sense-plus',
      'P0.02 P0.03 P0.28 P0.29 P0.04 P0.05 P1.11 P1.12 P1.13 P1.14 P1.15']
  ];
  for (const [variants, labels] of models) for (const variant of variants.split(' ')) {
    const {pins, id} = host('xiao-' + variant);
    assert.deepEqual(pins.power, ['3V3', 'Right 3'], id);
    assert.deepEqual(pins.gnd, ['GND', 'Right 2'], id);
    const chip = labels.split(' ');
    for (const [role, pad] of Object.entries({
      sda: 4, scl: 5, mosi: 10, miso: 9, sck: 8, tx: 6, rx: 7, cs: 0, aux: 1, extra: 2, busy: 3
    })) assert.deepEqual(pins[role], [chip[pad], 'D' + pad], id + ' ' + role);
  }
});

test('PJRC cards use Wire, SPI and Serial1 defaults with model-specific 3.3 V ceilings', () => {
  for (const suffix of ['lc', '3-0', '3-1', '3-2', '3-5', '3-6', '4-0', '4-1']) {
    const {id, pins, note, lowCurrent} = host('teensy-' + suffix);
    const limit = ['lc', '3-0', '3-1'].includes(suffix) ? 100 : 250;
    assert.equal(lowCurrent, limit === 100, id);
    assert.ok(note.includes(limit + ' mA'), id);
    assert.equal(pins.power[0], '3.3V', id);
    assert.equal(pins.gnd[0], 'GND', id);
    for (const [role, pad] of Object.entries({
      rx: 0, tx: 1, busy: 7, extra: 8, aux: 9, cs: 10, mosi: 11, miso: 12, sck: 13, sda: 18, scl: 19
    })) assert.deepEqual(pins[role], [String(pad), 'Pad ' + pad], id + ' ' + role);
  }
});

test('Raspberry Pi 40-pin GPIO header keeps physical numbers distinct from BCM signals', () => {
  const models = ['3-model-a', 'rpi3-b', '3-model-b', '4-model-b', '5', '500', '500-plus',
    'zero', 'zero-w', 'zero-wh', 'zero-2-w'];
  for (const suffix of models) {
    const {id, pins, busNames} = host('pi-' + suffix);
    assert.equal(busNames['I²C'], 'I²C1', id);
    assert.equal(busNames.SPI, 'SPI0', id);
    for (const [role, contact, label] of [
      ['power', 1, '3V3'], ['sda', 3, 'BCM2'], ['scl', 5, 'BCM3'], ['gnd', 6, 'GND'],
      ['busy', 16, 'BCM23'], ['extra', 18, 'BCM24'], ['mosi', 19, 'BCM10'], ['miso', 21, 'BCM9'],
      ['aux', 22, 'BCM25'], ['sck', 23, 'BCM11'], ['cs', 24, 'BCM8']
    ]) assert.deepEqual(pins[role], [label, 'Pin ' + contact], id + ' ' + role);
  }
});

test('M5Stack underside headers avoid 5 V and the S3 onboard IMU bus', () => {
  for (const id of ['atom-lite', 'atoms3', 'atoms3-lite', 'atoms3r']) {
    const lite = id === 'atom-lite';
    assert.deepEqual(host(id).pins, {
      power: ['3V3', 'Left 1'], gnd: ['GND', 'Right 4'],
      sda: lite ? ['G25', 'Right 2'] : ['G5', 'Left 2'],
      scl: lite ? ['G21', 'Right 1'] : ['G6', 'Left 3']
    }, id);
  }
});

test('Cardputer EXT pin 6 supplies 5VOUT, never pin 2 or the JP3 numbering', () => {
  for (const [id, sda, scl] of [['cardputer-adv', 'G8', 'G9'], ['cardputer-zero', 'G2', 'G3']]) {
    const card = host(id);
    assert.equal(card.supply, '5VOUT', id);
    assert.deepEqual(card.pins, {
      gnd: ['GND', 'EXT.4'], power: ['5VOUT', 'EXT.6'],
      sda: [sda, 'EXT.8'], scl: [scl, 'EXT.10']
    }, id);
    assert.match(card.note, /5VIN/);
    assert.match(card.note, /0x3C/);
  }
});

// Waveshare SKU 14657, P1 row. U2 regulates VCC, R1/R2 pull to the local 3V3.
test('Cardputer EXT output reaches only the regulator input of the reviewed OLED', () => {
  for (const id of ['cardputer-adv', 'cardputer-zero']) {
    const allowed = modules.filter(m => planWiring(id, m.id)).map(m => m.id);
    assert.deepEqual(allowed, ['oled-091'], id);
    const plan = planWiring(id, 'oled-091');
    assert.equal(plan.module.address, '0x3C');
    assert.ok(plan.ext);
    assert.match(plan.power, /3\.3 V/);
    assert.deepEqual(Object.fromEntries(plan.rows.map(r => [r.location, [r.pin, r.signal]])), {
      'EXT.4': ['P1.3 · GND', 'GND'],
      'EXT.6': ['P1.4 · VCC', '5 V'],
      'EXT.8': ['P1.2 · SDA', 'SDA'],
      'EXT.10': ['P1.1 · SCL', 'SCL']
    });
  }
});

test('Flipper Zero v2 uses the external SPI1, I²C3 and USART1 signals', () => {
  const {pins, busNames} = host('flipper-zero');
  assert.deepEqual(busNames, {'I²C': 'I²C3', SPI: 'SPI1', UART: 'USART1'});
  for (const [role, n, label] of [
    ['mosi', 2, 'PA7'], ['miso', 3, 'PA6'], ['cs', 4, 'PA4'], ['sck', 5, 'PB3'],
    ['aux', 6, 'PB2'], ['busy', 7, 'PC3'], ['gnd', 8, 'GND'], ['power', 9, '3.3V'],
    ['tx', 13, 'PB6'], ['rx', 14, 'PB7'], ['sda', 15, 'PC1'], ['scl', 16, 'PC0'], ['extra', 16, 'PC0']
  ]) assert.deepEqual(pins[role], [label, 'Pin ' + n], role);
});
