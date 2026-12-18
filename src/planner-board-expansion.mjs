// These are alternate GPIO assignments for one peripheral at a time.
// Locations count from the specified end of each board, including rail pads.
const label = (name,place=name) => [name,place];
const gp = (number,place) => ['GP'+number,place];
const rail = (power,gnd) => ({power:label('3V3',power),gnd:label('GND',gnd)});
const uart0 = {tx:gp(0,'TX'),rx:gp(1,'RX')};
const header = (n,side) => gp(n,side+' '+(n+1));
const spiNames = (spi,i2c) => ({SPI:'SPI'+spi,'I²C':'I²C'+i2c,UART:'UART0'});
const compact = {
  ...rail('Left 3','Left 2'),tx:header(0,'Right'),rx:header(1,'Right'),
  sda:header(2,'Right'),scl:header(3,'Right'),miso:header(4,'Right'),cs:header(5,'Right'),
  sck:header(6,'Right'),mosi:header(7,'Right'),aux:gp(26,'Left 7'),extra:gp(27,'Left 6'),busy:gp(28,'Left 5')
};
// Use SPI1 at the left edge. SPI0 on GP16–GP19 can be occupied by Ethernet.
const at = (gpio,n) => gp(gpio,'Pin '+n);
const pico = {
  ...rail('Pin 36','Pin 38'),tx:at(0,1),rx:at(1,2),sda:at(4,6),scl:at(5,7),
  miso:at(8,11),cs:at(9,12),sck:at(10,14),mosi:at(11,15),aux:at(12,16),extra:at(13,17),busy:at(14,19)
};
const compactNote='Components up, USB or ribbon end at the top. Count both sides from the top. Use the left 3V3 pad immediately below GND. Assign SPI0 and I²C1 explicitly.';
const edge40='USB up, components facing you. Count down the left edge from 1 and up the right edge to 40. Use 3V3 at 36, never EN at 37. Select SPI1 explicitly.';
const d = n => label('D'+n);
const nano = {
  power:label('+3V3','Left 2'),gnd:label('GND','Left 14'),sda:label('A4','SDA'),scl:label('A5','SCL'),
  sck:label('D13','SCK'),mosi:label('D11','COPI'),miso:label('D12','CIPO'),
  cs:d(10),aux:d(9),extra:d(8),busy:d(7),tx:label('D0','TX'),rx:label('D1','RX')
};
const nanoNote='Components up, USB at the top. Count down the left edge. Use the stock power jumpers. Confirm serial pin labels before wiring. COPI sends data and CIPO receives it.';
const mkr = {
  power:label('+3V3','Right 3'),gnd:label('GND','Right 4'),sda:label('D11','SDA'),scl:label('D12','SCL'),
  mosi:label('D8','COPI'),miso:label('D10','CIPO'),sck:label('D9','SCK'),cs:d(2),aux:d(3),extra:d(4),busy:d(5),
  tx:label('D14','TX'),rx:label('D13','RX')
};

const edgeBus = {
  sda:label('SDA'),scl:label('SCL'),sck:label('SCK'),mosi:label('MOSI','MO/MOSI'),miso:label('MISO','MI/MISO'),
  cs:d(10),aux:d(9),extra:d(11),busy:d(12),tx:label('TX','D1'),rx:label('RX','D0')
};
const featherRails = rail('Left 2','Left 4');
const feather = {...featherRails,...edgeBus};
const itsy = {...rail('Left 2','Right 2'),...edgeBus};
const qt = {...edgeBus,...rail('Right 3','Right 2'),cs:label('A0'),aux:label('A1'),extra:label('A2'),busy:label('A3'),
  tx:label('TX','D6'),rx:label('RX','D7')};
const featherSerial = {...featherRails,...uart0,sda:gp(2,'SDA'),scl:gp(3,'SCL')};
const featherRp = {
  ...featherSerial, sck:gp(18,'SCK'),mosi:gp(19,'MOSI'),miso:gp(20,'MISO'),
  cs:gp(10,'D10'),aux:gp(9,'D9'),extra:gp(11,'D11'),busy:gp(12,'D12')
};
const featherRp1 = {...featherRp,sck:gp(14,'SCK'),mosi:gp(15,'MOSI'),miso:gp(8,'MISO')};
const feather2350 = {...featherRp,sck:gp(22,'SCK'),mosi:gp(23,'MOSI'),busy:gp(4,'D12')};
const itsyRp = {...featherRp,...rail('Left 2','Right 2'),cs:gp(8,'D10'),aux:gp(7,'D9'),extra:gp(9,'D11'),busy:gp(10,'D12')};
const kb = {
  ...rail('3.3V','By RESET'),tx:gp(0,'D0'),rx:gp(1,'D1'),sda:gp(2,'D2'),scl:gp(3,'D3'),
  sck:gp(18,'SCK'),mosi:gp(19,'MOSI'),miso:gp(20,'MISO'),cs:gp(4,'D4'),aux:gp(5,'D5'),extra:gp(6,'D6'),busy:gp(7,'D7')
};
const qtRp = {
  ...rail('Right 3','Right 2'),sda:gp(24,'SDA'),scl:gp(25,'SCL'),sck:gp(6,'SCK'),mosi:gp(3,'MO'),miso:gp(4,'MI'),
  cs:gp(29,'A0'),aux:gp(28,'A1'),extra:gp(27,'A2'),busy:gp(26,'A3')
};
const featherNote = 'Components up and USB at the top. Count down from RESET on the left. Take 3.3 V from the pad below RESET. Use only the edge headers. Leave accessories disconnected.';
const itsyNote = 'USB up, components facing you. Power is the second pad down the left side. GND is the second on the right. Use only the edge headers.';
const qtNote = 'Components up, USB at the top. GND and 3V are second and third on the right. Use the four analog pads as digital controls.';
const profiles = {
  compact:[compact,compactNote,spiNames(0,1)],
  tiny:[compact,compactNote,spiNames(0,1)],
  pico:[pico,edge40,spiNames(1,0)],
  core:[pico,edge40,spiNames(1,0)],
  nano:[nano,nanoNote,{UART:'Serial1'}],
  nanoRp:[{...nano,tx:label('D1','TX'),rx:label('D0','RX')},nanoNote,{UART:'Serial1'}],
  mkr:[mkr,'USB at top, components facing you. Count the right header from the top. Use 3V3 below VIN. COPI sends data and CIPO receives it. Leave other peripherals off the bus.',{UART:'Serial1'}],
  mFeather:[feather,featherNote], nrfFeather:[{...feather,tx:label('TX','D0'),rx:label('RX','D1')},featherNote],
  itsy:[itsy,itsyNote],qtM:[qt,qtNote],qtRp:[qtRp,qtNote,spiNames(0,0)],
  featherRp:[featherRp,featherNote,spiNames(0,1)],featherRp1:[featherRp1,featherNote,spiNames(1,1)],
  feather2350:[feather2350,featherNote,spiNames(0,1)],featherSerial:[featherSerial,featherNote,{'I²C':'I²C1',UART:'UART0'}],
  itsyRp:[itsyRp,itsyNote,spiNames(0,1)],kb:[kb,'Use the edge labels with the USB connector at the top.',spiNames(0,1)]
};
function board(kind,id,name,record,sources,detail='',reservedAddresses=[]){
  const [pins,orientation,busNames]=profiles[kind];
  const note=[orientation,detail,reservedAddresses.length?'Reserve '+reservedAddresses.join(' and ')+' on this bus.':''].filter(Boolean).join(' ');
  return {id,name,record,pins,note,sources,busNames,reservedAddresses};
}

export const boardExpansion = [
  board('mkr','arduino-mkr-1000-wifi','Arduino MKR 1000 WiFi','arduino-other-mkr-1000-wifi',[
    ['Arduino · ABX00004 pinout','https://docs.arduino.cc/resources/pinouts/ABX00004-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00004-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkr1000/variant.h']
  ],'Use USB power and leave the WiFi module idle.',['0x60']),
  board('mkr','arduino-mkr-fox-1200','Arduino MKR FOX 1200','arduino-other-mkr-fox-1200',[
    ['Arduino · ABX00014 pinout','https://docs.arduino.cc/resources/pinouts/ABX00014-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00014-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrfox1200/variant.h']
  ],'Leave the onboard radio idle.'),
  board('mkr','arduino-mkr-gsm-1400','Arduino MKR GSM 1400','arduino-other-mkr-gsm-1400',[
    ['Arduino · ABX00018 pinout','https://docs.arduino.cc/resources/pinouts/ABX00018-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00018-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrgsm1400/variant.h']
  ],'Keep the cellular modem idle and reserve its supply headroom.',['0x60','0x6B']),
  board('mkr','arduino-mkr-nb-1500','Arduino MKR NB 1500','arduino-other-mkr-nb-1500',[
    ['Arduino · ABX00019 pinout','https://docs.arduino.cc/resources/pinouts/ABX00019-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00019-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrnb1500/variant.h']
  ],'Keep the cellular modem idle and reserve its supply headroom.',['0x60','0x6B']),
  board('mkr','arduino-mkr-wan-1300','Arduino MKR WAN 1300','arduino-other-mkr-wan-1300',[
    ['Arduino · ABX00017 pinout','https://docs.arduino.cc/resources/pinouts/ABX00017-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00017-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrwan1300/variant.h']
  ],'Leave the onboard LoRa radio idle.',['0x60']),
  board('mkr','arduino-mkr-wan-1310','Arduino MKR WAN 1310','arduino-other-mkr-wan-1310',[
    ['Arduino · ABX00029 pinout','https://docs.arduino.cc/resources/pinouts/ABX00029-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00029-schematics.pdf']
  ],'Leave the onboard LoRa radio idle.',['0x60','0x6B']),
  board('mkr','arduino-mkr-wifi-1010','Arduino MKR WiFi 1010','arduino-other-mkr-wifi-1010',[
    ['Arduino · ABX00023 pinout','https://docs.arduino.cc/resources/pinouts/ABX00023-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00023-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrwifi1010/variant.h']
  ],'Leave the onboard WiFi module idle.',['0x60','0x6B']),
  board('mkr','arduino-mkr-zero','Arduino MKR Zero','arduino-other-mkr-zero',[
    ['Arduino · ABX00012 pinout','https://docs.arduino.cc/resources/pinouts/ABX00012-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00012-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-samd/master/variants/mkrzero/variant.h']
  ],'Leave the microSD socket empty.'),
  board('nano','arduino-nano-33-ble','Arduino Nano 33 BLE','arduino-other-nano-33-ble',[
    ['Arduino · ABX00030 pinout','https://docs.arduino.cc/resources/pinouts/ABX00030-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00030-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-mbed/main/variants/ARDUINO_NANO33BLE/pins_arduino.h']
  ],'D13 shares the onboard LED. Use Wire on A4 and A5. The internal sensors use a separate bus.'),
  board('nano','arduino-nano-33-ble-rev2','Arduino Nano 33 BLE Rev2','arduino-other-nano-33-ble-rev2',[
    ['Arduino · ABX00071 pinout','https://docs.arduino.cc/resources/pinouts/ABX00071-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00071-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-mbed/main/variants/ARDUINO_NANO33BLE/pins_arduino.h']
  ],'D13 shares the onboard LED. Use Wire on A4 and A5. The internal sensors use a separate bus.'),
  board('nano','arduino-nano-33-ble-sense','Arduino Nano 33 BLE Sense','arduino-other-nano-33-ble-sense',[
    ['Arduino · ABX00031 pinout','https://docs.arduino.cc/resources/pinouts/ABX00031-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00031-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-mbed/main/variants/ARDUINO_NANO33BLE/pins_arduino.h']
  ],'D13 shares the onboard LED. Use Wire on A4 and A5. The internal sensors use a separate bus.'),
  board('nano','arduino-nano-33-ble-sense-rev2','Arduino Nano 33 BLE Sense Rev2','arduino-other-nano-33-ble-sense-rev2',[
    ['Arduino · ABX00069 pinout','https://docs.arduino.cc/resources/pinouts/ABX00069-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00069-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-mbed/main/variants/ARDUINO_NANO33BLE/pins_arduino.h']
  ],'D13 shares the onboard LED. Use Wire on A4 and A5. The internal sensors use a separate bus.'),
  board('nano','arduino-nano-matter','Arduino Nano Matter','arduino-other-nano-matter',[
    ['Arduino · ABX00112 pinout','https://docs.arduino.cc/resources/pinouts/ABX00112-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00112-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/SiliconLabs/arduino/main/variants/nano_matter/pins_arduino.h']
  ],'Use the A4/A5 header bus and leave the alternate D4/D5 bus unused.'),
  board('featherRp','adafruit-feather-rp2040','Adafruit Feather RP2040','adafruit-rp2040-feather-rp2040',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-PCB/main/Adafruit%20Feather%20RP2040%20pinout.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-feather-rp2040-pico/pinouts']
  ],'PID 4884.'),
  board('featherRp1','adafruit-feather-rp2040-adalogger','Feather RP2040 Adalogger','adafruit-rp2040-feather-rp2040-adalogger',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-Adalogger-PCB/main/Adafruit%20Feather%20RP2040%20Adalogger%20PrettyPins%202.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-feather-rp2040-adalogger/pinouts']
  ],'PID 5980. Leave the microSD socket empty.'),
  board('featherSerial','adafruit-feather-rp2040-can-bus','Adafruit RP2040 CAN Bus Feather','adafruit-rp2040-feather-rp2040-can-bus',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-RP2040-CAN-Bus-Feather-PCB/main/Adafruit%20RP2040%20CAN%20Bus%20Feather%20PrettyPins_2.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-rp2040-can-bus-feather/pinouts']
  ],'PID 5724. Leave CAN disconnected. The onboard controller shares SPI.'),
  board('featherRp1','adafruit-feather-rp2040-prop-maker','RP2040 Prop-Maker Feather','adafruit-rp2040-feather-rp2040-prop-maker',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-RP2040-Prop-Maker-Feather-PCB/main/Adafruit%20RP2040%20Prop-Maker%20Feather%20PrettyPins.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-rp2040-prop-maker-feather/pinouts']
  ],'PID 5768. Leave the screw terminals empty. The onboard LIS3DH occupies 0x18.',['0x18']),
  board('featherSerial','adafruit-feather-rp2040-rfm69','Adafruit Feather RP2040 RFM69','adafruit-rp2040-feather-rp2040-rfm69',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-RFM-PCB/main/Adafruit_Feather_RP2040_RFM69_Pinout_2.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/feather-rp2040-rfm69/pinouts']
  ],'PID 5712. Leave the onboard radio idle. Its SPI bus is excluded.'),
  board('featherSerial','adafruit-feather-rp2040-rfm95','Adafruit Feather RP2040 RFM95','adafruit-rp2040-feather-rp2040-rfm95',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-RFM-PCB/main/Adafruit_Feather_RP2040_RFM9x_Pinout_2.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/feather-rp2040-rfm95/pinouts']
  ],'PID 5714. Leave the onboard radio idle. Its SPI bus is excluded.'),
  board('featherRp1','adafruit-feather-rp2040-thinkink','Adafruit Feather RP2040 ThinkInk','adafruit-rp2040-feather-rp2040-thinkink',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-ThinkInk/main/Adafruit%20Feather%20RP2040%20ThinkInk%20PrettyPins%202.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-rp2040-feather-thinkink/pinouts']
  ],'PID 5727. Leave the EPD socket empty.'),
  board('featherRp1','adafruit-feather-rp2040-with-dvi-output-port','Adafruit Feather RP2040 DVI','adafruit-rp2040-feather-rp2040-with-dvi-output-port',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-DVI-PCB/main/Adafruit_Feather_RP2040_DVI_Pinout_2.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-feather-rp2040-dvi/pinouts']
  ],'PID 5710. Disconnect DVI.'),
  board('featherRp1','adafruit-feather-rp2040-with-usb-type-a-host','Adafruit Feather RP2040 USB Host','adafruit-rp2040-feather-rp2040-with-usb-type-a-host',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2040-USB-Host-PCB/main/Adafruit_Feather_RP2040_USB_Host_PrettyPins_2.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-feather-rp2040-with-usb-type-a-host/pinouts']
  ],'PID 5723. Leave the USB-A socket empty.'),
  board('itsyRp','adafruit-itsybitsy-rp2040','Adafruit ItsyBitsy RP2040',
    'adafruit-rp2040-itsybitsy-rp2040',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-RP2040-PCB/main/Adafruit%20ItsyBitsy%20RP2040%20pinout.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-itsybitsy-rp2040/pinouts']
  ],'PID 4888. Avoid VHI and the level-shifted D5 output.'),
  board('kb','adafruit-kb2040','Adafruit KB2040','adafruit-rp2040-kb2040',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-KB2040-PCB/main/Adafruit%20KB2040%20Pinout.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-kb2040/pinouts']
  ],'PID 5302. Use the free edge pins with no keyboard matrix attached. Explicitly assign I²C1 to D2 and D3. The QT socket is separate.'),
  board('qtRp','adafruit-qt-py-rp2040','Adafruit QT Py RP2040','adafruit-rp2040-qt-py-rp2040',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-RP2040-PCB/main/Adafruit%20QT%20Py%20RP2040%20Pinout.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-qt-py-2040/pinouts']
  ],'PID 4900. The QT socket is on a different bus. Use only the edge pads. No UART assignment is assumed.'),
  board('nanoRp','arduino-rp2040-nano-rp2040-connect','Arduino Nano RP2040 Connect','arduino-rp2040-nano-rp2040-connect',[
    ['Arduino · ABX00053 pinout','https://docs.arduino.cc/resources/pinouts/ABX00053-full-pinout.pdf'],
    ['Arduino · board schematic','https://docs.arduino.cc/resources/schematics/ABX00053-schematics.pdf'],
    ['Arduino core · interfaces','https://raw.githubusercontent.com/arduino/ArduinoCore-mbed/main/variants/NANO_RP2040_CONNECT/pins_arduino.h']
  ],'D13 shares the onboard LED. The onboard IMU shares A4 and A5. Check the bus before connecting.',['0x6A','0x6B']),
  board('pico','pimoroni-pico-lipo-16mb','Pimoroni Pico LiPo 16 MB','pimoroni-rp2040-pico-lipo-16mb',[
    ['Pimoroni · reference card','https://cdn.shopify.com/s/files/1/0174/1800/files/Pimoroni-Pico-Lipo-Ref-Card_1024x1024.png?v=1625669418'],
    ['Pimoroni · board details','https://shop.pimoroni.com/products/picolipo']
  ],'Use USB power and disconnect the battery. Leave Qw/ST empty.'),
  board('tiny','pimoroni-tiny-2040','Pimoroni Tiny 2040','pimoroni-rp2040-tiny-2040',[
    ['Pimoroni · reference card','https://cdn.shopify.com/s/files/1/0174/1800/files/tiny-2040-pinout-diagram_4dd9e9ab-6f6f-4b63-82d4-16793d109f17.png?v=1614260173'],
    ['Pimoroni · board details','https://shop.pimoroni.com/products/tiny-2040']
  ],'Use the diagram with 16 edge contacts. Leave VBUS open.'),
  board('compact','waveshare-rp2040-matrix','Waveshare RP2040-Matrix','waveshare-rp2040-rp2040-matrix',[
    ['Waveshare · schematic','https://files.waveshare.com/upload/4/49/RP2040-Matrix.pdf']
  ],'Keep the LED matrix off and budget for its idle load.'),
  board('compact','waveshare-rp2040-one','Waveshare RP2040-One','waveshare-rp2040-rp2040-one',[
    ['Waveshare · edge contacts','https://www.waveshare.com/w/upload/6/63/RP2040-One_Spec001.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/upload/9/90/RP2040-One.pdf']
  ],'Point the USB plug upward, with BOOT and RESET visible.'),
  board('pico','waveshare-rp2040-plus-with-16mb-flash','Waveshare RP2040-Plus 16 MB','waveshare-rp2040-rp2040-plus-with-16mb-flash',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2040-Plus/RP2040-Plus-details-7.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/upload/d/d1/RP2040_Plus.pdf']
  ],'The manufacturer drawing shows the underside. Match the pin numbers.'),
  board('pico','waveshare-rp2040-plus-with-4mb-flash','Waveshare RP2040-Plus 4 MB','waveshare-rp2040-rp2040-plus-with-4mb-flash',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2040-Plus/RP2040-Plus-details-7.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/upload/d/d1/RP2040_Plus.pdf']
  ],'The manufacturer drawing shows the underside. Match the pin numbers.'),
  board('compact','waveshare-rp2040-tiny','Waveshare RP2040-Tiny','waveshare-rp2040-rp2040-tiny',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2040-Tiny-Kit/RP2040-Tiny-Kit-details-11.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/upload/7/7a/RP2040-Tiny_Schematic.pdf']
  ],'Use the side with the ribbon socket at the top. Disconnect the adapter before wiring.'),
  board('compact','waveshare-rp2040-zero','Waveshare RP2040-Zero','waveshare-rp2040-rp2040-zero',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2040-Zero/RP2040-Zero-details-7.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/upload/4/4c/RP2040_Zero.pdf']
  ],'Leave the onboard RGB LED off.'),
  board('pico','wiznet-w5100s-evb-pico','WIZnet W5100S-EVB-Pico','wiznet-rp2040-w5100s-evb-pico',[
    ['WIZnet · edge contacts','https://docs.wiznet.io/assets/images/w5100s-evb-pico-1.1-pinout-106c570db291aee2fa8b1e973d2ee535.png'],
    ['WIZnet · 3V3 and Ethernet','https://docs.wiznet.io/Product/Chip/Ethernet/W5100S/w5100s-evb-pico']
  ],'Reserve SPI0 for Ethernet. Allow for Ethernet current.'),
  board('pico','wiznet-w5500-evb-pico','WIZnet W5500-EVB-Pico','wiznet-rp2040-w5500-evb-pico',[
    ['WIZnet · edge contacts','https://docs.wiznet.io/assets/images/w5500-evb-pico-pinout-fe942a8c8d6e9d591c0ae8bc7312d592.png'],
    ['WIZnet · 3V3 and Ethernet','https://docs.wiznet.io/Product/Chip/Ethernet/W5500/w5500-evb-pico']
  ],'Reserve SPI0 for Ethernet. Allow for Ethernet current.'),
  board('pico','wiznet-w55rp20-evb-pico','WIZnet W55RP20-EVB-Pico','wiznet-rp2040-w55rp20-evb-pico',[
    ['WIZnet · edge contacts','https://docs.wiznet.io/assets/images/w55rp20-evb-pico-pinout-c7dbe9757fcc123403e7ed81a6984931.png'],
    ['WIZnet · 3V3 and Ethernet','https://docs.wiznet.io/Product/Chip/MCU/W55RP20/w55rp20-evb-pico']
  ],'Use only the populated positions shown. Allow for Ethernet current.'),
  board('feather2350','adafruit-feather-rp2350','Adafruit Feather RP2350','adafruit-rp2350-feather-rp2350',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-RP2350-PCB/main/Adafruit_Feather_RP2350_prettypins%202.pdf'],
    ['Adafruit · pin functions','https://learn.adafruit.com/adafruit-feather-rp2350/pinouts']
  ],'PID 6000. Leave the HSTX cable disconnected. D12 is GP4 here.'),
  board('pico','pimoroni-pico-plus-2','Pimoroni Pico Plus 2','pimoroni-rp2350-pico-plus-2',[
    ['Pimoroni · reference card','https://cdn.shopify.com/s/files/1/0174/1800/files/ppico_plus_2_pinout_diagram.png?v=1723557327'],
    ['Pimoroni · board details','https://shop.pimoroni.com/products/pimoroni-pico-plus-2']
  ],'Leave the accessory connectors disconnected.'),
  board('pico','pimoroni-pico-plus-2-w','Pimoroni Pico Plus 2 W','pimoroni-rp2350-pico-plus-2-w',[
    ['Pimoroni · reference card','https://cdn.shopify.com/s/files/1/0174/1800/files/ppico_plus_2_w_pinout_diagram.png?v=1727346318'],
    ['Pimoroni · board details','https://shop.pimoroni.com/products/pimoroni-pico-plus-2-w']
  ],'Leave the accessory connectors disconnected. Allow for wireless current.'),
  board('tiny','pimoroni-tiny-2350','Pimoroni Tiny 2350','pimoroni-rp2350-tiny-2350',[
    ['Pimoroni · reference card','https://cdn.shopify.com/s/files/1/0174/1800/files/tiny2350_pinout_diagram.png?v=1723124466'],
    ['Pimoroni · board details','https://shop.pimoroni.com/products/tiny-2350']
  ],'Leave the Qw/ST and debug sockets empty.'),
  board('compact','waveshare-rp2350-one','Waveshare RP2350-One','waveshare-rp2350-rp2350-one',[
    ['Waveshare · schematic','https://files.waveshare.com/wiki/RP2350-One/RP2350_One_Schematic.pdf']
  ],'Point the USB plug upward, with BOOT and RESET visible.'),
  board('pico','waveshare-rp2350-plus','Waveshare RP2350-Plus','waveshare-rp2350-rp2350-plus',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2350-Plus/RP2350-Plus-details-inter.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/wiki/RP2350-Plus/RP2350_Plus.pdf']
  ],'The manufacturer drawing shows the underside. Match the pin numbers.'),
  board('compact','waveshare-rp2350-tiny','Waveshare RP2350-Tiny','waveshare-rp2350-rp2350-tiny',[
    ['Waveshare · schematic','https://files.waveshare.com/wiki/RP2350-Tiny/RP2350_Tiny_Schematic.pdf']
  ],'Use the side with the ribbon socket at the top. Disconnect the adapter before wiring.'),
  board('compact','waveshare-rp2350-usb-a','Waveshare RP2350-USB-A','waveshare-rp2350-rp2350-usb-a',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2350-USB-A/RP2350-USB-A-details-6.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/wiki/RP2350-USB-A/RP2350-USB-A.pdf']
  ],'Use USB-C at the top. Leave the USB-A port empty.'),
  board('compact','waveshare-rp2350-usb-c','Waveshare RP2350-USB-C','waveshare-rp2350-rp2350-usb-c',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2350-USB-C/RP2350-USB-C-details-5.jpg'],
    ['Waveshare · board guide','https://docs.waveshare.com/RP2350-USB-C']
  ],'With BOOT and RUN visible, place the 5V pad at top left. Leave the lower USB connector empty.'),
  board('compact','waveshare-rp2350-zero','Waveshare RP2350-Zero','waveshare-rp2350-rp2350-zero',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2350-Zero/RP2350-Zero-details-7.jpg'],
    ['Waveshare · schematic','https://files.waveshare.com/wiki/RP2350-Zero/RP2350_Zero.pdf']
  ],'Leave the onboard RGB LED off.'),
  board('compact','waveshare-rp2350-zero-cm','Waveshare RP2350-Zero-CM','waveshare-rp2350-rp2350-zero-cm',[
    ['Waveshare · edge contacts','https://www.waveshare.com/img/devkit/RP2350-Zero-CM/RP2350-Zero-CM-details-7.jpg'],
    ['Waveshare · board guide','https://docs.waveshare.com/RP2350-Zero-CM']
  ],'Use the side with BOOT and RUN visible.'),
  board('core','weact-studio-rp2350a-core-v1-0','WeAct RP2350A Core v1.0','weact-studio-rp2350-rp2350a-core-v1-0',[
    ['WeAct · board pinout','https://raw.githubusercontent.com/WeActStudio/WeActStudio.RP2350ACoreBoard/dd0bf693ffbbb6b663294b1c82d65462b7d29710/RP2350A_V10/HDK/V10_PinOUT.png'],
    ['WeAct · hardware revisions','https://github.com/WeActStudio/WeActStudio.RP2350ACoreBoard']
  ],'Use only V10. Match 3V3 next to GP29 and EN.'),
  board('core','weact-studio-rp2350a-core-v2-0','WeAct RP2350A Core v2.0','weact-studio-rp2350-rp2350a-core-v2-0',[
    ['WeAct · board pinout','https://raw.githubusercontent.com/WeActStudio/WeActStudio.RP2350ACoreBoard/dd0bf693ffbbb6b663294b1c82d65462b7d29710/RP2350A_V20/HDK/%E4%BB%8B%E7%BB%8D%20-%201.png'],
    ['WeAct · hardware revisions','https://github.com/WeActStudio/WeActStudio.RP2350ACoreBoard']
  ],'Use only V20. Match 3V3 next to VREF and EN.'),
  board('pico','wiznet-w5100s-evb-pico2','WIZnet W5100S-EVB-Pico2','wiznet-rp2350-w5100s-evb-pico2',[
    ['WIZnet · edge contacts','https://docs.wiznet.io/assets/images/w5100s-evb-pico2-pinout-a84701258223969cfbbe26d2c2ef9280.png'],
    ['WIZnet · 3V3 and Ethernet','https://docs.wiznet.io/Product/Chip/Ethernet/W5100S/w5100s-evb-pico2']
  ],'Reserve SPI0 for Ethernet. Allow for Ethernet current.'),
  board('pico','wiznet-w5500-evb-pico2','WIZnet W5500-EVB-Pico2','wiznet-rp2350-w5500-evb-pico2',[
    ['WIZnet · edge contacts','https://docs.wiznet.io/assets/images/w5500-evb-pico2-pinout-8c8e5ac528484abeab3e39549a0b1c97.png'],
    ['WIZnet · 3V3 and Ethernet','https://docs.wiznet.io/Product/Chip/Ethernet/W5500/w5500-evb-pico2']
  ],'Reserve SPI0 for Ethernet. Allow for Ethernet current.'),
  board('nrfFeather','adafruit-feather-nrf52840','Feather nRF52840 Express','adafruit-feather-nrf52840',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-nRF52-Bluefruit-Feather-PCB/20cfdfdcf656a3c3dd9d07e3db91b0f1ac79b31a/Adafruit%20Feather%20nRF52840%20pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/4062']
  ],'PID 4062. Use the external serial port at the TX and RX labels.'),
  board('mFeather','adafruit-feather-m0-basic-proto','Adafruit Feather M0 Basic Proto','adafruit-feather-m0-basic-proto',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-M0-Basic-Proto-PCB/1de541ff46165575234d826ae64be64a82e8bc93/Adafruit%20Feather%20M0%20Basic%20Proto%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/2772']
  ],'PID 2772. Disconnect anything in the prototyping area.'),
  board('mFeather','adafruit-feather-m0-express','Adafruit Feather M0 Express','adafruit-feather-m0-express',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-M0-Express-PCB/5017ef41885371f8a26ba1b8ab9dd700bd7ce655/Adafruit%20Feather%20M0%20Express%20pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/3403']
  ],'PID 3403.'),
  board('mFeather','adafruit-feather-m4-express','Adafruit Feather M4 Express','adafruit-feather-m4-express',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-M4-Express-PCB/d98407a6071813bc35c39c6e88ca09c0c9ef6f18/Adafruit%20Feather%20M4%20Express%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/3857']
  ],'PID 3857.'),
  board('qtM','adafruit-qt-py-samd21','Adafruit QT Py SAMD21','adafruit-qt-py-samd21',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-PCB/a8caed9ad5f2670c662f0b0a68af62cceb3cec96/Adafruit%20QT%20Py%20SAMD21%20pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/4600']
  ],'PID 4600. The QT socket shares SDA and SCL. Leave it empty.'),
  board('itsy','adafruit-itsybitsy-m4-express','Adafruit ItsyBitsy M4 Express','adafruit-itsybitsy-m4-express',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-M4-Express-PCB/77ccac24a6eb36fca6f780fd45511d039f0e574f/Adafruit%20ItsyBitsy%20M4%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/3800']
  ],'PID 3800. Leave VHI and D5 open.'),
  board('mFeather','adafruit-feather-m0-adalogger','Adafruit Feather M0 Adalogger','adafruit-feather-m0-adalogger',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-M0-Adalogger-PCB/0147a7204c11ae57fc42c5424d5c700bcca875b2/Adafruit%20Feather%20M0%20Adalogger%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/2796']
  ],'PID 2796. Remove the microSD card before using SPI.'),
  board('itsy','adafruit-itsybitsy-m0','Adafruit ItsyBitsy M0 Express','adafruit-itsybitsy-m0',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-M0-PCB/faa92dda428868c7042f9ee04685ffdc70849725/Adafruit%20ItsyBitsy%20M0%20pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/3727']
  ],'PID 3727. Leave VHI and D5 open.'),
  board('itsy','adafruit-itsybitsy-nrf52840','Adafruit ItsyBitsy nRF52840','adafruit-itsybitsy-nrf52840',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-nRF52840-Express-PCB/3a3a478c8059b5ab06fbf25c2583ac7d3a8ca3eb/Adafruit%20ItsyBitsy%20nRF52840%20pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/4481']
  ],'PID 4481. Leave VHI and D5 open.'),
  board('mFeather','adafruit-feather-m4-express-can','Adafruit Feather M4 CAN Express','adafruit-feather-m4-express-can',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-M4-CAN-PCB/d82af0d26250cb47e0685715276474798bb79470/Adafruit%20Feather%20M4%20Express%20CAN%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/4759']
  ],'PID 4759. Leave CAN disconnected.'),
  board('itsy','adafruit-itsy-bitsy-32u4-3v','Adafruit ItsyBitsy 32u4 3 V','adafruit-itsy-bitsy-32u4-3v',[
    ['Adafruit · pinout drawing','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-32u4-PCB/b48fb1454afa84d1d83d4641d6c31fb49d360222/Itsy%20Bitsy%2032u4%203V%20Pinout.pdf'],
    ['Adafruit · board specifications','https://www.adafruit.com/product/3675']
  ],'PID 3675 only. Confirm 3 V / 8 MHz before wiring. Leave VMAX and D5 open.'),
];
