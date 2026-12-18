// Connection plans for a single external module. Each physical location follows
// the linked board drawing. Repeated pins across buses are alternatives only.
const io = (gpio, position = 'IO' + gpio) => ['GPIO' + gpio, position];
const routing = chip => ['Espressif GPIO routing',
  'https://docs.espressif.com/projects/esp-idf/en/latest/'+chip+'/api-reference/peripherals/gpio.html'];

export const espExpansion = [
  {
    id:'heltec-wifi-lora-32-v1',name:'Heltec WiFi LoRa 32 V1',
    record:'heltec-esp32-wifi-lora-32-v1',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(21),scl:io(22)
    },
    note:'USB up. Use fixed 3V3 on the right and assign the external bus explicitly. Keep the LoRa and OLED lines free.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32/WIFI_LoRa_32_V1.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-kit-32-v1',name:'Heltec WiFi Kit 32 V1',
    record:'heltec-esp32-wifi-kit-32-v1',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(21),scl:io(22),
      sck:io(18),mosi:io(23),miso:io(19),cs:io(27),
      aux:io(26),extra:io(14),busy:io(22)
    },
    note:'USB up. Use fixed 3V3. Reserve IO4/15/16 for the OLED. Disconnect external JTAG.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_Kit_32/WIFI%20Kit%2032_pinoutDiagram_V1.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_Kit_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v2',name:'Heltec WiFi LoRa 32 V2',
    record:'heltec-esp32-wifi-lora-32-v2',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(23),scl:io(22)
    },
    note:'USB up. Use fixed 3V3 on the right and assign the external bus explicitly. Keep the LoRa and OLED lines free. Avoid IO21, which controls Vext.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32/WIFI_LoRa_32_V2.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-kit-32-v2',name:'Heltec WiFi Kit 32 V2',
    record:'heltec-esp32-wifi-kit-32-v2',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(17),scl:io(22),
      sck:io(18),mosi:io(23),miso:io(19),cs:io(27),
      aux:io(26),extra:io(14),busy:io(22)
    },
    note:'USB up. Use fixed 3V3. Reserve IO4/15/16 for the OLED. Disconnect external JTAG. Remap SDA to IO17 because IO21 controls Vext.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_Kit_32/WIFI_Kit_32_pinoutDiagram_V2.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_Kit_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v2-1',name:'Heltec WiFi LoRa 32 V2.1',
    record:'heltec-esp32-wifi-lora-32-v2-1',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(23),scl:io(22)
    },
    note:'USB up. Use fixed 3V3 on the right and assign the external bus explicitly. Keep the LoRa and OLED lines free. Avoid IO21, which controls Vext.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32/WIFI_LoRa_32_V2.1.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-kit-32-v2-1',name:'Heltec WiFi Kit 32 V2.1',
    record:'heltec-esp32-wifi-kit-32-v2-1',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(17),scl:io(22),
      sck:io(18),mosi:io(23),miso:io(19),cs:io(27),
      aux:io(26),extra:io(14),busy:io(22)
    },
    note:'USB up. Use fixed 3V3. Reserve IO4/15/16 for the OLED. Disconnect external JTAG. Remap SDA to IO17 because IO21 controls Vext.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_Kit_32/WIFI_Kit_32_pinoutDiagram_V2.1.pdf'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_Kit_32'],
      routing('esp32')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v3',name:'Heltec WiFi LoRa 32 V3',
    record:'heltec-esp32-wifi-lora-32-v3',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.1'],sda:io(4,'J3.15'),scl:io(5,'J3.16'),
      sck:io(6,'J3.17'),mosi:io(7,'J3.18'),miso:io(2,'J3.13'),cs:io(48,'J2.14'),
      aux:io(47,'J2.13'),extra:io(38,'J3.11'),busy:io(4,'J3.15')
    },
    note:'USB down. Use J3 on the left and J2 on the right. Keep the built-in radio and OLED pins free. Configure the external bus separately.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32_V3/HTIT-WB32LA%28F%29_V3.png'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32_V3'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v3-2',name:'Heltec WiFi LoRa 32 V3.2',
    record:'heltec-esp32-wifi-lora-32-v3-2',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.1'],sda:io(4,'J3.15'),scl:io(5,'J3.16'),
      sck:io(6,'J3.17'),mosi:io(7,'J3.18'),miso:io(2,'J3.13'),cs:io(48,'J2.14'),
      aux:io(47,'J2.13'),extra:io(38,'J3.11'),busy:io(4,'J3.15')
    },
    note:'USB down. Use J3 on the left and J2 on the right. Keep the built-in radio and OLED pins free. Configure the external bus separately.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32_V3/Wi-Fi_LoRa32_V3.2_Pinmap.png'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32_V3'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v4',name:'Heltec WiFi LoRa 32 V4',
    record:'heltec-esp32-wifi-lora-32-v4',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.1'],sda:io(4,'J3.15'),scl:io(6,'J3.17')
    },
    note:'USB down. Use J3 on the left and J2 on the right. Keep the built-in radio and OLED pins free. Configure the external bus separately. Leave RF control and GNSS pins free.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32_V4/Pinmap/V4_pinmap.png'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32_V4/Pinmap'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wifi-lora-32-v4-r8',name:'Heltec WiFi LoRa 32 V4 R8',
    record:'heltec-esp32-wifi-lora-32-v4-r8',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.1'],sda:io(4,'J3.15'),scl:io(6,'J3.17')
    },
    note:'USB down. Use J3 on the left and J2 on the right. Keep the built-in radio and OLED pins free. Configure the external bus separately. Leave RF control and GNSS pins free.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_LoRa_32_V4-R8/pinmap/lora%20_32_v4-R8%20pinmap.png'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_LoRa_32_V4-R8/pinmap'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wifi-kit-32-v3',name:'Heltec WiFi Kit 32 V3',
    record:'heltec-esp32-wifi-kit-32-v3',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.1'],sda:io(4,'J2.15'),scl:io(5,'J2.14'),
      sck:io(6,'J2.13'),mosi:io(7,'J2.12'),miso:io(2,'J2.17'),cs:io(48,'J3.5'),
      aux:io(47,'J3.6'),extra:io(38,'J3.12'),busy:io(4,'J2.15')
    },
    note:'USB up. J2 is on the left and J3 on the right. Use fixed 3V3. Keep IO17/18/21 for the OLED.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/WiFi_Kit_32_V3/HTIT-WB32_V3.png'],
      ['Board documentation','https://resource.heltec.cn/download/WiFi_Kit_32_V3'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wireless-stick-v3',name:'Heltec Wireless Stick V3',
    record:'heltec-esp32-wireless-stick-v3',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.3'],sda:io(4,'J3.13'),scl:io(5,'J3.12'),
      sck:io(6,'J3.11'),mosi:io(7,'J3.10'),miso:io(2,'J3.16'),cs:io(48,'J3.8'),
      aux:io(47,'J3.7'),extra:io(38,'J2.11'),busy:io(4,'J3.13')
    },
    note:'USB up. J3 is on the right. Leave the built-in display and LoRa bus free. Assign the external bus explicitly.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/Wireless_Stick_V3/HTIT-WS_V3.png'],
      ['Board documentation','https://resource.heltec.cn/download/Wireless_Stick_V3'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wireless-stick-lite-v3',name:'Heltec Wireless Stick Lite V3',
    record:'heltec-esp32-wireless-stick-lite-v3',
    pins:{
      power:['3V3','J3.2'],gnd:['GND','J3.3'],sda:io(4,'J3.20'),scl:io(5,'J3.19'),
      sck:io(6,'J3.18'),mosi:io(7,'J3.17'),miso:io(2,'J2.19'),cs:io(48,'J3.5'),
      aux:io(47,'J3.4'),extra:io(38,'J2.11'),busy:io(4,'J3.20'),tx:io(17,'J3.12'),rx:io(18,'J3.9')
    },
    note:'USB up. Match the 20-pin rows. Keep the onboard radio bus free. Use UART1 for serial devices.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/Wireless_Stick_Lite_V3/HTIT-WSL_V3.png'],
      ['Board documentation','https://resource.heltec.cn/download/Wireless_Stick_Lite_V3'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-wireless-tracker',name:'Heltec Wireless Tracker V1',
    record:'heltec-esp32-wireless-tracker',
    pins:{
      power:['3V3','Left 3'],gnd:['GND','Left 2'],sda:io(4,'Right 8'),scl:io(5,'Right 7')
    },
    note:'USB up. Count the upper eight contacts on each side from the top. Use fixed 3V3. Leave GNSS, radio and display pins free.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/Wireless_Tracker/Wireless%20Tracker%20Pin%20Map.png'],
      ['Board documentation','https://resource.heltec.cn/download/Wireless_Tracker'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-esp32-c3-devboard',name:'Heltec ESP32-C3 DevBoard',
    record:'heltec-esp32-esp32-c3-devboard',
    pins:{
      power:['3V3','J2.1'],gnd:['GND','J2.2'],sda:io(4,'J3.6'),scl:io(5,'J3.5'),
      sck:io(6,'J3.4'),mosi:io(7,'J3.3'),miso:io(3,'J3.7'),cs:io(10,'J2.10'),
      aux:io(4,'J3.6'),extra:io(5,'J3.5'),busy:io(0,'J3.10')
    },
    note:'USB down. Disconnect external JTAG and any 32 kHz crystal. Set MISO to GPIO3 to avoid GPIO2 at boot.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/ESP32-C3_DevBoard/ESP32%20C3_DevBoard.png'],
      ['Board documentation','https://resource.heltec.cn/download/ESP32-C3_DevBoard'],
      routing('esp32c3')
    ]
  },
  {
    id:'heltec-ht-vme213',name:'Heltec HT-VME213 V1',
    record:'heltec-esp32-ht-vme213',
    pins:{
      power:['3V3','J3.1'],gnd:['GND','J3.2'],sda:io(39,'J3.8'),scl:io(38,'J3.9')
    },
    note:'USB up. Count down J3 on the right. Disconnect external JTAG and any QL accessory before using the header.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/HT-VME213/HT-VME213.png'],
      ['Board documentation','https://resource.heltec.cn/download/HT-VME213'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-ht-vme290',name:'Heltec HT-VME290 V1',
    record:'heltec-esp32-ht-vme290',
    pins:{
      power:['3V3','J2.1'],gnd:['GND','J3.6'],sda:io(39,'J2.3'),scl:io(38,'J2.5')
    },
    note:'Use the rear connector diagram with USB up. J2 carries odd numbers, J3 even. Disconnect external JTAG and QL hardware.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/HT-VME290/HT-VME290%20Pin%20map.png'],
      ['Board documentation','https://resource.heltec.cn/download/HT-VME290'],
      routing('esp32s3')
    ]
  },
  {
    id:'heltec-ht-vmt190',name:'Heltec HT-VMT190 V1',
    record:'heltec-esp32-ht-vmt190',
    pins:{
      power:['3V3','J2.1'],gnd:['GND','J2.2'],sda:io(2,'J3.10'),scl:io(1,'J3.11')
    },
    note:'USB up. J3 is on the right. Leave the shared QL socket unused. Confirm the 3V3 label on J2.',
    sources:[
      ['Board pin map','https://resource.heltec.cn/download/HT-VMT190/HT-VMT190%20pin%20map.png'],
      ['Board documentation','https://resource.heltec.cn/download/HT-VMT190'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-s3',name:'M5Stack Stamp-S3',
    record:'m5stack-esp32-stamp-s3',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 11'],sda:io(13,'Left 15'),scl:io(15,'Left 17'),
      sck:io(12,'Left 14'),mosi:io(11,'Left 12'),miso:io(9,'Left 9'),cs:io(10,'Left 10'),
      aux:io(4,'Left 4'),extra:io(5,'Left 5'),busy:io(6,'Left 6')
    },
    note:'Component side up, USB down. Count each side from its own top. Use edge pads only. Leave the rear connector and the console unused.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/684/S007_PinMap_01.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/StampS3'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-s3a',name:'M5Stack Stamp-S3A',
    record:'m5stack-esp32-stamp-s3a',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 11'],sda:io(13,'Left 15'),scl:io(15,'Left 17'),
      sck:io(12,'Left 14'),mosi:io(11,'Left 12'),miso:io(9,'Left 9'),cs:io(10,'Left 10'),
      aux:io(4,'Left 4'),extra:io(5,'Left 5'),busy:io(6,'Left 6')
    },
    note:'Component side up, USB down. Count each side from its own top. Use edge pads only. Leave the rear connector and the console unused.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1150/S007-V033_PinMap_01.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/Stamp-S3A'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-s3-pin1-27',name:'M5Stack Stamp-S3 PIN1.27',
    record:'m5stack-esp32-stamp-s3-pin1-27',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 11'],sda:io(13,'Left 15'),scl:io(15,'Left 17'),
      sck:io(12,'Left 14'),mosi:io(11,'Left 12'),miso:io(9,'Left 9'),cs:io(10,'Left 10'),
      aux:io(4,'Left 4'),extra:io(5,'Left 5'),busy:io(6,'Left 6')
    },
    note:'Component side up, USB down. Count each side from its own top. Use edge pads only. Leave the rear connector and the console unused.',
    sources:[
      ['Board pin map','https://m5stack.oss-cn-shenzhen.aliyuncs.com/resource/docs/products/core/M5StampS3%20PIN1.27/127.png'],
      ['Board documentation','https://docs.m5stack.com/en/core/M5StampS3%20PIN1.27'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-s3-pin2-54',name:'M5Stack Stamp-S3 PIN2.54',
    record:'m5stack-esp32-stamp-s3-pin2-54',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 6'],sda:io(13,'Left 8'),scl:io(15,'Left 9')
    },
    note:'Component side up, USB down. Use only the 2.54 mm header. Count down each row independently. Keep the rear port empty.',
    sources:[
      ['Board pin map','https://m5stack.oss-cn-shenzhen.aliyuncs.com/resource/docs/products/core/M5StampS3%20PIN2.54/254.png'],
      ['Board documentation','https://docs.m5stack.com/en/core/M5StampS3%20PIN2.54'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-c5',name:'M5Stack Stamp-C5',
    record:'m5stack-esp32-stamp-c5',
    pins:{
      power:['3V3','Left 1'],gnd:['GND','Left 7'],sda:io(8,'Right 4'),scl:io(9,'Right 5'),
      sck:io(6,'Right 2'),mosi:io(8,'Right 4'),miso:io(9,'Right 5'),cs:io(10,'Right 6'),
      aux:io(5,'Right 1'),extra:io(1,'Left 2')
    },
    note:'Shield facing you, USB down. Count down from the top. Assign GPIOs explicitly. Keep FPC, JTAG, SDIO and crystal pins unconnected. Check the 3V3 capacitor guidance.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1258/S016-Stamp-C5-Pinmap.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/Stamp-C5'],
      routing('esp32c5')
    ]
  },
  {
    id:'m5stack-stamp-s3bat',name:'M5Stack Stamp-S3Bat',
    record:'m5stack-esp32-stamp-s3bat',
    pins:{
      power:['3V3','Right 2'],gnd:['GND','Right 9'],sda:io(4,'Left 4'),scl:io(5,'Left 5'),
      sck:io(6,'Left 8'),mosi:io(7,'Left 9'),miso:io(8,'Right 4'),cs:io(9,'Right 5'),
      aux:io(10,'Right 6'),extra:io(11,'Right 7'),busy:io(1,'Left 1')
    },
    note:'Component side up, USB down. Count down each row. Use the outer pads and configure GPIOs explicitly. Keep the battery and board-to-board connector disconnected.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1222/S015-StampS3Bat-pinmap.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/Stamp-S3Bat'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-stamp-c5-dip',name:'M5Stack Stamp-C5 DIP',
    record:'m5stack-esp32-stamp-c5-dip',
    pins:{
      power:['3V3','Left 1'],gnd:['GND','Left 7'],sda:io(8,'Right 4'),scl:io(9,'Right 5'),
      sck:io(6,'Right 2'),mosi:io(8,'Right 4'),miso:io(9,'Right 5'),cs:io(10,'Right 6'),
      aux:io(5,'Right 1'),extra:io(1,'Left 2')
    },
    note:'Shield facing you, USB down. Count down from the top. Assign GPIOs explicitly. Keep FPC, JTAG, SDIO and crystal pins unconnected. Check the 3V3 capacitor guidance.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1259/S016-DIP-Stamp-C5_DIP-Pinmap.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/Stamp-C5_DIP'],
      routing('esp32c5')
    ]
  },
  {
    id:'m5stack-stamp-s3bat-dip',name:'M5Stack Stamp-S3Bat DIP',
    record:'m5stack-esp32-stamp-s3bat-dip',
    pins:{
      power:['3V3','Right 2'],gnd:['GND','Right 9'],sda:io(4,'Left 4'),scl:io(5,'Left 5'),
      sck:io(6,'Left 8'),mosi:io(7,'Left 9'),miso:io(8,'Right 4'),cs:io(9,'Right 5'),
      aux:io(10,'Right 6'),extra:io(11,'Right 7'),busy:io(1,'Left 1')
    },
    note:'Component side up, USB down. Count down each row. Use the outer pads and configure GPIOs explicitly. Keep the battery and board-to-board connector disconnected.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/1222/S015-StampS3Bat-pinmap.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/Stamp-S3Bat_DIP'],
      routing('esp32s3')
    ]
  },
  {
    id:'m5stack-m5stamp-c3',name:'M5Stack Stamp-C3',
    record:'m5stack-esp32-m5stamp-c3',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 6'],sda:io(4,'Left 2'),scl:io(5,'Left 3'),
      sck:io(6,'Left 4'),mosi:io(7,'Left 5'),miso:io(1,'Left 11'),cs:io(10,'Left 7'),
      aux:io(4,'Left 2'),extra:io(5,'Left 3'),busy:io(0,'Left 12')
    },
    note:'Component side up, USB down. Match C3 with GND at upper left. Count each side from its top. Disconnect JTAG and any 32 kHz crystal. Explicitly route MISO to GPIO1.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/524/C056-B_PinMap_01.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/stamp_c3'],
      routing('esp32c3')
    ]
  },
  {
    id:'m5stack-stamp-c3u',name:'M5Stack Stamp-C3U',
    record:'m5stack-esp32-stamp-c3u',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 6'],sda:io(4,'Left 2'),scl:io(5,'Left 3'),
      sck:io(6,'Left 4'),mosi:io(7,'Left 5'),miso:io(3,'Left 1'),cs:io(10,'Left 7'),
      aux:io(4,'Left 2'),extra:io(5,'Left 3'),busy:io(0,'Left 12')
    },
    note:'Component side up, USB down. Match C3U with G3 at upper left. Count each side from its top. Disconnect JTAG and any 32 kHz crystal. Explicitly route MISO to GPIO3.',
    sources:[
      ['Board pin map','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/525/C122-B_PinMap_01.jpg'],
      ['Board documentation','https://docs.m5stack.com/en/core/stamp_c3u'],
      routing('esp32c3')
    ]
  },
  {
    id:'m5stack-stamp-pico',name:'M5Stack Stamp-Pico',
    record:'m5stack-esp32-stamp-pico',
    pins:{
      power:['3V3','Right 1'],gnd:['GND','Right 6'],sda:io(21,'Left 5'),scl:io(22,'Left 6'),
      sck:io(18,'Left 3'),mosi:io(26,'Left 1'),miso:io(36,'Left 2'),cs:io(19,'Left 4'),
      aux:io(21,'Left 5'),extra:io(22,'Left 6'),busy:io(25,'Left 7')
    },
    note:'Antenna at top, chip facing you. Count each edge independently. Use GPIO36 for MISO input only. Keep GPIO21 and GPIO22 free for SPI controls when using SPI.',
    sources:[
      ['Board pin map','https://static-cdn.m5stack.com/resource/docs/products/core/stamp_pico/stamp_pico_12.webp'],
      ['Board documentation','https://docs.m5stack.com/en/core/stamp_pico'],
      routing('esp32')
    ]
  },
  {
    id:'m5stack-atom-matrix-esp32',name:'M5Stack ATOM Matrix',
    record:'m5stack-esp32-atom-matrix-esp32',
    pins:{
      power:['3V3','Left 1'],gnd:['GND','Right 4'],sda:io(23,'Left 4'),scl:io(19,'Left 3')
    },
    note:'Bottom sockets up, four-wire port down. Remove any base and remap SDA/SCL to G23/G19 to stay off the onboard IMU bus.',
    sources:[
      ['Board pin map','https://cdn-shop.adafruit.com/product-files/4497/P4497+C008-B_PinMap_01.jpg'],
      ['Board documentation','https://www.adafruit.com/product/4497'],
      routing('esp32')
    ]
  },
  {
    id:'m5stack-atom-echo-smart-speaker',name:'M5Stack ATOM Echo C008-C',
    record:'m5stack-esp32-atom-echo-smart-speaker',
    pins:{
      power:['3V3','Left 1'],gnd:['GND','Right 4'],sda:io(25,'Right 2'),scl:io(21,'Right 1')
    },
    note:'Rear label up, USB down. Count down each side independently. Leave the four audio signals on the left unused and configure G25/G21 explicitly.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/valleytechsolutions/black-wire-pinouts/main/library/media/fb0ef54b9749af143ab09c384e330c10097e26e60ac9cb6524f959799596dd89.svg'],
      ['Board documentation','https://m5stack.oss-cn-shenzhen.aliyuncs.com/resource/docs/static/pdf/static/en/atom/Atom_Voice.pdf'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-t-display',name:'LILYGO T-Display V1.1',
    record:'lilygo-esp32-t-display',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(21),scl:io(22),
      sck:io(25),mosi:io(26),miso:io(27),cs:io(17),
      aux:io(21),extra:io(22),busy:io(13)
    },
    note:'Display facing up, USB down. Use the top-right 3V3. Configure a separate SPI bus on these GPIOs. Release external JTAG.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t-display-series/t-display/index/image/t-display-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t-display-series/t-display/'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-t-display-s3',name:'LILYGO T-Display-S3 Basic',
    record:'lilygo-esp32-t-display-s3',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(18),scl:io(17),
      sck:io(12),mosi:io(11),miso:io(13),cs:io(10),
      aux:io(1),extra:io(2),busy:io(21)
    },
    note:'Non-touch 170 × 320 model only. Read the rear with USB down. Keep the Qwiic socket empty and use the edge headers.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t-display-series/t-display-s3/index/image/t-display-s3-pin.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t-display-series/t-display-s3/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t-display-s3-amoled',name:'LILYGO T-Display-S3 AMOLED 1.91″',
    record:'lilygo-esp32-t-display-s3-amoled',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(1),scl:io(2),
      sck:io(12),mosi:io(11),miso:io(13),cs:io(10),
      aux:io(14),extra:io(1),busy:io(2)
    },
    note:'Rear up, USB down. Match the 1.91″ RM67162 board. Use a separate SPI bus. Assign the edge GPIOs explicitly. Keep the onboard QSPI bus clear.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t-display-series/t-display-s3-amoled/index/image/t-display-s3-amoled-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t-display-series/t-display-s3-amoled/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t-beam-v1-1',name:'LILYGO T-Beam V1.1',
    record:'lilygo-esp32-t-beam-v1-1',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(13),scl:io(14)
    },
    note:'GPS antenna at top. Use the 3V3 rail below IO22. Set GPIO13/14 explicitly to stay off the AXP192 bus. Disconnect JTAG. Confirm that the rail is enabled.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/t-beam_v1.1_pinmap.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/blob/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/t-beam_v1.1_pinmap.jpg'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-t-qt-pro-n4r2',name:'LILYGO T-QT Pro N4R2',
    record:'lilygo-esp32-t-qt-pro-n4r2',
    pins:{
      power:['3V3','VDD3V'],gnd:['GND','GND'],sda:io(16),scl:io(48),
      tx:io(17),rx:io(18)
    },
    note:'Screen up, USB down. Use the right edge and set GPIOs explicitly. Use UART1 for serial devices.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/T-QT/230f0c0ea7677fdde29ca7a49a419dbf597e6b3e/image/pinmap_en.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/T-QT/blob/230f0c0ea7677fdde29ca7a49a419dbf597e6b3e/image/pinmap_en.jpg'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t7-c5',name:'LILYGO T7-C5 V1.3',
    record:'lilygo-esp32-t7-c5',
    pins:{
      power:['3V3','Right 8'],gnd:['GND','Left 7'],sda:io(0),scl:io(1),
      sck:io(6),mosi:io(8),miso:io(9),cs:io(10),
      aux:io(23),extra:io(24),busy:io(4)
    },
    note:'Label side up, USB down. Count down from IO9 and EN. Leave the crystal, Qwiic, JTAG and SDIO interfaces unused. Configure SPI explicitly.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t7-series/t7-c5/index/image/t7-c5-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t7-series/t7-c5/'],
      routing('esp32c5')
    ]
  },
  {
    id:'lilygo-t7-c6',name:'LILYGO T7-C6 V1.1',
    record:'lilygo-esp32-t7-c6',
    pins:{
      power:['3V3','Right 8'],gnd:['GND','Left 7'],sda:io(22),scl:io(23),
      sck:io(6),mosi:io(7),miso:io(18),cs:io(14),
      aux:io(19),extra:io(20),busy:io(21)
    },
    note:'Label side up, USB down. Count down from IO23 and RST. Disconnect SDIO and external JTAG. Configure the external bus explicitly.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t7-series/t7-c6/index/image/t7_c6_3.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t7-series/t7-c6/'],
      routing('esp32c6')
    ]
  },
  {
    id:'lilygo-t8-c3',name:'LILYGO T8-C3 V1.0',
    record:'lilygo-esp32-t8-c3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(3),scl:io(5)
    },
    note:'Antenna up, USB down. Use the top-right GND and 3V3. Set the I²C GPIOs explicitly and release external JTAG. Leave the card pins free.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/T8-C3/9673426fc2862fc330c71421077035d0d496a124/image/T8-C3.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/T8-C3/blob/9673426fc2862fc330c71421077035d0d496a124/image/T8-C3.jpg'],
      routing('esp32c3')
    ]
  },
  {
    id:'lilygo-t8-s3',name:'LILYGO T8-S3 N16R8',
    record:'lilygo-esp32-t8-s3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(8),scl:io(9),
      sck:io(6),mosi:io(7),miso:io(5),cs:io(14),
      aux:io(1),extra:io(2),busy:io(21),tx:io(17),rx:io(18)
    },
    note:'Component side, USB down. Use the top-right GND and 3V3. Keep SD and memory pins free. Route SPI explicitly. Use UART1 for serial devices.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t8-series/t8/index/image/t8-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/zh/products/t8-series/t8/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t7-s3',name:'LILYGO T7-S3 N16R8',
    record:'lilygo-esp32-t7-s3',
    pins:{
      power:['3V3','Inner L8'],gnd:['GND','Outer L1'],sda:io(8,'Inner L6'),scl:io(5,'Inner L7'),
      sck:io(6,'Outer R10'),mosi:io(7,'Inner R10'),miso:io(4,'Outer R6'),cs:io(10,'Inner L10'),
      aux:io(9,'Outer L9'),extra:io(11,'Outer L10'),busy:io(21,'Outer L8')
    },
    note:'Component side, USB down. Count down each column from its own top. Inner columns face the chip. Keep the IO17 LED and Qwiic free.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t7-series/t7-s3/index/image/t7-s3-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t7-series/t7-s3/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-lora32-v1-0',name:'LILYGO LoRa32 V1.0',
    record:'lilygo-esp32-lora32-v1-0',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(13),scl:io(23)
    },
    note:'USB down. Match the board with LoRa reset on IO14. Configure a separate I²C bus on GPIO13/23. Leave the OLED bus free and disconnect JTAG.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.0_pinmap.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/blob/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.0_pinmap.jpg'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-lora32-v1-3',name:'LILYGO LoRa32 V1.3',
    record:'lilygo-esp32-lora32-v1-3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(13),scl:io(23)
    },
    note:'USB down. Match the board with LoRa reset on IO14. Configure a separate I²C bus on GPIO13/23. Leave the OLED bus free and disconnect JTAG.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.3_pinmap.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/blob/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.3_pinmap.jpg'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-lora32-v2-1-6-t3-v1-6-1',name:'LILYGO T3 V1.6.1',
    record:'lilygo-esp32-lora32-v2-1-6-t3-v1-6-1',
    reservedAddresses:['0x3C'],
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(21),scl:io(22)
    },
    note:'Radio module facing you, USB down. Use the right edge. Share the OLED bus and leave 0x3C reserved. Check the total pull-up resistance.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t3-series/t3-lora32/index/image/lora32-pin.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t3-series/t3-lora32/'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-t3-v1-8-sx1280-2-4ghz',name:'LILYGO T3 V1.8 SX1280',
    record:'lilygo-esp32-t3-v1-8-sx1280-2-4ghz',
    reservedAddresses:['0x3C'],
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(21),scl:io(22)
    },
    note:'Radio module facing you, USB down. Use the right edge. Share the OLED bus and leave 0x3C reserved. Check the total pull-up resistance.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.8_pinmap.jpg'],
      ['Board documentation','https://github.com/Xinyuan-LilyGO/LilyGo-LoRa-Series/blob/5e2da3f519a25e91b9b14c3071e36a568bbd949d/assets/image/lora32_v1.8_pinmap.jpg'],
      routing('esp32')
    ]
  },
  {
    id:'lilygo-t3-s3-v1-2',name:'LILYGO T3-S3 V1.2',
    record:'lilygo-esp32-t3-s3-v1-2',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(47),scl:io(48)
    },
    note:'Radio module facing you, USB down. Use the left edge IO47/48 and right edge 3V3/GND. Explicitly remap I²C to keep clear of the OLED and radio.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t3-series/t3-s3/index/image/t3s3-pin.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t3-series/t3-s3/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t3-s3-v1-3',name:'LILYGO T3-S3 V1.3',
    record:'lilygo-esp32-t3-s3-v1-3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(47),scl:io(48)
    },
    note:'Radio module facing you, USB down. Use the left edge IO47/48 and right edge 3V3/GND. Explicitly remap I²C to keep clear of the OLED and radio.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t3-series/t3-s3-v1.3/index/image/t3-s3-v1.3-pinout.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t3-series/t3-s3-v1.3/'],
      routing('esp32s3')
    ]
  },
  {
    id:'lilygo-t3-s3-lr1121',name:'LILYGO T3-S3 LR1121',
    record:'lilygo-esp32-t3-s3-lr1121',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(47),scl:io(48)
    },
    note:'Radio module facing you, USB down. Use the left edge IO47/48 and right edge 3V3/GND. Explicitly remap I²C to keep clear of the OLED and radio.',
    sources:[
      ['Board pin map','https://wiki.lilygo.cc/products/t3-series/t3-s3-lr1121/index/image/t3-s3-lr1121-3.jpg'],
      ['Board documentation','https://wiki.lilygo.cc/products/t3-series/t3-s3-lr1121/'],
      routing('esp32s3')
    ]
  },
  {
    id:'adafruit-feather-esp32-s2',name:'Adafruit Feather S2 PID 5000',
    record:'adafruit-esp32-feather-esp32-s2',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-ESP32-S2-PCB/main/Adafruit%20Feather%20ESP32-S2%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-s2-feather/pinouts'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-feather-esp32-s2-with-bme280-sensor',name:'Adafruit Feather S2 BME280',
    record:'adafruit-esp32-feather-esp32-s2-with-bme280-sensor',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Edge pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-ESP32-S2-PCB/main/Adafruit%20Feather%20ESP32-S2%20Pinout.pdf'],
      ['Pin assignments','https://learn.adafruit.com/adafruit-esp32-s2-feather/pinouts'],
      ['Board variant','https://www.adafruit.com/product/5303'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-feather-esp32-s3-4mb-flash-2mb-psram',name:'Adafruit Feather S3 4 MB + PSRAM',
    record:'adafruit-esp32-feather-esp32-s3-4mb-flash-2mb-psram',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-ESP32-S3-PCB/main/Adafruit%20Feather%20ESP32-S3%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-s3-feather/pinouts'],
      routing('esp32s3')
    ]
  },
  {
    id:'adafruit-feather-esp32-s3-8mb-flash-no-psram',name:'Adafruit Feather S3 8 MB',
    record:'adafruit-esp32-feather-esp32-s3-8mb-flash-no-psram',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Edge pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Feather-ESP32-S3-PCB/main/Adafruit%20Feather%20ESP32-S3%20Pinout.pdf'],
      ['Pin assignments','https://learn.adafruit.com/adafruit-esp32-s3-feather/pinouts'],
      ['Board variant','https://www.adafruit.com/product/5323'],
      routing('esp32s3')
    ]
  },
  {
    id:'adafruit-feather-esp32-s2-with-tft',name:'Adafruit Feather S2 TFT',
    record:'adafruit-esp32-feather-esp32-s2-with-tft',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-S2-TFT-Feather-PCB/main/Adafruit%20ESP32-S2%20TFT%20Feather%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-s2-tft-feather/pinouts'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-feather-esp32-s3-tft-psram',name:'Adafruit Feather S3 TFT',
    record:'adafruit-esp32-feather-esp32-s3-tft-psram',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-S3-TFT-Feather-PCB/main/Adafruit%20ESP32-S3%20TFT%20Feather%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-s3-tft-feather/pinouts'],
      routing('esp32s3')
    ]
  },
  {
    id:'adafruit-esp32-s2-reverse-tft-feather',name:'Adafruit Feather S2 Reverse TFT',
    record:'adafruit-esp32-esp32-s2-reverse-tft-feather',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-S2-Reverse-TFT-Feather-PCB/main/Adafruit_Reverse_TFT_Feather_ESP32-S2_Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/esp32-s2-reverse-tft-feather/pinouts'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-esp32-s3-reverse-tft-feather',name:'Adafruit Feather S3 Reverse TFT',
    record:'adafruit-esp32-esp32-s3-reverse-tft-feather',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'D5'),scl:io(6,'D6'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(6,'D6'),cs:io(10,'D10'),
      aux:io(9,'D9'),extra:io(8,'A5'),busy:io(14,'A4'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the labeled edge pins. Remap I²C to D5/D6 or SPI to the listed pins with D6 as MISO. This keeps the onboard buses separate. Use UART1 on A1/A0.',
    sources:[
      ['Board pin map','https://cdn-learn.adafruit.com/assets/assets/000/139/943/original/adafruit_products_Adafruit_ESP32-S3_Reverse_TFT_Feather_Pinout.png?1758743002'],
      ['Board documentation','https://learn.adafruit.com/esp32-s3-reverse-tft-feather/pinouts'],
      routing('esp32s3')
    ]
  },
  {
    id:'adafruit-feather-esp32-c6-4mb-flash-no-psram',name:'Adafruit ESP32-C6 Feather',
    record:'adafruit-esp32-feather-esp32-c6-4mb-flash-no-psram',
    reservedAddresses:['0x36'],
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(19,'SDA'),scl:io(18,'SCL'),
      sck:io(21,'SCK'),mosi:io(22,'MOSI'),miso:io(23,'MISO'),cs:io(14),
      aux:io(7),extra:io(3,'A4'),busy:io(2,'A5')
    },
    note:'USB up. Leave STEMMA QT empty, release JTAG and SDIO, and reserve 0x36 for the battery monitor. Include the 5 kΩ board pull-ups.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-C6-Feather-PCB/main/Adafruit%20Feather%20ESP32-C6%20PrettyPins%202.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-c6-feather/pinouts'],
      routing('esp32c6')
    ]
  },
  {
    id:'adafruit-feather-huzzah32',name:'Adafruit HUZZAH32 Feather',
    record:'adafruit-esp32-feather-huzzah32',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(23,'SDA'),scl:io(22,'SCL'),
      sck:io(14,'D14'),mosi:io(18,'MOSI'),miso:io(19,'MISO'),cs:io(27,'D27'),
      aux:io(26,'A0'),extra:io(25,'A1'),busy:io(21,'D21'),tx:io(17,'D17'),rx:io(16,'D16')
    },
    note:'Match the original board. Remap SCK to D14 to avoid GPIO5 at reset and disconnect external JTAG. Use UART2 on D17/D16.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-HUZZAH32-ESP32-Feather-PCB/master/Adafruit%20HUZZAH32%20ESP32%20Feather%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-huzzah32-esp32-feather/pinouts'],
      routing('esp32')
    ]
  },
  {
    id:'adafruit-feather-esp32-v2',name:'Adafruit ESP32 Feather V2',
    record:'adafruit-esp32-feather-esp32-v2',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(22,'SDA'),scl:io(20,'SCL'),
      sck:io(14,'D14'),mosi:io(19,'MO'),miso:io(21,'MI'),cs:io(27,'D27'),
      aux:io(26,'A0'),extra:io(25,'A1'),busy:io(4,'A5')
    },
    note:'Use V2 with Arduino or ESP-IDF. MicroPython may not support SCL on GPIO20. Remap SCK to D14 to avoid GPIO5 at boot. Release JTAG.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-Feather-V2-PCB/main/Adafruit%20ESP32%20Feather%20V2%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-esp32-feather-v2/pinouts'],
      routing('esp32')
    ]
  },
  {
    id:'adafruit-feather-huzzah-esp8266',name:'Adafruit HUZZAH ESP8266 Feather',
    record:'adafruit-esp32-feather-huzzah-esp8266',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(4),scl:io(5)
    },
    note:'USB up. Use the GPIO numbers on the lower right edge. Leave IO0/2/15 free for startup.',
    sources:[
      ['Board pin map','https://cdn-learn.adafruit.com/assets/assets/000/046/211/original/Huzzah_ESP8266_Pinout_v1.2.pdf?1504807178'],
      ['Board documentation','https://learn.adafruit.com/adafruit-feather-huzzah-esp8266/downloads']
    ]
  },
  {
    id:'adafruit-huzzah32-breakout',name:'Adafruit HUZZAH32 Breakout',
    record:'adafruit-esp32-huzzah32-breakout',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(21),scl:io(22),
      sck:io(18),mosi:io(23),miso:io(19),cs:io(27),
      aux:io(26),extra:io(25),busy:io(4),tx:io(17),rx:io(16)
    },
    note:'Antenna up. Use the regulated rail just above ground on the lower left edge. Disconnect the programming adapter. Use UART2 on IO17/16.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ESP32-HUZZAH-Breakout-PCB/2f1dcc9ebf93d4a9c825a3747d51849c088c390d/Adafruit%20ESP32%20Huzzah%20Breakout%20Pinout.pdf'],
      ['Board documentation','https://www.adafruit.com/product/4172'],
      routing('esp32')
    ]
  },
  {
    id:'adafruit-itsybitsy-esp32',name:'Adafruit ItsyBitsy ESP32',
    record:'adafruit-esp32-itsybitsy-esp32',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(25,'A0'),scl:io(27,'SCL'),
      sck:io(19,'SCK'),mosi:io(21,'MOSI'),miso:io(22,'MISO'),cs:io(14,'D14'),
      aux:io(25,'A0'),extra:io(26,'A1'),busy:io(27,'SCL')
    },
    note:'USB up. Remap SDA to A0 to avoid GPIO15. Disconnect JTAG and STEMMA QT. Keep SPI and I²C plans separate.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-ItsyBitsy-ESP32-PCB/main/Adafruit_ItsyBitsy_ESP32_PrettyPinsPDF.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-itsybitsy-esp32/pinouts'],
      routing('esp32')
    ]
  },
  {
    id:'adafruit-qt-py-esp32-c3',name:'Adafruit QT Py ESP32-C3',
    record:'adafruit-esp32-qt-py-esp32-c3',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(5,'SDA'),scl:io(6,'SCL'),
      sck:io(10,'SCK'),mosi:io(7,'MOSI'),miso:io(3,'A1'),cs:io(4,'A0'),
      aux:io(5,'SDA'),extra:io(6,'SCL'),busy:io(1,'A2')
    },
    note:'Use the edge pads only. Release JTAG and any external crystal. Set MISO to A1 to avoid the boot strap on GPIO8. Leave STEMMA QT empty.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-ESP32-C3-PCB/main/Adafruit%20QT%20Py%20ESP32-C3%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-qt-py-esp32-c3-wifi-dev-board/pinouts'],
      routing('esp32c3')
    ]
  },
  {
    id:'adafruit-qt-py-esp32-s2-including-ufl-version',name:'Adafruit QT Py ESP32-S2',
    record:'adafruit-esp32-qt-py-esp32-s2-including-ufl-version',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(7,'SDA'),scl:io(6,'SCL'),
      sck:io(36,'SCK'),mosi:io(35,'MO'),miso:io(37,'MI'),cs:io(8,'A3'),
      aux:io(9,'A2'),extra:io(7,'SDA'),busy:io(6,'SCL'),tx:io(17,'A1'),rx:io(18,'A0')
    },
    note:'Use the edge pads only. Keep the separate STEMMA QT bus free. Select UART1 on A1/A0 for serial. A0 has a 10 kΩ pull-up.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-ESP32-S2-PCB/main/Adafruit%20QT%20Py%20ESP32-S2%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-qt-py-esp32-s2/pinouts'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-qt-py-esp32-pico',name:'Adafruit QT Py ESP32 Pico',
    record:'adafruit-esp32-qt-py-esp32-pico',
    pins:{
      power:['3V','3V'],gnd:['GND','GND'],sda:io(4,'SDA'),scl:io(33,'SCL'),
      sck:io(14,'SCK'),mosi:io(13,'MO'),miso:io(27,'A2'),cs:io(26,'A0'),
      aux:io(25,'A1'),extra:io(4,'SDA'),busy:io(33,'SCL')
    },
    note:'Use the edge pads. Set MISO to A2 to avoid GPIO12 at boot. Release external JTAG and any 32 kHz crystal. Leave STEMMA QT empty.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-QT-Py-ESP32-Pico-PCB/f45b12704ccbb7180d89db28e1af7bd861124133/Adafruit%20QT%20Py%20ESP32-Pico%20Pinout.pdf'],
      ['Board documentation','https://www.adafruit.com/product/5395'],
      routing('esp32')
    ]
  },
  {
    id:'adafruit-metro-esp32-s2',name:'Adafruit Metro ESP32-S2',
    record:'adafruit-esp32-metro-esp32-s2',
    reservedAddresses:['0x36','0x0B'],
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(33,'SDA'),scl:io(34,'SCL'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(9,'D9'),cs:io(10,'D10'),
      aux:io(8,'D8'),extra:io(7,'D7'),busy:io(6,'D6'),tx:io(17,'A0'),rx:io(18,'A1')
    },
    note:'Use the edge headers. Remap SPI explicitly with D9 as MISO. Leave the 2×3 programming header and STEMMA QT free. Select UART1 on A0/A1. Reserve 0x36 (MAX17048) and 0x0B (LC709203F) across battery monitor revisions.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Metro-ESP32-S2-PCB/master/Adafruit%20Metro%20ESP32-S2%20pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-metro-esp32-s2/pinouts'],
      ['Battery monitor revision','https://www.adafruit.com/product/4775'],
      ['Board schematics','https://github.com/adafruit/Adafruit-Metro-ESP32-S2-PCB'],
      ['LC709203F address','https://github.com/adafruit/Adafruit_LC709203F/blob/master/Adafruit_LC709203F.h'],
      routing('esp32s2')
    ]
  },
  {
    id:'adafruit-metro-esp32-s3',name:'Adafruit Metro ESP32-S3',
    record:'adafruit-esp32-metro-esp32-s3',
    reservedAddresses:['0x36'],
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(47,'SDA'),scl:io(48,'SCL'),
      sck:io(12,'D12'),mosi:io(11,'D11'),miso:io(9,'D9'),cs:io(10,'D10'),
      aux:io(8,'D8'),extra:io(7,'D7'),busy:io(6,'D6'),tx:io(17,'A3'),rx:io(18,'A4')
    },
    note:'Use the edge headers. Remap SPI with D9 as MISO. Leave the SD bus and STEMMA QT free. Reserve 0x36 for the battery monitor. Use UART1 on A3/A4.',
    sources:[
      ['Board pin map','https://raw.githubusercontent.com/adafruit/Adafruit-Metro-ESP32-S3-PCB/main/Adafruit%20Metro%20ESP32-S3%20Pinout.pdf'],
      ['Board documentation','https://learn.adafruit.com/adafruit-metro-esp32-s3/pinouts'],
      routing('esp32s3')
    ]
  },
  {
    id:'waveshare-esp32-c3-zero',name:'Waveshare ESP32-C3-Zero',
    record:'waveshare-esp32-esp32-c3-zero',
    pins:{
      power:['3V3','Pin 3'],gnd:['GND','Pin 2'],sda:io(4,'Pin 8'),scl:io(5,'Pin 9'),
      sck:io(6,'Pin 10'),mosi:io(7,'Pin 11'),miso:io(3,'Pin 7'),cs:io(1,'Pin 5'),
      aux:io(4,'Pin 8'),extra:io(5,'Pin 9'),busy:io(0,'Pin 4')
    },
    note:'Component side with USB up. Use edge contacts. Remap MISO and CS. Leave the LED and boot pins free. Release JTAG and external 32 kHz hardware.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-C3-Zero/ESP32-C3-Zero-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-c3-zero.htm'],
      routing('esp32c3')
    ]
  },
  {
    id:'waveshare-esp32-c6-zero',name:'Waveshare ESP32-C6-Zero',
    record:'waveshare-esp32-esp32-c6-zero',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(18),scl:io(19),
      sck:io(20),mosi:io(21),miso:io(2),cs:io(14),
      aux:io(3),extra:io(22),busy:io(18)
    },
    note:'Component side with USB up. Use edge contacts. Use 3V3 below GND. Disconnect SDIO. Configure I²C and SPI pins explicitly.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-C6-Zero/ESP32-C6-Zero-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-c6-zero.htm'],
      routing('esp32c6')
    ]
  },
  {
    id:'waveshare-esp32-c6-zero-b',name:'Waveshare ESP32-C6-Zero-B',
    record:'waveshare-esp32-esp32-c6-zero-b',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(18),scl:io(19),
      sck:io(20),mosi:io(21),miso:io(2),cs:io(14),
      aux:io(3),extra:io(22),busy:io(18)
    },
    note:'Component side with USB up. Use edge contacts. Use 3V3 below GND. Disconnect SDIO. Configure I²C and SPI pins explicitly.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-C6-Zero-B/ESP32-C6-Zero-B-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-c6-zero-b.htm'],
      routing('esp32c6')
    ]
  },
  {
    id:'waveshare-esp32-h2-zero',name:'Waveshare ESP32-H2-Zero',
    record:'waveshare-esp32-esp32-h2-zero',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(10),scl:io(11),
      sck:io(4),mosi:io(5),miso:io(0),cs:io(1),
      aux:io(10),extra:io(11),busy:io(12)
    },
    note:'Component side with USB up. Use edge contacts. Release external JTAG. Leave crystal, UART0 and boot pins free.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-H2-Zero/ESP32-H2-Zero-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-h2-zero.htm'],
      routing('esp32h2')
    ]
  },
  {
    id:'waveshare-esp32-s3-zero',name:'Waveshare ESP32-S3-Zero',
    record:'waveshare-esp32-esp32-s3-zero',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(8),scl:io(9),
      sck:io(12),mosi:io(11),miso:io(13),cs:io(10),
      aux:io(4),extra:io(5),busy:io(6)
    },
    note:'Component side with USB up. Use edge contacts. Keep the back pads unused and the onboard LED free.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-S3-Zero/ESP32-S3-Zero-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-s3-zero.htm'],
      routing('esp32s3')
    ]
  },
  {
    id:'waveshare-esp32-s3-tiny',name:'Waveshare ESP32-S3-Tiny',
    record:'waveshare-esp32-esp32-s3-tiny',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(8),scl:io(9),
      sck:io(12),mosi:io(11),miso:io(13),cs:io(10),
      aux:io(4),extra:io(5),busy:io(6),tx:io(17),rx:io(18)
    },
    note:'Component side with antenna up. IO8–11 are on the bottom edge. Use UART1 for serial. Leave the LED pin free.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-S3-Tiny/ESP32-S3-Tiny-details-inter.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-s3-tiny.htm'],
      routing('esp32s3')
    ]
  },
  {
    id:'waveshare-esp32-s3-pico',name:'Waveshare ESP32-S3-Pico',
    record:'waveshare-esp32-esp32-s3-pico',
    pins:{
      power:['3V3','Pin 36'],gnd:['GND','Pin 38'],sda:io(8,'Pin 32'),scl:io(9,'Pin 34'),
      sck:io(12,'Pin 2'),mosi:io(11,'Pin 1'),miso:io(13,'Pin 4'),cs:io(10,'Pin 35'),
      aux:io(4,'Pin 26'),extra:io(5,'Pin 27'),busy:io(6,'Pin 29'),tx:io(17,'Pin 9'),rx:io(18,'Pin 10')
    },
    note:'Read rear labels with VBUS top left. Use pin 36 for power. Avoid 3V3_EN. Use UART1 on GP17/18.',
    sources:[
      ['Board pin map','https://docs.waveshare.com/assets/images/ESP32-S3-Pico-details-inter-ccf703ca905565eb0ef0c703a983187d.webp'],
      ['Board documentation','https://docs.waveshare.com/ESP32-S3-Pico'],
      routing('esp32s3')
    ]
  },
  {
    id:'waveshare-esp32-s2-pico',name:'Waveshare ESP32-S2-Pico',
    record:'waveshare-esp32-esp32-s2-pico',
    pins:{
      power:['3V3','Pin 36'],gnd:['GND','Pin 38'],sda:io(6,'Pin 31'),scl:io(7,'Pin 32'),
      sck:io(10,'Pin 14'),mosi:io(11,'Pin 15'),miso:io(12,'Pin 16'),cs:io(13,'Pin 17'),
      aux:io(4,'Pin 4'),extra:io(5,'Pin 5'),busy:io(8,'Pin 34'),tx:io(2,'Pin 1'),rx:io(3,'Pin 2')
    },
    note:'Bare board only. Rear labels up with VBUS top left. Use pin 36 for power. Avoid 3V3_EN. Set UART1 to GP2/3.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-S2-Pico/ESP32-S2-Pico-details-9-1.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-s2.htm'],
      routing('esp32s2')
    ]
  },
  {
    id:'waveshare-esp32-s3-dev-kit-n8r8',name:'Waveshare ESP32-S3-Dev-Kit N8R8',
    record:'waveshare-esp32-esp32-s3-dev-kit-n8r8',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(8),scl:io(9),
      sck:io(12),mosi:io(11),miso:io(13),cs:io(10),
      aux:io(4),extra:io(5),busy:io(6),tx:io(17),rx:io(18)
    },
    note:'Component side with antenna up. Use top-left 3V3, top-right GND. Leave IO35–37 for PSRAM and IO38 for the LED. Use UART1 on IO17/18.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-S3-DEV-KIT-N8R8/ESP32-S3-DEV-KIT-N8R8-details-13.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-s3-dev-kit-n8r8.htm'],
      routing('esp32s3')
    ]
  },
  {
    id:'waveshare-esp32-h2-dev-kit-n4',name:'Waveshare ESP32-H2-Dev-Kit N4',
    record:'waveshare-esp32-esp32-h2-dev-kit-n4',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(10),scl:io(11),
      sck:io(4),mosi:io(5),miso:io(0),cs:io(1),
      aux:io(10),extra:io(11),busy:io(12)
    },
    note:'Component side with antenna up. Use top-left 3V3, top-right GND. Leave VBAT disconnected. Release JTAG.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-H2-DEV-KIT-N4/ESP32-H2-DEV-KIT-N4-details-11.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-h2-dev-kit-n4.htm'],
      routing('esp32h2')
    ]
  },
  {
    id:'waveshare-esp32-c6-dev-kit-n8',name:'Waveshare ESP32-C6-Dev-Kit N8',
    record:'waveshare-esp32-esp32-c6-dev-kit-n8',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(18),scl:io(19),
      sck:io(6),mosi:io(7),miso:io(2),cs:io(10),
      aux:io(20),extra:io(21),busy:io(22)
    },
    note:'Component side with antenna up. Use top-left 3V3, top-right GND. Release external JTAG and SDIO.',
    sources:[
      ['Board pin map','https://www.waveshare.com/img/devkit/ESP32-C6-DEV-KIT-N8/ESP32-C6-DEV-KIT-N8-details-9.jpg'],
      ['Board documentation','https://www.waveshare.com/esp32-c6-dev-kit-n8.htm'],
      routing('esp32c6')
    ]
  },
  {
    id:'dfrobot-beetle-esp32-c3',name:'DFRobot Beetle C3 V2.0',
    record:'dfrobot-esp32-beetle-esp32-c3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(4),scl:io(5),
      sck:io(4),mosi:io(6),miso:io(5),cs:io(7),
      aux:io(1),extra:io(0),busy:io(3)
    },
    note:'Bare DFR0868, rear labels up. Remove expansion hardware. Release JTAG and any external crystal. Remap I²C to IO4/5 to avoid boot straps IO8/9.',
    sources:[
      ['Board pin map','https://dfimg.dfrobot.com/62d52567aa9508d63a4247a1/wikien/5bc77d2bc2abd67d368e19556c57159b_0x0.png.webp'],
      ['Board documentation','https://wiki.dfrobot.com/dfr0868/'],
      routing('esp32c3')
    ]
  },
  {
    id:'dfrobot-firebeetle-2-esp32-s3',name:'DFRobot FireBeetle 2 ESP32-S3',
    record:'dfrobot-esp32-firebeetle-2-esp32-s3',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(1,'SDA'),scl:io(2,'SCL'),
      sck:io(17,'SCK'),mosi:io(15,'MO'),miso:io(16,'MI'),cs:io(14,'D10'),
      aux:io(6,'A2'),extra:io(5,'A1'),busy:io(4,'A0')
    },
    note:'USB up. Disconnect the camera and GDI display. Use the exposed edge headers only. Leave any crystal hardware disconnected.',
    sources:[
      ['Board pin map','https://dfimg.dfrobot.com/nobody/wiki/0aa4e609926355484ad0cab49548d2f3_0x0.jpg.webp'],
      ['Board documentation','https://wiki.dfrobot.com/SKU_DFR0975_FireBeetle_2_Board_ESP32_S3'],
      routing('esp32s3')
    ]
  },
  {
    id:'dfrobot-firebeetle-2-esp32-c5-dfr1222',name:'DFRobot FireBeetle 2 C5 DFR1222',
    record:'dfrobot-esp32-firebeetle-2-esp32-c5-dfr1222',
    pins:{
      power:['3V3','3V3'],gnd:['GND','GND'],sda:io(9,'SDA'),scl:io(10,'SCL'),
      sck:io(23,'SCK'),mosi:io(24,'MO'),miso:io(8,'D2'),cs:io(6,'D12'),
      aux:io(4,'A3'),extra:io(5,'A4'),busy:io(9,'SDA')
    },
    note:'USB up. Use left 3V3, never 3V3_C. Disconnect GDI, external JTAG and SDIO. Map MISO to D2 to avoid GPIO25 at boot.',
    sources:[
      ['Board pin map','https://img.dfrobot.com.cn/wikicn/5d57611a3416442fa39bffca/8cc29ebe8bc5b56082743201bc374c1b.png'],
      ['Board documentation','https://wiki.dfrobot.com/SKU_DFR1222_Firebeetle_2_ESP32_C5_Development_Board'],
      routing('esp32c5')
    ]
  },
  {
    id:'sunton-cyd-2432s028r',name:'CYD ESP32-2432S028R Micro-USB',
    record:'sunton-cyd-esp32-2432s028r',
    pins:{
      power:['3V3','CN1 row 4'],gnd:['GND','CN1 row 1'],sda:io(27,'CN1 row 3'),scl:io(22,'P3 row 3')
    },
    note:'Micro-USB V1.0 only, rear up, USB down. Count down from GND on each right socket. Take SCL from upper P3. Leave CN1 row 2 unused even when labeled IO22. IO21 drives the backlight.',
    sources:[
      ['V1.0 rear pin map','https://macsbug.wordpress.com/wp-content/uploads/2022/08/esp32_2432s028_pcb-3.pdf'],
      ['Original ESP32-2432S028 specifications','https://raw.githubusercontent.com/witnessmenow/ESP32-Cheap-Yellow-Display/0564a140c76de76ef34a8b7115044e7c6c852695/OriginalDocumentation/2-Specification/ESP32-2432S028%20Specifications-EN.pdf'],
      routing('esp32')
    ]
  },
];
