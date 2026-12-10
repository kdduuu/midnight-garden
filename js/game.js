'use strict';
const cv=document.querySelector('#game'), ctx=cv.getContext('2d'), W=cv.width,H=cv.height;
ctx.imageSmoothingEnabled=false;
const layer=document.createElement('canvas');layer.width=W;layer.height=H;const bg=layer.getContext('2d',{willReadFrequently:true});bg.imageSmoothingEnabled=false;
const el=id=>document.getElementById(id);let seed=135;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function rect(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h);}
function ellipse(g,x,y,rx,ry,c){for(let yy=-ry;yy<=ry;yy++){let a=Math.floor(rx*Math.sqrt(1-(yy/ry)**2));rect(g,x-a,y+yy,2*a+1,1,c);}}
function line(g,x,y,xx,yy,c){let dx=Math.abs(xx-x),dy=-Math.abs(yy-y),sx=x<xx?1:-1,sy=y<yy?1:-1,e=dx+dy;while(true){rect(g,x,y,1,1,c);if(x===xx&&y===yy)break;let e2=2*e;if(e2>=dy){e+=dy;x+=sx;}if(e2<=dx){e+=dx;y+=sy;}}}
const obstacles=[], props=[];
function block(x,y,w,h){obstacles.push({x,y,w,h});}
function object(y,draw,dynamic=false){props.push({y,draw,dynamic});}
const lamps=[];
buildCourtyard();
// The only quest objects for this playable foundation.
const disc={x:308,y:147,range:23};
// Character sprite drawn on the actual pixel grid, not scaled vector shapes.
const P={x:192,y:243,dir:'down',walk:0,moving:false};let found=false,anim=0,last=null,dialogue=false,started=false,outfit=0,area="garden";
const keys=new Set(),dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
let stickPointer=null,stickX=0,stickY=0;
function char(g,p){let x=Math.round(p.x),y=Math.round(p.y),step=p.moving?Math.floor(p.walk*9)%4:0,leg=step===1?1:step===3?-1:0,front=p.dir==='down',back=p.dir==='up',side=!front&&!back,flip=p.dir==='left';g.save();g.translate(x,y);if(flip)g.scale(-1,1);const r=(a,b,w,h,c)=>rect(g,a,b,w,h,c);const dress=outfit?['#918995','#e9e1d6','#c7bdba','#fff1df']:['#1c1b27','#363541','#292835','#686373'];ellipse(g,0,1,8,3,'#17242e');const bob=p.moving&&step%2?1:0;g.translate(0,-bob);r(-5,-4+leg,4,5,'#211e2d');r(1,-4-leg,4,5,'#211e2d');r(-5,-4+leg,3,2,'#b9a6b4');r(1,-4-leg,3,2,'#b9a6b4');r(-5,0+leg,4,2,'#372b39');r(1,0-leg,4,2,'#372b39');// Ankle-length dresses share the original character's silhouette, face and movement.
r(-5,-12,10,5,dress[0]);r(-4,-11,8,4,dress[1]);r(-4,-7,8,2,dress[2]);r(-5,-6,10,2,dress[0]);r(-6,-4,12,2,dress[0]);r(-7,-2,14,3,dress[0]);r(-4,-6,8,2,dress[1]);r(-5,-4,10,2,dress[1]);r(-6,-2,12,2,dress[1]);r(-3,-6,1,6,dress[2]);r(2,-5,1,5,dress[2]);r(-5,-3,1,3,dress[2]);r(4,-3,1,3,dress[2]);r(-6,0,12,1,dress[2]);r(-8,-11,2,5,'#d9b2a5');r(6,-11,2,5,'#d9b2a5');r(-8,-12,3,3,dress[2]);r(5,-12,3,3,dress[2]);// Keep hair and face on their own layer, above the dress neckline.
g.save();g.beginPath();g.rect(-9,-26,18,14);g.clip();r(-5,-22,10,12,'#532a37');r(-7,-20,14,12,'#69333b');r(-6,-23,12,11,'#8b493d');r(-5,-24,9,2,'#e18c53');r(-6,-21,3,11,'#a55b44');r(4,-21,3,10,'#a65a43');if(!back){r(-4,-20,8,8,'#f2c6b6');r(-3,-21,7,2,'#ffe1c7');r(-5,-21,3,5,'#a95c44');r(-3,-22,5,2,'#b86649');r(3,-20,2,3,'#a65a43');if(front){r(-2,-17,1,2,'#433345');r(2,-17,1,2,'#433345');r(-3,-15,1,1,'#cf8992');r(3,-15,1,1,'#cf8992');r(0,-14,1,1,'#ae6f78');}else{r(3,-17,1,2,'#3c3242');r(4,-15,1,1,'#c68a86');r(-4,-19,3,8,'#a25843');}}else{r(-4,-21,8,11,'#b55c38');r(-3,-22,2,11,'#ed9a5e');r(2,-21,2,9,'#b96c4c');}r(-6,-21,1,8,'#ce7d52');g.restore();if(!back)r(-2,-12,4,1,'#e6b7a9');g.restore();}
function vinyl(g){if(found)return;let x=disc.x,y=disc.y+Math.round(Math.sin(anim*3)*2);ellipse(g,x,y+8,8,3,'#202a34');rect(g,x-6,y-6,13,13,'#1d1b29');rect(g,x-5,y-5,11,11,'#a88c9b');ellipse(g,x,y,5,5,'#292533');ellipse(g,x,y,4,4,'#454051');ellipse(g,x,y,2,2,'#a45572');rect(g,x,y,1,1,'#e2bac2');rect(g,x-3,y-3,2,1,'#8a758b');rect(g,x+8,y-9,1,5,'#d8c1a0');rect(g,x+6,y-7,5,1,'#d8c1a0');}
function near(o){return Math.hypot(P.x-o.x,P.y-o.y)<=o.range;}
let dialogueQueue=[];
function renderDialogueLine([speaker,pt,en]){setText('speaker',speaker);el('message').textContent=language==='pt'?pt:en;}
function openStory(id,cover){if(id==='cemeteryRecord'||id==='gardenRecord')gardenSound.play('record');else if(id==='musicAvenged'||id==='musicLana')gardenSound.play('player');dialogueQueue=storyScenes[id].slice();dialogue=true;el('recovered-cover').hidden=true;el('album-panel').hidden=true;keys.clear();clearHeld();P.moving=false;renderDialogueLine(dialogueQueue.shift());el('dialog').hidden=false;el('touch-controls').hidden=true;if(cover)cover();el('close').focus({preventScroll:true});}
function dismissDialog(){dialogueQueue=[];dialogue=false;el('dialog').hidden=true;el('recovered-cover').hidden=true;el('album-panel').hidden=true;el('touch-controls').hidden=!started||finale.active;if(started)cv.focus({preventScroll:true});}
function closeDialog(){if(dialogueQueue.length){renderDialogueLine(dialogueQueue.shift());return;}const finish=dialogue&&area==='music'&&roomFinished;dismissDialog();if(finish)beginEnding();}
function interact(){if(!started||finale.active)return;if(dialogue){closeDialog();return;}if(area==='gates'){if(near(gateTarget))enterCemetery();else setText('status','Approach the iron gate.');return;}if(area==='cemetery'){interactCemetery();return;}if(area==='music'){interactMusic();return;}interactGarden();}
function clearHeld(){const stick=el('joystick'),id=stickPointer;stickPointer=null;stickX=stickY=0;stick.style.setProperty('--stick-x','0px');stick.style.setProperty('--stick-y','0px');stick.classList.remove('active');if(id!==null&&stick.hasPointerCapture(id))try{stick.releasePointerCapture(id)}catch{}}
const gateArrival={x:192,y:164};
function reset(){P.x=192;P.y=area==='gates'?gateArrival.y:243;P.dir='down';P.walk=0;P.moving=false;keys.clear();clearHeld();dismissDialog();if(area==='music'){resetMusic();return;}found=false;if(area==='cemetery'){setText('area-name','THE SILENT GRAVES');resetCemetery();return;}setText('area-name',area==='gates'?'THE CASTLE GATES':'THE ROSE COURTYARD');if(area==='garden'){resetGarden();return;}setText('objective','PROLOGUE');setText('status','Approach the iron gate.');}
function collision(x,y){if(area==='music')return x<15||x>W-15||y<114||y>H-20||musicBlocks.some(o=>x+5>o.x&&x-5<o.x+o.w&&y+2>o.y&&y-5<o.y+o.h);if(area==='gates')return x<10||x>W-10||y<116||y>H-20||gateBlocks.some(o=>x+5>o.x&&x-5<o.x+o.w&&y+2>o.y&&y-5<o.y+o.h);if(area==='cemetery')return x<10||x>W-10||y<97||y>H-20||cemeteryBlocks.some(o=>x+5>o.x&&x-5<o.x+o.w&&y+2>o.y&&y-5<o.y+o.h);if(x<9||x>W-9||y<88||y>H-20)return true;return obstacles.some(o=>x+5>o.x&&x-5<o.x+o.w&&y+2>o.y&&y-5<o.y+o.h);}
function update(dt){if(!started||dialogue||finale.active){P.moving=false;return;}let dx=stickX,dy=stickY;for(let k of keys){if(dirs[k]){dx+=dirs[k][0];dy+=dirs[k][1];}}P.moving=false;if(dx||dy){if(Math.abs(dx)>Math.abs(dy))P.dir=dx<0?'left':'right';else if(dy)P.dir=dy<0?'up':'down';let d=Math.max(1,Math.hypot(dx,dy)),s=76*dt;let nx=P.x+dx/d*s,ny=P.y+dy/d*s;if(dx&&!collision(nx,P.y)){P.x=nx;P.moving=true;}if(dy&&!collision(P.x,ny)){P.y=ny;P.moving=true;}if(P.moving)P.walk+=dt;}else P.walk=0;}
const motes=Array.from({length:15},()=>({x:rand()*W,y:88+rand()*(H-88),p:rand()*6.28}));
// Cache the original detailed static props once, preserving depth sorting.
for(const o of props){
  if(o.dynamic)continue;
  const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
  const g=tmp.getContext('2d',{willReadFrequently:true});o.draw(g);
  const d=g.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=-1,y1=-1;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
  if(x1<0)continue;
  const sprite=document.createElement('canvas');sprite.width=x1-x0+1;sprite.height=y1-y0+1;
  sprite.getContext('2d').drawImage(tmp,x0,y0,sprite.width,sprite.height,0,0,sprite.width,sprite.height);
  o.draw=g=>g.drawImage(sprite,x0,y0);
}
const titleLayer=document.createElement('canvas');titleLayer.width=W;titleLayer.height=H;drawTitle(titleLayer.getContext('2d'));
function preview(){const g=el('skin-preview').getContext('2d');g.clearRect(0,0,24,32);char(g,{x:12,y:27,dir:'down',walk:0,moving:false});}
function render(){if(!started){drawOpening(ctx);return;}if(area==='music'){drawMusicRoom(ctx);return;}if(area==='cemetery'){drawCemetery(ctx);return;}if(area==='gates'){ctx.drawImage(gateLayer,0,0);char(ctx,P);if(near(gateTarget)&&!dialogue){rect(ctx,187,106,11,10,'#151827');ctx.fillStyle='#e9d9b9';ctx.font='8px monospace';ctx.textAlign='center';ctx.fillText('E',192,114);}return;}ctx.drawImage(layer,0,0);let drawables=props.slice();drawables.push(...gardenObjects(),{y:P.y,draw:g=>char(g,P)});drawables.sort((a,b)=>a.y-b.y);for(let o of drawables)o.draw(ctx);for(let m of motes){let x=Math.round(m.x+Math.sin(anim*.45+m.p)*4),y=Math.round(m.y+Math.cos(anim*.35+m.p)*3);if(Math.sin(anim*1.7+m.p)>.18)rect(ctx,x,y,1,1,'#b7a795');}ctx.globalAlpha=1;gardenExitLight(ctx);let o=gardenTarget();if(o&&!dialogue){let x=o.x,y=o.y-23;rect(ctx,x-5,y-5,11,10,'#1d1928');rect(ctx,x-4,y-6,9,1,'#bc92a2');rect(ctx,x-4,y+5,9,1,'#bc92a2');ctx.fillStyle='#efc7cb';ctx.font='8px monospace';ctx.textAlign='center';ctx.fillText('E',x,y+3);} }
function loop(t){let dt=last===null?0:Math.min((t-last)/1000,.04);last=t;anim+=dt;update(dt);if(finale.active)drawEnding(dt);else render();requestAnimationFrame(loop);}
const keyMap={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||finale.active)return;let k=e.key.length===1?e.key.toLowerCase():e.key;let dir=keyMap[k];if(dir){e.preventDefault();if(started&&!dialogue)keys.add(dir);}else if(['e',' ','Enter','Escape'].includes(k)){if(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter'))return;e.preventDefault();if(!e.repeat){if(!started){if(k==='Escape')openingBack();else if(k==='Enter'||k===' ')openingNext();return;}if(k==='Escape')closeDialog();else interact();}}});
window.addEventListener('keyup',e=>keys.delete(keyMap[e.key.length===1?e.key.toLowerCase():e.key]));window.addEventListener('blur',()=>{keys.clear();clearHeld();last=null;});document.addEventListener('visibilitychange',()=>{keys.clear();clearHeld();last=null;});
// Suppress browser tap gestures on the game surface and pointer-driven controls.
// Keep native clicks on menu/dialogue buttons and zoom outside the game intact.
document.querySelector('.screen').addEventListener('touchend',e=>{if(e.cancelable&&!e.target.closest('button:not(#interact)'))e.preventDefault();},{capture:true,passive:false});
// Pointer capture isolates the left thumb from the interaction button.
const joystick=el('joystick');
function moveStick(e){if(e.pointerId!==stickPointer)return;const r=joystick.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,limit=r.width*.31,d=Math.hypot(x,y),scale=d?Math.min(1,limit/d):0;
 joystick.style.setProperty('--stick-x',x*scale+'px');joystick.style.setProperty('--stick-y',y*scale+'px');const strength=Math.max(0,Math.min(1,(d/limit-.16)/.84));stickX=d?x/d*strength:0;stickY=d?y/d*strength:0;}
joystick.addEventListener('pointerdown',e=>{if(stickPointer!==null||!started||dialogue||finale.active)return;e.preventDefault();stickPointer=e.pointerId;joystick.setPointerCapture(e.pointerId);joystick.classList.add('active');moveStick(e);});
joystick.addEventListener('pointermove',moveStick);
for(const type of ['pointerup','pointercancel','lostpointercapture'])joystick.addEventListener(type,e=>{if(e.pointerId===stickPointer)clearHeld();});
joystick.addEventListener('contextmenu',e=>e.preventDefault());
window.addEventListener('resize',()=>{keys.clear();clearHeld();last=null;});
// A short playable prologue reuses the same movement, interaction and dialogue system.
let openingStage='title';
const gateTarget={x:192,y:116,range:25},gateBlocks=[{x:101,y:142,w:10,h:7},{x:273,y:142,w:10,h:7},{x:50,y:135,w:40,h:12},{x:294,y:135,w:40,h:12},{x:121,y:201,w:8,h:8},{x:255,y:201,w:8,h:8},{x:16,y:155,w:12,h:8},{x:356,y:164,w:12,h:8}];
function sceneLayer(draw){const c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d',{willReadFrequently:true});g.imageSmoothingEnabled=false;draw(g);return c;}
const musicLayer=sceneLayer(paintMusicRoom);
const cemeteryLayer=sceneLayer(g=>paintEstateAsset(g,'cemetery')),gateLayer=sceneLayer(paintRefinedCastleGates),deskLayer=sceneLayer(g=>paintInvitationDesk(g,false)),paperLayer=sceneLayer(g=>paintInvitationDesk(g,true));
// Show each frame in sequence, even when reduced motion is requested.
let sealTimer=null,sealAutoTimer=null,sealOpening=false;
function resetSeal(){clearTimeout(sealTimer);clearTimeout(sealAutoTimer);sealTimer=null;sealAutoTimer=null;sealOpening=false;el('open-envelope').disabled=false;paintInvitationEnvelope(el('letter-icon').getContext('2d',{willReadFrequently:true}));}
function breakSeal(){
 if(sealOpening||openingStage!=='envelope')return;
 clearTimeout(sealAutoTimer);sealAutoTimer=null;sealOpening=true;el('open-envelope').disabled=true;gardenSound.play('letter');
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const frames=reduced?[[1,320],[2,380]]:[[1,240],[2,240],[3,120],[4,120],[5,150],[6,140],[7,140],[8,300]];
 let i=0;
 function advance(){
  if(!sealOpening||openingStage!=='envelope')return;
  if(i===frames.length){showOpening('letter','letter-begin');return;}
  const [phase,hold]=frames[i++];
  paintInvitationEnvelope(el('letter-icon').getContext('2d',{willReadFrequently:true}),phase);
  sealTimer=setTimeout(advance,hold);
 }
 advance();
}
function drawOpening(g){if(openingStage==='outfit'){g.drawImage(gateLayer,0,0);char(g,{...gateArrival,dir:'down',walk:0,moving:false});}else if(openingStage==='title')g.drawImage(titleLayer,0,0);else g.drawImage(openingStage==='letter'?paperLayer:deskLayer,0,0);}
function showOpening(stage,focusId){resetSeal();openingStage=stage;document.querySelector('.title-copy').hidden=stage!=='title';el('envelope').hidden=stage!=='envelope';el('letter').hidden=stage!=='letter';el('prologue').hidden=stage!=='outfit';if(stage==='envelope')sealAutoTimer=setTimeout(breakSeal,15000);if(focusId)el(focusId).focus({preventScroll:true});}
function openingNext(){if(started)return;switch(openingStage){case 'title':showOpening('envelope','open-envelope');break;case 'envelope':breakSeal();break;case 'letter':showOpening('outfit','skin');break;case 'outfit':startGame();break;}}
function openingBack(){if(started)return;switch(openingStage){case 'envelope':showOpening('title','start');break;case 'letter':showOpening('envelope','open-envelope');break;case 'outfit':showOpening('letter','letter-begin');break;}}
function startGame(){if(started||openingStage!=='outfit')return;started=true;area='gates';el('title-screen').hidden=true;document.querySelector('.cartridge').classList.remove('menu');reset();openStory('gates');}
function enterCemetery(){area='cemetery';reset();openStory('cemeteryEnter');}
function enterGarden(){area='garden';reset();openStory('gardenEnter');}
for(const id of ['start','open-envelope','letter-begin','prologue-next'])el(id).addEventListener('click',openingNext);
for(const id of ['envelope-back','letter-back','prologue-back'])el(id).addEventListener('click',openingBack);
el('skin').addEventListener('click',()=>{outfit=1-outfit;setText('skin-label',outfit?'WHITE DRESS':'BLACK DRESS');preview();});document.querySelector('.cartridge').classList.add('menu');showOpening('title');
for(const b of document.querySelectorAll('[data-language]'))b.addEventListener('click',()=>chooseLanguage(b.dataset.language));
el('ending-replay').addEventListener('click',()=>location.reload());
el('interact').addEventListener('pointerdown',e=>{e.preventDefault();if(started&&!dialogue&&!finale.active)interact();});el('interact').addEventListener('click',e=>{if(e.detail===0&&started&&!dialogue&&!finale.active)interact();});el('close').addEventListener('click',closeDialog);el('reset').addEventListener('click',reset);reset();setText('skin-label',outfit?'WHITE DRESS':'BLACK DRESS');preview();paintInvitationEnvelope(el('letter-icon').getContext('2d',{willReadFrequently:true}));drawEstateLogo(el('title-logo').getContext('2d'));requestAnimationFrame(loop);
