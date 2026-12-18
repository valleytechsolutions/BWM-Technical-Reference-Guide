import assert from 'node:assert/strict';
import test from 'node:test';
import {sensors} from '../src/planner-sensors.mjs';
import {safeSourceURL} from '../src/hardware-links.mjs';

// Reference groups from the component-side silkscreens and the manufacturers'
// I²C wiring and address tables. Group by physical order, including skipped pads.
// Each tuple lists supply, ground, data, clock, then the factory 7-bit addresses.
const groups = [
  ['VIN GND SCL SDA', 'VIN GND SDA SCL', {
    ads1115: 0x48, ds3231: 0x68, mcp23017: 0x20, pcf8523: 0x68, mcp4725: 0x62,
    aht20: 0x38, ina219: 0x40, 'sht31-d': 0x44, vl53l0x: 0x29, vl53l1x: 0x29,
    tsl2585: 0x39, tcs3448: 0x59, tmf8806: 0x29, ads7128: 0x10, ads122c04: 0x40,
    tmp119: 0x48, as7343: 0x39, as7331: 0x74, tmf8801: 0x29, mcp9808: 0x18, opt4048: 0x44
  }],
  ['VIN 3Vo GND SCL SDA', 'VIN GND SDA SCL', {
    apds9960: 0x39, bh1750: 0x23, lis3dh: 0x18, apds9999: 0x52, max44009: 0x4A,
    vcnl4030: 0x60, lps28: 0x5C, sths34pf80: 0x5A, vcnl4040: 0x60, as5600: 0x36
  }],
  ['VIN 3Vo GND SCK SDO SDI CS', 'VIN GND SDI SCK', {
    bme680: 0x77, bmp280: 0x77, 'spa06-003': 0x77, ens160: 0x53, ens161: 0x53
  }],
  ['VIN GND 3Vo I2 I1 SCL SDA', 'VIN GND SDA SCL', {mma8451: 0x1D}],
  ['VIN 3V GND SCL SDA', 'VIN GND SDA SCL', {sht40: 0x44}],
  ['VIN 1V8 GND SCL SDA', 'VIN GND SDA SCL', {tcs3430: 0x39}],
  ['VIN 3.3V GND SCL SDA', 'VIN GND SDA SCL', {sgp40: 0x59, sgp41: 0x59}],
  ['VIN GND SDA SCL RST', 'VIN GND SDA SCL', {tca9548a: 0x70}],
  ['VCC GND SDA SCL', 'VCC GND SDA SCL', {tmp007: 0x40}],
  ['GND 3V3 SDA SCL', '3V3 GND SDA SCL', {bmi330: 0x68, bma456: 0x18}]
];

test('each sensor matches the documented edge header, supply and I²C address', () => {
  const seen = new Set();
  for (const [silk, wiring, models] of groups) {
    const [power, gnd, sda, scl] = wiring.split(' ');
    for (const [model, address] of Object.entries(models)) {
      const spark = model === 'bmi330' || model === 'bma456';
      const id = (spark ? 'sparkfun-' : 'adafruit-') + model;
      const profile = sensors.find(s => s.id === id);
      assert.ok(profile, id);
      assert.equal(profile.bus, 'I²C', id);
      assert.deepEqual(profile.contacts, {power, gnd, sda, scl}, id);
      assert.ok(profile.note.includes(silk), id);
      assert.equal(Number(profile.address), address, id);
      assert.ok(profile.setup.includes(profile.address), id);
      assert.match(profile.setup, /3\.3 V/, id);
      assert.doesNotMatch(profile.setup, /\b5\s*V/i, id);
      assert.match(profile.setup, /pull/i, id);
      assert.ok(profile.sources.length, id);
      for (const [, source] of profile.sources) {
        assert.ok(safeSourceURL(source), source);
        assert.ok(new URL(source).hostname.endsWith(spark ? '.sparkfun.com' : '.adafruit.com') ||
          source.startsWith('https://raw.githubusercontent.com/adafruit/'), source);
      }
      seen.add(id);
    }
  }
  assert.equal(seen.size, sensors.length, 'Every I²C breakout needs a unique test vector');
});
