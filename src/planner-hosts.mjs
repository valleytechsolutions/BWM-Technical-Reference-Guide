// One peripheral at a time. Pins may recur across buses, never within a plan.
// Each location is board-specific. Always configure GPIO numbers explicitly.
const io = (gpio,contact) => ['GPIO'+gpio,contact];
export const espHosts = [
  {
    id:'esp32-c3-devkitc-02',name:'ESP32-C3-DevKitC-02',
    record:'espressif-esp32-esp32-c3-devkitc-02',
    pins:{
      power:['3V3','J1.2'],gnd:['GND','J1.1'],sda:io(4,'J1.6'),scl:io(5,'J1.7'),
      sck:io(6,'J1.8'),mosi:io(7,'J1.9'),miso:io(3,'J3.5'),cs:io(10,'J3.7'),
      aux:io(4,'J1.6'),extra:io(5,'J1.7'),busy:io(0,'J3.2')
    },
    note:'Disconnect external JTAG and any 32 kHz crystal. Explicitly map MISO to GPIO3 to avoid GPIO2 at boot.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c3/esp32-c3-devkitc-02/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c3/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-c3-devkitm-1',name:'ESP32-C3-DevKitM-1',
    record:'espressif-esp32-esp32-c3-devkitm-1',
    pins:{
      power:['3V3','J1.2'],gnd:['GND','J1.1'],sda:io(4,'J3.11'),scl:io(5,'J3.10'),
      sck:io(6,'J3.9'),mosi:io(7,'J3.8'),miso:io(3,'J1.5'),cs:io(10,'J1.11'),
      aux:io(4,'J3.11'),extra:io(5,'J3.10'),busy:io(0,'J1.9')
    },
    note:'Disconnect external JTAG and any 32 kHz crystal. Explicitly map MISO to GPIO3 to avoid GPIO2 at boot.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c3/esp32-c3-devkitm-1/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c3/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-c5-devkitc-1-v1-1',name:'ESP32-C5-DevKitC-1 v1.1',
    record:'espressif-esp32-esp32-c5-devkitc-1-v1-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.15'],sda:io(23,'J3.5'),scl:io(24,'J3.4'),
      sck:io(6,'J1.10'),mosi:io(8,'J3.9'),miso:io(9,'J3.8'),cs:io(10,'J3.7'),
      aux:io(23,'J3.5'),extra:io(24,'J3.4'),busy:io(4,'J1.5')
    },
    note:'Use v1.1 only. SPI crosses J1 and J3. Select these GPIOs in firmware and disconnect other JTAG and SDIO hardware.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c5/esp32-c5-devkitc-1/user_guide_v1.1.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-c5-devkitc-1-v1-2',name:'ESP32-C5-DevKitC-1 v1.2',
    record:'espressif-esp32-esp32-c5-devkitc-1-v1-2',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.15'],sda:io(23,'J3.5'),scl:io(24,'J3.4'),
      sck:io(6,'J1.7'),mosi:io(8,'J1.9'),miso:io(9,'J1.10'),cs:io(10,'J1.11'),
      aux:io(23,'J3.5'),extra:io(24,'J3.4'),busy:io(4,'J3.8')
    },
    note:'Use v1.2 only. The SPI contacts moved from v1.1. Set these GPIOs explicitly and disconnect other JTAG and SDIO hardware.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c5/esp32-c5-devkitc-1/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-c6-devkitm-1',name:'ESP32-C6-DevKitM-1',
    record:'espressif-esp32-esp32-c6-devkitm-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.13'],sda:io(18,'J3.9'),scl:io(19,'J3.8'),
      sck:io(6,'J1.10'),mosi:io(7,'J1.11'),miso:io(2,'J1.3'),cs:io(14,'J1.12'),
      aux:io(20,'J3.7'),extra:io(21,'J3.6'),busy:io(18,'J3.9')
    },
    note:'Use the MINI board. Disconnect external JTAG and SDIO hardware. Leave the crystal pins and boot contacts free.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c6/esp32-c6-devkitm-1/user_guide.html']
    ]
  },
  {
    id:'esp32-c61-devkitc-1-v1-0',name:'ESP32-C61-DevKitC-1 v1.0',
    record:'espressif-esp32-esp32-c61-devkitc-1-v1-0',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.15'],sda:io(23,'J3.5'),scl:io(24,'J3.4'),
      sck:io(6,'J1.5'),mosi:io(22,'J3.6'),miso:io(2,'J1.12'),cs:io(4,'J1.3'),
      aux:io(23,'J3.5'),extra:io(24,'J3.4'),busy:io(5,'J1.4')
    },
    note:'Use v1.0. Remap MOSI to GPIO22 to avoid the boot strap on GPIO7. Disconnect external JTAG and SDIO hardware.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c61/esp32-c61-devkitc-1/user_guide_v1.0.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c61/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-c61-devkitc-1-v2-0',name:'ESP32-C61-DevKitC-1 v2.0',
    record:'espressif-esp32-esp32-c61-devkitc-1-v2-0',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.15'],sda:io(23,'J3.5'),scl:io(24,'J3.4'),
      sck:io(6,'J1.5'),mosi:io(22,'J3.6'),miso:io(2,'J1.12'),cs:io(25,'J3.10'),
      aux:io(26,'J3.9'),extra:io(27,'J3.8'),busy:io(28,'J3.7')
    },
    note:'Use v2.0. Remap MOSI to GPIO22 to avoid the boot strap on GPIO7. Disconnect external JTAG and SDIO hardware.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c61/esp32-c61-devkitc-1/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c61/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-s2-devkitc-1',name:'ESP32-S2-DevKitC-1',
    record:'espressif-esp32-esp32-s2-devkitc-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.22'],sda:io(8,'J1.12'),scl:io(9,'J1.15'),
      sck:io(12,'J1.18'),mosi:io(11,'J1.17'),miso:io(13,'J1.19'),cs:io(10,'J1.16'),
      aux:io(4,'J1.4'),extra:io(5,'J1.5'),busy:io(6,'J1.6')
    },
    note:'Use J1 on the S2 DevKitC. Leave GPIO18 free for the board LED.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s2/esp32-s2-devkitc-1/user_guide.html']
    ]
  },
  {
    id:'esp32-s2-devkitm-1',name:'ESP32-S2-DevKitM-1',
    record:'espressif-esp32-esp32-s2-devkitm-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.21'],sda:io(8,'J1.10'),scl:io(9,'J1.11'),
      sck:io(12,'J1.14'),mosi:io(11,'J1.13'),miso:io(13,'J1.15'),cs:io(10,'J1.12'),
      aux:io(4,'J1.6'),extra:io(5,'J1.7'),busy:io(6,'J1.8')
    },
    note:'Use J1 on the S2 DevKitM. Leave GPIO18 free for the board LED.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s2/esp32-s2-devkitm-1/user_guide.html']
    ]
  },
  {
    id:'esp32-s3-devkitm-1',name:'ESP32-S3-DevKitM-1',
    record:'espressif-esp32-esp32-s3-devkitm-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.22'],sda:io(8,'J1.10'),scl:io(9,'J1.11'),
      sck:io(12,'J1.14'),mosi:io(11,'J1.13'),miso:io(13,'J1.15'),cs:io(10,'J1.12'),
      aux:io(4,'J1.6'),extra:io(5,'J1.7'),busy:io(6,'J1.8'),tx:io(17,'J1.19'),rx:io(18,'J1.20')
    },
    note:'Use the S3 MINI board. For serial devices select UART1 on GPIO17/18, leaving the UART0 console free.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s3/esp32-s3-devkitm-1/user_guide.html']
    ]
  },
  {
    id:'esp8684-devkitc-02',name:'ESP8684-DevKitC-02 v1.0',
    record:'espressif-esp32-esp8684-devkitc-02',
    pins:{
      power:['3V3','J1.2'],gnd:['GND','J1.1'],sda:io(4,'J1.6'),scl:io(5,'J1.7'),
      sck:io(6,'J1.8'),mosi:io(7,'J1.9'),miso:io(2,'J3.4'),cs:io(10,'J3.7'),
      aux:io(4,'J1.6'),extra:io(5,'J1.7'),busy:io(3,'J3.5')
    },
    note:'Use v1.0. Disconnect external JTAG. Leave GPIO0/1/8 and GPIO9 free for the RGB LED and boot.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c2/esp8684-devkitc-02/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c2/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp8684-devkitm-1-v1-1',name:'ESP8684-DevKitM-1 v1.1',
    record:'espressif-esp32-esp8684-devkitm-1-v1-1',
    pins:{
      power:['3V3','J1.2'],gnd:['GND','J1.1'],sda:io(4,'J3.11'),scl:io(5,'J3.10'),
      sck:io(6,'J3.9'),mosi:io(7,'J3.8'),miso:io(2,'J1.4'),cs:io(10,'J1.11'),
      aux:io(4,'J3.11'),extra:io(5,'J3.10'),busy:io(3,'J1.5')
    },
    note:'Use v1.1. Disconnect external JTAG. Leave GPIO0/1/8 and GPIO9 free for the RGB LED and boot.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32c2/esp8684-devkitm-1/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c2/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'esp32-devkitm-1',name:'ESP32-DevKitM-1',
    record:'espressif-esp32-esp32-devkitm-1',
    pins:{
      power:['3V3','Pin 2'],gnd:['GND','Pin 1'],sda:io(21,'Pin 31'),scl:io(22,'Pin 30'),
      sck:io(18,'Pin 27'),mosi:io(23,'Pin 28'),miso:io(19,'Pin 29'),cs:io(27,'Pin 14'),
      aux:io(26,'Pin 13'),extra:io(25,'Pin 12'),busy:io(21,'Pin 31')
    },
    note:'Use Espressif’s 34-contact MINI board. Follow the continuous pin numbering in the guide. Leave the flash interface alone.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitm-1/user_guide.html']
    ]
  },
  {
    id:'esp32-pico-devkitm-2',name:'ESP32-PICO-DevKitM-2',
    record:'espressif-esp32-esp32-pico-devkitm-2',
    pins:{
      power:['3V3','J2.18'],gnd:['GND','J2.17'],sda:io(21,'J2.2'),scl:io(22,'J2.3'),
      sck:io(14,'J3.9'),mosi:io(13,'J3.11'),miso:io(19,'J2.4'),cs:io(27,'J3.8'),
      aux:io(26,'J3.5'),extra:io(25,'J3.4'),busy:io(21,'J2.2')
    },
    note:'Use J2 and J3 on the PICO DevKitM-2. Set MISO to GPIO19 explicitly. Disconnect external JTAG and leave the flash pins free.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-pico-devkitm-2/user_guide.html']
    ]
  },
  {
    id:'esp32-h2-devkitm-1',name:'ESP32-H2-DevKitM-1',
    record:'espressif-esp32-esp32-h2-devkitm-1',
    pins:{
      power:['3V3','J1.1'],gnd:['GND','J1.13'],sda:io(10,'J3.4'),scl:io(11,'J3.5'),
      sck:io(4,'J1.9'),mosi:io(5,'J1.10'),miso:io(0,'J1.3'),cs:io(1,'J1.4'),
      aux:io(10,'J3.4'),extra:io(11,'J3.5'),busy:io(12,'J3.7')
    },
    note:'Disconnect external JTAG. Leave USB, the UART0 console, crystal and boot pins free.',
    sources:[
      ['Header contacts','https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32h2/esp32-h2-devkitm-1/user_guide.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32h2/api-reference/peripherals/spi_master.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-h2_datasheet_en.pdf']
    ]
  },
  {
    id:'xiao-c3',name:'Seeed XIAO ESP32C3',
    record:'seeed-studio-esp32-xiao-esp32c3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(6,'D4'),scl:io(7,'D5'),
      sck:io(6,'D4'),mosi:io(7,'D5'),miso:io(3,'D1'),cs:io(10,'D10'),
      aux:io(4,'D2'),extra:io(5,'D3')
    },
    note:'Use the bare XIAO. Remap SPI explicitly to avoid boot straps D0, D8 and D9. Disconnect external JTAG.',
    sources:[
      ['Seeed edge pins','https://wiki.seeedstudio.com/XIAO_ESP32C3_Getting_Started/'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c3/api-reference/peripherals/spi_master.html']
    ]
  },
  {
    id:'xiao-c5',name:'Seeed XIAO ESP32C5',
    record:'seeed-studio-esp32-xiao-esp32c5',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(23,'D4'),scl:io(24,'D5'),
      sck:io(8,'D8'),mosi:io(10,'D10'),miso:io(9,'D9'),cs:io(1,'D0'),
      aux:io(23,'D4'),extra:io(24,'D5'),busy:io(0,'D1')
    },
    note:'Use the bare XIAO. Leave D2 and D3 free at boot. Use D0 for chip select and disconnect other I²C hardware.',
    sources:[
      ['Seeed edge pins','https://wiki.seeedstudio.com/xiao_esp32c5_getting_started/']
    ]
  },
  {
    id:'xiao-c6',name:'Seeed XIAO ESP32C6',
    record:'seeed-studio-esp32-xiao-esp32c6',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(22,'D4'),scl:io(23,'D5'),
      sck:io(19,'D8'),mosi:io(18,'D10'),miso:io(20,'D9'),cs:io(21,'D3'),
      aux:io(2,'D2'),extra:io(22,'D4'),busy:io(23,'D5')
    },
    note:'Use the bare XIAO. Disconnect other SDIO and I²C hardware. Leave the console and antenna control pins free.',
    sources:[
      ['Seeed edge pins','https://wiki.seeedstudio.com/xiao_esp32c6_getting_started/']
    ]
  },
  {
    id:'xiao-s3-plus',name:'Seeed XIAO ESP32S3 Plus',
    record:'seeed-studio-esp32-xiao-esp32s3-plus',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(5,'D4'),scl:io(6,'D5'),
      sck:io(7,'D8'),mosi:io(9,'D10'),miso:io(8,'D9'),cs:io(1,'D0'),
      aux:io(2,'D1'),extra:io(4,'D3'),busy:io(5,'D4')
    },
    note:'Use only the bare main board. Remove the expansion board and camera, disconnect the SD card and leave D2 free at boot.',
    sources:[
      ['Seeed edge pins','https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/']
    ]
  },
  {
    id:'xiao-s3-sense',name:'Seeed XIAO ESP32S3 Sense',
    record:'seeed-studio-esp32-xiao-esp32s3-sense',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(5,'D4'),scl:io(6,'D5'),
      sck:io(7,'D8'),mosi:io(9,'D10'),miso:io(8,'D9'),cs:io(1,'D0'),
      aux:io(2,'D1'),extra:io(4,'D3'),busy:io(5,'D4')
    },
    note:'Use only the bare main board. Remove the expansion board and camera, disconnect the SD card and leave D2 free at boot.',
    sources:[
      ['Seeed edge pins','https://wiki.seeedstudio.com/xiao_esp32s3_getting_started/']
    ]
  },
  {
    id:'lolin-d1-mini',name:'LOLIN D1 mini v4.0.0',
    record:'lolin-esp32-d1-mini',
    pins:{
      power:['3V3','3V3'],gnd:['GND','G'],sda:io(4,'D2'),scl:io(5,'D1')
    },
    note:'Use the D labels. D2 is GPIO4 and D1 is GPIO5. Reserve D3, D4 and D8 for boot. Use 3.3 V pull-ups.',
    sources:[
      ['Manufacturer board guide','https://www.wemos.cc/en/latest/d1/d1_mini.html'],
      ['ESP8266 Arduino pin names','https://raw.githubusercontent.com/esp8266/Arduino/master/variants/d1_mini/pins_arduino.h']
    ]
  },
  {
    id:'lolin-d1-mini-lite',name:'LOLIN D1 mini Lite v1.0.0',
    record:'lolin-esp32-d1-mini-lite',
    pins:{
      power:['3V3','3V3'],gnd:['GND','G'],sda:io(4,'D2'),scl:io(5,'D1')
    },
    note:'Use the D labels. D2 is GPIO4 and D1 is GPIO5. Reserve D3, D4 and D8 for boot. Use 3.3 V pull-ups.',
    sources:[
      ['Manufacturer board guide','https://www.wemos.cc/en/latest/d1/d1_mini_lite.html'],
      ['ESP8266 Arduino pin names','https://raw.githubusercontent.com/esp8266/Arduino/master/variants/d1_mini/pins_arduino.h']
    ]
  },
  {
    id:'lolin-d1-mini-pro',name:'LOLIN D1 mini Pro v2.0.0',
    record:'lolin-esp32-d1-mini-pro',
    pins:{
      power:['3V3','3V3'],gnd:['GND','G'],sda:io(4,'D2'),scl:io(5,'D1')
    },
    note:'Use the D labels. D2 is GPIO4 and D1 is GPIO5. Reserve D3, D4 and D8 for boot. Use 3.3 V pull-ups.',
    sources:[
      ['Manufacturer board guide','https://www.wemos.cc/en/latest/d1/d1_mini_pro.html'],
      ['ESP8266 Arduino pin names','https://raw.githubusercontent.com/esp8266/Arduino/master/variants/d1_mini/pins_arduino.h']
    ]
  },
  {
    id:'nodemcu-devkit-0-9',name:'NodeMCU DevKit 0.9',
    record:'nodemcu-esp32-devkit-0-9',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(4,'D2'),scl:io(5,'D1')
    },
    note:'Use the D labels. D2 is GPIO4 and D1 is GPIO5. Reserve D3, D4 and D8 for boot. Use 3.3 V pull-ups.',
    sources:[
      ['Manufacturer board guide','https://github.com/nodemcu/nodemcu-devkit'],
      ['ESP8266 Arduino pin names','https://raw.githubusercontent.com/esp8266/Arduino/master/variants/nodemcu/pins_arduino.h']
    ]
  },
  {
    id:'nodemcu-devkit-1-0',name:'NodeMCU DevKit 1.0',
    record:'nodemcu-esp32-devkit-1-0',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(4,'D2'),scl:io(5,'D1')
    },
    note:'Use the D labels. D2 is GPIO4 and D1 is GPIO5. Reserve D3, D4 and D8 for boot. Use 3.3 V pull-ups.',
    sources:[
      ['Manufacturer board guide','https://github.com/nodemcu/nodemcu-devkit-v1.0'],
      ['ESP8266 Arduino pin names','https://raw.githubusercontent.com/esp8266/Arduino/master/variants/nodemcu/pins_arduino.h']
    ]
  },
  {
    id:'weact-s31-a',name:'WeAct ESP32-S31-A v1.0',
    record:'weact-studio-esp32-s31-a-v1-0',
    pins:{
      power:['3V3','H2.23'],gnd:['GND','H2.24'],sda:io(10,'H1.12'),scl:io(11,'H1.11'),
      sck:io(12,'H1.14'),mosi:io(13,'H1.13'),miso:io(14,'H1.16'),cs:io(15,'H1.15'),
      aux:io(16,'H1.18'),extra:io(17,'H1.17'),busy:io(10,'H1.12')
    },
    note:'Antenna up, USB down. Read H1 and H2 in pairs from left to right. Use H2 for power. Remap signals in firmware and disable touch on these pins.',
    sources:[
      ['WeAct schematic and datasheet','https://github.com/WeActStudio/WeActStudio.ESP32S31-A'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/spi_master.html'],
      ['GPIO capabilities','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/gpio.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-s31_datasheet_en.pdf']
    ]
  },
  {
    id:'wt-s31-tiny',name:'Wireless-Tag WT9932S31-TINY',
    record:'wireless-tag-wt9932s31-tiny',
    pins:{
      power:['3V3','H1 row 18'],gnd:['GND','H1 row 1'],sda:io(10,'H1 row 10'),scl:io(11,'H1 row 11'),
      sck:io(12,'H1 row 12'),mosi:io(13,'H1 row 13'),miso:io(14,'H1 row 14'),cs:io(15,'H1 row 15'),
      aux:io(16,'H1 row 16'),extra:io(17,'H1 row 17'),busy:io(10,'H1 row 10')
    },
    note:'Count H1 from the top in the front view. Rows are diagram positions. The 3.3 V rail is output only. Set these GPIOs in firmware and disable touch on them.',
    sources:[
      ['H1 front view','https://wiki.wireless-tag.com/docs/en/WT9932S31-TINY/board_features.html'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/spi_master.html'],
      ['GPIO capabilities','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/gpio.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-s31_datasheet_en.pdf']
    ]
  },
  {
    id:'waveshare-c5-mini-kit',name:'Waveshare ESP32-C5-MINI-KIT',
    record:'waveshare-esp32-esp32-c5-mini-kit',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(23,'IO23'),scl:io(24,'IO24'),
      sck:io(4,'IO4'),mosi:io(8,'IO8'),miso:io(9,'IO9'),cs:io(10,'IO10'),
      aux:io(23,'IO23'),extra:io(24,'IO24'),busy:io(5,'IO5')
    },
    note:'Rear labels facing you, USB up. Disconnect external JTAG, I²C and SDIO hardware. Configure all GPIOs explicitly.',
    sources:[
      ['Manufacturer pin map','https://www.waveshare.com/img/devkit/ESP32-C5-MINI-KIT/ESP32-C5-MINI-KIT-details-inter.jpg'],
      ['Board details','https://www.waveshare.com/esp32-c5-mini-kit.htm'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-c5_datasheet_en.pdf']
    ]
  },
  {
    id:'waveshare-c5-pico',name:'Waveshare ESP32-C5-Pico',
    record:'waveshare-esp32-esp32-c5-pico',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(4,'GP4'),scl:io(5,'GP5'),
      sck:io(1,'GP1'),mosi:io(8,'GP8'),miso:io(9,'GP9'),cs:io(10,'GP10'),
      aux:io(4,'GP4'),extra:io(5,'GP5'),busy:io(0,'GP0')
    },
    note:'Rear labels facing you, USB up. Keep GP6 and the expander bus free. Set GPIOs explicitly. Disconnect external JTAG, 32 kHz and SDIO hardware.',
    sources:[
      ['Manufacturer pin map','https://www.waveshare.com/img/devkit/ESP32-C5-Pico/ESP32-C5-Pico-details-inter.jpg'],
      ['Board details','https://www.waveshare.com/esp32-c5-pico.htm'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-c5_datasheet_en.pdf']
    ]
  },
  {
    id:'waveshare-c5-zero',name:'Waveshare ESP32-C5-Zero',
    record:'waveshare-esp32-esp32-c5-zero',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(4,'IO4'),scl:io(5,'IO5'),
      sck:io(6,'IO6'),mosi:io(8,'IO8'),miso:io(9,'IO9'),cs:io(10,'IO10'),
      aux:io(4,'IO4'),extra:io(5,'IO5'),busy:io(0,'IO0')
    },
    note:'Component side, USB up. Use only edge pins. Disconnect external JTAG, 32 kHz and SDIO devices and set the pins explicitly.',
    sources:[
      ['Manufacturer pin map','https://www.waveshare.com/img/devkit/ESP32-C5-Zero/ESP32-C5-Zero-details-inter.jpg'],
      ['Board details','https://www.waveshare.com/esp32-c5-zero.htm'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-c5_datasheet_en.pdf']
    ]
  },
  {
    id:'weact-studio-c5-a',name:'WeAct ESP32-C5-A N16R8',
    record:'weact-studio-esp32-esp32-c5-a',
    pins:{
      power:['3V3','3V3'],gnd:['GND','G'],sda:io(23,'IO23'),scl:io(24,'IO24'),
      sck:io(6,'IO6'),mosi:io(8,'IO8'),miso:io(9,'IO9'),cs:io(10,'IO10'),
      aux:io(23,'IO23'),extra:io(24,'IO24'),busy:io(4,'IO4')
    },
    note:'Component side, antenna up. Disconnect external JTAG, I²C and SDIO hardware. Keep GPIO15 free for PSRAM. Configure pins explicitly.',
    sources:[
      ['Manufacturer pin map','https://raw.githubusercontent.com/WeActStudio/WeActStudio.ESP32-C5-A/e7700f044572e25ca5e3de1b5b19281ee8f4b940/Images/%E4%BB%8B%E7%BB%8D%20-%201.png'],
      ['Board details','https://github.com/WeActStudio/WeActStudio.ESP32-C5-A'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32c5/api-reference/peripherals/spi_master.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-c5_datasheet_en.pdf']
    ]
  },
  {
    id:'waveshare-esp32-s31-zero',name:'Waveshare ESP32-S31-Zero',
    record:'waveshare-esp32-s31-zero',
    pins:{
      power:['3V3','3V3'],gnd:['GND','G'],sda:io(2,'IO2'),scl:io(3,'IO3'),
      sck:io(46,'IO46'),mosi:io(47,'IO47'),miso:io(48,'IO48'),cs:io(49,'IO49'),
      aux:io(50,'IO50'),extra:io(51,'IO51'),busy:io(6,'IO6')
    },
    note:'Component side, USB up. Remap the bus in firmware. Release the ADC and touch functions on these GPIOs. Keep GPIO60/61 free.',
    sources:[
      ['Manufacturer pin map','https://www.waveshare.com/img/devkit/ESP32-S31-Zero-N16R16/ESP32-S31-Zero-N16R16-details-inter-1.jpg'],
      ['Board details','https://www.waveshare.com/product/esp32-s31-zero.htm'],
      ['SPI pin routing','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/spi_master.html'],
      ['GPIO capabilities','https://docs.espressif.com/projects/esp-idf/en/latest/esp32s31/api-reference/peripherals/gpio.html'],
      ['Boot straps','https://documentation.espressif.com/esp32-s31_datasheet_en.pdf']
    ]
  },
];
