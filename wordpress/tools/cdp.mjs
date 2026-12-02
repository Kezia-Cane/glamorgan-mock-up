// Minimal Chrome DevTools Protocol driver for Microsoft Edge.
// launch({port,profile,keep}):
//   - if something already listens on `port`, it attaches to that browser (a persistent, signed-in session);
//   - otherwise it starts Edge; with keep:true the browser stays running after this script exits.
// close() only closes this script's tab when attached/kept; otherwise it quits the browser.
import {spawn} from 'node:child_process';
import {mkdirSync} from 'node:fs';
const EDGE='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

export async function launch({port=9333,profile,keep=false}={}){
  let attached=false,proc=null,info=null;
  try{info=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();attached=true}catch{}
  if(!attached){
    mkdirSync(profile,{recursive:true});
    proc=spawn(EDGE,['--headless=new',`--remote-debugging-port=${port}`,`--user-data-dir=${profile}`,'--hide-scrollbars','--no-first-run','--disable-extensions','--window-size=1920,1200','about:blank'],{stdio:'ignore',detached:keep});
    if(keep)proc.unref();
    for(let i=0;i<60;i++){try{info=await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();break}catch{await sleep(250)}}
    if(!info)throw new Error('Edge did not start');
  }
  const ws=new WebSocket(info.webSocketDebuggerUrl);
  await new Promise((res,rej)=>{ws.onopen=res;ws.onerror=rej});
  let id=0;const pending=new Map();const listeners=[];
  ws.onmessage=ev=>{const m=JSON.parse(ev.data);if(m.id&&pending.has(m.id)){const {res,rej}=pending.get(m.id);pending.delete(m.id);m.error?rej(new Error(JSON.stringify(m.error))):res(m.result)}else listeners.forEach(l=>l(m))};
  const send=(method,params={},sessionId)=>new Promise((res,rej)=>{const mid=++id;pending.set(mid,{res,rej});ws.send(JSON.stringify({id:mid,method,params,sessionId}))});
  const {targetId}=await send('Target.createTarget',{url:'about:blank'});
  const {sessionId}=await send('Target.attachToTarget',{targetId,flatten:true});
  const s=(m,p)=>send(m,p,sessionId);
  await s('Page.enable');await s('Runtime.enable');
  const page={
    send:s,
    async viewport(width,height=900){const mobile=width<768;await s('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile,screenWidth:width,screenHeight:height});await s('Emulation.setTouchEmulationEnabled',{enabled:mobile})},
    async reducedMotion(on){await s('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:on?'reduce':'no-preference'}]})},
    async goto(url,{settle=600}={}){
      const loaded=new Promise(res=>{const l=m=>{if(m.method==='Page.loadEventFired'&&m.sessionId===sessionId){listeners.splice(listeners.indexOf(l),1);res()}};listeners.push(l);setTimeout(()=>{const i=listeners.indexOf(l);if(i>=0){listeners.splice(i,1);res()}},30000)});
      await s('Page.navigate',{url});await loaded;await sleep(settle)},
    async eval(expr){const r=await s('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value},
    async shot(file,clip){const params={format:'jpeg',quality:72,captureBeyondViewport:true};if(clip)params.clip={...clip,scale:clip.scale||1};const {data}=await s('Page.captureScreenshot',params);const {writeFileSync}=await import('node:fs');writeFileSync(file,Buffer.from(data,'base64'))},
    on(fn){listeners.push(fn)},
    async close(){try{if(attached||keep)await send('Target.closeTarget',{targetId});else await send('Browser.close')}catch{}ws.close();if(!attached&&!keep&&proc)proc.kill()}
  };
  return page;
}
export {sleep};
