'use strict';
// Original point-sculpted botanical model. All geometry lives in three dimensions.
const finale={active:false,time:0,reduced:false,complete:false,points:[]};
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const norm=a=>{const l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const sub=(a,b)=>a.map((x,i)=>x-b[i]);
const red=[[37,9,20],[57,14,29],[83,21,37],[115,28,46],[148,42,58],[173,61,72],[192,83,86]];
const wine=[[29,9,22],[49,14,32],[73,22,43],[98,33,53],[124,46,66],[151,64,83],[174,89,99]];
const antique=[[38,17,25],[62,28,36],[88,43,48],[116,60,60],[145,79,76],[170,101,92],[187,124,110]];
const green=[[12,23,21],[22,38,32],[31,52,41],[44,68,49],[59,81,60],[82,102,75]];
const wrapColors=[[19,15,21],[29,23,32],[42,32,42],[59,43,52],[80,57,64],[105,76,79]];
const ribbon=[[51,16,30],[83,25,43],[125,38,55],[165,58,72],[194,91,96]];
function bouquetPoints(){
 let seed=345917;const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296),points=[];let group=-1;
 function surface(fn,nu,nv,palette,delay,shade=0){
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){
   const u=i/nu,v=j/nv,p=fn(u,v),n=norm(cross(sub(fn(u+.002,v),p),sub(fn(u,v+.002),p)));
   points.push({p,n,palette,group,shade:shade+(rand()-.5)*.8,delay:delay+u*.48+rand()*.35,drift:[(rand()-.5)*42,(rand()-.5)*36,(rand()-.5)*42]});
  }
 }
 function stem(a,b,r,delay){const d=sub(b,a),u=norm(cross(d,[0,0,1])),v=norm(cross(d,u));surface((t,s)=>a.map((x,k)=>x+d[k]*t+r*(u[k]*Math.cos(s*6.283185)+v[k]*Math.sin(s*6.283185))),36,8,green,delay,-.3);}
 function leaf(a,b,w,twist,delay){const d=sub(b,a),side=norm(cross(d,[Math.sin(twist),.1,Math.cos(twist)]));surface((t,s)=>a.map((x,k)=>x+d[k]*t+side[k]*(s*2-1)*w*Math.pow(Math.max(0,Math.sin(t*Math.PI)),.85)*(1+.045*Math.cos(t*62))+(k===1?Math.sin(t*Math.PI)*(1-Math.abs(s*2-1))*4:0)),19,12,green,delay,-.25);stem(a,b,.38,delay+.15);}
 function rose(c,size,axis,phase,delay,palette,form=0){
  const n=norm(axis),u=norm(cross([0,1,.1],n)),v=cross(n,u);
  const rings=form===1?[[5,.01,.25,.15,.58],[8,.10,.50,.12,.47],[11,.24,.76,.07,.34],[13,.40,1,0,.19]]:form===2?[[3,.01,.22,.35,.87],[4,.05,.45,.24,.73],[5,.14,.72,.10,.55]]:[[3,.015,.24,.53,.90],[5,.08,.43,.43,.76],[7,.19,.67,.31,.58],[8,.31,.87,.18,.41],[10,.45,1,.04,.24]];
  for(let r=0;r<rings.length;r++){
   const [count,inner,outer,base,lip]=rings[r];
   for(let k=0;k<count;k++){
    const theta=phase+k*6.283185/count+r*.73,variation=.92+rand()*.16;
    surface((t,s)=>{
     const q=2*s-1,span=Math.PI/count*1.62,fan=Math.sin(Math.PI*t*.57),a=theta+q*span*(.12+.88*fan)+.18*t;
     const radius=size*variation*(inner+(outer-inner)*t*(1-(form===1?.29:.17)*q*q*Math.pow(t,3))+.045*Math.sin(Math.PI*t));
     const y=size*(base*(1-t)+lip*t+.13*Math.sin(Math.PI*t)-.12*q*q*fan+.042*Math.cos(q*5.1+theta)*Math.pow(t,5));
     return c.map((x,i)=>x+u[i]*Math.cos(a)*radius+v[i]*Math.sin(a)*radius+n[i]*y);
    },15,12,palette,delay+r*.17,r===0?-.65:r===1?-.3:.05);
   }
  }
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
function paintBouquet(ctx,w,h,t,token){
 if(cacheW!==w||cacheH!==h){raster=ctx.createImageData(w,h);depth=new Float32Array(w*h);pixels=raster.data;cacheW=w;cacheH=h;}
 depth.fill(-Infinity);pixels.fill(0);for(let i=3;i<pixels.length;i+=4)pixels[i]=255;
 // Continuous camera path: explore individual blooms at macro scale, then withdraw.
 const shots=[[0,0,163,-3,.18,.82,3.45],[2.7,0,163,-3,.48,.88,3.10],[5,-32,148,10,.87,.76,2.9],[7.4,22,127,35,1.45,.65,2.7],[10.1,0,105,0,1.95,.55,1.6],[12.6,0,86,0,2.22,.47,1.22]];
 let view=shots[0];
 for(let i=1;i<shots.length;i++){const a=shots[i-1],b=shots[i];if(t<=b[0]){const f=ease((t-a[0])/(b[0]-a[0]));view=a.map((v,j)=>v+(b[j]-v)*f);break;}view=b;}
 const angle=token?2.22+(t-15.4)*(finale.reduced?.12:.31):view[4]*(finale.reduced?.65:1);
 const tilt=token?.47:view[5],ct=Math.cos(tilt),st=Math.sin(tilt),ca=Math.cos(angle),sa=Math.sin(angle);
 const scale=h/272*(token?1.16:view[6]),centerY=h*(token?.42:.50),pivot=token?86:view[2],targetX=token?0:view[1],targetZ=token?0:view[3];
 const splat=token?1:Math.max(1,Math.round(h/190));
 const reveal=token?1:ease((t-8.0)/3.2),first=1-ease((t-2.8)/1.5),second=ease((t-2.8)/1.5)*(1-ease((t-5.6)/1.5)),third=ease((t-5.6)/1.5);
 for(const d of finale.points){const visibility=Math.max(reveal,d.group===0?first:d.group===1?second:d.group===4?third:0);const growth=token?1:ease((t-d.delay)/1.15),f=growth*visibility;if(f<=.025)continue;
  const a=d.p[0]-targetX+d.drift[0]*(1-growth),b=d.p[1]-pivot+d.drift[1]*(1-growth),c=d.p[2]-targetZ+d.drift[2]*(1-growth),x=a*ca+c*sa,z=-a*sa+c*ca;
  const zz=z*ct+b*st,py=b*ct-z*st,fac=1+zz*.0015;
  const X=Math.round(w/2+x*scale*fac),Y=Math.round(centerY-py*scale*fac);
  if(X<1||Y<1||X>=w-splat||Y>=h-splat)continue;
  const nx=d.n[0]*ca+d.n[2]*sa,nz=-d.n[0]*sa+d.n[2]*ca;
  const light=.23+.73*Math.abs(nx*-.43+d.n[1]*.57+nz*.69);
  const ix=Math.max(0,Math.min(d.palette.length-1,Math.round(light*(d.palette.length-1)+d.shade-.45))),rgb=d.palette[ix];
  for(let dy=0;dy<splat;dy++)for(let dx=0;dx<splat;dx++){const i=(Y+dy)*w+X+dx;if(zz<=depth[i])continue;depth[i]=zz;const j=i*4;pixels[j]=rgb[0]*f;pixels[j+1]=rgb[1]*f;pixels[j+2]=rgb[2]*f;}
 }
 // A fine, fixed pixel lattice evokes the reference's terminal-like texture.
 // The geometry still rotates behind this lattice, not as a flat image.
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(pixels[i]+pixels[i+1]+pixels[i+2]===0)continue;
  const cell=token?2:4,dim=(y%cell===cell-1)?0.40:(x%cell===cell-1?.68:1);pixels[i]*=dim;pixels[i+1]*=dim;pixels[i+2]*=dim;}
 // Sparse, low-contrast motes framing the bouquet, never covering the flower surfaces.
 for(let k=0;k<42;k++){const x=Math.floor(((k*137.27+Math.sin(t*.3+k)*7)%w+w)%w),y=Math.floor(((k*81.41-t*(.8+k%3)*h/272)%h+h)%h),i=y*w+x;if(depth[i]!==-Infinity)continue;const j=i*4,f=.6+.4*Math.sin(k*2+t*.7);pixels[j]=Math.round(47*f);pixels[j+1]=Math.round(29*f);pixels[j+2]=Math.round(37*f);}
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
 if(t<15.4){paintBouquet(g,canvas.width,canvas.height,t-2.1,false);if(t>14.7){g.fillStyle='rgba(0,0,0,'+ease((t-14.7)/.7)+')';g.fillRect(0,0,canvas.width,canvas.height);}return;}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=384;keepsakeCanvas.height=272;}
 paintBouquet(keepsakeCanvas.getContext('2d'),384,272,t,true);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-15.4)/.8);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=16.2&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
