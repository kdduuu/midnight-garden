'use strict';
const cv=document.querySelector('#game'), ctx=cv.getContext('2d'), W=cv.width,H=cv.height;
ctx.imageSmoothingEnabled=false;
const layer=document.createElement('canvas');layer.width=W;layer.height=H;const bg=layer.getContext('2d');bg.imageSmoothingEnabled=false;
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
const sign={x:132,y:220,range:27}, disc={x:304,y:139,range:23};
block(sign.x-5,sign.y-3,10,5);object(sign.y,g=>stamp(g,'sign',sign.x-7,sign.y-12));
// Character sprite drawn on the actual pixel grid, not scaled vector shapes.
const P={x:192,y:243,dir:'down',walk:0,moving:false};let found=false,anim=0,last=null,dialogue=false,started=false,outfit=0;
const keys=new Set(), held=new Map(),dirs={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
function char(g,p){const x=Math.round(p.x),y=Math.round(p.y),d=p.dir==='down'?0:p.dir==='up'?1:2,f=p.moving?[0,1,0,2][Math.floor(p.walk*9)%4]:0;ellipse(g,x,y,6,2,'#111820');const s=ART['player'+outfit+d+f];stamp(g,'player'+outfit+d+f,x-Math.floor(s.width/2),y-s.height+1,p.dir==='left');}
function vinyl(g){if(found)return;const x=disc.x,y=disc.y+Math.round(Math.sin(anim*3));stamp(g,'record',x-6,y-6);if(Math.floor(anim*5)%4<2){rect(g,x+9,y-8,1,5,'#f4d5a4');rect(g,x+7,y-6,5,1,'#f4d5a4');}}
function near(o){return Math.hypot(P.x-o.x,P.y-o.y)<=o.range;}
function openDialog(s,m){dialogue=true;keys.clear();clearHeld();P.moving=false;el('speaker').textContent=s;el('message').textContent=m;el('dialog').hidden=false;}
function closeDialog(){dialogue=false;el('dialog').hidden=true;}
function interact(){if(!started)return;if(dialogue){closeDialog();return;}if(!found&&near(disc)){found=true;el('objective').textContent='RECORD 1/1';el('status').textContent='Record recovered!';openDialog('Emily','There it is! One of my records was here all along.');}else if(near(sign)){openDialog('Courtyard inscription',found?'The record has been found. The garden holds other stories.':'A record rests near the eastern statue, beyond the fountain.');}else{el('status').textContent='Move closer to an object to interact.';}}
function clearHeld(){for(const b of document.querySelectorAll('.held'))b.classList.remove('held');held.clear();}
function reset(){P.x=192;P.y=243;P.dir='down';P.walk=0;P.moving=false;found=false;keys.clear();clearHeld();closeDialog();el('objective').textContent='RECORD 0/1';el('status').textContent='Find the missing record.';}
function collision(x,y){if(x<9||x>W-9||y<88||y>H-12)return true;return obstacles.some(o=>x+5>o.x&&x-5<o.x+o.w&&y+2>o.y&&y-5<o.y+o.h);}
function update(dt){if(!started||dialogue){P.moving=false;return;}let active=new Set([...keys,...held.values()].map(v=>typeof v==='string'?v:v.dir));let dx=0,dy=0;for(let k of active){if(dirs[k]){dx+=dirs[k][0];dy+=dirs[k][1];}}P.moving=false;if(dx||dy){if(Math.abs(dx)>Math.abs(dy))P.dir=dx<0?'left':'right';else if(dy)P.dir=dy<0?'up':'down';let d=Math.hypot(dx,dy),s=76*dt;let nx=P.x+dx/d*s,ny=P.y+dy/d*s;if(dx&&!collision(nx,P.y)){P.x=nx;P.moving=true;}if(dy&&!collision(P.x,ny)){P.y=ny;P.moving=true;}if(P.moving)P.walk+=dt;}else P.walk=0;}
const motes=Array.from({length:15},()=>({x:rand()*W,y:88+rand()*(H-88),p:rand()*6.28}));
// Sprite images are cached at construction. Depth order is retained for scenery and player.
const titleLayer=document.createElement('canvas');titleLayer.width=W;titleLayer.height=H;drawTitle(titleLayer.getContext('2d'));
function preview(){const g=el('skin-preview').getContext('2d');g.clearRect(0,0,24,32);stamp(g,'player'+outfit+'00',6,2);}
const glow=document.createElement('canvas');glow.width=W;glow.height=H;const glowCtx=glow.getContext('2d');for(let [x,y] of lamps){let grad=glowCtx.createRadialGradient(x,y,1,x,y,25);grad.addColorStop(0,'#fcb36155');grad.addColorStop(1,'#fcb36100');glowCtx.fillStyle=grad;glowCtx.fillRect(x-25,y-25,50,50);}
function render(){if(!started){ctx.drawImage(titleLayer,0,0);return;}ctx.drawImage(layer,0,0);let drawables=props.slice();drawables.push({y:disc.y+3,draw:vinyl},{y:P.y,draw:g=>char(g,P)});drawables.sort((a,b)=>a.y-b.y);for(let o of drawables)o.draw(ctx);ctx.drawImage(glow,0,0);for(let m of motes){let x=Math.round(m.x+Math.sin(anim*.45+m.p)*4),y=Math.round(m.y+Math.cos(anim*.35+m.p)*3);ctx.globalAlpha=.25+.5*(.5+.5*Math.sin(anim*1.7+m.p));rect(ctx,x,y,1,1,'#e5c9a8');}ctx.globalAlpha=1;let o=!found&&near(disc)?disc:near(sign)?sign:null;if(o&&!dialogue){let x=o.x,y=o.y-23;rect(ctx,x-5,y-5,11,10,'#1d1928');rect(ctx,x-4,y-6,9,1,'#bc92a2');rect(ctx,x-4,y+5,9,1,'#bc92a2');ctx.fillStyle='#efc7cb';ctx.font='8px monospace';ctx.textAlign='center';ctx.fillText('E',x,y+3);} }
function loop(t){let dt=last===null?0:Math.min((t-last)/1000,.04);last=t;anim+=dt;update(dt);render();requestAnimationFrame(loop);}
const keyMap={ArrowUp:'up',w:'up',ArrowDown:'down',s:'down',ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right'};
window.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let k=e.key.length===1?e.key.toLowerCase():e.key;let dir=keyMap[k];if(dir){e.preventDefault();if(started&&!dialogue)keys.add(dir);}else if(['e',' ','Enter','Escape'].includes(k)){if(e.target.tagName==='BUTTON'&&(k===' '||k==='Enter'))return;e.preventDefault();if(!e.repeat){if(!started&&(k==='Enter'||k===' ')){startGame();return;}if(k==='Escape')closeDialog();else interact();}}});
window.addEventListener('keyup',e=>keys.delete(keyMap[e.key.length===1?e.key.toLowerCase():e.key]));window.addEventListener('blur',()=>{keys.clear();clearHeld();last=null;});document.addEventListener('visibilitychange',()=>{keys.clear();clearHeld();last=null;});
for(let b of document.querySelectorAll('[data-dir]')){b.addEventListener('pointerdown',e=>{e.preventDefault();if(!started||dialogue)return;b.setPointerCapture(e.pointerId);held.set(e.pointerId,b.dataset.dir);b.classList.add('held');});for(let type of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(type,e=>{held.delete(e.pointerId);b.classList.remove('held');});b.addEventListener('contextmenu',e=>e.preventDefault());}
function startGame(){if(started)return;started=true;el('title-screen').hidden=true;document.querySelector('.cartridge').classList.remove('menu');reset();}
el('start').addEventListener('click',startGame);el('skin').addEventListener('click',()=>{outfit=1-outfit;el('skin').textContent=outfit?'OUTFIT: MIDNIGHT':'OUTFIT: VELVET';preview();});document.querySelector('.cartridge').classList.add('menu');
el('interact').addEventListener('click',interact);el('close').addEventListener('click',closeDialog);el('reset').addEventListener('click',reset);reset();preview();requestAnimationFrame(loop);
