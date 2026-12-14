import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import decode from 'audio-decode';
import { OnlineAmtSession, OnlineAmtOutputDecoder } from '@fschuh/piano-transcription-engine';
import { spectrum } from '../src/lib/pitch.js';
import { confirmPitches } from '../src/lib/acoustic-check.js';
const require = createRequire(import.meta.url);
const session = await OnlineAmtSession.create({
  modelData: await fs.readFile(require.resolve('@fschuh/piano-transcription-engine/assets/models/online_amt_streaming.onnx')),
  wasmBinary: await fs.readFile(new URL('../node_modules/onnxruntime-web/dist/ort-wasm-simd-threaded.wasm', import.meta.url)),
});
const rate = 16000, cache = new Map();
async function clip(midi) {
  let best;
  for (let o = 2; o <= 7; o++) for (const [name, n] of [['C',0],['Ds',3],['Fs',6],['A',9]]) {
    const m = 12*(o+1)+n;
    if (!best || Math.abs(m-midi)<Math.abs(best.m-midi)) best={m,file:`${name}${o}.mp3`};
  }
  if (!cache.has(best.file)) cache.set(best.file, await decode(await fs.readFile(new URL(`../.cache/piano/${best.file}`,import.meta.url))));
  const a=cache.get(best.file), channel=a.channelData[0];
  let start=0; while(start<channel.length && Math.abs(channel[start])<.002) start++;
  const ratio=a.sampleRate/rate*2**((midi-best.m)/12);
  return Float32Array.from({length:rate},(_,i)=>{
    const p=start+i*ratio,k=Math.floor(p),f=p-k;
    return ((channel[k]||0)*(1-f)+(channel[k+1]||0)*f)*Math.exp(-i/rate*3);
  });
}
const cases=[];
const spectra=[];
for(let m=36;m<=96;m++) {
  const c=await clip(m);
  spectra.push([0,.08,.18].map(t=>spectrum(c.subarray(Math.round(t*rate),Math.round(t*rate)+2048))));
}
const weights=Array.from({length:1024},(_,k)=>1/Math.sqrt(.02+spectra.flat().reduce((s,t)=>s+t[k],0)/183));
const templates=spectra.map(ts=>ts.map(t=>{
  const d=t.map((v,k)=>v*weights[k]), norm=Math.hypot(...d);return Array.from(d,v=>v/norm);
}));
const acousticModel={weights,templates};
await fs.mkdir(new URL('../assets/',import.meta.url),{recursive:true});
await fs.writeFile(new URL('../assets/piano-acoustic.json',import.meta.url),JSON.stringify(acousticModel));
const holdout=process.argv.includes('--holdout');
let bank;
if(holdout){
  const path=new URL('../.cache/piano/fluid-grand.js',import.meta.url);
  let text;
  try{text=await fs.readFile(path,'utf8');}catch{
    const response=await fetch('https://gleitz.github.io/midi-js-soundfonts/FluidR3_GM/acoustic_grand_piano-mp3.js');
    if(!response.ok)throw new Error(`soundfont ${response.status}`);
    text=await response.text();await fs.writeFile(path,text);
  }
  // Parse data only; never execute the downloaded JavaScript.
  bank=Object.fromEntries([...text.matchAll(/"([A-G](?:#|b)?\d+)"\s*:\s*"data:audio\/[^;]+;base64,([A-Za-z0-9+/=]+)"/g)].map(m=>[m[1],m[2]]));
  if(Object.keys(bank).length<60)throw new Error('Unexpected soundfont data format');
}
async function evaluationClip(midi){
  if(!holdout)return clip(midi);
  const name=['C','Db','D','Eb','E','F','Gb','G','Ab','A','Bb','B'][midi%12]+(Math.floor(midi/12)-1);
  const a=await decode(Buffer.from(bank[name],'base64')),c=a.channelData[0],ratio=a.sampleRate/rate;
  let start=0;while(start<c.length&&Math.abs(c[start])<.002)start++;
  return Float32Array.from({length:rate},(_,i)=>{
    const p=start+i*ratio,k=Math.floor(p),f=p-k;return ((c[k]||0)*(1-f)+(c[k+1]||0)*f)*Math.exp(-i/rate*3);
  });
}
for(let m=36;m<=96;m++) cases.push({name:`single-${m}`,notes:[[m,.3]]});
for(const notes of [[60,64,67],[48,60],[48,52,55],[60,67],[72,76,79],[43,55,59,62]]) cases.push({name:`chord-${notes}`,notes:notes.map(m=>[m,.3])});
cases.push({name:'repeat',notes:[.3,.6,.9,1.2].map(t=>[60,t])},{name:'melody',notes:[60,62,64,65,67].map((m,i)=>[m,.3+i*.25])});
const failures=[],latencies=[],times=[]; let pass=0;
const traces=[];
for(const test of cases){
  session.reset(); const decoder=new OnlineAmtOutputDecoder(), events=[], frames=[];
  const audio=new Float32Array(rate*(test.notes.length>4?3:2.5));
  for(const [m,t] of test.notes){const c=await evaluationClip(m);for(let i=0;i<c.length&&i+Math.round(t*rate)<audio.length;i++)audio[i+Math.round(t*rate)]+=c[i];}
  for(let i=0;i+512<=audio.length;i+=512){
    const r=await session.run(audio.subarray(i,i+512));times.push(r.inferenceTimeMs);
    const result=decoder.decode(r.scores,r.states,r.signalActive,(i+512)/rate*1000);
    frames.push(result);
    const proposed=result.noteEvents.filter(e=>e.type!=='offset'&&e.confidence>=.5).map(e=>e.midi);
    const window=new Float32Array(2048);
    const end=i+512; window.set(audio.subarray(Math.max(0,end-2048),end),Math.max(0,2048-end));
    const candidates=[...new Set([...proposed,...result.recognizedActivePitches.map(p=>p.midi)])];
    const confirmed=proposed.length?confirmPitches(window,candidates,acousticModel):[];
    for(const m of proposed.filter(m=>confirmed.includes(m)))events.push({m,t:end/rate});
  }
  const unmatched=[...events];
  let missed=0;
  for(const [m,t] of test.notes){const ix=unmatched.findIndex(e=>e.m===m&&e.t>=t&&e.t<t+.5);if(ix<0)missed++;else{latencies.push((unmatched[ix].t-t)*1000);unmatched.splice(ix,1);}}
  if(!missed&&!unmatched.length)pass++;else failures.push({name:test.name,missed,extras:unmatched,events});
  traces.push({...test,frames});
  if(cases.indexOf(test)%12===0) console.log(`checked ${cases.indexOf(test)+1}/${cases.length}`);
}
const pct=(a,p)=>[...a].sort((x,y)=>x-y)[Math.floor(a.length*p)];
const report={cases:cases.length,pass,failures,latencyMs:{p50:pct(latencies,.5),p95:pct(latencies,.95)},inferenceMs:{p50:pct(times,.5),p95:pct(times,.95)},caveat:'Recorded sample replay, not a room-microphone benchmark. Latency is sample arrival to decoded event; excludes hardware and rendering.'};
report.source=holdout?'FluidR3_GM (not used for templates)':'Salamander';
await fs.writeFile(new URL(`../.cache/piano/neural-${holdout?'holdout-':''}report.json`,import.meta.url),JSON.stringify(report,null,2));
await fs.writeFile(new URL(`../.cache/piano/neural-${holdout?'holdout-':''}traces.json`,import.meta.url),JSON.stringify(traces));
console.log(JSON.stringify({...report,failures:failures.map(f=>f.name)},null,2));
await session.dispose();
