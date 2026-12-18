// Rear of BaseBoard-A, lettering upright. Contact number is authoritative.
// Both BaseBoard schematics show the same header nets. The I²C topology differs.
const guide='https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/';
const files='https://dl.espressif.com/AE/';
const bsp='https://github.com/esp-mosaico/esp-mosaico-bsp/blob/aafebfd503b1701584b6e42fae396e9ff551f697/components/esp-mosaico-bsp/';

function header(rows){
  return rows.map(([net,detail],index)=>({
    pin:index+1,
    gpio:typeof net==='number'?net:null,
    signal:typeof net==='number'?'GPIO'+net:net,
    detail
  }));
}

function mapRevision(v12){
  const bus=v12?'external I²C1':'shared I²C0';
  const clock=[1,'SCL · '+bus];
  const tail=[
    [0,'SDA · '+bus],
    ['5V_IN','5 V input · can power the board and charge its battery'],
    ['5V_OUT','Switched 5 V output · GPIO60 low'],
    ['3V3','Switched 3.3 V output · GPIO60 low'],
    ['GND','Common ground']
  ];
  return {
    H1:header([
      [49,'ADC1_CH3_P · shared with codec I²S WS'],
      [46,'ADC1_CH2_N'],
      [52,'ADC2_CH1_N · shared with codec I²S DIN'],
      [47,'ADC1_CH2_P'],
      [54,'ADC2_CH2_N · shared with codec I²S MCLK'],
      [11,'Touch CH5'],
      [37,'JTAG strap · comparator 0 · codec I²S BCK'],
      [10,'Touch CH4'],
      [40,'Comparator 3 · shared with codec I²S DOUT'],
      [39,'EEPROM A0 high · 0x51 · alternate function disputed'],
      [38,'Comparator 1'],
      [5,'DAC channel 1'],
      [59,'UART0 RX · shared with debug pads'],
      clock,
      [58,'UART0 TX · shared with debug pads'],
      ...tail
    ]),
    H2:header([
      [55,'ADC2_CH2_P'],
      [53,'ADC2_CH1_P'],
      [19,'GPIO19 · alternate function disputed'],
      [48,'ADC1_CH3_N'],
      [18,'Touch CH12'],
      [13,'Touch CH7'],
      [17,'Touch CH11'],
      [12,'Touch CH6'],
      [16,'Touch CH10'],
      [14,'Touch CH8 · EEPROM A0 low · camera D4 on camera modules'],
      [15,'Touch CH9'],
      [4,'DAC channel 0'],
      [33,'USB Serial/JTAG D− · shared with camera D2'],
      clock,
      [34,'USB Serial/JTAG D+ · shared with camera flash control'],
      ...tail
    ]),
    notes:[
      'Rear view with BaseBoard-A upright. H1 is on your left, pin 1 at bottom right. H2 is on your right, pin 1 at top left. Slot names in the manual use the front view.',
      v12?'Both slots share external I²C1 on GPIO0/1. Onboard I²C0 uses GPIO56/3.':
        'Both slots share I²C0 on GPIO0/1 with onboard devices at 0x11, 0x12, 0x19, 0x55, 0x5A and 0x69.',
      'Use the BSP soft start. GPIO60 low enables both slot supplies. Keep 5 V off all signal pins. Never join the 5 V input and output.',
      'Keep H1 pins 1, 3, 5, 7 and 9 free while using audio. Leave GPIO37 undriven during reset. Detach UART or USB debugging before reusing those lines.',
      'Standard module EEPROMs use H1 at 0x51 and H2 at 0x50. Camera modules fit H2 only and use a fixed 0x50. Leave GPIO14 to the camera driver.',
      'The guide and schematics disagree on analog labels for H2 pin 3 and H1 pin 10. Only their GPIO assignments and documented module uses are shown.'
    ],
    sources:[
      ['Espressif · '+(v12?'V1.2':'V1.0')+' module interfaces',guide+'esp-mosaico/user_guide'+(v12?'':'_v1.0')+'.html#module-interface'],
      ['Espressif · BaseBoard-A header nets',files+'Mosaico/SCH_SCH_ESP-Mosaico_BaseBoard_A_'+(v12?'V1_2_1_2026-09-24':'V1_0_2026-09-20')+'.pdf'],
      ['Espressif · CoreBoard schematic',files+(v12?'Mosaico/SCH_SCH_ESP-Mosaico_CoreBoard_V1_2_1_2026-09-24.pdf':'SCH_SCH_ESP-Mosaico_CoreBoard_V1_0_2026-08-18.pdf')],
      ['Espressif · rear orientation',guide+'_images/esp-mosaico-'+(v12?'v1.2-':'')+'baseboard-back.png'],
      ['Espressif · ESP32-S31 analog functions and straps','https://documentation.espressif.com/esp32-s31_datasheet_en.pdf#page=27'],
      ['Mosaico BSP · board revisions',bsp+'include/bsp/esp_mosaico.h'],
      ['Mosaico BSP · slot addresses',bsp+'include/bsp/subboard.h'],
      ['Mosaico BSP · slot GPIO translation',bsp+'onboard/subboard.c']
    ]
  };
}

export const mosaicoHeaders={'v1.0':mapRevision(false),'v1.2':mapRevision(true)};
