// Software assignments for documented ESP-Mosaico drivers. These are never
// complete connector maps. No supply, ground or NC is inferred from a driver.
import {mosaicoHeaders} from './mosaico-headers.mjs';

const bsp='https://github.com/esp-mosaico/esp-mosaico-bsp/blob/aafebfd503b1701584b6e42fae396e9ff551f697/components/';
const references=[
  ['Mosaico BSP · slot GPIO translation',bsp+'esp-mosaico-bsp/onboard/subboard.c'],
  ['Mosaico BSP · slot addresses',bsp+'esp-mosaico-bsp/include/bsp/subboard.h'],
  ['Mosaico BSP · EEPROM descriptors',bsp+'mosaico_module_mgr/include/mosaico_module_mgr.h#L42-L58']
];

function slotRows(slot,rows){
  const right=slot==='H1';
  const all=[
    ...rows,
    [10,'EEPROM A0',right?'BSP drives high for address 0x51.':'BSP drives low for address 0x50.'],
    [14,'SCL','Shared module bus clock, including EEPROM discovery.'],
    [16,'SDA','Shared module bus data, including EEPROM discovery.']
  ];
  // The header nets are the same on the two mainboard revisions.
  return all.sort(([a],[b])=>a-b).map(([pin,signal,detail])=>({
    pin,signal,detail,gpio:mosaicoHeaders['v1.0'][slot][pin-1].gpio
  }));
}

function profile(id,name,type,files,notes,rows){
  return {
    id:'mosaico-'+id,name,partial:true,revisions:['v1.0','v1.2'],
    sources:[...files.map(([title,file])=>['Mosaico BSP · '+title,bsp+'mosaico_module_'+file]),...references],
    notes:[
      'Driver signals only. Match EEPROM type '+type+' and the actual PCB. Module power, remaining contacts and electrical compatibility are unverified. Do not wire from this table alone.',
      ...notes
    ],
    slots:{H1:slotRows('H1',rows),H2:slotRows('H2',rows)}
  };
}

function rangeSensor(model,identification){
  return profile('tof-'+model.toLowerCase(),'ToF · '+model,'0x10',[
    ['ToF models','tof/README.md'],
    ['ToF driver','tof/mosaico_tof.c']
  ],[
    'Both supported sensors start at I²C address 0x29. Identify '+model+' by '+identification+'. The driver leaves INT unused.',
    'Use one sensor at this address. Two slots share the same bus even if their EEPROM addresses differ.'
  ],[[4,'XSHUT','Host output. Low shuts down the sensor. High releases it.']]);
}

export const mosaicoDriverSignals=[
  profile('joystick','Joystick · handle','0x04',[
    ['Joystick axes and inputs','joystick/mosaico_joystick.c#L190-L207'],
    ['Button order','joystick/include/mosaico_module_joystick.h#L42-L49']
  ],[
    'Calibrate both analog axes. On H1, button B uses GPIO40. Keep the audio codec bus inactive.'
  ],[
    [2,'Y axis','Analog input for vertical movement.'],
    [4,'X axis','Analog input for horizontal movement.'],
    [6,'Button 4','Active-low input.'],
    [8,'Button 3','Active-low input.'],
    [9,'Button B','Active-high input. Shared with audio on H1.'],
    [11,'Button 2','Active-low input.'],
    [12,'Button 1','Active-low input.']
  ]),
  profile('relay','Relay · 4-channel logic','0x13',[
    ['Relay assignments','relay/README.md'],
    ['Relay driver','relay/mosaico_relay.c']
  ],[
    'Control signals only. The driver starts with all four outputs low. A GPIO level does not confirm the state of the relay contacts. Load wiring and ratings are outside this reference.'
  ],[1,2,3,4].map(channel=>[2*channel,'CH'+channel,'Active-high control output. API index '+(channel-1)+'.'])),
  profile('thermal','Thermal · MLX90640','0x12',[
    ['Thermal imager','thermal/README.md'],
    ['Thermal driver','thermal/mosaico_thermal.c']
  ],[
    'The 32 × 24 sensor shares the module bus at fixed 7-bit address 0x33. Keep other devices with this address off the bus.'
  ],[]),
  profile('matrix-led','8×8 LED matrix · WS2812','0x11',[
    ['Matrix LED driver','matrix_led/mosaico_matrix_led.c'],
    ['Matrix dimensions','matrix_led/include/mosaico_matrix_led.h']
  ],[
    'The BSP sends GRB pixel data using RMT. LED 0 is at the lower left. Columns run from bottom to top. Check the module supply and peak current separately.'
  ],[[4,'LED data','Host data output to the WS2812 chain.']]),
  rangeSensor('VL53L4CD','register 0x010F reading 0xEBAA'),
  rangeSensor('VL53L0X','register 0xC0 reading 0xEE')
];
