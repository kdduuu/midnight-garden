'use strict';
// Original point-sculpted botanical model. All geometry lives in three dimensions.
const finale={active:false,time:0,reduced:false,complete:false,points:[],garden:[]};
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const red=[[37,9,20],[57,14,29],[83,21,37],[115,28,46],[148,42,58],[173,61,72],[192,83,86]];
const wine=[[29,9,22],[49,14,32],[73,22,43],[98,33,53],[124,46,66],[151,64,83],[174,89,99]];
const antique=[[29,7,17],[50,10,25],[79,17,34],[111,24,43],[144,34,52],[171,47,62],[190,65,74]];
const green=[[12,23,21],[22,38,32],[31,52,41],[44,68,49],[59,81,60],[82,102,75]];
const wrapColors=[[19,15,21],[29,23,32],[42,32,42],[59,43,52],[80,57,64],[105,76,79]];
const ribbon=[[33,10,21],[58,17,31],[89,24,43],[128,37,54],[157,55,69]];
function bouquetPoints(cinematic=false){
 let seed=345917;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),points=[];let group=-1;
 function surface(fn,nu,nv,palette,delay,shade=0){
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=i/nu,v=j/nv,p=fn(u,v),n=norm(cross(sub(fn(u+.002,v),p),sub(fn(u,v+.002),p)));
   points.push({p,n,palette,group,shade:(typeof shade==='function'?shade(u,v):shade)+(rand()-.5)*.46,delay:delay+u*.48+rand()*.35,drift:[(rand()-.5)*42,(rand()-.5)*36,(rand()-.5)*42]});
  }
 }
 function stem(a,b,r,delay){const d=sub(b,a),u=norm(cross(d,[0,0,1])),v=norm(cross(d,u));surface((t,s)=>a.map((x,k)=>x+d[k]*t+r*(u[k]*Math.cos(s*6.283185)+v[k]*Math.sin(s*6.283185))),36,8,green,delay,-.3);}
 function leaf(a,b,w,twist,delay){const d=sub(b,a),side=norm(cross(d,[Math.sin(twist),.1,Math.cos(twist)]));surface((t,s)=>a.map((x,k)=>x+d[k]*t+side[k]*(s*2-1)*w*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85)*(1+.045*Math.cos(t*62))+(k===1?Math.sin(t*Math.PI)*(1-Math.abs(s*2-1))*4:0)),19,12,green,delay,-.25);stem(a,b,.38,delay+.15);}
 function rose(c,size,axis,phase,delay,palette,form=0){
  const n=norm(axis),u=norm(cross([0,1,.1],n)),v=cross(n,u);
  const rings=form===1?[[4,.015,.25,.18,.65],[6,.10,.52,.13,.51],[8,.25,.79,.06,.38],[10,.40,1,0,.22]]:form===2?[[3,.01,.22,.35,.87],[4,.05,.45,.24,.73],[5,.14,.72,.10,.55]]:[[3,.015,.24,.40,.88],[5,.08,.43,.30,.74],[6,.19,.67,.20,.57],[7,.31,.87,.10,.43],[9,.45,1,.02,.29]];
  for(let r=0;r<rings.length;r++){
   const [count,inner,outer,base,lip]=rings[r];
   for(let k=0;k<count;k++){
    const theta=phase+k*6.283185/count+r*.73+(rand()-.5)*.13,variation=.88+rand()*.24;
    surface((t,s)=>{
     const q=2*s-1,span=Math.PI/count*1.84,fan=Math.sin(Math.PI*t*.65),a=theta+q*span*(.18+.82*fan)+.24*t;
     const radius=size*variation*(inner+(outer-inner)*t*(1-(form===1?.29:.17)*q*q*Math.pow(t,3))+.045*Math.sin(Math.PI*t));
     const y=size*(base*(1-t)+lip*t+.21*Math.sin(Math.PI*t)-.22*q*q*fan-.09*Math.pow(t,5)+.06*Math.cos(q*5.1+theta)*Math.pow(t,5));
     return c.map((x,i)=>x+u[i]*Math.cos(a)*radius+v[i]*Math.sin(a)*radius+n[i]*y);
    },cinematic?28:19,cinematic?22:15,palette,delay+r*.12,(t,s)=>-1.30+1.85*t-.35*Math.abs(s*2-1)+(r<2?-.25:0));
   }
  }
 }
 // The cinematic garden is a separate world, not an enlarged trophy.
 if(cinematic){
  const grove=[[-39,7,42,30,red,0],[44,1,69,29,wine,0],[-6,33,111,28,antique,0],[-49,-8,146,35,wine,1],[46,20,172,34,red,0],[3,-7,211,29,antique,0],[-44,30,247,35,red,0],[49,-2,278,32,wine,0],[4,31,322,35,red,1]];
  grove.forEach(([x,y,z,size,palette,form],i)=>{
   group=i;const c=[x,y,z],a=[x*.86,-82,z+8],m=[x*.95,y-43,z+3],side=i%2?1:-1;
   stem(a,m,1.8,.10+i*.18);stem(m,c,1.65,.2+i*.18);
   leaf(m,[x+side*26,y-19,z-10],12,i*.8,.4+i*.16);
   leaf([x,y-26,z],[x-side*23,y-9,z+12],10,i*.9,.65+i*.16);
   rose(c,size,[-x*.008,.45,-.93],i*1.31,.35+i*.49,palette,form);
  });return points;
 }
 // Rounded, layered silhouette. Tall central rose, outward-facing side blooms,
 // smaller wine rosettes and antique carmine flowers at irregular heights.
 const flowers=[[0,151,-3,23,red,0],[-32,139,8,23,wine,0],[34,137,8,24,red,0],[-19,119,35,22,red,0],[22,115,36,19,wine,1],[-33,126,-27,20,red,1],[32,131,-28,19,antique,0],[0,109,-40,18,wine,0],[-48,117,5,13,antique,1],[50,112,-4,13,red,1],[0,105,49,12,antique,1]];
 flowers.forEach(([x,y,z,size,palette,form],i)=>{
  group=i;const a=[(i-5)*.8,9,-1],m=[x*.43,76,z*.43],c=[x,y,z];stem(a,m,1.15,.25);stem(m,c,1.15,.55);
  for(let k=0;k<2;k++){const t=.58+k*.21,p=a.map((q,j)=>q+(c[j]-q)*t),sign=(i+k)%2?1:-1;leaf(p,[p[0]+sign*(15+k*6),p[1]+12,p[2]+(i%3-1)*20],8+k*2,sign*.8,.7+k*.27);}
  rose(c,size,[x*.019,.80,z*.025+.18],i*1.17,i===0?.15:1.1+i*.16,palette,form);
 });
 group=-1;
 // Dense foliage behind the flower heads, with smaller buds around the rim.
 for(let i=0;i<18;i++){const a=i*2.39996,r=38+i%3*7,b=[Math.cos(a)*r,91+i%4*8,Math.sin(a)*r],start=[Math.cos(a)*3,25,Math.sin(a)*3];stem(start,b,.7,.8);
  leaf(b,[b[0]*1.30,b[1]+12,b[2]*1.30],8,a,1.3);leaf(b,[b[0]*.90+Math.sin(a)*15,b[1]+20,b[2]*.90-Math.cos(a)*15],6,a+.8,1.5);
  if(i%3===0){const c=[b[0]*1.10,b[1]+20,b[2]*1.10];stem(b,c,.65,1.4);rose(c,8+i%4,[Math.cos(a)*.6,.8,Math.sin(a)*.6],a,2+i*.08,i%2?wine:red,2);}
 }
 // Layered folded wrapping, tapered at the handle and gathered under the blossoms.
 for(let k=0;k<7;k++){const phase=k*6.283185/7;surface((t,s)=>{const q=s*2-1,a=phase+q*.63,r=5+44*Math.pow(t,1.35)*(1-.14*q*q);return [Math.cos(a)*r,17+82*t+10*Math.sin(phase*3)*t*t-8*q*q*t,Math.sin(a)*r*.84]},34,18,wrapColors,3.2,k%2?-.3:.2);}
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
// True perspective along a winding path through a single continuous 3D garden.
function paintGarden(ctx,w,h,t){
 clearRaster(ctx,w,h);
 const u=clamp01(t/13.3),zCam=-54+u*283,xCam=17*Math.sin(u*6.8)-9*Math.sin(u*13),yCam=8+13*Math.sin(u*4.1);
 const yaw=.17*Math.cos(u*7.5),pitch=.04+.10*Math.sin(u*8),cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch),focal=h*.56;
 const motion=finale.reduced?.55:1;
 for(const d of finale.garden){
  const f=ease((t-d.delay)/1.45);if(f<=.015)continue;
  const x=d.p[0]-xCam+d.drift[0]*(1-f)*.38,y=d.p[1]-yCam+d.drift[1]*(1-f)*.38,z=d.p[2]-zCam+d.drift[2]*(1-f)*.38;
  const xx=x*cy-z*sy*motion,zz=x*sy*motion+z*cy,Yy=y*cp-zz*sp*motion,dist=zz*cp+y*sp*motion;
  if(dist<28||dist>430)continue;
  const X=Math.round(w*.5+xx*focal/dist),Y=Math.round(h*.48-Yy*focal/dist);
  const alpha=f*(.38+.62*ease((310-dist)/245))*ease((dist-28)/37);
  if(alpha<.03)continue;
  const light=.24+.65*Math.abs(d.n[0]*-.42+d.n[1]*.63-d.n[2]*.66),size=Math.max(2,Math.min(6,Math.round(2.6*focal/dist)));
  paintPoint(d,w,h,X,Y,-dist,size,light,alpha,true);
 }
 ctx.putImageData(raster,0,0);
}
function paintTrophy(ctx,w,h,t){
 clearRaster(ctx,w,h);
 const angle=.34+t*(finale.reduced?.12:.26),tilt=.48,ct=Math.cos(tilt),st=Math.sin(tilt),ca=Math.cos(angle),sa=Math.sin(angle),scale=h/272*1.00;
 for(const d of finale.points){const a=d.p[0],b=d.p[1]-86,c=d.p[2],x=a*ca+c*sa,z=-a*sa+c*ca;
  const zz=z*ct+b*st,py=b*ct-z*st,fac=1+zz*.0018;
  const X=Math.round(w/2+x*scale*fac),Y=Math.round(h*.46-py*scale*fac);
  const nx=d.n[0]*ca+d.n[2]*sa,nz=-d.n[0]*sa+d.n[2]*ca;
  const light=.19+.72*Math.abs(nx*-.43+d.n[1]*.57+nz*.69);
  paintPoint(d,w,h,X,Y,zz,1,light,1,false);
 }
 // A subtle stipple, not a harsh screen-wide grid. Preserve the petal shading.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(depth[i]===-Infinity)continue;
  const j=i*4,dim=((x+2*y)%5===0)?.57:1;pixels[j]*=dim;pixels[j+1]*=dim;pixels[j+2]*=dim;}
 for(let k=0;k<32;k++){const x=Math.floor(((k*137.27+Math.sin(t*.3+k)*7)%w+w)%w),y=Math.floor(((k*81.41-t*(.8+k%3)*h/272)%h+h)%h),i=y*w+x;if(depth[i]!==-Infinity)continue;const j=i*4,f=.6+.4*Math.sin(k*2+t*.7);pixels[j]=Math.round(51*f);pixels[j+1]=Math.round(37*f);pixels[j+2]=Math.round(40*f);}
 ctx.putImageData(raster,0,0);
 // A native-pixel reward heading and restrained ornaments, independent of the cinematic.
 const label=language==='pt'?'PRESENTE DESBLOQUEADO':'GIFT UNLOCKED';
 inkCentered(ctx,label,192,15,1,'#c9aa89');
 paperRect(ctx,112,27,160,1,'#62414a');paperRect(ctx,190,26,4,3,'#ad7d72');
 paperRect(ctx,112,28,1,4,'#9c756a');paperRect(ctx,271,28,1,4,'#9c756a');
}
function beginEnding(){
 if(finale.active)return;finale.active=true;finale.time=0;finale.complete=false;finale.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;finale.points=bouquetPoints();finale.garden=bouquetPoints(true);keys.clear();clearHeld();P.moving=false;
 const canvas=el('ending-canvas');canvas.style.opacity='0';const g=canvas.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);
 document.querySelector('.cartridge').classList.add('ending','menu');el('ending').hidden=false;el('ending-copy').hidden=true;cv.blur();
}
let keepsakeCanvas;
function drawEnding(dt){
 finale.time+=dt;const t=finale.time,canvas=el('ending-canvas'),g=canvas.getContext('2d');
 // Preserve the approved fade and black hold. Separate the two screens with black.
 canvas.style.opacity=String(ease(t/1.2));
 if(t<2.1){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(t<16.2){paintGarden(g,canvas.width,canvas.height,t-2.1);const fade=ease((t-15.2)/1);if(fade>0){g.fillStyle='rgba(0,0,0,'+fade+')';g.fillRect(0,0,canvas.width,canvas.height);}return;}
 if(t<17.2){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=384;keepsakeCanvas.height=272;}
 paintTrophy(keepsakeCanvas.getContext('2d'),384,272,t-17.2);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-17.2)/.9);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=18.1&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
