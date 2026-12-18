import {espExpansion} from './planner-esp-expansion.mjs';
import {boardExpansion} from './planner-board-expansion.mjs';
import {moduleExpansion} from './planner-module-expansion.mjs';
import {espHosts} from './planner-hosts.mjs';
import {deviceHosts} from './planner-devices.mjs';
import {displays} from './planner-displays.mjs';
import {sensors} from './planner-sensors.mjs';

// Only documented header profiles belong here. These are single-peripheral
// choices, never a pin allocator for arbitrary boards sharing a processor.
const esp = 'https://docs.espressif.com/projects/esp-dev-kits/en/latest/';
const picoHome = 'https://www.raspberrypi.com/documentation/microcontrollers/pico-series.html';
const qtGuide = 'https://learn.adafruit.com/adafruit-qt-py-esp32-s3/pinouts';
const board = (id,name,record,pins,note,source,extra=[]) => ({
  id,name,record,pins,note,sources:[['Board pin assignments',source],...extra]
});
const io = (number,location) => ['GPIO'+number,location];
const picoPins = {
  power:['3V3 (OUT)','Pin 36'], gnd:['GND','Pin 38'],
  sda:['GP4','Pin 6'], scl:['GP5','Pin 7'],
  sck:['GP18','Pin 24'], mosi:['GP19','Pin 25'], miso:['GP16','Pin 21'],
  cs:['GP17','Pin 22'], aux:['GP20','Pin 26'], extra:['GP21','Pin 27'],busy:['GP22','Pin 29'],
  tx:['GP0','Pin 1'],rx:['GP1','Pin 2']
};
const qtPins = {
  power:['3V','3.3 V output'],gnd:['GND','GND'],
  sda:io(7,'SDA'),scl:io(6,'SCL'),sck:io(36,'SCK'),
  mosi:io(35,'MO'),miso:io(37,'MI'),cs:io(18,'A0'),aux:io(17,'A1'),extra:io(9,'A2'),busy:io(7,'SDA')
};
export const hosts = [
  board('esp32','ESP32-DevKitC V4 · WROOM-32E','espressif-esp32-esp32-devkitc-v4-wroom-32e',{
    power:['3V3','J2.1'],gnd:['GND','J2.14'],sda:io(21,'J3.6'),scl:io(22,'J3.3'),
    sck:io(18,'J3.9'),mosi:io(23,'J3.2'),miso:io(19,'J3.8'),
    cs:io(27,'J2.11'),aux:io(26,'J2.10'),extra:io(25,'J2.9'),busy:io(32,'J2.7'),
    tx:io(17,'J3.11'),rx:io(16,'J3.12')
  },'Use the 38-pin Espressif V4 with WROOM-32E. J2.11 means header J2, contact 11. IO labels are GPIO numbers. Reserve IO32 for BUSY only with no 32 kHz crystal fitted.',
  esp+'esp32/esp32-devkitc/user_guide.html'),
  board('esp32-s3','ESP32-S3-DevKitC-1 · v1.1','espressif-esp32-esp32-s3-devkitc-1-v1-1',{
    power:['3V3','J1.1'],gnd:['GND','J1.22'],sda:io(8,'J1.12'),scl:io(9,'J1.15'),
    sck:io(12,'J1.18'),mosi:io(11,'J1.17'),miso:io(13,'J1.19'),
    cs:io(10,'J1.16'),aux:io(4,'J1.4'),extra:io(5,'J1.5'),busy:io(6,'J1.6'),
    tx:io(17,'J1.10'),rx:io(18,'J1.11')
  },'Match v1.1. J1.12 means header J1, contact 12. The board marks ground as G.',
  esp+'esp32s3/esp32-s3-devkitc-1/user_guide_v1.1.html'),
  board('esp32-c6','ESP32-C6-DevKitC-1 · v1.2','espressif-esp32-esp32-c6-devkitc-1',{
    power:['3V3','J1.1'],gnd:['GND','J1.15'],sda:io(18,'J3.10'),scl:io(19,'J3.9'),
    sck:io(6,'J1.5'),mosi:io(7,'J1.6'),miso:io(2,'J1.12'),
    cs:io(10,'J1.10'),aux:io(20,'J3.8'),extra:io(21,'J3.7'),busy:io(22,'J3.6'),
    tx:io(18,'J3.10'),rx:io(19,'J3.9')
  },'Match v1.2 and keep the factory power jumper in place for USB power. Reserve these pins for this plan. Disconnect external JTAG or SDIO devices.',
  esp+'esp32c6/esp32-c6-devkitc-1/user_guide.html'),
  board('xiao-s3','Seeed XIAO ESP32S3 · base','seeed-studio-esp32-xiao-esp32s3',{
    power:['3V3','3V3'],gnd:['GND','GND'],sda:io(5,'D4'),scl:io(6,'D5'),
    sck:io(7,'D8'),mosi:io(9,'D10'),miso:io(8,'D9'),
    cs:io(1,'D0'),aux:io(2,'D1'),extra:io(4,'D3'),busy:io(5,'D4'),tx:io(43,'D6'),rx:io(44,'D7')
  },'Use the bare base board with its expansion board removed. Match the D labels to the GPIO numbers below.',
  'https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/'),
  ...[['qt-py-8','8 MB','8mb-flash-no-psram'],['qt-py-4','4 MB + PSRAM','4mb-flash-2mb-psram']].map(([id,memory,key])=>
    board(id,'QT Py ESP32-S3 · '+memory,'adafruit-esp32-qt-py-esp32-s3-'+key,qtPins,
      'Use the labeled edge pins. The STEMMA QT socket uses a separate I²C bus. MO sends data and MI receives data.',
      qtGuide,[['Adafruit edge diagram','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-ESP32-S3-PCB/main/Adafruit_QT_Py_ESP32-S3_Pinout.pdf']])),
  ...['pico','pico-w','pico-2','pico-2-w'].map(id=>board(id,'Raspberry Pi '+id.replace('pico','Pico').replaceAll('-',' ').replace('w','W'),
    'raspberry-pi-'+(id.includes('2')?'rp2350':'rp2040')+'-'+id,picoPins,
    'Component side up, USB at the top. Pin 1 is top left. Count down the left edge, then up the right. Use 3V3 (OUT), never 3V3_EN.',
    id.endsWith('w')?'https://datasheets.raspberrypi.com/picow/PicoW-A4-Pinout.pdf':'https://datasheets.raspberrypi.com/pico/Pico-R3-A4-Pinout.pdf',
    [['Pico and Pico 2 header layouts',picoHome]])),
  board('nano-iot','Arduino Nano 33 IoT · ABX00027','arduino-other-nano-33-iot',{
    power:['+3V3','3V3'],gnd:['GND','GND'],sda:['A4','D18'],scl:['A5','D19'],
    sck:['D13','SCK'],mosi:['D11','COPI'],miso:['D12','CIPO'],cs:['D10','D10'],aux:['D9','D9'],extra:['D8','D8'],
    busy:['D7','D7'],tx:['D1','TX'],rx:['D0','RX']
  },'Use only Nano 33 IoT. The onboard D13 LED shares SCK. COPI is MOSI and CIPO is MISO.',
  'https://docs.arduino.cc/resources/pinouts/ABX00027-full-pinout.pdf',
  [['Arduino · shared bus','https://docs.arduino.cc/resources/datasheets/ABX00027-datasheet.pdf#page=7']]),
  ...espHosts,...deviceHosts,...espExpansion,...boardExpansion
];

const ebyte = 'https://www.ebyte.com/product/';
function radio(id,model,product,cc=false,smd=false) {
  const pins = smd ? {gnd:8,power:1,cs:3,sck:4,mosi:5,miso:6,ce:2,irq:7}
    : {gnd:1,power:2,cs:4,sck:5,mosi:6,miso:7,...(cc?{gdo0:3,gdo2:8}:{ce:3,irq:8})};
  return {
    id, name:(cc?'CC1101':'nRF24L01+')+' · '+model, record:'ebyte-'+model.toLowerCase(),
    bus:'SPI',type:'Radio', connector:smd?'SMD pads':'2 × 4 header',
    contacts:Object.fromEntries(Object.entries(pins).map(([role,n])=>
      [role,n+' · '+({power:'VCC',cs:'CSN',miso:cc?'MISO/GDO1':'MISO'}[role]||role.toUpperCase())])),
    layout:smd?[[8,7,6,5,4,3,2,1]]:[[7,5,3,1],[8,6,4,2]],
    note:smd?'Ebyte SMD only. Components up, antenna end down, pads at the top. Pad 1 is on the right. Use a matching 1.27 mm carrier.'
      :'Ebyte only. Components up, antenna end down, header at the top. Square pad 1 is top right. The back view is mirrored.',
    setup:cc?'Set CSN as an active-low output. Use GDO0 and GDO2 only as status signals into the host. Enable the lines your driver expects.'
      :'CE controls the radio and CSN selects the SPI device. Keep CE low and CSN high while idle. IRQ can stay open when polling.',
    spare:(cc?'Leave pads outside the 8-pin header alone. ':'')+'Use the correct antenna. Exclude amplified PA/LNA variants. Check spare 3.3 V capacity with over 30% headroom above the module load.',
    sources:[['Ebyte '+model+' · pin table and outline',ebyte+product+'.html'],
      cc?['TI CC1101 · SPI and GDO signals','https://www.ti.com/lit/ds/symlink/cc1101.pdf#page=25']:
      ['Nordic nRF24L01+ · SPI and CE','https://docs-be.nordicsemi.com/bundle/nRF24L01P_PS_v1.0/raw/resource/enus/nRF24L01P_PS_v1.0.pdf#page=50']]
  };
}
const oled = 'https://learn.adafruit.com/monochrome-oled-breakouts/';
export const modules = [
  radio('cc1101-sma','E07-M1101D-SMA',57,true),radio('cc1101-th','E07-M1101D-TH',58,true),
  radio('nrf24','E01-ML01D',46),radio('nrf24-smd','E01-ML01S',45,false,true),radio('nrf24-ipx','E01-ML01IPX',47,false,true),
  {
    id:'oled-091',regulated5V:true,address:'0x3C', name:'SSD1306 OLED · Waveshare 0.91″', record:'maker-waveshare-9a5a6596f5ff',
    bus:'I²C',type:'Display',connector:'P1 pads',contacts:{gnd:'P1.3 · GND',power:'P1.4 · VCC',sda:'P1.2 · SDA',scl:'P1.1 · SCL'},
    note:'SKU 14657, 128 × 32. Back facing you, white connector to the left. The four pads on the right read VCC, GND, SDA, SCL from top to bottom.',
    setup:'Select SSD1306, 128 × 32. Use 7-bit address 0x3C. Confirm it is free before connection.',
    spare:'The module has onboard pull-ups and automatic reset. Other OLED boards can reverse VCC and GND.',
    sources:[['Waveshare · SKU 14657 supply','https://www.waveshare.com/product/displays/0.91inch-oled-module.htm'],['Waveshare · P1 and pull-ups','https://files.waveshare.com/upload/2/2a/0.91inch_OLED_Module_Schematic.pdf'],['Waveshare · module view','https://files.waveshare.com/upload/1/10/0.91inch_OLED_Module_User_Manual_EN.pdf#page=2']]
  },
  ...[326,938].map(pid=>({
    id:'oled-'+pid,address:'0x3C',name:'SSD1306 OLED · Adafruit '+pid+' · '+(pid===326?'0.96″':'1.3″'), record:'maker-adafruit-product-'+pid,
    bus:'I²C',type:'Display',connector:'Edge header',contacts:{gnd:'GND',power:'VIN',sda:'Data',scl:'Clk'},
    note:'Use only the STEMMA QT revision with automatic reset and factory I²C jumpers. Front facing you, header at the top. Data and Clk are at the left.',
    setup:'Select SSD1306, 128 × 64. Scan for the 7-bit address 0x3C or 0x3D before setting it in software.',
    spare:'Leave A0/DC, Rst, CS and 3Vo open. 3Vo is a regulator output.',
    sources:[['Adafruit · PID '+pid,'https://www.adafruit.com/product/'+pid],['I²C connections',oled+'circuitpython-wiring'],['Supply pins',oled+'power-requirements']]
  })),
  {
    id:'ips-154', name:'ST7789 IPS · Waveshare 1.54″',record:'maker-waveshare-41d89c7fc84c',
    bus:'SPI',type:'Display',connector:'J2 only',contacts:{gnd:'J2.7 · GND',power:'J2.8 · VCC',sck:'J2.5 · SCK',mosi:'J2.6 · DIN',cs:'J2.4 · CS',dc:'J2.3 · DC',reset:'J2.2 · RST'},
    note:'SKU 18079, non-touch. Use header J2 only. J1 numbering is reversed. Confirm VCC and GND against the drawing.',
    setup:'Select ST7789, 240 × 240, four-wire SPI. Set CS, D/C and reset to the listed GPIOs. CLK means SCK.',
    spare:'Leave J2.1 BL open for the onboard backlight pull-up. No MISO connection is needed.',
    sources:[['Waveshare · J2 schematic','https://files.waveshare.com/wiki/1.54inch_LCD_Module/1.54inch_LCD_Module_SchDoc.pdf']]
  },
  {
    id:'ips-4313',name:'ST7789 IPS · Adafruit 4313 · 1.3″',record:'maker-adafruit-fc5529ac841e',
    bus:'SPI',type:'Display',connector:'TFT only',contacts:{gnd:'Gnd',power:'Vin',sck:'SCK',mosi:'SI',cs:'TCS',dc:'D/C',reset:'RST'},
    note:'PID 4313 only. Front facing you, header at the top. Lite is at the left and Vin at the right. TCS selects the display.',
    setup:'Select ST7789, 240 × 240. Use an active-low reset. Remove any microSD card for this plan.',
    spare:'Leave CCS, SO, Lite and the 3v3 output open. The backlight defaults on.',
    sources:[['Adafruit · TFT pins','https://learn.adafruit.com/adafruit-1-3-and-1-54-240-x-240-wide-angle-tft-lcd-displays/pinouts'],['Adafruit · PID 4313','https://www.adafruit.com/product/4313']]
  },
  {
    id:'bme280',address:'0x77',name:'BME280 sensor · Adafruit 2652',record:'maker-adafruit-bc61583da117',
    bus:'I²C',type:'Sensor',connector:'Edge header',contacts:{gnd:'GND',power:'Vin',sda:'SDI',scl:'SCK'},
    note:'Use the Adafruit breakout with SDI and SCK labels. In I²C mode, SDI carries data and SCK is the clock.',
    setup:'Use I²C. The factory address is 0x77. A jumper from SDO to ground changes it to 0x76.',
    spare:'Leave CS, SDO and 3Vo open for the factory address. 3Vo is a regulator output.',
    sources:[['Adafruit · BME280 I²C pins','https://learn.adafruit.com/adafruit-bme280-humidity-barometric-pressure-temperature-sensor-breakout/pinouts']]
  },
  ...displays,...sensors,...moduleExpansion
];

const signals = {
  gnd:['GND','rail','Common ground','#4c596a'],
  power:['3.3 V','rail','Regulated supply','#bf3347'],
  sda:['SDA','both','I²C data','#056d77'],
  scl:['SCL','out','I²C clock','#205eb3'],
  sck:['SCK','out','SPI clock','#205eb3'],
  mosi:['MOSI','out','Data to module','#06765e'],
  miso:['MISO','in','Data to board','#7b4caf'],
  cs:['CS','out','Chip select · active low','#b4560c'],
  ce:['CE','out','Radio enable','#047691','aux'],
  irq:['IRQ','in','Interrupt · active low','#964576','extra',true],
  gdo0:['GDO0','in','Status into host','#047691','aux',true],
  gdo2:['GDO2','in','Status into host','#964576','extra',true],
  dc:['D/C','out','Data or command','#047691','aux'],
  busy:['BUSY','in','Display busy status','#7248a3'],
  tx:['TX','out','Board TX to module RX','#047691'],
  rx:['RX','in','Board RX from module TX','#964576'],
  reset:['RST','out','Reset · active low','#964576','extra']
};
export const commonChecks = [
  'Switch off both devices, disconnect external power and confirm the header is off before moving wires. Use one module on an otherwise free board.',
  'Check the exact model and pin 1. Confirm common ground and a regulated 3.3 V rail with enough spare current for peak load. Never use a GPIO or 5 V for supply.',
  'Check for shorts and match the pin assignments in your driver before applying power.'
];
const byId = list => new Map(list.map(x=>[x.id,x]));
const boardsById=byId(hosts), modulesById=byId(modules);
const slotOf = role => signals[role]?.[4] ?? role;
// Low-current Teensy revisions have a smaller external supply budget.
// Limit them to these specific low-power breakouts and unamplified radios.
const smallLoads=new Set(['bme280','cc1101-sma','cc1101-th','nrf24','nrf24-smd','nrf24-ipx',
  'adafruit-bmp280','adafruit-mcp9808','adafruit-ads1115','adafruit-sht40','adafruit-bh1750',
  'adafruit-mcp4725','adafruit-tmp119','adafruit-mma8451','adafruit-lis3dh','adafruit-lps28']);

const ambiguousOLED=new Set(['oled-326','oled-938']);
export const addressesFor=m=>ambiguousOLED.has(m.id)?['0x3C','0x3D']:[...new Set([m.address,...(m.addresses||[])].filter(Boolean))];

export function blockedReason(hostId,moduleId) {
  const host=boardsById.get(hostId), module=modulesById.get(moduleId);
  if(!host||!module)return 'Select both exact models to see a connection plan. Similar boards can wire power differently.';
  if(host.supply && !(host.supply==='5VOUT' && module.id==='oled-091' && module.regulated5V))
    return 'This EXT header exposes 5VOUT. Only the regulated Waveshare 0.91″ OLED (SKU 14657) has a reviewed plan here. Never connect 5 V to GPIO.';
  if(host.lowCurrent && !smallLoads.has(module.id))
    return 'This board has a 100 mA external rail. The selected module has no reviewed power budget here.';
  const reserved=host.id==='nano-iot'?['0x60','0x6A','0x6B']:host.reservedAddresses;
  if(reserved && module.bus==='I²C'){
    const hit=addressesFor(module).find(a=>reserved.some(r=>Number(r)===Number(a)));
    if(hit)return 'Address '+hit+' is reserved here for onboard hardware. This factory configuration could conflict.';
  }
  const roles=Object.keys(module.contacts);
  const pins=roles.map(role=>host.pins[slotOf(role)]);
  if(!roles.includes('power')||!roles.includes('gnd')||pins.some((pin,i)=>!signals[roles[i]]||!pin?.[0]||!pin[1]))
    return 'No reviewed '+module.bus+' mapping for all required contacts. Choose another model.';
  if(new Set(pins.map(p=>p[0])).size!==pins.length||new Set(pins.map(p=>p[1])).size!==pins.length)
    return 'This combination would reuse a board pin. Choose another model.';
  return '';
}

export function planWiring(hostId,moduleId) {
  if(blockedReason(hostId,moduleId))return null;
  const host=boardsById.get(hostId), module=modulesById.get(moduleId);
  const ext=host.supply==='5VOUT';
  const rows=Object.entries(module.contacts).map(([role,pin])=>{
    const [signal,dir,purpose,color,slot=role,optional=false]=signals[role];
    const [board,location]=host.pins[slot];
    const row={role,signal,board,location,pin,dir,purpose,color,optional};
    if(ext && role==='power')return {...row,signal:'5 V',purpose:'5 V to VCC only'};
    return row;
  });
  const bus=host.busNames?.[module.bus] ?? (host.id.startsWith('pico')?module.bus+'0':module.bus);
  const power=ext?'5 V to VCC only · 3.3 V signals':'3.3 V only';
  const checks=[commonChecks[0],ext?
    'Check SKU 14657 against the schematic. U2 must regulate VCC to 3.3 V and R1/R2 must pull to 3.3 V. Confirm common ground and current capacity. Never supply 5 V to SDA or SCL.':commonChecks[1],
    {'I²C':'Confirm the address is free. Check the combined SDA and SCL pull-ups to 3.3 V before adding more.',
      SPI:'Use a separate active-low chip select. Match MOSI to the module input and MISO to its output when present.',
      UART:'Use 3.3 V logic with a dedicated serial port. Cross TX and RX. Never use RS-232 voltage levels.'}[module.bus],
    commonChecks[2]];
  const sources=[...host.sources,...module.sources];
  if(['esp32','esp32-s3','esp32-c6','qt-py-4','qt-py-8','xiao-s3'].includes(host.id)){
    const page={'I²C':'i2c',SPI:'spi',UART:'serial'}[module.bus];
    sources.push(['Espressif · configure '+bus+' pins','https://docs.espressif.com/projects/arduino-esp32/en/latest/api/'+page+'.html']);
  }
  return {host,module,rows,checks,bus,sources,power,ext};
}
export function routeFor(host,module) {
  return '?tab=planner&host='+encodeURIComponent(host)+'&module='+encodeURIComponent(module);
}
export const arrows={out:'→',in:'←',both:'↔',rail:'—'};
