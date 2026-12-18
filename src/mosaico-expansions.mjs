// Connector numbers and GPIOs are always on the host. The camera's own H1
// connector mates to host H2. A module NC does not mean the host pad is idle.
const guide='https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32s31/esp-mosaico/';
const bsp='https://github.com/esp-mosaico/esp-mosaico-bsp/blob/aafebfd503b1701584b6e42fae396e9ff551f697/components/';
const mapping=['Espressif · slot routing',bsp+'esp-mosaico-bsp/onboard/subboard.c#L24-L67'];

function contacts(rows){
  return rows.map(([gpio,signal,detail],i)=>({pin:i+1,gpio,signal,detail}));
}

function camera(version,sensor,clock,drawing){
  return {
    id:'mosaico-camera-v'+version.replace('.','-'),
    name:'Camera V'+version+' · '+sensor,
    revisions:['v1.0','v1.2'],
    sources:[
      ['Espressif · camera guide',guide+'user_guide_camera.html'],
      ['Espressif · '+sensor+' schematic','https://dl.espressif.com/ae/mosaico/hardware/'+drawing],
      ['Espressif · camera driver',bsp+'mosaico_module_camera/mosaico_camera.c#L116-L176'],
      ['Espressif · camera discovery',bsp+'esp-mosaico-bsp/include/bsp/subboard.h#L22-L34'],
      mapping
    ],
    notes:[
      'Use host H2 only. With power off, fit the camera module’s H1 connector with the lens up and flash LEDs down.',
      'Check the camera PCB for V'+version+'. The '+sensor+' uses a local '+clock+' MHz XCLK. Wait about 20 ms after power-up before sensor access.',
      'GPIO33 and GPIO34 take over the USB Serial/JTAG pins. Leave both free for capture and use the Type-C USB-OTG console.',
      'The camera EEPROM is fixed at 0x50 (type 0x07). Reserve GPIO14 for D4. Leave discovery to the driver and defer manual EEPROM access until camera release.'
    ],
    slots:{H2:contacts([
      [55,'VSYNC','Frame sync from the camera.'],
      [53,'RESET','Drive low to reset the sensor. High for normal use.'],
      [19,'DE / HREF','Data enable from the camera. Use as a digital input.'],
      [48,'PWDN','High puts the sensor to sleep. Low for normal use.'],
      [18,'DVP_D6','Parallel image data bit 6 from the sensor.'],
      [13,'DVP_D7','Parallel image data bit 7 from the sensor.'],
      [17,'PCLK','Pixel clock from the camera.'],
      [12,'DVP_D5','Parallel image data bit 5 from the sensor.'],
      [16,'DVP_D0','Parallel image data bit 0 from the sensor.'],
      [14,'DVP_D4','Data bit 4. Release the slot address driver before capture.'],
      [15,'DVP_D1','Parallel image data bit 1 from the sensor.'],
      [4,'DVP_D3','Parallel image data bit 3 from the sensor.'],
      [33,'DVP_D2','Data bit 2. Shares USB Serial/JTAG D−.'],
      [1,'SCCB_SCL','Shared clock for the sensor and module EEPROM.'],
      [34,'FLASH','Open-drain only. Low lights both LEDs. Release for off. Shares USB Serial/JTAG D+.'],
      [0,'SCCB_SDA','Shared data for the sensor and module EEPROM.'],
      [null,'NC','Host 5V_IN. No camera load. Leave open.'],
      [null,'NC','Host 5V_OUT. No camera load. Leave open.'],
      [null,'VCC_3V3','Switched 3.3 V from the host powers the module.'],
      [null,'GND','Common ground.']
    ])}
  };
}

function interaction(slot){
  const right=slot==='H1';
  // CN1 numbering is unchanged when the module rotates to the opposite side.
  const nc='No connection on CN1. Leave open.';
  return contacts([
    [right?49:55,'NC',nc],
    [right?46:53,'LDR','Analog input from the GL5506 light sensor divider.'],
    [right?52:19,'NC',nc],
    [right?47:48,'IR','Output to the infrared transmitter driver.'],
    [right?54:18,'NC',nc],
    [right?11:13,'KEY_L','Left key, active low. Shares the left touch pad.'],
    [right?37:17,'NC',nc],
    [right?10:12,'KEY_R','Right key, active low. Shares the right touch pad.'],
    [right?40:16,'NC',nc],
    [right?39:14,'EEPROM A0',right?'High selects address 0x51.':'Low selects address 0x50.'],
    [right?38:15,'WS2812','Serial data out to six RGB LEDs.'],
    [right?5:4,'PIR','Motion input from the AS312.'],
    [right?59:33,'NC',nc],
    [1,'SCL','Shared I²C clock for module discovery.'],
    [right?58:34,'NC',nc],
    [0,'SDA','Shared I²C data for module discovery.'],
    [null,'NC','Host 5V_IN. Leave open.'],
    [null,'5V_OUT','Switched 5 V from the host powers the RGB LEDs.'],
    [null,'VCC_3V3','Switched 3.3 V from the host powers logic and sensors.'],
    [null,'GND','Common ground.']
  ]);
}

export const mosaicoExpansions=[
  camera('1.2','OV3640',24,'SCH_SCH_ESP_Mosaico_OV3640_CameraBoard_V1_2_2026-09-21.pdf'),
  camera('1.4','SC101IOT',20,'SCH_SCH_ESP_Mosaico_SC101IOT_CameraBoard_V1_4A_2026-09-21.pdf'),
  {
    id:'mosaico-interaction',
    name:'Multi-function Interaction V1.0',
    revisions:['v1.0','v1.2'],
    sources:[
      ['Espressif · interaction guide',guide+'user_guide_interact.html'],
      ['Espressif · Interaction V1.0 schematic','https://dl.espressif.com/AE/Mosaico/SCH_SCH_ESP-Mosaico_Interaction_V1_0_2026-09-24.pdf'],
      ['Espressif · interaction driver',bsp+'mosaico_module_interact/mosaico_module_interact.c#L117-L145'],
      mapping
    ],
    notes:[
      'Switch off before insertion. Rotate the module 180° for H1 relative to H2. KEY_L and KEY_R follow the module markings.',
      'The AT24C02 identifies this module as type 0x16. Each button shares its contact with a touch pad. Select key or touch mode.',
      'Check both rail budgets. Allow for all six RGB LEDs on the switched 5 V output. Keep 5 V off GPIOs.'
    ],
    slots:{H1:interaction('H1'),H2:interaction('H2')}
  }
];
