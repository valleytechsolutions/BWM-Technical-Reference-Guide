// Expansion cards are keyed to a physical socket rather than loose wires.
export const mosaicoBoards = ['1.0','1.2'].map(version=>({
  id:'esp-mosaico-v'+version.replace('.','-'),
  name:'ESP-Mosaico V'+version,
  revision:'v'+version,
  record:'espressif-esp-mosaico'+(version==='1.2'?'-v1-2':''),
  type:'Espressif ESP32-S31 ESP32 Mosaico Mosiaco expansion'
}));
export const mosaicoBoard=id=>mosaicoBoards.find(b=>b.id===id);
export const pendingBoard='esp-mosaico';
export const isMosaico=id=>id===pendingBoard||!!mosaicoBoard(id);
