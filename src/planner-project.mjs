import {addressesFor,blockedReason,planWiring,routeFor,hosts,modules} from './wiring-planner.mjs';

export const maxModules=6;
export const slotName=index=>'ABCDEF'[index];
export const hostIndex=new Map(hosts.map(h=>[h.id,h]));
export const moduleIndex=new Map(modules.map(m=>[m.id,m]));

// Each auxiliary group is backed by the host's linked header drawing.
// CS, D/C, reset, BUSY in that order. Only display inputs and BUSY
// may use this second group. Keep radios on the original control pins.
const pico=[['GP12','Pin 16'],['GP13','Pin 17'],['GP14','Pin 19'],['GP15','Pin 20']];
const pi=[['BCM7','Pin 26'],['BCM17','Pin 11'],['BCM27','Pin 13'],['BCM22','Pin 15']];
const teensy=[6,5,4,3].map(n=>[String(n),'Pad '+n]);
const secondary=new Map([
  ['esp32',[['GPIO33','J2.8'],['GPIO14','J2.12'],['GPIO13','J2.15'],['GPIO4','J3.13']]],
  ['esp32-s3',[['GPIO14','J1.20'],['GPIO7','J1.7'],['GPIO21','J3.18'],['GPIO16','J1.9']]],
  ...['pico','pico-w','pico-2','pico-2-w'].map(id=>[id,pico]),
  ...['pi-3-model-a','pi-rpi3-b','pi-3-model-b','pi-4-model-b','pi-5','pi-500','pi-500-plus',
    'pi-zero','pi-zero-w','pi-zero-wh','pi-zero-2-w'].map(id=>[id,pi]),
  ...['teensy-3-2','teensy-3-5','teensy-3-6','teensy-4-0','teensy-4-1'].map(id=>[id,teensy])
]);
const controls=['cs','dc','reset','busy'];
const shareable=new Set(['power','gnd','sda','scl','sck','mosi']);
const blocked=reason=>({reason,parts:[],nets:[],checks:[]});
// Only include pull-ups documented on the bus. Unlisted loads, on-board
// pull-ups and level translators can reduce the effective resistance further.
const pulls=new Map([['adafruit-stcc4',10000],['oled-091',4700],['dfrobot-sen0375',4700],['dfrobot-sen0427',4700]]);
function checkPullups(host,parts){
  const bus=parts.filter(x=>x.module.bus==='I²C');
  if(bus.length<2)return '';
  let conductance=host.id==='pi-4-model-b'?1/1800:0;
  for(const {module} of bus){
    const r=module.pullupOhms||pulls.get(module.id);
    if(r)conductance+=1/r;
  }
  const floor=bus.some(x=>x.module.id==='adafruit-stcc4')?1500:(3.3-0.4)/0.003;
  if(conductance>1/floor)return 'I²C pull-ups are too strong in parallel. The listed values give about '+Math.round(1/conductance)+' Ω or less. This plan needs at least '+Math.ceil(floor)+' Ω. Remove a module and check the weakest device on the bus.';
  return '';
}
export function planProject(hostId,ids) {
  if(!Array.isArray(ids)||!ids.length||ids.length>maxModules)return blocked('Choose one to six modules.');
  const host=hostIndex.get(hostId);
  if(!host)return blocked('Choose the exact board before combining modules.');
  if(ids.length>1 && host.supply)return blocked('This switched supply has only a single-module plan. Remove the extra modules.');
  if(ids.length>1 && host.lowCurrent)return blocked('This low-current host has only single-module power reviews. Remove the extra modules.');
  const parts=[],addresses=new Map(),used=new Set();
  for(const [i,id] of ids.entries()){
    const letter=slotName(i);
    if(!id)return blocked('Choose a module for '+letter+' or remove the empty slot.');
    const reason=blockedReason(hostId,id);
    if(reason)return blocked(letter+' · '+reason);
    const part=planWiring(hostId,id),m=part.module;
    if(used.has(id))return blocked(letter+' · '+m.name+' is already selected. Use distinct modules with factory settings.');
    used.add(id);
    if(m.bus==='I²C'){
      const list=addressesFor(m);
      if(!list.length)return blocked(letter+' · No reviewed bus address for this model.');
      for(const address of list){
        const key=Number(address);
        if(!Number.isInteger(key)||key<8||key>119)return blocked('Check the 7-bit address for '+letter+'.');
        if(addresses.has(key))return blocked('I²C address conflict at '+address+' between '+addresses.get(key)+' and '+letter+'. Choose a different module. The planner reserves factory addresses and both possible OLED settings.');
        addresses.set(key,letter);
      }
    }
    parts.push({...part,letter,addresses:m.bus==='I²C'?addressesFor(m):[]});
  }
  const spi=parts.filter(x=>x.module.bus==='SPI');
  const pullupIssue=checkPullups(host,parts);
  if(pullupIssue)return blocked(pullupIssue);
  const serial=parts.filter(x=>x.module.bus==='UART');
  if(serial.length>1)return blocked('Only one dedicated UART pair is mapped. Remove a serial module.');
  if(spi.length>2)return blocked('At most two SPI devices have reviewed control pins on one board.');
  if(spi.length===2){
    if(spi.every(x=>x.module.contacts.miso))return blocked('Both devices would drive MISO. Only one SPI data return is supported. Use a write-only display as the second SPI device.');
    const bank=secondary.get(hostId);
    if(!bank)return blocked('No second chip-select and control group is mapped for this board. Keep one SPI device or choose a different board.');
    const display=spi.slice().reverse().find(x=>x.module.type==='Display'&&!x.module.contacts.miso);
    if(!display||!controls.slice(0,3).every(key=>display.module.contacts[key]))return blocked('The second SPI device must be a reviewed write-only display.');
    display.secondary=true;
    for(const row of display.rows){
      const n=controls.indexOf(row.role);
      if(n>=0)[row.board,row.location]=bank[n];
    }
  }
  // Check logical and physical labels separately. An optional line still
  // occupies a pin, even when the user plans to poll the peripheral.
  const gpio=new Map(),pads=new Map(),nets=[];
  for(const {letter,rows} of parts){
    for(const row of rows){
      const a=gpio.get(row.board),b=pads.get(row.location);
      const net=a||b;
      if(net&&(a!==b||net.role!==row.role||!shareable.has(row.role))){
        return blocked('Pin conflict on '+row.board+' ('+row.location+'). '+net.ends[0].letter+' uses '+net.signal+' and '+letter+' needs '+row.signal+'. Change a module or the board.');
      }
      const end={letter,...row};
      if(net)net.ends.push(end);
      else{
        const entry={...row,ends:[end]};
        gpio.set(row.board,entry);pads.set(row.location,entry);nets.push(entry);
      }
    }
  }
  const checks=parts.length===1?parts[0].checks.slice():[
    'Switch off and disconnect every supply before wiring. Use a common ground. Fan out shared lines with a terminal strip or breadboard.',
    'Confirm a regulated 3.3 V supply and 3.3 V logic. Check total peak current against the spare rail capacity after the host load. Do not join regulator outputs.'
  ];
  const refs=[];
  if(parts.length>1&&addresses.size){
    checks.push('Verify each 7-bit address. Only known pull-ups are screened. Check the parallel resistance on SDA and SCL including the host, level shifters and all modules against the weakest device. Use 3.3 V pull-ups. Match bus speed to the slowest device. Leave multiplexer channels disconnected.');
    refs.push(['TI · pull-up calculation','https://www.ti.com/lit/an/slva689a/slva689a.pdf#page=3']);
    if(ids.includes('adafruit-stcc4'))refs.push(['Sensirion · STCC4 electrical limits','https://sensirion.com/media/documents/6AED4B15/69295E41/CD_DS_STCC4_D1.pdf#page=4']);
    if(hostId==='pi-4-model-b')refs.push(['Raspberry Pi · Pi 4 pull-ups','https://datasheets.raspberrypi.com/rpi4/raspberry-pi-4-reduced-schematics.pdf']);
    refs.push(['NXP · I²C bus specification','https://www.nxp.com/docs/en/user-guide/UM10204.pdf']);
  }
  if(parts.length>1&&spi.length){
    checks.push('Configure the listed control pins explicitly. Hold every chip select high when idle and select one device per transaction. Set clock and mode for each device.');
    if(spi.length===2){
      checks.push('Use the display control pins in this project instead of its single-module defaults. Leave unused data outputs disconnected.'+
        (hostId.startsWith('esp32')?' Disconnect external JTAG and any 32 kHz crystal on these pins.':''));
      refs.push(['Espressif · shared SPI and chip selects','https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/peripherals/spi_master.html']);
    }
  }
  if(parts.length>1&&serial.length)checks.push('Use a free 3.3 V serial port. Cross TX and RX. Disable other serial or console use on those pins.');
  const sources=[...new Map([...parts.flatMap(part=>part.sources),...refs].map(ref=>[ref[1],ref])).values()];
  return {host,parts,nets,checks,sources,reason:''};
}

export function planRoute(h,ids){
  return routeFor(h,ids[0]||'')+(ids.length>1?'&add='+ids.slice(1).map(encodeURIComponent).join(','):'');
}

export function readPlan(search){
  const params=new URLSearchParams(search);
  if(params.getAll('tab').length>1)return ['',''];
  if(params.get('tab')!=='planner'||!['host','module','add'].some(k=>params.has(k)))return ['esp32','cc1101-sma'];
  const read=k=>params.getAll(k).length===1?params.get(k):'';
  const h=read('host'),ids=[read('module')];
  if(params.has('add'))ids.push(...read('add').split(','));
  if(ids.length>maxModules)return ['',''];
  return [hostIndex.has(h)?h:'',...ids.map(id=>moduleIndex.has(id)?id:'')];
}

export function currentBudget(spare,peaks){
  // Compute in integer microamps. Empty values stay unknown.
  const parse=x=>/^\d{1,6}(?:\.\d{1,3})?$/.test(x)&&Number(x)>0?Math.round(Number(x)*1000):null;
  const limit=parse(spare),loads=peaks.map(parse);
  if(!limit||!loads.length||loads.some(x=>!x))
    return {status:'unknown',message:'Unverified power budget. Enter the spare rail capacity and every peak load in mA.'};
  const total=loads.reduce((a,b)=>a+b,0);
  const margin=limit-total;
  return {status:margin>0?'estimate':'stop',total:total/1000,margin:margin/1000,
    message:total/1000+' mA combined peak · '+(margin>0?margin/1000+' mA remaining. Verify startup peaks and regulator heating.':
      'Stop. '+(margin===0?'No current margin.':'Over budget by '+(-margin/1000)+' mA.'))};
}
