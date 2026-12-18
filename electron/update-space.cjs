const {statfs}=require('node:fs/promises');
const path=require('node:path');
const MiB=1024**2;

// Windows stages Setup in the updater cache before replacing the app.
// Reserve room for the unpacked bundle, installer and temporary copies.
// Measure available bytes for this user again just before quitting.
async function checkUpdateSpace({platform,locations,action,stat=statfs}){
 if(platform!=='win32')return '';
 const minimum=action==='download'?2048:1536;
 for(const [label,dir] of locations){
  if(!dir)return 'Cannot locate '+label+'. Check the Windows storage settings and retry.';
  const drive=path.win32.parse(dir).root;
  const where=/^[A-Za-z]:/.test(drive)?' on '+drive.slice(0,2):'';
  try{
   const {bavail,bsize}=await stat(dir,{bigint:true});
   const free=Number(bavail)*Number(bsize);
   if(!Number.isFinite(free)||free<0)throw Error('Unavailable');
   if(free<minimum*MiB)return 'Update paused. '+label+where+' has '+Math.floor(free/MiB)+' MiB free. Free up space until at least '+minimum+' MiB is available, then retry. The current app has not been removed.';
  }catch{return 'Cannot verify free space for '+label+where+'. Check that the drive is available and retry.';}
 }
 return '';
}
module.exports={checkUpdateSpace};
