import {mosaicoBoard,isMosaico,pendingBoard} from './mosaico-boards.mjs';
import {mosaicoHeaders} from './mosaico-headers.mjs';
import {mosaicoExpansions} from './mosaico-expansions.mjs';
import {mosaicoDriverSignals} from './mosaico-driver-signals.mjs';

export const expansions=[...mosaicoExpansions,...mosaicoDriverSignals];
export const slots=['H2','H1'];
export const expansion=id=>expansions.find(m=>m.id===id);
export function slotPlan(host,h2='',h1='',header='H2'){
  const board=mosaicoBoard(host);
  const stop=reason=>({reason,rows:[],sources:[],cards:[]});
  if(!board)return stop('Read the CoreBoard silkscreen and choose V1.0 or V1.2 above. The camera PCB has its own revision.');
  if(!slots.includes(header))return stop('Choose H2 or H1 to inspect its contacts.');
  const layout=mosaicoHeaders[board.revision];
  const cards=[];
  for(const [i,id] of [h2,h1].entries()){
    const slot=slots[i];
    const card=expansion(id);
    if(id&&!card)return stop('Unknown expansion on '+slot+'. Remove it or select the exact module.');
    if(card&&(!card.revisions.includes(board.revision)||!card.slots[slot]))
      return stop(card.name+' is unsupported on '+slot+'. Cameras fit host H2 only. Remove the incompatible selection.');
    const mapped=card?.slots[slot]||[];
    const positions=new Set(mapped.map(p=>p.pin));
    if(layout[slot].length!==20||positions.size!==mapped.length||
       layout[slot].some((p,k)=>p.pin!==k+1)||
       mapped.some(p=>!Number.isInteger(p.pin)||p.pin<1||p.pin>20||layout[slot][p.pin-1].gpio!==p.gpio)||
       (card&&!card.partial&&mapped.length!==20))
      return stop('Pin data does not match the host. Do not connect this module.');
    if(card)cards.push({slot,card});
  }
  if(cards.length===2&&cards.some(x=>x.card.partial))
    return stop('Driver references cover one slot at a time. Clear the other slot to view the documented signals. Dual operation and module power are unverified.');
  const sources=new Map([...layout.sources,...cards.flatMap(x=>x.card.sources)].map(s=>[s[1],s]));
  const rows=slots.flatMap(slot=>{
    const card=cards.find(c=>c.slot===slot)?.card;
    return layout[slot].map(p=>({...p,slot,card,contact:card?.slots[slot].find(r=>r.pin===p.pin)}));
  });
  return {board,header,layout,rows,cards,sources:[...sources.values()],reason:''};
}

// The URL stores each socket independently. Invalid selections remain blocked,
// including a camera in H1 or a mixture of loose-wire and expansion routes.
export function readSlots(search){
  const q=new URLSearchParams(search);
  if(q.get('tab')!=='planner'||(!isMosaico(q.get('host'))&&!['h2','h1','header'].some(k=>q.has(k))))return null;
  const host=q.get('host');
  if(!isMosaico(host)||q.has('module')||q.has('add')||
     ['tab','host','h2','h1','header'].some(k=>q.getAll(k).length>1)||
     (q.has('header')&&!['h2','h1'].includes(q.get('header'))))
    return [pendingBoard,'','','H2'];
  const id=k=>q.get(k)?expansion(q.get(k))?.id||'unknown':'';
  return [host,id('h2'),id('h1'),(q.get('header')||(q.get('h1')&&!q.get('h2')?'h1':'h2')).toUpperCase()];
}
export function slotRoute([host,h2,h1,header='H2']){
  const p=new URLSearchParams({tab:'planner',host});
  if(h2)p.set('h2',h2);
  if(h1)p.set('h1',h1);
  p.set('header',header.toLowerCase());
  return '?'+p;
}

// BaseBoard-A viewed from behind with the text upright.
// Pin 1 is lower right on H1, upper left on H2.
export function padNumber(slot,row,column){
  const pos=2*row+column+1;
  return slot==='H2'?pos:21-pos;
}
