'use strict';
// Original point-sculpted botanical model. All geometry lives in three dimensions.
const finale={active:false,time:0,reduced:false,complete:false,rewardSoundPlayed:false,points:[]};
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const red=[[22,3,8],[42,5,13],[67,8,19],[94,12,24],[123,18,31],[151,25,39],[181,38,49]];
const wine=[[20,3,10],[35,5,16],[55,8,23],[80,12,30],[108,18,39],[138,24,46],[164,34,55]];
const antique=red; // No beige, pink or skin-coloured blooms.
const green=[[8,16,13],[13,27,20],[22,39,29],[31,51,36],[41,64,43],[55,78,52]];
const wrapColors=[[19,15,21],[29,23,32],[42,32,42],[59,43,52],[80,57,64],[105,76,79]];
const ribbon=[[33,10,21],[58,17,31],[89,24,43],[128,37,54],[157,55,69]];
function bouquetPoints(){
 let seed=345917;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),points=[];let group=-1;
 function surface(fn,nu,nv,palette,delay,shade=0){
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=clamp01((i+(i>0&&i<nu?(rand()-.5)*.90:0))/nu),v=clamp01((j+(j>0&&j<nv?(rand()-.5)*.90:0))/nv),p=fn(u,v),n=norm(cross(sub(fn(u+.002,v),p),sub(fn(u,v+.002),p)));
   points.push({p,n,palette,group,shade:(typeof shade==='function'?shade(u,v):shade)+(rand()-.5)*.46,delay:delay+u*.48+rand()*.35,drift:[(rand()-.5)*42,(rand()-.5)*36,(rand()-.5)*42]});
  }
 }
 function stem(a,b,r,delay,palette=green){const d=sub(b,a),u=norm(cross(d,[0,0,1])),v=norm(cross(d,u));surface((t,s)=>a.map((x,k)=>x+d[k]*t+r*(u[k]*Math.cos(s*6.283185)+v[k]*Math.sin(s*6.283185))),36,8,palette,delay,-.3);}
 function leaf(a,b,w,twist,delay){const d=sub(b,a),side=norm(cross(d,[Math.sin(twist),.1,Math.cos(twist)]));surface((t,s)=>a.map((x,k)=>x+d[k]*t+side[k]*(s*2-1)*w*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85)*(1+.045*Math.cos(t*62))+(k===1?Math.sin(t*Math.PI)*(1-Math.abs(s*2-1))*4:0)),19,12,green,delay,-.25);stem(a,b,.38,delay+.15,green);}
 function rose(c,size,axis,phase,delay,palette,form=0){
  const n=norm(axis),u=norm(cross([0,1,.1],n)),v=cross(n,u);
  const rings=form===1?[[4,.015,.25,.18,.65],[6,.10,.52,.13,.51],[8,.25,.79,.06,.38],[10,.40,1,0,.22]]:form===2?[[3,.01,.22,.35,.87],[4,.05,.45,.24,.73],[5,.14,.72,.10,.55]]:[[3,.015,.24,.40,.88],[5,.08,.43,.30,.74],[6,.19,.67,.20,.57],[7,.31,.87,.10,.43],[9,.45,1,.02,.29]];
  for(let r=0;r<rings.length;r++){
   const [count,inner,outer,base,lip]=rings[r];
   for(let k=0;k<count;k++){
    const theta=phase+k*6.283185/count+r*.73+(rand()-.5)*.13,variation=.88+rand()*.24;
    surface((t,s)=>{
     const q=2*s-1,span=Math.PI/count*1.96,fan=Math.sin(Math.PI*t*.65),a=theta+q*span*(.18+.82*fan)+.34*t;
     const radius=size*variation*(inner+(outer-inner)*t*(1-(form===1?.29:.17)*q*q*Math.pow(t,3))+.075*Math.sin(Math.PI*t));
     const y=size*(base*(1-t)+lip*t+.25*Math.sin(Math.PI*t)-.26*q*q*fan-.13*Math.pow(t,5)+.085*Math.cos(q*5.1+theta)*Math.pow(t,5));
     return c.map((x,i)=>x+u[i]*Math.cos(a)*radius+v[i]*Math.sin(a)*radius+n[i]*y);
    },23,18,palette,delay+r*.16,(t,s)=>-1.55+2.05*t-.45*Math.abs(s*2-1)+(r<2?-.35:0));
   }
  }
 }
 // Rounded, layered silhouette. Tall central rose, outward-facing side blooms,
 // smaller wine rosettes and antique carmine flowers at irregular heights.
 const flowers=[[0,148,-3,25,red,0],[-37,132,9,23,wine,0],[37,135,9,23,red,0],[-22,113,39,22,red,0],[23,111,40,21,wine,0],[-34,126,-35,21,red,1],[34,125,-34,21,red,0],[0,109,-48,20,wine,0],[-55,112,4,12,red,1],[55,111,-3,12,red,1],[0,102,53,12,red,1]];
 flowers.forEach(([x,y,z,size,palette,form],i)=>{
  group=i;const a=[(i-5)*.8,9,-1],m=[x*.43,76,z*.43],c=[x,y,z];stem(a,m,1.15,.25);stem(m,c,1.15,.55);
  for(let k=0;k<2;k++){const t=.58+k*.21,p=a.map((q,j)=>q+(c[j]-q)*t),sign=(i+k)%2?1:-1;leaf(p,[p[0]+sign*(15+k*6),p[1]+12,p[2]+(i%3-1)*20],8+k*2,sign*.8,.7+k*.27);}
  rose(c,size,[x*.020,.70,z*.027+.12],i*1.17,i===0?.15:1.1+i*.16,palette,form);
 });
 group=-1;
 // Dense foliage behind the flower heads, with smaller buds around the rim.
 for(let i=0;i<22;i++){const a=i*2.39996,r=39+i%3*8,b=[Math.cos(a)*r,91+i%4*8,Math.sin(a)*r],start=[Math.cos(a)*3,25,Math.sin(a)*3];stem(start,b,.7,.8);
  leaf(b,[b[0]*1.30,b[1]+12,b[2]*1.30],8,a,1.3);leaf(b,[b[0]*.90+Math.sin(a)*15,b[1]+20,b[2]*.90-Math.cos(a)*15],6,a+.8,1.5);
  if(i%3===0){const c=[b[0]*1.10,b[1]+20,b[2]*1.10];stem(b,c,.65,1.4);rose(c,8+i%4,[Math.cos(a)*.6,.8,Math.sin(a)*.6],a,2+i*.08,i%2?wine:red,2);for(let j=0;j<2;j++){const q=[c[0]+Math.cos(a+j*2.2)*9,c[1]-4+j*7,c[2]+Math.sin(a+j*2.2)*9];stem(b,q,.4,1.6);rose(q,3.5,[Math.cos(a),.8,Math.sin(a)],a+j,2,red,2);}}
 }
 // Layered folded wrapping, tapered at the handle and gathered under the blossoms.
 for(let k=0;k<7;k++){const phase=k*6.283185/7;surface((t,s)=>{const q=s*2-1,a=phase+q*.69,r=6+43*Math.pow(t,1.10)*(1-.15*q*q);return [Math.cos(a)*r,17+78*t+12*Math.sin(phase*3)*t*t-10*q*q*t,Math.sin(a)*r*.86]},34,18,wrapColors,3.2,k%2?-.3:.2);}
 surface((t,s)=>{const a=s*6.283185;return [Math.cos(a)*7,22+t*7,Math.sin(a)*6]},8,36,ribbon,3.9);
 for(const side of [-1,1]){
  surface((t,s)=>[side*(2+17*Math.sin(t*Math.PI)),26+8*Math.sin(t*6.283185)+3*(s-.5),7+5*Math.sin(t*Math.PI)+s*2],26,7,ribbon,4);
  surface((t,s)=>[side*(3+t*9)+4*(s-.5),25-t*19,7+Math.sin(t*3)*3],22,7,ribbon,4.1);
 }
 return points;
}
let raster,depth,pixels,cacheW=0,cacheH=0;
function clearRaster(ctx,w,h){
 if(cacheW!==w||cacheH!==h){raster=ctx.createImageData(w,h);depth=new Float32Array(w*h);pixels=raster.data;cacheW=w;cacheH=h;}
 depth.fill(-Infinity);pixels.fill(0);for(let i=3;i<pixels.length;i+=4)pixels[i]=255;
}
function paintPoint(d,w,h,X,Y,z,size,light,alpha,soft){
 const R=size>>1;if(X<R||Y<R||X>=w-R-1||Y>=h-R-1)return;
 const ix=Math.max(0,Math.min(d.palette.length-1,Math.round(light*(d.palette.length-1)+d.shade))),rgb=d.palette[ix];
 for(let dy=-R;dy<size-R;dy++)for(let dx=-R;dx<size-R;dx++){
  const i=(Y+dy)*w+X+dx;if(z<=depth[i])continue;depth[i]=z;const j=i*4;
  const f=alpha*(soft&&size>2&&Math.abs(dx)+Math.abs(dy)>=size*.65?.77:1);
  pixels[j]=rgb[0]*f;pixels[j+1]=rgb[1]*f;pixels[j+2]=rgb[2]*f;
 }
}
function paintTrophy(ctx,w,h,t){
 clearRaster(ctx,w,h);
 const angle=.34+t*(finale.reduced?.12:.26),tilt=.54,ct=Math.cos(tilt),st=Math.sin(tilt),ca=Math.cos(angle),sa=Math.sin(angle),scale=h/272*1.08;
 for(const d of finale.points){const a=d.p[0],b=d.p[1]-86,c=d.p[2],x=a*ca+c*sa,z=-a*sa+c*ca;
  const zz=z*ct+b*st,py=b*ct-z*st,fac=1+zz*.0018;
  const X=Math.round(w/2+x*scale*fac),Y=Math.round(h*.46-py*scale*fac);
  const nx=d.n[0]*ca+d.n[2]*sa,nz=-d.n[0]*sa+d.n[2]*ca;
  const light=.18+.74*Math.abs(nx*-.48+d.n[1]*.65+nz*.58);
  paintPoint(d,w,h,X,Y,zz,1,light,1,false);
 }
 // A subtle stipple, not a harsh screen-wide grid. Preserve the petal shading.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(depth[i]===-Infinity)continue;
  const j=i*4,dim=((x+2*y)%7===0)?.70:1;pixels[j]*=dim;pixels[j+1]*=dim;pixels[j+2]*=dim;}
 for(let k=0;k<76;k++){const x=Math.floor(((k*137.27+Math.sin(t*.3+k)*7)%w+w)%w),y=Math.floor(((k*81.41-t*(.8+k%3)*h/272)%h+h)%h),i=y*w+x;if(depth[i]!==-Infinity)continue;const j=i*4,f=.6+.4*Math.sin(k*2+t*.7);pixels[j]=Math.round(51*f);pixels[j+1]=Math.round(37*f);pixels[j+2]=Math.round(40*f);}
 ctx.putImageData(raster,0,0);
 // A native-pixel reward heading, caption and restrained ornaments.
 const label=language==='pt'?'RECOMPENSA DESBLOQUEADA':'REWARD UNLOCKED';
 inkCentered(ctx,label,192,15,1,'#c9aa89');
 inkCentered(ctx,language==='pt'?'Para Emily':'For Emily',192,216,1,'#c9aa89');
 paperRect(ctx,112,27,160,1,'#62414a');paperRect(ctx,190,26,4,3,'#ad7d72');
 paperRect(ctx,112,28,1,4,'#9c756a');paperRect(ctx,271,28,1,4,'#9c756a');
 // Small symmetrical inventory-style flourishes; no new pedestal or overlay.
 for(const side of [-1,1]){const x=192+side*104,y=120;paperRect(ctx,x,y-29,1,11,'#51313c');paperRect(ctx,x,y+18,1,11,'#51313c');paperRect(ctx,x-3,y-1,7,1,'#6c4347');paperRect(ctx,x,y-4,1,9,'#94705a');paperRect(ctx,x-1,y-1,3,3,'#a97d64');for(let k=0;k<5;k++){paperRect(ctx,x+side*(3+k),y-29-k,1,1,'#75454b');paperRect(ctx,x+side*(3+k),y+29+k,1,1,'#75454b');}}
 
}
function beginEnding(){
 if(finale.active)return;finale.active=true;finale.time=0;finale.complete=false;finale.rewardSoundPlayed=false;finale.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;finale.points=bouquetPoints();keys.clear();clearHeld();P.moving=false;
 const canvas=el('ending-canvas');canvas.style.opacity='0';const g=canvas.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);
 document.querySelector('.cartridge').classList.add('ending','menu');el('ending').hidden=false;el('ending-copy').hidden=true;cv.blur();
}
let keepsakeCanvas;
function drawEnding(dt){
 finale.time+=dt;const t=finale.time,canvas=el('ending-canvas'),g=canvas.getContext('2d');
 // Fade out the music room, hold black briefly, then reveal the reward directly.
 canvas.style.opacity=String(ease(t/1.2));
 // Once the fade is opaque, remove the old scene from compositing (keep its layout).
 if(t>=1.2&&cv.style.visibility!=='hidden')cv.style.visibility='hidden';
 if(t<2.1){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(!finale.rewardSoundPlayed){finale.rewardSoundPlayed=true;gardenSound.play('reward');}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=384;keepsakeCanvas.height=272;}
 paintTrophy(keepsakeCanvas.getContext('2d'),384,272,t-2.1);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-2.1)/.9);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=3.0&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
