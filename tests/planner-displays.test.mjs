import test from 'node:test';
import assert from 'node:assert/strict';
import { displays } from '../src/planner-displays.mjs';

// Independent transcription of the connector callouts. Each list follows the
// host roles below, so a reversed connector or an unused pad shifts a test.
const roles = ['power','gnd','sck','mosi','cs','dc','reset','busy'];
const oled8 = '1:VCC 2:GND 5:CLK 4:DIN 6:CS 7:D/C 8:RES';
const lcd = '8:VCC 7:GND 5:SCK 6:DIN 4:CS 3:DC 2:RST';
const lcdClock = '8:VCC 7:GND 5:CLK 6:DIN 4:CS 3:DC 2:RST';
// The module header simplifies net VCC_INT to VCC and strips EPD_.
const epd = '1:VCC 2:GND 4:CLK 3:DIN 5:CS 6:D/C 7:RST 8:BUSY';
const epdSck = '1:VCC 2:GND 4:SCK 3:DIN 5:CS 6:DC 7:RST 8:BUSY';

const drawings = [
  ['CN1', oled8, '5ac502d2453f ccb8a9d6d370'],
  ['H2', oled8, '373c12f5f380 5275c80a3c4f 34cae83a82fb 85832ce2eb1a'],
  ['P2', '7:VCC 6:GND 4:CLK 5:DIN 3:CS 2:DC 1:RST', 'cfe7acc968c7'],
  ['H2', '1:VCC 2:GND 4:CLK 3:DIN 5:CS 6:DC 7:RST', 'ace990e37982'],
  ['P1', '7:VCC 6:GND 4:SCK 5:SDA 3:CS 2:DC 1:RES', '570622d23479'],
  ['J2', lcdClock, '919a4c1e2397'],
  ['J2', lcd, 'a8bb3247b32e 1cd781a89574'],
  ['J1', lcdClock, '9926a68263bc'],
  ['J1', '1:VCC 2:GND 4:SCK 3:DIN 5:CS 6:DC 7:RST', 'ab108237da08'],
  ['P1', epd, 'd0854e2e3aac b620a7fafe92 d69b009b4393 ad87a11a3c9b dda30e9fd090'],
  ['H2', epdSck, '6773e8d3e990 8039850471d4'],
  ['P2', epdSck, '215ef83b82ed 6861e5e11fc6'],
  ['P2', epd, '7ad311da1c26 1ce8fb9f0b76 4b51a4011fe6']
];

test('Waveshare power, clock, data, control and BUSY match the named schematic headers', () => {
  const checked = new Set();
  for (const [connector, pins, keys] of drawings) {
    const expected = Object.fromEntries(pins.split(' ').map((pin, i) =>
      [roles[i], connector + '.' + pin.replace(':', ' · ')]));
    for (const key of keys.split(' ')) {
      const part = displays.find(p => p.record === 'maker-waveshare-' + key);
      assert.ok(part, key);
      assert.equal(part.bus, 'SPI');
      assert.deepEqual(part.contacts, expected, part.name);
      assert.equal(Boolean(part.contacts.busy), part.name.includes('e-Paper'));
      assert.ok(part.sources.some(([,url])=>url.startsWith('https://files.waveshare.com/') && url.endsWith('.pdf')));
      assert.ok(part.sources.some(([,url])=>url.startsWith('https://www.waveshare.com/wiki/')));
      checked.add(part.record);
    }
  }
  assert.equal(checked.size, displays.filter(p=>p.record.startsWith('maker-waveshare-')).length);
});

test('DFRobot DFR0928 P1 selects the LCD and leaves SDCS and BLK unwired', () => {
  const part = displays.find(p=>p.record==='dfrobot-dfr0928');
  assert.equal(part.bus, 'SPI');
  assert.deepEqual(part.contacts, {
    power:'P1.1 · VCC', gnd:'P1.2 · GND', sck:'P1.3 · SCLK', mosi:'P1.4 · MOSI',
    cs:'P1.6 · CS', reset:'P1.7 · RES', dc:'P1.8 · DC'
  });
  assert.match(part.spare, /BLK.*SDCS/);
});

test('TEL0157 UART crosses the host TX to C/R and receives on D/T at 9600 baud', () => {
  const part = displays.find(p=>p.record==='dfrobot-tel0157');
  assert.equal(part.bus, 'UART');
  assert.deepEqual(part.contacts, {
    power:'P3.4 · +', gnd:'P3.3 · −', tx:'P3.2 · C/R', rx:'P3.1 · D/T'
  });
  assert.match(part.setup, /9600/);
  assert.match(part.note, /UART/);
});
