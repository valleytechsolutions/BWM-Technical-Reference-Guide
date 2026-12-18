// Numbers refer to the named connector on the manufacturer's drawing.
// Opposite connectors on the same board can reverse the numbering.
const nets = {
  VCC:'power', GND:'gnd', CLK:'sck', SCK:'sck', DIN:'mosi', SDA:'mosi',
  CS:'cs', DC:'dc', 'D/C':'dc', RES:'reset', RST:'reset', BUSY:'busy'
};
function row(header, order) {
  const contacts = {};
  order.split(' ').forEach((label, index) => {
    if (label === 'BL' || label === 'NC') return;
    const role = nets[label];
    if (!role || role in contacts) throw Error('Invalid display contact ' + label);
    contacts[role] = header + '.' + (index + 1) + ' · ' + label;
  });
  return contacts;
}

function waveshare(key, model, header, order, drawing, guide, note, setup, spare) {
  return {
    id:'ws-' + key, record:'maker-waveshare-' + key, name:'Waveshare ' + model,
    type:'Display', bus:'SPI', connector:header + ' only', contacts:row(header, order),
    note, setup, spare,
    sources:[
      ['Waveshare · ' + header + ' schematic', 'https://files.waveshare.com/' + drawing],
      ['Waveshare · module guide', 'https://www.waveshare.com/wiki/' + guide.replaceAll('(', '%28').replaceAll(')', '%29')]
    ]
  };
}

const oled8 = 'VCC GND NC DIN CLK CS D/C RES';
// Manufacturer examples at 3.3 V, not supply limits.
const illuminatedMilliamps = {SSD1331:38, SSD1306:25, SH1106:29, SSD1351:60};
const oleds = [
  ['5ac502d2453f','0.95','RGB OLED','A','CN1',oled8,'SSD1331','96 × 64','upload/0/04/0.95inch-RGB-OLED-Schematic.pdf'],
  ['ccb8a9d6d370','0.95','RGB OLED','B','CN1',oled8,'SSD1331','96 × 64','upload/0/04/0.95inch-RGB-OLED-Schematic.pdf'],
  ['373c12f5f380','0.96','OLED','A','H2',oled8,'SSD1306','128 × 64','upload/d/dc/0.96inch-OLED-Schematic.pdf'],
  ['5275c80a3c4f','0.96','OLED','B','H2',oled8,'SSD1306','128 × 64','upload/d/dc/0.96inch-OLED-Schematic.pdf'],
  ['34cae83a82fb','1.3','OLED','A','H2',oled8,'SH1106','128 × 64','upload/a/af/1.3inch-OLED-Schematic.pdf'],
  ['85832ce2eb1a','1.3','OLED','B','H2',oled8,'SH1106','128 × 64','upload/a/af/1.3inch-OLED-Schematic.pdf'],
  ['cfe7acc968c7','1.3','OLED Module','C','P2','RST DC CS CLK DIN GND VCC','SH1107','64 × 128','upload/1/1e/1.3inch_OLED_Module%28C%29_Schematic.pdf'],
  ['ace990e37982','1.5','OLED Module','','H2','VCC GND DIN CLK CS DC RST','SSD1327','128 × 128','upload/c/ce/1.5inch_OLED_Moudule.pdf'],
  ['570622d23479','1.5','RGB OLED Module','','P1','RES DC CS SCK SDA GND VCC','SSD1351','128 × 128','upload/a/a3/1.5inch_RGB_OLED_Module_Schematic.pdf']
].map(([key,size,kind,version,header,order,chip,pixels,drawing]) => {
  const suffix = version ? ' (' + version + ')' : '';
  const model = size + '″ ' + kind.replace(' Module','') + suffix;
  const guide = (size + 'inch ' + kind + suffix).replaceAll(' ', '_');
  const end = order.endsWith('VCC') ? '7 next to GND at pin 6' : '1 next to GND at pin 2';
  const current = illuminatedMilliamps[chip];
  return waveshare(key, model, header, order, drawing, guide,
    'Use ' + header + ' with VCC at pin ' + end + '. Match the labels and confirm four-wire SPI mode before powering up.',
    'Select ' + chip + ', ' + pixels + '. Assign CS, D/C and reset to the GPIOs shown. ' +
      (chip === 'SSD1351' ? 'SDA here is SPI data in.' : 'DIN receives MOSI.'),
    (order === oled8 ? 'Leave pin 3 (NC) open. ' : 'Leave any second connector open. ') +
      'No MISO wire is needed. ' + (current
        ? 'Waveshare reports about ' + current + ' mA fully lit at 3.3 V. Allow extra peak current.'
        : 'Check available current at full brightness.'));
});

const lcd8 = 'BL RST DC CS SCK DIN GND VCC';
const lcds = [
  ['919a4c1e2397','0.96','J2','BL RST DC CS CLK DIN GND VCC','ST7735S','160 × 80','upload/a/a4/0.96inch_LCD_Module_Schematic.pdf'],
  ['a8bb3247b32e','1.14','J2',lcd8,'ST7789','240 × 135','upload/4/44/1.14inch_LCD_Module_SchDoc.pdf'],
  ['9926a68263bc','1.28','J1','BL RST DC CS CLK DIN GND VCC','GC9A01','240 × 240','upload/b/b4/1.28inch_LCD_Module_SchDoc.pdf'],
  ['1cd781a89574','2','J2',lcd8,'ST7789VW','240 × 320','upload/e/ee/2inch_LCD_Module_SchDoc.pdf'],
  ['ab108237da08','2.4','J1','VCC GND DIN SCK CS DC RST BL','ILI9341','240 × 320','upload/1/18/2.4inch_LCD_Module_Sch.pdf']
].map(([key,size,header,order,chip,pixels,drawing]) => {
  const first = order.startsWith('VCC');
  return waveshare(key, size + '″ LCD · ' + chip, header, order, drawing, size + 'inch_LCD_Module',
    'Non-touch LCD Module only. Use ' + header + '. Confirm VCC at pin ' + (first ? '1 and GND at pin 2.' : '8 and GND at pin 7.') +
      (header === 'J2' ? ' J1 is numbered in reverse.' : ''),
    'Use the ' + chip + ' driver for ' + pixels + ' with four-wire SPI. Set CS, D/C and reset to the indicated pins.',
    'Leave ' + header + (first ? '.8' : '.1') + ' BL open for the onboard backlight pull-up. Allow for backlight current. No MISO wire is needed.');
});

const paper = [
  ['d0854e2e3aac','1.54','B','200 × 200','P1','upload/5/5b/1.54inch_e-Paper_Schematic.pdf'],
  ['b620a7fafe92','1.54','C','152 × 152','P1','upload/5/5b/1.54inch_e-Paper_Schematic.pdf'],
  ['215ef83b82ed','1.64','G','168 × 168','P2','upload/c/c7/1.64inch_e-Paper_Module.pdf'],
  ['6773e8d3e990','2.66','','296 × 152','H2','upload/6/67/2.66inch_e-Paper_Schematic.pdf'],
  ['8039850471d4','2.66','B','296 × 152','H2','upload/6/67/2.66inch_e-Paper_Schematic.pdf'],
  ['d69b009b4393','2.9','','296 × 128','P1','upload/8/85/2.9inch_e-Paper_Schematic.pdf'],
  ['ad87a11a3c9b','2.9','B','296 × 128','P1','upload/8/85/2.9inch_e-Paper_Schematic.pdf'],
  ['6861e5e11fc6','3','G','400 × 168','P2','wiki/3inch%20e-Paper%20Module%20(G)/3inch%20e-Paper%20Module.pdf'],
  ['7ad311da1c26','4.2','','400 × 300','P2','upload/9/97/4.2inch_e-Paper_Schematic.pdf'],
  ['1ce8fb9f0b76','4.2','B','400 × 300','P2','upload/9/97/4.2inch_e-Paper_Schematic.pdf'],
  ['4b51a4011fe6','4.2','C','400 × 300','P2','upload/9/97/4.2inch_e-Paper_Schematic.pdf'],
  ['dda30e9fd090','5.65','F','600 × 448','P1','upload/b/b6/5.65inch_e-Paper_Module_%28F%29.pdf']
].map(([key,size,version,pixels,header,drawing]) => {
  const suffix = version ? ' (' + version + ')' : '';
  const model = size + '″ e-Paper' + suffix;
  const guide = size + 'inch_e-Paper_Module' + suffix.replace(' ', '_') + (key === 'b620a7fafe92' ? '' : '_Manual');
  const epd = version === 'G' || header === 'H2';
  return waveshare(key, model, header,
    epd ? 'VCC GND DIN SCK CS DC RST BUSY' : 'VCC GND DIN CLK CS D/C RST BUSY', drawing, guide,
    'Use the ' + pixels + ' driver board with eight contacts on ' + header + '. Pin 1 is VCC_INT, pin 2 is GND. ' +
      (epd ? 'Signal names omit the EPD_ prefix.' : 'Match the connector before counting.'),
    'Select the Waveshare ' + model + ' driver for your panel revision and four-wire SPI. Read BUSY as an input. Follow the driver’s BUSY polarity and reset timing.',
    'Allow for peak refresh current. Wait for refresh to finish before sleep or power-off. Follow the specified refresh interval. Leave MISO open.');
});

const fermion = {
  id:'dfr0928', name:'DFRobot 1.8″ IPS · DFR0928', record:'dfrobot-dfr0928',
  type:'Display', bus:'SPI', connector:'P1 only',
  contacts:{gnd:'P1.2 · GND',power:'P1.1 · VCC',sck:'P1.3 · SCLK',mosi:'P1.4 · MOSI',cs:'P1.6 · CS',dc:'P1.8 · DC',reset:'P1.7 · RES'},
  note:'Use P1, the ten-pin header. Check VCC at 1 and GND at 2. Leave the GDI port disconnected.',
  setup:'Select ST7735S, 128 × 160, four-wire SPI. Configure CS, DC and RES as shown. Remove the microSD card.',
  spare:'Leave pins 5 (MISO), 9 (BLK) and 10 (SDCS) open for display writes. The onboard R21 pull-up enables the backlight.',
  sources:[['DFRobot · DFR0928 pinout','https://wiki.dfrobot.com/dfr0928/'],
    ['DFRobot · P1 and R21','https://dfimg.dfrobot.com/wiki/21131/DFR0928_ips-tft-display-module_schematics_v1.pdf']]
};
const gnss = {
  id:'tel0157', name:'DFRobot GNSS · TEL0157', record:'dfrobot-tel0157',
  type:'GPS', bus:'UART', connector:'P3 · UART',
  contacts:{gnd:'P3.3 · −',power:'P3.4 · +',tx:'P3.2 · C/R',rx:'P3.1 · D/T'},
  note:'Set the Gravity GNSS selector to UART with power off. Connect the supplied antenna. Match the four P3 markings before applying power.',
  setup:'Set the module serial port to 9600 baud. The host transmits to C/R and receives from D/T. Use a separate port for debug output.',
  spare:'Keep I²C off these lines. DFRobot lists 40 mA. Allow extra peak current. Use a clear view of the sky for a fix.',
  sources:[['DFRobot · TEL0157 pinout','https://wiki.dfrobot.com/tel0157/'],
    ['DFRobot · P3 and mode switch','https://dfimg.dfrobot.com/wiki/19388/TEL0157_gravity-quectel-l76k-gnss-positioning-module_schematics_V1.0.pdf'],
    ['DFRobot · UART example','https://wiki.dfrobot.com/tel0157/docs/22215']]
};

export const displays = [...oleds, ...lcds, ...paper, fermion, gnss];
