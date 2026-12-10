'use strict';
// Original point-sculpted botanical model. All geometry lives in three dimensions.
const finale={active:false,time:0,reduced:false,complete:false,points:[],garden:[]};
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const red=[[22,3,8],[42,5,13],[67,8,19],[94,12,24],[123,18,31],[151,25,39],[181,38,49]];
const wine=[[20,3,10],[35,5,16],[55,8,23],[80,12,30],[108,18,39],[138,24,46],[164,34,55]];
const antique=red; // No beige, pink or skin-coloured blooms.
// Cinematic-only botanical colours, separate from the approved reward.
const cinemaRed=[[18,4,9],[36,7,15],[59,12,23],[87,19,32],[114,28,42],[139,40,52],[164,55,66]];
const cinemaWine=[[16,4,11],[31,8,19],[50,13,29],[72,20,38],[96,29,50],[120,41,63],[145,55,75]];
const woody=[[16,12,9],[29,22,15],[43,33,22],[61,46,30],[81,60,39],[101,77,50]];
const cinemaLeaf=[[9,17,13],[16,27,20],[27,40,29],[39,54,36],[53,69,46],[70,86,59]];
const green=[[8,16,13],[13,27,20],[22,39,29],[31,51,36],[41,64,43],[55,78,52]];
const wrapColors=[[19,15,21],[29,23,32],[42,32,42],[59,43,52],[80,57,64],[105,76,79]];
const ribbon=[[33,10,21],[58,17,31],[89,24,43],[128,37,54],[157,55,69]];
function bouquetPoints(cinematic=false){
 let seed=345917;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),points=[];let group=-1;
 function surface(fn,nu,nv,palette,delay,shade=0){
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=clamp01((i+(i>0&&i<nu?(rand()-.5)*.90:0))/nu),v=clamp01((j+(j>0&&j<nv?(rand()-.5)*.90:0))/nv),p=fn(u,v),n=norm(cross(sub(fn(u+.002,v),p),sub(fn(u,v+.002),p)));
   points.push({p,n,palette,group,shade:(typeof shade==='function'?shade(u,v):shade)+(rand()-.5)*.46,delay:delay+u*.48+rand()*.35,drift:[(rand()-.5)*42,(rand()-.5)*36,(rand()-.5)*42]});
  }
 }
 function stem(a,b,r,delay,palette=cinematic?woody:green){const d=sub(b,a),u=norm(cross(d,[0,0,1])),v=norm(cross(d,u));surface((t,s)=>a.map((x,k)=>x+d[k]*t+r*(u[k]*Math.cos(s*6.283185)+v[k]*Math.sin(s*6.283185))),36,8,palette,delay,-.3);}
 function leaf(a,b,w,twist,delay){const d=sub(b,a),side=norm(cross(d,[Math.sin(twist),.1,Math.cos(twist)]));surface((t,s)=>a.map((x,k)=>x+d[k]*t+side[k]*(s*2-1)*w*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85)*(1+.045*Math.cos(t*62))+(k===1?Math.sin(t*Math.PI)*(1-Math.abs(s*2-1))*4:0)),cinematic?35:19,cinematic?23:12,cinematic?cinemaLeaf:green,delay,cinematic?(t,s)=>-.58+.62*(1-Math.abs(2*s-1))-.25*Math.cos(t*28+Math.abs(2*s-1)*4):-.25);stem(a,b,.38,delay+.15,cinematic?cinemaLeaf:green);}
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
    },cinematic?34:23,cinematic?26:18,palette,delay+r*.16,(t,s)=>-1.55+2.05*t-.45*Math.abs(s*2-1)+(r<2?-.35:0));
   }
  }
 }
 // Independent cinematic sculpture: three blossoms growing from one branching cluster.
 if(cinematic){
  const grove=[[-52,7,112,33,cinemaWine],[-8,30,68,38,cinemaRed],[47,3,118,34,cinemaRed]];
  const branch=[-3,-120,100];
  function curve(a,b,bend,t){return a.map((v,i)=>v+(b[i]-v)*t+bend[i]*Math.sin(Math.PI*t));}
  grove.forEach(([x,y,z,size,palette],i)=>{
   group=i;const c=[x,y,z],bend=[i===0?-13:i===2?15:5,-4,i===1?9:-8],side=i===0?-1:1;
   // Continuous curved stems share a root, with staggered leaves and fine branches.
   for(let j=0;j<12;j++)stem(curve(branch,c,bend,j/12),curve(branch,c,bend,(j+1)/12),1.6-j*.045,.12+j*.025);
   for(let j=0;j<5;j++){
    const t=.39+j*.105,p=curve(branch,c,bend,t),sgn=j%2?-side:side;
    leaf(p,[p[0]+sgn*(21+j*2),p[1]+13+j*1.8,p[2]+(j%2?17:-16)],9+j*.75,i*.65+j*.38,.25+j*.12);
   }
   // Three-dimensional sepals wrap the base instead of a bare stalk meeting a disk.
   const n=norm([-x*.003,.43,-.91]),u=norm(cross([0,1,.1],n)),v=cross(n,u);
   for(let j=0;j<5;j++){const a=j*6.283185/5+i;const end=c.map((p,k)=>p+(u[k]*Math.cos(a)+v[k]*Math.sin(a))*size*.25+n[k]*size*.10);leaf(c.map((p,k)=>p-n[k]*7),end,5,a,.35);}
   // Broad individual petals with curled tips; each point has a closed-bud position
   // and an open position. Unfolding moves the geometry, not just its opacity.
   const rings=[[4,.025,.30,.44,.91],[5,.07,.48,.32,.78],[6,.13,.67,.20,.63],[7,.21,.83,.10,.48],[8,.32,.98,.02,.33]];
   rings.forEach(([count,root,extent,base,lip],r)=>{
    for(let j=0;j<count;j++){
     const a=j*6.283185/count+r*.59+i*.93+(rand()-.5)*.14,variation=.90+rand()*.20;
     const radial=u.map((p,k)=>p*Math.cos(a)+v[k]*Math.sin(a)),sideways=u.map((p,k)=>-p*Math.sin(a)+v[k]*Math.cos(a));
     const from=points.length;
     surface((t,s)=>{
      const q=s*2-1,fan=Math.pow(Math.max(0,Math.sin(Math.PI*t*.86)),.76),length=size*(root+(extent-root)*t)*variation;
      const breadth=size*(extent-root)*(.70+.08*Math.sin(a*3))*fan*q;
      const height=size*(base*(1-t)+lip*t+.22*Math.sin(Math.PI*t)-.16*q*q*fan-.13*Math.pow(t,6)+.035*Math.sin(q*5+a)*t*t);
      return c.map((p,k)=>p+radial[k]*(length-.09*size*q*q*t*t)+sideways[k]*breadth+n[k]*height);
     },40,32,palette,.10+i*.12,(t,s)=>-1.05+1.45*t-.22*Math.abs(s*2-1)+(r===0?-.30:0));
     for(let k=from;k<points.length;k++){
      const d=points[k],q=sub(d.p,c),ax=q.reduce((sum,p,j)=>sum+p*n[j],0),rv=q.map((p,j)=>p-ax*n[j]);
      const radius=Math.hypot(...rv),closedHeight=size*.18+radius*.85+ax*.30;
      d.closed=c.map((p,j)=>p+rv[j]*.27+n[j]*closedHeight);
      d.bloom=.52+i*.25+(4-r)*.14+j*.012;
     }
    }
   });
  });
  return points;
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
// One continuous arc: low opening, rising macro view, lateral parallax, and pullback.
// [time, camera x,y,z, look-at x,y,z, focal scale]. Never enter the flower cluster.
const gardenShots=[[0,-112,8,-111,-27,16,91,.95],[1.4,-91,24,-79,-37,20,93,1.03],[3.2,-50,44,-42,-19,28,69,1.10],[5.1,9,68,-29,-6,28,73,1.06],[6.9,83,39,-9,38,19,104,1.12],[8.5,126,3,31,45,8,116,1.02],[10.3,88,25,-113,7,16,91,.92]];
function gardenView(t){
 let i=0;while(i<gardenShots.length-2&&t>gardenShots[i+1][0])i++;
 const a=gardenShots[i],b=gardenShots[i+1],u=clamp01((t-a[0])/(b[0]-a[0]));
 // Catmull-Rom interpolation gives continuous velocity, with a restrained ease at endpoints.
 const p=gardenShots[Math.max(0,i-1)],q=gardenShots[Math.min(gardenShots.length-1,i+2)];
 return a.slice(1).map((v,j)=>{j++;return .5*((2*v)+(-p[j]+b[j])*u+(2*p[j]-5*v+4*b[j]-q[j])*u*u+(-p[j]+3*v-3*b[j]+q[j])*u*u*u);});
}
function paintGarden(ctx,w,h,t){
 clearRaster(ctx,w,h);
 const v=gardenView(t),cam=v.slice(0,3),look=v.slice(3,6),forward=norm(sub(look,cam)),right=norm(cross([0,1,0],forward)),up=cross(forward,right),focal=h*v[6];
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const project=p=>{const q=sub(p,cam),dist=dot(q,forward);return [Math.round(w*.5+dot(q,right)*focal/dist),Math.round(h*.49-dot(q,up)*focal/dist),dist];};
 // Slowly moving pollen and dust in world space, behind and in front of the roses.
 for(let k=0;k<460;k++){
  const x=((k*73.137)%330)-165+Math.sin(k*3.7+t*.35)*5,y=((k*43.71)%190)-83+t*.8,z=-24+(k*19.91)%235;
  const [X,Y,d]=project([x,y,z]);if(d<50||d>430||X<2||X>=w-2||Y<2||Y>=h-2)continue;
  const f=(.4+.6*Math.sin(k*1.8+t*.8)**2)*ease((t-.15)/2),size=d<130?2:1;
  const tone={palette:[[33,18,24],[64,37,39],[91,57,51]],shade:0};paintPoint(tone,w,h,X,Y,-d,size,.5,f,false);
 }
 for(let i=0;i<finale.garden.length;i++){
  const d=finale.garden[i];
  // Preserve petal surfaces; sparse digital texture is added after projection.
  const f=ease((t-d.delay)/.65);if(f<=.015)continue;
  const opening=d.closed?ease((t-d.bloom)/2.05):1;
  const p=d.p.map((x,i)=>(d.closed?d.closed[i]+(x-d.closed[i])*opening:x)+d.drift[i]*(1-f)*.08),[X,Y,dist]=project(p);
  if(dist<55||dist>460)continue;
  const alpha=f*(.50+.50*ease((390-dist)/270));
  const light=.16+.79*Math.abs(d.n[0]*-.48+d.n[1]*.67-d.n[2]*.56);
  const size=d.closed?Math.max(2,Math.min(3,Math.round(.90*focal/dist))):Math.max(1,Math.min(3,Math.round(1.5*focal/dist)));
  paintPoint(d,w,h,X,Y,-dist,size,light,alpha,true);
 }
 // Screen-space microtexture: restrained broken pixel rows and luminous grain,
 // only on the geometry; empty black background and parallax dust remain clean.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(depth[i]===-Infinity)continue;const j=i*4;
  const grain=((x*13+y*29)^(x*y))&31;const dim=grain===0?.45:grain<4?.76:y%4===3?.88:1;
  pixels[j]*=dim;pixels[j+1]*=dim;pixels[j+2]*=dim;
 }
 ctx.putImageData(raster,0,0);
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
 // A native-pixel reward heading and restrained ornaments, independent of the cinematic.
 const label=language==='pt'?'PRESENTE DESBLOQUEADO':'GIFT UNLOCKED';
 inkCentered(ctx,label,192,15,1,'#c9aa89');
 paperRect(ctx,112,27,160,1,'#62414a');paperRect(ctx,190,26,4,3,'#ad7d72');
 paperRect(ctx,112,28,1,4,'#9c756a');paperRect(ctx,271,28,1,4,'#9c756a');
 // Small symmetrical inventory-style flourishes; no new pedestal or overlay.
 for(const side of [-1,1]){const x=192+side*104,y=120;paperRect(ctx,x,y-29,1,11,'#51313c');paperRect(ctx,x,y+18,1,11,'#51313c');paperRect(ctx,x-3,y-1,7,1,'#6c4347');paperRect(ctx,x,y-4,1,9,'#94705a');paperRect(ctx,x-1,y-1,3,3,'#a97d64');for(let k=0;k<5;k++){paperRect(ctx,x+side*(3+k),y-29-k,1,1,'#75454b');paperRect(ctx,x+side*(3+k),y+29+k,1,1,'#75454b');}}
 
}
function beginEnding(){
 if(finale.active)return;finale.active=true;finale.time=0;finale.complete=false;finale.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;finale.points=bouquetPoints();finale.garden=bouquetPoints(true);keys.clear();clearHeld();P.moving=false;
 const canvas=el('ending-canvas');canvas.style.opacity='0';const g=canvas.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);
 document.querySelector('.cartridge').classList.add('ending','menu');el('ending').hidden=false;el('ending-copy').hidden=true;cv.blur();
}
let keepsakeCanvas,cinemaCanvas;
function drawEnding(dt){
 finale.time+=dt;const t=finale.time,canvas=el('ending-canvas'),g=canvas.getContext('2d');
 // Preserve the approved fade and black hold. Separate the two screens with black.
 canvas.style.opacity=String(ease(t/1.2));
 if(t<2.1){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(t<13.4){if(!cinemaCanvas){cinemaCanvas=document.createElement('canvas');cinemaCanvas.width=576;cinemaCanvas.height=408;}paintGarden(cinemaCanvas.getContext('2d'),576,408,t-2.1);g.imageSmoothingEnabled=false;g.drawImage(cinemaCanvas,0,0,canvas.width,canvas.height);const fade=ease((t-12.4)/1);if(fade>0){g.fillStyle='rgba(0,0,0,'+fade+')';g.fillRect(0,0,canvas.width,canvas.height);}return;}
 if(t<14.4){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=384;keepsakeCanvas.height=272;}
 paintTrophy(keepsakeCanvas.getContext('2d'),384,272,t-14.4);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-14.4)/.9);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=15.3&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
