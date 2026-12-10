'use strict';
// Original point-sculpted botanical model. All geometry lives in three dimensions.
const finale={active:false,time:0,reduced:false,complete:false,points:[]};
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const red=[[48,9,25],[77,13,33],[111,20,42],[148,30,54],[181,43,66],[209,68,81],[228,105,108]];
const green=[[16,31,28],[23,48,38],[34,67,48],[47,85,55],[70,108,65],[100,132,83]];
const wrapColors=[[23,18,24],[38,27,36],[52,35,44],[70,44,53],[91,58,66],[116,76,83]];
const ribbon=[[51,16,30],[83,25,43],[125,38,55],[165,58,72],[194,91,96]];
function bouquetPoints(){
 let seed=345917;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),points=[];
 function surface(fn,nu,nv,palette,delay,shade=0){
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=i/nu,v=j/nv,p=fn(u,v),n=norm(cross(sub(fn(u+.002,v),p),sub(fn(u,v+.002),p)));
   points.push({p,n,palette,shade:shade+(rand()-.5)*.8,delay:delay+u*.48+rand()*.35,drift:[(rand()-.5)*42,(rand()-.5)*36,(rand()-.5)*42]});
  }
 }
 function stem(a,b,r,delay){const d=sub(b,a),u=norm(cross(d,[0,0,1])),v=norm(cross(d,u));surface((t,s)=>a.map((x,k)=>x+d[k]*t+r*(u[k]*Math.cos(s*6.283185)+v[k]*Math.sin(s*6.283185))),36,8,green,delay,-.3);}
 function leaf(a,b,w,twist,delay){const d=sub(b,a),side=norm(cross(d,[Math.sin(twist),.1,Math.cos(twist)]));surface((t,s)=>a.map((x,k)=>x+d[k]*t+side[k]*(s*2-1)*w*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85)*(1+.045*Math.cos(t*62))+(k===1?Math.sin(t*Math.PI)*(1-Math.abs(s*2-1))*4:0)),19,12,green,delay,-.25);stem(a,b,.38,delay+.15);}
 function rose(c,size,axis,phase,delay){
  const n=norm(axis),u=norm(cross([0,1,.1],n)),v=cross(n,u);
  const rings=[[3,.015,.24,.53,.90],[5,.08,.43,.43,.76],[7,.19,.67,.31,.58],[8,.31,.87,.18,.41],[10,.45,1,.04,.24]];
  for(let r=0;r<rings.length;r++){
   const [count,inner,outer,base,lip]=rings[r];
   for(let k=0;k<count;k++){
    const theta=phase+k*6.283185/count+r*.73,variation=.92+rand()*.16;
    surface((t,s)=>{
     const q=2*s-1,span=Math.PI/count*1.62,fan=Math.sin(Math.PI*t*.57),a=theta+q*span*(.12+.88*fan)+.18*t;
     const radius=size*variation*(inner+(outer-inner)*t*(1-.17*q*q*Math.pow(t,3))+.045*Math.sin(Math.PI*t));
     const y=size*(base*(1-t)+lip*t+.13*Math.sin(Math.PI*t)-.12*q*q*fan+.042*Math.cos(q*5.1+theta)*Math.pow(t,5));
     return c.map((x,i)=>x+u[i]*Math.cos(a)*radius+v[i]*Math.sin(a)*radius+n[i]*y);
    },17,13,red,delay+r*.17,r===0?-.65:r===1?-.3:.05);
   }
  }
 }
 const flowers=[[0,155,-4,24],[-33,142,6,22],[34,140,4,23],[-21,119,30,22],[23,116,31,20],[-24,132,-28,19],[24,130,-28,20],[0,108,-37,17]];
 flowers.forEach(([x,y,z,size],i)=>{
  const a=[(i-3.5)*.9,9,-1],m=[x*.39,70,z*.39],c=[x,y,z];stem(a,m,1.3,.25);stem(m,c,1.4,.55);
  for(let k=0;k<3;k++){const t=.39+k*.20,p=a.map((q,j)=>q+(c[j]-q)*t),sign=(i+k)%2?1:-1;leaf(p,[p[0]+sign*(18+k*3),p[1]+14,p[2]+(i%3-1)*17],7+k*.65,sign*.8,.7+k*.27);}
  rose(c,size,[x*.020,.72,z*.025+.18],i*1.17,1.3+i*.28);
 });
 // Small buds and leafy sprays soften the silhouette; the bouquet is tied, not a rigid cone.
 for(let i=0;i<12;i++){const a=i*2.39996,r=36+i%3*6,b=[Math.cos(a)*r,88+i%4*9,Math.sin(a)*r],start=[Math.cos(a)*3,27,Math.sin(a)*3];stem(start,b,.75,.8);leaf(b,[b[0]*1.27,b[1]+13,b[2]*1.27],5,a,1.3);}
 surface((t,s)=>{const a=s*6.283185,r=(4+30*Math.pow(t,1.38))*(1+.12*Math.sin(a*7+t*4));return [Math.cos(a)*r,19+59*t+7*Math.sin(a*5)*t*t,Math.sin(a)*r*.84]},36,100,wrapColors,3.2,-.2);
 surface((t,s)=>{const a=s*6.283185;return [Math.cos(a)*7,22+t*7,Math.sin(a)*6]},8,36,ribbon,3.9);
 for(const side of [-1,1]){
  surface((t,s)=>[side*(2+17*Math.sin(t*Math.PI)),26+8*Math.sin(t*6.283185)+3*(s-.5),7+5*Math.sin(t*Math.PI)+s*2],26,7,ribbon,4);
  surface((t,s)=>[side*(3+t*9)+4*(s-.5),25-t*19,7+Math.sin(t*3)*3],22,7,ribbon,4.1);
 }
 return points;
}
let raster,depth,pixels,cacheW=0,cacheH=0;
function paintBouquet(ctx,w,h,t,token){
 if(cacheW!==w||cacheH!==h){raster=ctx.createImageData(w,h);depth=new Float32Array(w*h);pixels=raster.data;cacheW=w;cacheH=h;}
 depth.fill(-Infinity);pixels.fill(0);for(let i=3;i<pixels.length;i+=4)pixels[i]=255;
 const progress=ease((t-1)/6),angle=token?.48+(t-12.4)*(finale.reduced?.20:.52):.48+t*(finale.reduced?.09:.32);
 const tilt=.50,ct=Math.cos(tilt),st=Math.sin(tilt),ca=Math.cos(angle),sa=Math.sin(angle);
 // Cinematic camera begins close to the flowers and gradually reveals the whole bouquet.
 const zoom=token?1:(1+(.48*(1-ease((t-3)/5))));
 const scale=h/272*(token?1.16:1.25)*zoom,centerY=h*(token?.43:.51),pivot=token?86:86+30*(1-progress);
 const splat=token?1:Math.max(1,Math.round(h/272));
 for(const d of finale.points){const f=token?1:ease((t-d.delay)/1.7);if(f<=0)continue;
  const a=d.p[0]+d.drift[0]*(1-f),b=d.p[1]-pivot+d.drift[1]*(1-f),c=d.p[2]+d.drift[2]*(1-f),x=a*ca+c*sa,z=-a*sa+c*ca;
  const zz=z*ct+b*st,py=b*ct-z*st,fac=1+zz*.0015;
  const X=Math.round(w/2+x*scale*fac),Y=Math.round(centerY-py*scale*fac);
  if(X<1||Y<1||X>=w-splat||Y>=h-splat)continue;
  const nx=d.n[0]*ca+d.n[2]*sa,nz=-d.n[0]*sa+d.n[2]*ca;
  const light=.26+.70*Math.abs(nx*-.43+d.n[1]*.57+nz*.69);
  const ix=Math.max(0,Math.min(d.palette.length-1,Math.round(light*(d.palette.length-1)+d.shade-.45))),rgb=d.palette[ix];
  for(let dy=0;dy<splat;dy++)for(let dx=0;dx<splat;dx++){const i=(Y+dy)*w+X+dx;if(zz<=depth[i])continue;depth[i]=zz;const j=i*4;pixels[j]=rgb[0]*f;pixels[j+1]=rgb[1]*f;pixels[j+2]=rgb[2]*f;}
 }
 ctx.putImageData(raster,0,0);
}
function beginEnding(){
 if(finale.active)return;finale.active=true;finale.time=0;finale.complete=false;finale.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;finale.points=bouquetPoints();keys.clear();clearHeld();P.moving=false;
 const canvas=el('ending-canvas');canvas.style.opacity='0';const g=canvas.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);
 document.querySelector('.cartridge').classList.add('ending','menu');el('ending').hidden=false;el('ending-copy').hidden=true;cv.blur();
}
let keepsakeCanvas;
function drawEnding(dt){
 finale.time+=dt;const t=finale.time,canvas=el('ending-canvas'),g=canvas.getContext('2d');
 // Reduced motion slows the camera; it never skips the black screen or reveal.
 canvas.style.opacity=String(ease(t/1.2));
 if(t<2.1){g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);return;}
 if(t<12.4){paintBouquet(g,canvas.width,canvas.height,t-2.1,false);if(t>11.5){g.fillStyle='rgba(0,0,0,'+ease((t-11.5)/.9)+')';g.fillRect(0,0,canvas.width,canvas.height);}return;}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=384;keepsakeCanvas.height=272;}
 paintBouquet(keepsakeCanvas.getContext('2d'),384,272,t,true);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-12.4)/.8);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=13.2&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
