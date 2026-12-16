import {pinPriority} from './pin-coverage.mjs';
const boardIndexes=new WeakMap();
function boardIndex(boards){
 if(!boardIndexes.has(boards))boardIndexes.set(boards,new Map(boards.map((board,position)=>[board.id,{board,position}])));
 return boardIndexes.get(boards);
}
// Coverage counts source files, including a maker copy and a linked board copy.
export function makerSourceAssets(part,catalog){
 const seen=new Set();
 const byId=boardIndex(catalog.boards);
 const linked=[...new Set(part.boardIds||[])].map(id=>byId.get(id)).filter(Boolean).sort((a,b)=>a.position-b.position);
 const assets=[...(part.assets||[]),...linked.flatMap(({board})=>board.assets)];
 return assets.filter(a=>{if(seen.has(a.file))return false;seen.add(a.file);return true;})
  .sort((a,b)=>pinPriority(a)-pinPriority(b));
}
function sameDrawing(maker,board){
 const hash=maker.hash;
 if(!/^[a-f0-9]{64}$/.test(hash)||board.hash!==hash||
    maker.file!=='maker-media/'+hash+'.svg'||board.file!=='media/'+hash+'.svg')return false;
 const base='https://raw.githubusercontent.com/valleytechsolutions/black-wire-pinouts/main/library/';
 for(const asset of [maker,board]){
  if(asset.editorial!==true||!['pinout image','connector reference'].includes(asset.type)||asset.url!==base+asset.file)return false;
  // The compact viewer catalog keeps credits and sources but omits ingestion provenance.
  const p=asset.provenance;
  if(p&&(p.kind!=='original-editorial'||p.sourceSha256!==hash||p.sourceUrl!==asset.url))return false;
 }
 // Only storage addresses and record IDs may differ. Preserve page, figure,
 // custom views, source attribution and review details even for identical bytes.
 const metadata=({id,file,url,thumb,provenance,...rest})=>JSON.stringify([
  rest,thumb===((file.startsWith('maker-')?'maker-':'')+'thumbs/'+hash+'.webp')?null:thumb,
  provenance&&{...provenance,sourceUrl:undefined}
 ]);
 return metadata(maker)===metadata(board);
}
export function makerAssets(part,catalog){
 const assets=makerSourceAssets(part,catalog);
 const copies=new Map();
 for(const asset of part.assets||[]){
  if(asset.editorial&&asset.hash)copies.set(asset.hash,asset);
 }
 if(!copies.size)return assets;
 return assets.filter(asset=>{
  const maker=copies.get(asset.hash);
  return !maker||maker===asset||!sameDrawing(maker,asset);
 });
}
export const hasVisual=a=>!!a.thumb||['jpg','jpeg','png','webp','gif','svg'].includes(a.extension);
