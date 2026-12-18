import assert from 'node:assert/strict';
import test from 'node:test';
import {hosts, modules, planWiring, addressesFor, routeFor} from '../src/wiring-planner.mjs';
import {
  planProject, currentBudget, planRoute, readPlan, maxModules,
  hostIndex, moduleIndex, slotName
} from '../src/planner-project.mjs';

const epaper = 'ws-d0854e2e3aac';
const serial = 'tel0157';
const multi = ['nrf24', epaper, serial, 'bme280', 'dfrobot-sen0697', 'adafruit-rv-8803'];

function rejected(h, ids, message) {
  const plan = planProject(h, ids);
  assert.match(plan.reason, message);
  for (const key of ['parts', 'nets', 'checks']) assert.deepEqual(plan[key], [], key);
  assert.equal(plan.sources?.length || 0, 0);
}

test('Block known excessive parallel pulls and shared battery gauge addresses', () => {
  rejected('pico', ['dfrobot-sen0375','dfrobot-sen0427','sparkfun-bma456','oled-091','adafruit-ads1115','adafruit-aht20'], /pull-ups/);
  rejected('pi-4-model-b', ['adafruit-stcc4','adafruit-ads1115'], /1500/);
  rejected('adafruit-metro-esp32-s2', ['adafruit-as5600'], /0x36/);
  rejected('adafruit-metro-esp32-s2', ['oled-091','adafruit-as5600'], /0x36/);
});

function connected(h, ids) {
  const p = planProject(h, ids);
  assert.equal(p.reason, '', [h, ids, p.reason].join(' '));
  assert.equal(p.host.id, h);
  assert.deepEqual(p.parts.map(x => x.module.id), ids);
  assert.equal(p.parts.map(x => x.letter).join(''), 'ABCDEF'.slice(0, ids.length));
  const pads = new Set();
  const signals = new Set();
  const endpoints = new Map();
  for (const net of p.nets) {
    assert.ok(!pads.has(net.location) && !signals.has(net.board), net.location);
    pads.add(net.location);
    signals.add(net.board);
    if (net.ends.length > 1) {
      assert.ok(['sda', 'scl', 'sck', 'mosi', 'power', 'gnd'].includes(net.role), net.role);
    }
    for (const end of net.ends) {
      const key = end.letter + ':' + end.role;
      assert.ok(!endpoints.has(key), key);
      endpoints.set(key, end);
      for (const field of ['location', 'board', 'signal', 'dir', 'role']) assert.equal(end[field], net[field], field);
    }
  }
  for (const {letter, rows} of p.parts) for (const row of rows) {
    const key = letter + ':' + row.role;
    assert.deepEqual(endpoints.get(key), {letter, ...row});
    endpoints.delete(key);
  }
  assert.equal(endpoints.size, 0);
  for (const role of ['power', 'gnd']) assert.equal(p.nets.find(n => n.role === role).ends.length, ids.length);
  assert.equal(new Set(p.sources.map(r => r[1])).size, p.sources.length);
  return p;
}

test('every one-slot project reproduces the individual diagram or its refusal', () => {
  assert.equal(hostIndex.size, hosts.length);
  assert.equal(moduleIndex.size, modules.length);
  for (const h of hosts) for (const m of modules) {
    const single = planWiring(h.id, m.id);
    const p = planProject(h.id, [m.id]);
    if (!single) {
      assert.ok(p.reason && !p.parts.length && !p.nets.length && !p.checks.length, h.id + ' ' + m.id);
      continue;
    }
    assert.equal(p.reason, '');
    assert.equal(p.parts.length, 1);
    assert.equal(p.parts[0].letter, 'A');
    assert.deepEqual(p.parts[0].rows, single.rows);
    assert.deepEqual(p.checks, single.checks);
    assert.deepEqual(p.parts[0].addresses, m.bus === 'I²C' ? addressesFor(m) : []);
    assert.equal(p.nets.length, single.rows.length);
    for (const row of single.rows) {
      const net = p.nets.find(n => n.role === row.role);
      assert.deepEqual(net.ends, [{letter: 'A', ...row}]);
      assert.equal(net.board, row.board);
      assert.equal(net.pin, row.pin);
    }
  }
});

test('six slots share only common rails and same-bus lines, preserving every wire and source', () => {
  assert.equal(maxModules, 6);
  assert.equal(multi.map((_, i) => slotName(i)).join(''), 'ABCDEF');
  for (const host of ['esp32', 'esp32-s3', 'pico', 'teensy-4-1']) {
    const p = connected(host, multi);
    const letters = role => p.nets.filter(n => n.role === role).map(n => n.ends.map(e => e.letter).join(''));
    for (const role of ['sda', 'scl']) assert.deepEqual(letters(role), ['DEF']);
    for (const role of ['sck', 'mosi']) assert.deepEqual(letters(role), ['AB']);
    for (const role of ['gnd', 'power']) assert.deepEqual(letters(role), ['ABCDEF']);
    assert.deepEqual(letters('cs'), ['A', 'B']);
    assert.deepEqual(letters('miso'), ['A']);
    assert.deepEqual(letters('tx'), ['C']);
    assert.deepEqual(letters('rx'), ['C']);
    assert.ok(p.nets.find(n => n.role === 'irq').optional);
    assert.ok(!p.nets.find(n => n.role === 'ce').optional);
    assert.deepEqual(p.parts[4].addresses, ['0x69', '0x15', '0x47']);
    assert.deepEqual(p.parts[2].rows.filter(r => ['tx','rx'].includes(r.role)).map(r => [r.dir, r.pin]).sort(),
      [['in','P3.1 · D/T'], ['out','P3.2 · C/R']]);
    const refs = new Set(p.sources.map(r => r[1]));
    for (const part of p.parts) for (const [, url] of part.sources) assert.ok(refs.has(url));
    const checks = p.checks.join(' ');
    for (const pattern of [/peak/i, /pull-up/i, /TX.*RX/i, /chip select/i, /common ground/i]) assert.match(checks, pattern);
  }
});

// Second display pins, in CS, D/C, RST, BUSY order. Checked against DevKitC
// V4 J2/J3 and S3-DevKitC-1 v1.1 J1/J3, Pico/Pico W pinout cards, Pi 40-pin
// physical header and PJRC front cards. These are GPIOs on the same SPI bus.
const banks = [
  [['esp32'], ['GPIO33 J2.8', 'GPIO14 J2.12', 'GPIO13 J2.15', 'GPIO4 J3.13']],
  [['esp32-s3'], ['GPIO14 J1.20', 'GPIO7 J1.7', 'GPIO21 J3.18', 'GPIO16 J1.9']],
  [['pico', 'pico-w', 'pico-2', 'pico-2-w'], ['GP12 Pin 16', 'GP13 Pin 17', 'GP14 Pin 19', 'GP15 Pin 20']],
  [['pi-3-model-a', 'pi-rpi3-b', 'pi-3-model-b', 'pi-4-model-b', 'pi-5', 'pi-500', 'pi-500-plus',
    'pi-zero', 'pi-zero-w', 'pi-zero-wh', 'pi-zero-2-w'], ['BCM7 Pin 26', 'BCM17 Pin 11', 'BCM27 Pin 13', 'BCM22 Pin 15']],
  [['teensy-3-2', 'teensy-3-5', 'teensy-3-6', 'teensy-4-0', 'teensy-4-1'], ['6 Pad 6', '5 Pad 5', '4 Pad 4', '3 Pad 3']]
];

test('both SPI orders keep radio controls and optional lines intact, moving only the display controls', () => {
  const eligible = hosts.filter(h => !planProject(h.id, ['nrf24', epaper]).reason).map(h => h.id);
  assert.deepEqual(eligible.sort(), banks.flatMap(([ids]) => ids).sort());
  for (const [ids, expected] of banks) for (const host of ids) {
    const before = planWiring(host, epaper).rows;
    for (const radio of ['nrf24', 'cc1101-sma']) for (const order of [[radio, epaper], [epaper, radio]]) {
      const p = connected(host, order);
      const display = p.parts.find(part => part.secondary);
      assert.equal(display.module.id, epaper);
      assert.deepEqual(['cs','dc','reset','busy'].map(role => {
        const row = display.rows.find(r => r.role === role);
        return row.board + ' ' + row.location;
      }), expected);
      assert.deepEqual(p.parts.find(part => part.module.id === radio).rows, planWiring(host, radio).rows);
      for (const role of ['power', 'gnd', 'mosi', 'sck']) {
        assert.deepEqual(display.rows.find(r => r.role === role), before.find(r => r.role === role));
      }
    }
    assert.deepEqual(planWiring(host, epaper).rows, before);
    const two = connected(host, ['ips-154', epaper]);
    assert.equal(two.parts[1].secondary, true);
    assert.deepEqual(two.parts[0].rows, planWiring(host, 'ips-154').rows);
  }
});

test('address reservations handle OLED jumpers, additional sensor ICs and onboard peripherals', () => {
  for (const id of ['oled-326','oled-938']) {
    assert.deepEqual(addressesFor(moduleIndex.get(id)), ['0x3C', '0x3D']);
    rejected('pico', [id, 'oled-091'], /0x3C/);
  }
  rejected('pico', ['adafruit-rv-8803', 'dfrobot-dfr0998'], /0x32.*A.*B/);
  rejected('pico', ['dfrobot-sen0697', 'dfrobot-sen0693'], /0x69/);
  rejected('nano-iot', ['pololu-minimu-9'], /0x6B/);
  rejected('arduino-mkr-wifi-1010', ['adafruit-vcnl4040'], /0x60/);
  rejected('adafruit-feather-rp2040-prop-maker', ['adafruit-mcp9808'], /0x18/);
  rejected('lilygo-lora32-v2-1-6-t3-v1-6-1', ['oled-326'], /0x3C/);
  const separate = connected('pico', ['adafruit-mcp9808', 'dfrobot-sen0435', 'adafruit-sht40', 'adafruit-stcc4']);
  assert.deepEqual(separate.parts.map(p => p.addresses), [['0x18'], ['0x1F'], ['0x44'], ['0x64']]);
  // Simulate sharing with a secondary chip only. Restore even on assertion failure.
  const m = moduleIndex.get('bme280');
  const saved = m.address;
  try {
    for (const [id, address] of [['dfrobot-sen0697','0x47'], ['dfrobot-sen0695','0x15'],
      ['pololu-minimu-9','0x1E'], ['oled-938','0x3D']]) {
      m.address = address.toLowerCase();
      rejected('pico', [id, m.id], /address conflict/i);
    }
    for (const invalid of [undefined, '0x07', '0x78', 'NaN', '16.5']) {
      m.address = invalid;
      rejected('pico', [m.id], /address/i);
    }
  } finally {
    m.address = saved;
  }
});

test('all distinct I²C pairs on the free Pico bus agree with the documented address sets', () => {
  const candidates = modules.filter(m => m.bus === 'I²C');
  // Both Adafruit OLEDs may use either jumper setting. Other address lists
  // denote chips reachable simultaneously on the module's host-facing bus.
  const values = m => ['oled-326','oled-938'].includes(m.id)
    ? [0x3C, 0x3D] : (m.addresses || [m.address]).map(Number);
  for (const [i, a] of candidates.entries()) for (const b of candidates.slice(i+1)) {
    const conflict = values(a).some(n => values(b).includes(n));
    const pair = [a.id, b.id];
    if (conflict) rejected('pico', pair, /address conflict/);
    else {
      const p = planProject('pico', pair);
      assert.equal(p.reason, '', pair.join(' '));
      assert.deepEqual(p.nets.map(n => n.role).sort(), ['gnd','power','scl','sda']);
      assert.ok(p.nets.every(n => n.ends.length === 2));
    }
  }
});

test('a conflict or stale selection clears every layer and rebuilding recovers the clean plan', () => {
  const before = connected('esp32', multi);
  rejected('esp32', [], /one to six/);
  rejected('esp32', null, /one to six/);
  rejected('esp32', [...multi, 'oled-091'], /one to six/);
  rejected('unknown', ['bme280'], /board/);
  rejected('esp32', ['bme280', ''], /B/);
  rejected('esp32', ['bme280', 'constructor'], /B/);
  rejected('esp32', ['bme280', 'bme280'], /already selected/);
  rejected('cardputer-zero', ['oled-091', 'bme280'], /single-module/);
  rejected('cardputer-adv', ['nrf24'], /5VOUT/);
  rejected('teensy-lc', ['bme280', 'nrf24'], /power|current/);
  rejected('esp32', ['nrf24', 'cc1101-sma'], /MISO/);
  rejected('esp32', ['ips-154', 'nrf24', epaper], /two SPI/);
  rejected('esp32-c6', ['nrf24', 'ips-4313'], /second chip-select/);
  rejected('esp32-c6', ['bme280', serial], /GPIO18/);
  rejected('qt-py-8', ['bme280', epaper], /GPIO7/);
  rejected('flipper-zero', ['bme280', 'nrf24'], /PC0/);
  // GDO0 remains reserved even though the radio can be polled.
  rejected('esp32-c3-devkitc-02', ['cc1101-sma', 'bme280'], /GDO0/);
  assert.deepEqual(connected('esp32', multi), before);
});

test('logical and physical aliases are each checked, even on optional lines', () => {
  const pins = hostIndex.get('esp32').pins;
  const saved = pins.extra;
  try {
    pins.extra = [pins.sda[0], saved[1]];
    rejected('esp32', ['nrf24', 'bme280'], /Pin conflict/);
    pins.extra = [saved[0], pins.scl[1]];
    rejected('esp32', ['bme280', 'nrf24'], /Pin conflict/);
  } finally {
    pins.extra = saved;
  }
  connected('esp32', ['bme280', 'nrf24']);
});

test('UART pairs cannot be reused by another serial profile', () => {
  const other = moduleIndex.get('bme280');
  const {bus, contacts} = other;
  try {
    other.bus = 'UART';
    other.contacts = moduleIndex.get(serial).contacts;
    rejected('esp32', [serial, other.id], /UART/);
  } finally {
    Object.assign(other, {bus, contacts});
  }
});

test('deep links preserve order, gaps and old one-module routes without filling unknown IDs', () => {
  assert.deepEqual(readPlan(''), ['esp32', 'cc1101-sma']);
  for (const {id} of hosts) {
    assert.equal(planRoute(id, ['bme280']), routeFor(id, 'bme280'));
    assert.deepEqual(readPlan(planRoute(id, multi)), [id, ...multi]);
  }
  for (const {id} of modules) assert.deepEqual(readPlan(planRoute('pico', [id])), ['pico', id]);
  assert.deepEqual(readPlan(planRoute('pico', ['ips-154', '', 'nrf24', ''])), ['pico','ips-154','','nrf24','']);
  assert.deepEqual(readPlan(planRoute('bad&host=esp32', ['bad&module=cc1101-th'])), ['', '']);
  assert.deepEqual(readPlan('?tab=other&tab=planner&host=pi-5&module=oled-091'), ['', '']);
  assert.deepEqual(readPlan(planRoute('esp32', ['nrf24','missing','bme280'])), ['esp32','nrf24','','bme280']);
  for (const suffix of ['&tab=planner', '&host=pico', '&module=bme280', '&add=ips-154&add=bme280']) {
    const [host,...ids] = readPlan(planRoute('esp32',['nrf24']) + suffix);
    rejected(host, ids, /./);
  }
  assert.deepEqual(readPlan(planRoute('esp32',[...multi, 'bme280'])), ['', '']);
});

test('power budget uses integer microamps, rejects blanks and stops at zero headroom', () => {
  for (const bad of [undefined, null, '', '0', '-1', '1e3', '3.0001', '2 mA', '1,5', ' ', 'Infinity', 'NaN', '1000000']) {
    assert.equal(currentBudget(bad, ['1']).status, 'unknown');
    assert.equal(currentBudget('150', ['1', bad, '2']).status, 'unknown');
  }
  assert.equal(currentBudget('100', []).status, 'unknown');
  for (const [limit, loads, expected, total, margin] of [
    ['0.3', ['0.1','0.2'], 'stop', 0.3, 0],
    ['0.301', ['0.1','0.2'], 'estimate', 0.3, 0.001],
    ['0.299', ['0.1','0.2'], 'stop', 0.3, -0.001],
    ['125', ['10','20','30','40','50','60'], 'stop', 210, -85],
    ['999999.999', Array(6).fill('999999.999'), 'stop', 5999999.994, -4999999.995]
  ]) {
    const budget = currentBudget(limit, loads);
    assert.deepEqual([budget.status, budget.total, budget.margin], [expected, total, margin]);
    assert.match(budget.message, expected === 'stop' ? /stop/i : /verify/i);
  }
});
