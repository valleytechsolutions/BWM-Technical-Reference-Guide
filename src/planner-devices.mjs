// Physical locations follow each linked drawing. These assignments reserve
// one interface at a time. A matching processor alone is never a profile.
const pin = (label, n) => [label, 'Pin '+n];
const piPins = {
  power:pin('3V3',1),gnd:pin('GND',6),sda:pin('BCM2',3),scl:pin('BCM3',5),
  sck:pin('BCM11',23),mosi:pin('BCM10',19),miso:pin('BCM9',21),cs:pin('BCM8',24),
  aux:pin('BCM25',22),extra:pin('BCM24',18),busy:pin('BCM23',16)
};
const piModels = [
  ['3-model-a','3 Model A+'],['rpi3-b','3 Model B'],['3-model-b','3 Model B+'],
  ['4-model-b','4 Model B'],['5','5'],['500','500'],['500-plus','500+'],
  ['zero','Zero'],['zero-w','Zero W'],['zero-wh','Zero WH'],['zero-2-w','Zero 2 W']
];
const pi = piModels.map(([key,model])=>({
  id:'pi-'+key,name:'Raspberry Pi '+model,record:'raspberry-pi-raspberry-pi-sbc-'+key,
  pins:piPins,busNames:{'I²C':'I²C1',SPI:'SPI0'},
  note:'Shut down before unplugging. Use an unoccupied 40-pin header. Locate physical pin 1 on this model before counting odd and even rows. BCM numbers identify signals. Enable the interface in the OS. I²C has fixed pull-ups. SPI uses CE0.'+
    (key.startsWith('zero')?' Fit a header first if the pads are bare.':''),
  sources:[['Raspberry Pi · 40-pin connector','https://raw.githubusercontent.com/raspberrypi/documentation/34dfb87309abda0c73e8cbc454f999fd8eaca73f/documentation/asciidoc/computers/raspberry-pi/images/GPIO-Pinout-Diagram-2.png'],
    ['Raspberry Pi · GPIO and interfaces','https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#gpio']]
}));

const pjrc = 'https://www.pjrc.com/teensy/';
const teensyModels = [
  ['3.0','5a',100],['3.1','5a_rev7',100],['3.2','7a_rev3_web',250],
  ['3.5','8a_rev3_web',250],['3.6','9a_rev2_web',250],['4.0','10a_rev2_web',250],
  ['4.1','11a_rev4_web',250],['LC','6a_rev4_web',100]
];
const pad = n => [String(n),'Pad '+n];
const teensy = teensyModels.map(([model,card,limit])=>{
  const id='teensy-'+model.toLowerCase().replace('.','-');
  return {
    id,name:'PJRC Teensy '+model,record:'pjrc-teensy-'+id,
    pins:{power:['3.3V','Near VIN'],gnd:['GND','By pad 0'],sda:pad(18),scl:pad(19),
      sck:pad(13),mosi:pad(11),miso:pad(12),cs:pad(10),aux:pad(9),extra:pad(8),busy:pad(7),tx:pad(1),rx:pad(0)},
    lowCurrent:limit===100,
    note:'Component side up, USB left. Use the third pad along the upper edge for 3.3 V. Use the lower left GND. Pad numbers follow the card. Pin 13 shares the LED. Use Serial1 for UART. Stay below '+limit+' mA total on the external rail.',
    sources:[['PJRC · Teensy '+model+' card',pjrc+'card'+card+'.pdf'],['PJRC · Wire',pjrc+'td_libs_Wire.html'],
      ['PJRC · SPI',pjrc+'td_libs_SPI.html'],['PJRC · serial ports',pjrc+'td_uart.html']]
  };
});

const xiaoRoles=['cs','aux','extra','busy','sda','scl','tx','rx','sck','miso','mosi'];
function xiao(name, folder, image, labels) {
  const id='xiao-'+name.toLowerCase().replaceAll(' ','-');
  const family=name.startsWith('RP')?id.split('-')[1]:'other';
  const pins={power:['3V3','Right 3'],gnd:['GND','Right 2']};
  labels.split(' ').forEach((label,i)=>{pins[xiaoRoles[i]]=[label,'D'+i];});
  return {
    id, name:'Seeed XIAO '+name,record:'seeed-studio-'+family+'-'+id,pins,
    note:'Components up and USB at the top. Count the right edge from the top. Skip VBUS, then use GND and 3V3. Use D0–D10 on the outer edges only. Configure chip select as GPIO when using SPI.',
    sources:[['Seeed · '+name+' front pinout','https://files.seeedstudio.com/wiki/'+folder+'/'+image+'.png']]
  };
}
const samd='PA02 PA04 PA10 PA11 PA08 PA09 PB08 PB09 PA07 PA05 PA06';
const rp='GPIO26 GPIO27 GPIO28 GPIO29 GPIO6 GPIO7 GPIO0 GPIO1 GPIO2 GPIO4 GPIO3';
const seeed=[
  xiao('RP2040','XIAO-RP2040/img','XIAO_RP2040_front_pinout',rp),
  xiao('RP2040 Plus','XIAO-RP2040/img','XIAO-RP2040-Plus-Front',rp),
  xiao('RP2350','XIAO-RP2350/img','XIAO_RP2350_front_pinout','GPIO26 GPIO27 GPIO28 GPIO5 GPIO6 GPIO7 GPIO0 GPIO1 GPIO2 GPIO4 GPIO3'),
  xiao('SAMD21','Seeeduino-XIAO/img','XIAO_SAMD21_front_pinout',samd),
  xiao('SAMD21 Plus','Seeeduino-XIAO/img','XIAO-SAMD21-Plus-Front',samd),
  xiao('RA4M1','XIAO-R4AM1/img','XIAO_RA4M1_front_pinout','P014 P000 P001 P002 P206 P100 P302 P301 P111 P110 P109'),
  ...['MG24','MG24 Sense'].map(model=>xiao(model,'XIAO_MG24/Getting_Start','XIAO_'+model.replace(' ','_')+'_front_pinout',
    'PC00 PC01 PC02 PC03 PC04 PC05 PC06 PC07 PA03 PA04 PA05')),
  ...['nRF52840','nRF52840 Sense','nRF52840 Plus','nRF52840 Sense Plus'].map(model=>
    xiao(model,'XIAO-BLE','XIAO_'+model.replaceAll(' ','_')+'_front_pinout','P0.02 P0.03 P0.28 P0.29 P0.04 P0.05 P1.11 P1.12 P1.13 P1.14 P1.15'))
];

const atoms=[
  ['atom-lite','ATOM Lite','atom-lite-esp32-iot','673/C008'],
  ['atoms3','AtomS3','atoms3-dev-kit-w-0-85-inch-screen','472/C123'],
  ['atoms3-lite','AtomS3 Lite','atoms3-lite-esp32s3-dev-kit','471/C124'],
  ['atoms3r','AtomS3R','atoms3r','680/C126']
].map(([id,model,key,image])=>({
  id,name:'M5Stack '+model,record:'m5stack-esp32-'+key,
  pins:{power:['3V3','Left 1'],gnd:['GND','Right 4'],...(id==='atom-lite'?
    {sda:['G25','Right 2'],scl:['G21','Right 1']}:{sda:['G5','Left 2'],scl:['G6','Left 3']})},
  note:'Remove the base. Look at the bottom sockets with the four-wire port below. Count each column from its own top. Assign SDA and SCL explicitly in firmware. Keep clear of the 5V socket.',
  sources:[['M5Stack · '+model+' underside','https://m5stack-doc.oss-cn-shenzhen.aliyuncs.com/'+image+'_PinMap_01.jpg'],
    ['Espressif · assigning SDA and SCL','https://docs.espressif.com/projects/arduino-esp32/en/latest/api/i2c.html']]
}));

const cards=[true,false].map(adv=>({
  id:adv?'cardputer-adv':'cardputer-zero',name:adv?'M5Stack Cardputer-Adv':'M5Stack CardputerZero',
  record:'m5stack-gpio-device-'+(adv?'cardputer-adv':'cardputerzero'),supply:'5VOUT',
  pins:{gnd:['GND','EXT.4'],power:['5VOUT','EXT.6'],sda:[adv?'G8':'G2','EXT.8'],scl:[adv?'G9':'G3','EXT.10']},
  note:'Remove any Cap. Use M5Stack EXT numbering on the 14-pin socket. Leave EXT.2 (5VIN) empty. '+
    (adv?'K132-Adv only. Share the existing internal I²C bus with the onboard peripherals.':
      'Use the socket view with keys above and microSD on the right. JP3 numbering differs. Enable output under Settings › ExtPort before using I²C1.')+
    ' Confirm 5VOUT is enabled before bus activity. Check the combined pull-ups and verify 0x3C is free.',
  sources:[['M5Stack · EXT pin table','https://docs.m5stack.com/en/'+(adv?'core/Cardputer-Adv':'CardputerZero')]]
}));

const flipper={
  id:'flipper-zero',name:'Flipper Zero',record:'flipper-devices-gpio-device-flipper-zero',
  busNames:{'I²C':'I²C3',SPI:'SPI1',UART:'USART1'},
  pins:{power:pin('3.3V',9),gnd:pin('GND',8),sda:pin('PC1',15),scl:pin('PC0',16),
    mosi:pin('PA7',2),miso:pin('PA6',3),cs:pin('PA4',4),sck:pin('PB3',5),
    aux:pin('PB2',6),extra:pin('PC0',16),busy:pin('PC3',7),tx:pin('PB6',13),rx:pin('PB7',14)},
  note:'Match the numbered top sockets. Use a dedicated driver with exclusive access. Release other bus and serial functions first. Poll PC3 if used for BUSY because EXTI3 is shared with OK. Pin 9 loses power during SD mounting and updates.',
  sources:[['Flipper Devices · GPIO v2','https://cdn.flipper.net/Flipper_Zero_GPIO_Pinout_v2.jpg'],
    ['Flipper Devices · external power','https://docs.flipper.net/gpio-and-modules']]
};
export const deviceHosts=[...seeed,...teensy,...pi,...atoms,...cards,flipper];
