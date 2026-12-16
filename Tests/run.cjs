'use strict';
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const browser=process.argv.includes('--browser');
const tests=fs.readdirSync(__dirname).filter(f=>f.endsWith('.cjs')&&f!=='run.cjs').sort();
let count=0;
for(const file of tests){
 const test=path.join(__dirname,file);
 const usesBrowser=fs.readFileSync(test,'utf8').includes("require('playwright')");
 if(usesBrowser!==browser)continue;
 console.log('\n'+file);
 const result=spawnSync(process.execPath,[test],{stdio:'inherit',cwd:path.resolve(__dirname,'..')});
 if(result.error)throw result.error;
 if(result.status!==0)process.exit(result.status||1);
 count++;
}
if(!count)throw new Error('No tests selected');
console.log('\nPassed '+count+(browser?' browser':' core')+' suites.');
