import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import test from 'node:test';
import {safeSourceURL} from '../src/hardware-links.mjs';
import {hosts, modules, blockedReason, planWiring} from '../src/wiring-planner.mjs';

// Expected contacts come from the module connector drawings, independently of the planner.
// These lists follow contact numbers on the radios. The order of the UI rows is immaterial.
const nrfHeader = ['gnd', 'power', 'ce', 'cs', 'sck', 'mosi', 'miso', 'irq'];
const nrfPads = ['power', 'ce', 'cs', 'sck', 'mosi', 'miso', 'irq', 'gnd'];
const ccHeader = ['gnd', 'power', 'gdo0', 'cs', 'sck', 'mosi', 'miso', 'gdo2'];
const radios = {
  'cc1101-sma': ['ebyte-e07-m1101d-sma', ccHeader],
  'cc1101-th': ['ebyte-e07-m1101d-th', ccHeader],
  nrf24: ['ebyte-e01-ml01d', nrfHeader],
  'nrf24-smd': ['ebyte-e01-ml01s', nrfPads],
  'nrf24-ipx': ['ebyte-e01-ml01ipx', nrfPads],
};
const labels = {
  gnd: 'GND', power: 'VCC', ce: 'CE', cs: 'CSN', sck: 'SCK', mosi: 'MOSI',
  miso: 'MISO', irq: 'IRQ', gdo0: 'GDO0', gdo2: 'GDO2',
};
const qtOled = {power: 'VIN', gnd: 'GND', sda: 'Data', scl: 'Clk'};
const breakouts = {
  'oled-091': {power: 'P1.4 · VCC', gnd: 'P1.3 · GND', sda: 'P1.2 · SDA', scl: 'P1.1 · SCL'},
  'oled-326': qtOled,
  'oled-938': qtOled,
  bme280: {power: 'Vin', gnd: 'GND', sda: 'SDI', scl: 'SCK'},
  'ips-154': {power: 'J2.8 · VCC', gnd: 'J2.7 · GND', mosi: 'J2.6 · DIN', sck: 'J2.5 · SCK',
    cs: 'J2.4 · CS', dc: 'J2.3 · DC', reset: 'J2.2 · RST'},
  'ips-4313': {power: 'Vin', gnd: 'Gnd', mosi: 'SI', sck: 'SCK', cs: 'TCS', dc: 'D/C', reset: 'RST'},
};

function byRole(host, id) {
  const {rows} = planWiring(host, id);
  return Object.fromEntries(rows.map(row => [row.role, row]));
}

test('wiring profiles have distinct route IDs, catalog destinations and manufacturer references', () => {
  // The source-only CI checkout omits the imported catalog.
  const file = new URL('../library/catalog.json', import.meta.url);
  const catalog = existsSync(file) && JSON.parse(readFileSync(file, 'utf8'));
  for (const [profiles, records] of [[hosts, catalog.boards], [modules, catalog.makerParts]]) {
    const recordIds = records && new Set(records.map(record => record.id));
    assert.equal(new Set(profiles.map(item => item.id)).size, profiles.length);
    for (const {id, name, record, sources} of profiles) {
      assert.match(id, /^[a-z0-9-]+$/);
      assert.ok(name.trim() && record.trim() && sources.length, id);
      if (recordIds) assert.ok(recordIds.has(record), id + ' → ' + record);
      for (const [caption, url] of sources) {
        assert.ok(caption.trim() && safeSourceURL(url), id);
        assert.equal(new URL(url).protocol, 'https:', id);
      }
    }
  }
});

test('an unrecognized board or module never silently selects another wiring example', () => {
  for (const bad of [undefined, null, '', 'unknown', 'constructor', 'esp32-extra', 'nrf24-pa']) {
    assert.equal(planWiring(bad, 'oled-091'), null);
    assert.equal(planWiring('esp32', bad), null);
  }
});

test('each pairing uses distinct contacts, correct directions and explicit optional status lines', () => {
  const directions = {
    power: ['rail'], gnd: ['rail'], sda: ['both'], scl: ['out', 'both'],
    mosi: ['out'], miso: ['in'], sck: ['out'], cs: ['out'], ce: ['out'],
    gdo0: ['in'], gdo2: ['in'], irq: ['in'], dc: ['out'], reset: ['out'],
    busy: ['in'], tx: ['out'], rx: ['in'],
  };
  for (const host of hosts) for (const mod of modules) {
    const pair = host.id + ' / ' + mod.id;
    const plan = planWiring(host.id, mod.id);
    if (blockedReason(host.id,mod.id)) {
      assert.equal(plan,null,pair);
      continue;
    }
    assert.equal(plan?.host.id, host.id, pair);
    assert.equal(plan.module.id, mod.id, pair);
    const {rows} = plan;
    for (const field of ['role', 'board', 'location', 'pin']) {
      const keys = rows.map(row => row[field].trim().toUpperCase().split(' · ')[0]);
      assert.ok(keys.every(Boolean), pair + ' missing ' + field);
      assert.equal(new Set(keys).size, rows.length, pair + ' duplicate ' + field);
    }
    const expected = radios[mod.id]?.[1] ?? Object.keys(breakouts[mod.id] ?? mod.contacts);
    assert.deepEqual(new Set(rows.map(row => row.role)), new Set(expected), pair);
    for (const row of rows) {
      const what = pair + ' ' + row.role;
      assert.ok(row.signal.trim(), what);
      assert.ok(directions[row.role].includes(row.dir), what + ' direction');
      assert.equal(!!row.optional, ['gdo0', 'gdo2', 'irq'].includes(row.role), what + ' optional');
    }
  }
});

test('radio power, control and data signals follow each exact Ebyte footprint', () => {
  for (const [id, [record, roles]] of Object.entries(radios)) {
    assert.equal(planWiring('esp32', id).module.record, record);
    const rows = byRole('esp32', id);
    roles.forEach((role, index) => {
      const [position, label] = rows[role].pin.toUpperCase().split(' · ');
      assert.equal(position, String(index + 1), id + ' ' + role);
      assert.equal(label.split('/')[0].trim(), labels[role], id + ' ' + role);
    });
  }
});

test('display and sensor plans use the labeled module contacts and exclude regulator outputs', () => {
  for (const [id, pins] of Object.entries(breakouts)) {
    const rows = byRole('esp32', id);
    for (const [role, label] of Object.entries(pins)) {
      assert.equal(rows[role].pin.toUpperCase(), label.toUpperCase(), id + ' ' + role);
    }
  }
});

test('ESP32 DevKitC V4, S3 and Pico keep their own bus and auxiliary pins', () => {
  for (const [host, prefix, sck, mosi, miso, cs, aux1, aux2, sda, scl] of [
    ['esp32', 'GPIO', 18, 23, 19, 27, 26, 25, 21, 22],
    ['esp32-s3', 'GPIO', 12, 11, 13, 10, 4, 5, 8, 9],
    ['pico', 'GP', 18, 19, 16, 17, 20, 21, 4, 5],
  ]) {
    const pins = {sck, mosi, miso, cs, ce: aux1, gdo0: aux1, dc: aux1, irq: aux2, gdo2: aux2, reset: aux2, sda, scl};
    for (const mod of modules) {
      const rows = byRole(host, mod.id);
      assert.match(rows.power.board, /^3V3\b/);
      assert.equal(rows.gnd.board, 'GND');
      for (const [role, number] of Object.entries(pins)) {
        if (rows[role]) assert.equal(rows[role].board, prefix + number, host + ' / ' + mod.id + ' ' + role);
      }
    }
  }
});

test('all routes are reachable and power exceptions are confined to two regulated OLED plans', () => {
  const found=new Set(), counts={'I²C':0,SPI:0,UART:0};
  for (const host of hosts) for (const mod of modules) {
    const plan=planWiring(host.id,mod.id);
    const card=['cardputer-adv','cardputer-zero'].includes(host.id);
    if (card) assert.equal(!!plan,mod.id==='oled-091');
    if (!plan) continue;
    counts[mod.bus]++;
    found.add(host.id);
    found.add(mod.id);
    const rows=byRole(host.id,mod.id);
    assert.equal(rows.power.signal,card?'5 V':'3.3 V');
    assert.equal(plan.ext,card);
    assert.ok(plan.checks.length===4 && plan.checks.every(Boolean));
    if (card) {
      assert.deepEqual(['gnd','power','sda','scl'].map(r=>rows[r].location),['EXT.4','EXT.6','EXT.8','EXT.10']);
      assert.equal(rows.power.pin,'P1.4 · VCC');
      assert.match(plan.power,/5 V to VCC only/);
    }
    if (mod.bus==='I²C') assert.deepEqual(Object.keys(rows).sort(),['gnd','power','scl','sda']);
    if (mod.bus==='UART') {
      assert.equal(rows.tx.pin,'P3.2 · C/R');
      assert.equal(rows.rx.pin,'P3.1 · D/T');
    }
    if (mod.bus==='SPI') assert.ok(rows.sck && rows.mosi && rows.cs);
  }
  assert.equal(found.size,hosts.length+modules.length);
  assert.deepEqual(counts,{'I²C':17683,SPI:6269,UART:110});
});

test('reserved addresses, unsupported rails, missing BUSY and absent buses withhold diagrams', () => {
  for (const [h,m] of [['nano-iot','adafruit-vcnl4030'],['nano-iot','adafruit-vcnl4040'],
    ['teensy-lc','ips-154'],['xiao-c3','ws-d0854e2e3aac'],['atom-lite','nrf24'],
    ['nodemcu-devkit-1-0','tel0157'],['cardputer-zero','oled-326'],['cardputer-adv','bme280']]) {
    assert.ok(blockedReason(h,m),h+' '+m);
    assert.equal(planWiring(h,m),null);
  }
  assert.ok(planWiring('teensy-4-1','ips-154'));
  assert.ok(planWiring('xiao-c3','ips-154'));
  assert.equal(byRole('pico-2-w','ws-d0854e2e3aac').busy.board,'GP22');
  assert.equal(byRole('esp32','tel0157').tx.board,'GPIO17');
  assert.equal(byRole('esp32','tel0157').rx.board,'GPIO16');
});
