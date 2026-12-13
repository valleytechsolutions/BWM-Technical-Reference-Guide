import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import {createHash} from 'node:crypto';
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';
import {mapLibraryFiles} from '../scripts/library-files.mjs';

test('library jobs are bounded and preserve manifest order',async()=>{
 const names=Array.from({length:40},(_,i)=>i);
 let running=0,peak=0;
 const result=await mapLibraryFiles(names,async n=>{
  peak=Math.max(++running,peak);
  await new Promise(resolve=>setTimeout(resolve,n===0?30:1));
  running--;
  return n;
 });
 assert.ok(peak>1 && peak<=8);
 assert.deepEqual(result,names);
 assert.deepEqual(await mapLibraryFiles([],()=>assert.fail()),[]);
});

test('a repeat import verifies source bytes, repairs local damage and skips identical files',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'bw-import-'));
 t.after(()=>fs.rm(root,{recursive:true,force:true}));
 const source=path.join(root,'source'), scripts=path.join(root,'scripts');
 await fs.mkdir(source);await fs.mkdir(scripts);
 for(const script of ['library-files.mjs','import-library.mjs']){
  await fs.copyFile(new URL('../scripts/'+script,import.meta.url),path.join(scripts,script));
 }
 const run=()=>promisify(execFile)(process.execPath,[path.join(scripts,'import-library.mjs')],{
  cwd:root,env:{...process.env,BLACKWIRE_LIBRARY_ROOT:source}
 });
 const data='diagram', file='board.svg', hash=createHash('sha256').update(data).digest('hex');
 const local=path.join(root,'library',file);
 const save=(name,body)=>fs.writeFile(path.join(source,name),body);
 await save('catalog.json',JSON.stringify({boards:[{assets:[{file,hash}]}],stats:{referenceEntries:1}}));
 await save('manifest.json',JSON.stringify(['catalog.json',file]));
 await save(file,data);await run();
 await fs.utimes(local,1,1);
 const before=(await fs.stat(local)).mtimeMs;
 await run();
 assert.equal((await fs.stat(local)).mtimeMs,before);
 await fs.writeFile(local,'damaged');await run();
 assert.equal(await fs.readFile(local,'utf8'),data);
 await save(file,'wrong');
 await assert.rejects(run(),/Reference hash mismatch/);
 assert.equal(await fs.readFile(local,'utf8'),data);
 await save('manifest.json',JSON.stringify(['../outside']));
 await assert.rejects(run(),/Unsafe manifest/);
});
