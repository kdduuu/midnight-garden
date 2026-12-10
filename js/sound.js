'use strict';
// Five short, original procedural effects. No recordings, music or network requests.
const gardenSound=(()=>{
 let ctx=null,master=null,resuming=null;
 function unlock(){
  try{
   if(!ctx){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;ctx=new Audio();master=ctx.createGain();master.gain.value=.20;master.connect(ctx.destination);}
   if(ctx.state!=='running'&&!resuming){resuming=Promise.resolve(ctx.resume()).catch(()=>{}).finally(()=>{resuming=null;});}
  }catch{}
 }
 function note(t,hz,duration,level,type='sine',endHz=hz){
  const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=type;osc.frequency.setValueAtTime(hz,t);osc.frequency.exponentialRampToValueAtTime(endHz,t+duration);
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(level,t+.018);gain.gain.exponentialRampToValueAtTime(.0001,t+duration);
  osc.connect(gain);gain.connect(master);osc.onended=()=>{osc.disconnect();gain.disconnect();};osc.start(t);osc.stop(t+duration+.015);
 }
 function rustle(t,duration,level,hz){
  const n=Math.ceil(ctx.sampleRate*duration),buffer=ctx.createBuffer(1,n,ctx.sampleRate),data=buffer.getChannelData(0);let seed=1831;
  for(let i=0;i<n;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;data[i]=(seed/4294967296*2-1)*Math.sin(Math.PI*i/n)**2;}
  const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();source.buffer=buffer;filter.type='bandpass';filter.frequency.value=hz;filter.Q.value=.75;gain.gain.value=level;source.connect(filter);filter.connect(gain);gain.connect(master);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();};source.start(t);
 }
 function play(kind){
  // A missing, suspended or blocked audio device must never interrupt gameplay.
  try{
   if(!ctx||ctx.state!=='running'||document.hidden)return;
   const t=ctx.currentTime+.025;
   switch(kind){
    case 'letter':rustle(t,.19,.23,1250);note(t+.035,330,.12,.075,'sine',246);break;
    case 'record':note(t,523.25,.20,.23,'triangle');note(t+.12,659.25,.30,.15,'sine');break;
    case 'player':rustle(t,.17,.16,900);note(t+.065,196,.28,.14,'triangle');note(t+.12,392,.22,.07,'sine');break;
    case 'gate':rustle(t,.38,.19,510);note(t+.025,145,.32,.15,'triangle',82);note(t+.09,287,.27,.065,'triangle',173);rustle(t+.28,.16,.12,1250);note(t+.34,97,.14,.11,'sine',66);break;
    case 'reward':note(t,392,.43,.16,'triangle');note(t+.13,523.25,.45,.18,'triangle');note(t+.27,659.25,.60,.18,'sine');note(t+.27,261.63,.64,.09,'sine');break;
   }
  }catch{}
 }
 // AudioContext activation must happen inside a real user gesture (including iOS).
 for(const event of ['pointerup','click','keydown'])window.addEventListener(event,e=>{if(e.isTrusted)unlock();},{capture:true,passive:true});
 return {play};
})();
