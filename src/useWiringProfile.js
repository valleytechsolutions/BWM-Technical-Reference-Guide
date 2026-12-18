import {mosaicoBoards} from './mosaico-boards.mjs';
import {useEffect,useState} from 'react';

// Keep the wiring profiles out of the initial library download. Load them
// when a reader opens a detail view or enters the planner.
export default function useWiringProfile(list,record){
  const [profiles,setProfiles]=useState(null);
  useEffect(()=>{
    let mounted=true;
    import('./wiring-planner.mjs').then(data=>{
      if(mounted)setProfiles(data);
    }).catch(()=>{}); // The rest of the detail view still works offline.
    return ()=>{mounted=false;};
  },[]);
  if(list==='hosts'){
    const host=mosaicoBoards.find(x=>x.record===record);
    if(host)return host;
  }
  return profiles?.[list].find(x=>x.record===record);
}
