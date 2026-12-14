import { chromium } from 'playwright';
import { preview } from 'vite';
import fs from 'node:fs/promises';
import decode from 'audio-decode';
const root = new URL('../', import.meta.url);
const clip = await decode(await fs.readFile(new URL('.cache/piano/C4.mp3', root)));
const rate = 16000, pcm = new Float32Array(rate * 12);
for (const at of [2,4,6,8,10]) for(let i=0;i<rate;i++) {
  const p=i*clip.sampleRate/rate,k=Math.floor(p),f=p-k,c=clip.channelData[0];
  pcm[at*rate+i]=((c[k]||0)*(1-f)+(c[k+1]||0)*f)*Math.exp(-i/rate*3);
}
const wav=Buffer.alloc(44+pcm.length*2);
wav.write('RIFF');wav.writeUInt32LE(wav.length-8,4);wav.write('WAVEfmt ',8);wav.writeUInt32LE(16,16);
wav.writeUInt16LE(1,20);wav.writeUInt16LE(1,22);wav.writeUInt32LE(rate,24);wav.writeUInt32LE(rate*2,28);wav.writeUInt16LE(2,32);wav.writeUInt16LE(16,34);wav.write('data',36);wav.writeUInt32LE(pcm.length*2,40);
for(let i=0;i<pcm.length;i++)wav.writeInt16LE(Math.round(Math.max(-1,Math.min(1,pcm[i]))*32767),44+i*2);
const wavPath = new URL('.cache/piano/browser-input.wav',root);
await fs.writeFile(wavPath,wav);
const server=await preview({preview:{host:'127.0.0.1',port:4174,strictPort:true}});
const browser=await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--use-fake-ui-for-media-stream','--use-fake-device-for-media-stream',`--use-file-for-fake-audio-capture=${decodeURIComponent(wavPath.pathname).replace(/^\//,'')}`]});
const errors=[];
try {
  const context=await browser.newContext({permissions:['microphone']});
  const page=await context.newPage();
  await page.addInitScript(() => {
    localStorage.setItem('showKeyboard','1');
    window.__micMessages=[];
    const NativeWorker=window.Worker;
    window.Worker=class extends NativeWorker {
      constructor(...args){super(...args);this.addEventListener('message',({data})=>{if(data.type==='error'||data.notes?.length)window.__micMessages.push(data);});}
    };
  });
  page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4174');
  await page.getByRole('button',{name:'자유 연주',exact:true}).click();
  await page.getByRole('button',{name:'🎤 마이크',exact:true}).click();
  await page.getByRole('button',{name:'🎤 AI',exact:true}).waitFor({timeout:60000});
  await page.locator('.key.is-pressed').first().waitFor({timeout:20000});
  console.log('Production Chrome: fake recorded microphone -> AudioWorklet -> neural worker -> pressed key PASS');
  await page.getByRole('button',{name:'🎤 AI',exact:true}).click();
  await page.getByRole('button',{name:'🎤 마이크',exact:true}).waitFor();
  if(await page.locator('.key.is-pressed').count()) throw new Error('Pressed keys remain after disconnect');
  if(errors.length)throw new Error(errors.join('\n'));
  console.log('Disconnect cleanup and browser errors PASS');
} catch(error) {
  const page=browser.contexts()[0]?.pages()[0];
  console.log(await page?.evaluate(()=>({messages:window.__micMessages,text:document.body.innerText.slice(0,1500)})));
  console.log(errors);
  throw error;
} finally {await browser.close();await new Promise(resolve=>server.httpServer.close(resolve));}
