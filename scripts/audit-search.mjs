// Exercise every catalog identity, including records that still need references.
import fs from 'node:fs/promises';
import {searchBoards} from '../src/domain.mjs';
import {searchMakerParts} from '../src/maker-search.mjs';
import {searchWiringGuides} from '../src/wiring-guides.mjs';
import {boardSearchText} from '../src/board-search-text.mjs';
import {splitCatalog} from './catalog-split.mjs';
import {restoreAssetNotes} from '../src/asset-notes.mjs';
const full=JSON.parse(await fs.readFile(new URL('../library/catalog.json',import.meta.url),'utf8'));
const {catalog}=splitCatalog(full);
restoreAssetNotes(catalog);
const failures=[];
for(const [i,board] of full.boards.entries()){
  const lean=catalog.boards[i];
  if(lean.id!==board.id||boardSearchText(lean)!==board.searchText)failures.push({kind:'search-text',id:board.id});
}
for(const [kind,records,search] of [['board',catalog.boards,searchBoards],['maker',catalog.makerParts||[],searchMakerParts]]){
 for(const record of records){
  for(const query of new Set([record.name,record.name.replace(/-/g,' '),record.name.replace(/-/g,'–')])){
   if(!search(records,{query,includeUndocumented:true}).some(r=>r.id===record.id))failures.push({kind,id:record.id,query});
  }
 }
}
for(const record of catalog.wiringGuides||[]){
 for(const query of new Set([record.name,...record.aliases])){
  if(!searchWiringGuides(catalog.wiringGuides,query).some(r=>r.id===record.id))failures.push({kind:'wiring',id:record.id,query});
 }
}
console.log(JSON.stringify({listings:catalog.boards.length+(catalog.makerParts?.length||0),wiringGuides:catalog.wiringGuides?.length||0,failures},null,2));
if(failures.length)process.exitCode=1;
