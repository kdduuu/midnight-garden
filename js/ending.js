'use strict';
// One original 3D bouquet, drawn as luminous points and then as a native-pixel keepsake.
const finale={active:false,time:0,reduced:false,complete:false,faces:[],points:[]};
const flowerPalette=['#30101c','#4e1425','#751b31','#9a293e','#bc394b','#d65460','#ed8581'];
const leafPalette=['#182923','#253c32','#365345','#53715a','#789071'];
const paperPalette=['#211b24','#322632','#45303d','#644351','#936570'];
const ribbonPalette=['#49232e','#74313f','#a44c56','#d17a79'];
const clamp01=x=>Math.max(0,Math.min(1,x));
const ease=x=>{x=clamp01(x);return x*x*(3-2*x);};
const cross3=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit3=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l);};
function bloomMesh(){
 let seed=719;const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const faces=[],points=[];
 function face(v,pal,offset,delay){
  const a=v[0],b=v[1],c=v[2],normal=unit3(cross3(b.map((q,i)=>q-a[i]),c.map((q,i)=>q-a[i])));
  const center=[0,1,2].map(i=>v.reduce((s,q)=>s+q[i],0)/v.length);
  const f={v,pal,offset,normal,center,delay:delay+rnd()*.3};faces.push(f);
  // Two interior samples on each facet, not a flat sprite or a billboard.
  for(let n=0;n<2;n++){const t=.16+rnd()*.68,u=.16+rnd()*.68;
   const p=v.length===4?a.map((q,i)=>(1-t)*((1-u)*q+u*b[i])+t*((1-u)*v[3][i]+u*c[i])):center;
   points.push({p,f,delay:f.delay+rnd()*.45,phase:rnd()*6.283,spread:8+rnd()*18});}
 }
 function tube(a,b,r,pal,delay){const n=unit3(b.map((v,i)=>v-a[i])),u=unit3(cross3(n,[0,0,1])),v=cross3(n,u);for(let k=0;k<8;k++){const ring=(p,t)=>p.map((q,i)=>q+r*(u[i]*Math.cos(t)+v[i]*Math.sin(t)));const t=k*Math.PI/4,s=t+Math.PI/4;face([ring(a,t),ring(a,s),ring(b,s),ring(b,t)],pal,0,delay);}}
 function leaf(a,b,width,twist,delay){const d=b.map((v,i)=>v-a[i]),side=unit3(cross3(d,[Math.sin(twist),0,Math.cos(twist)]));const p=(t,s)=>a.map((q,i)=>q+d[i]*t+side[i]*s*width*Math.sin(Math.PI*t)+(i===1?Math.sin(Math.PI*t)*(1-Math.abs(s))*3:0));for(let j=0;j<5;j++)for(let s of [-1,0])face([p(j/5,s),p(j/5,s+1),p((j+1)/5,s+1),p((j+1)/5,s)],leafPalette,s===0?0:-1,delay+j*.055);tube(a,b,.45,leafPalette,delay);}
 function rose(c,size,n,delay,phase){
  n=unit3(n);const u=unit3(cross3([0,1,0],n)),v=cross3(n,u);
  const rings=[[3,.015,.21,.49],[5,.07,.38,.37],[6,.16,.59,.26],[8,.29,.81,.14],[9,.43,1,.02]];
  rings.forEach(([count,inner,outer,lift],ri)=>{for(let k=0;k<count;k++){
   const a=phase+k*2*Math.PI/count+ri*.61,variation=.93+rnd()*.13;
   function petal(t,s){const angle=a+s*(Math.PI/count)*1.35*(.16+.84*Math.sin(t*Math.PI*.5))+t*.25;const radius=size*variation*(inner+(outer-inner)*Math.pow(t,.9));const y=size*(.06+lift*Math.sin(t*Math.PI*.72)+.15*t-.17*t*t*Math.pow(Math.abs(s),2)+.055*Math.sin(s*3.14+t*3));return c.map((q,i)=>q+u[i]*Math.cos(angle)*radius+v[i]*Math.sin(angle)*radius+n[i]*y);}
   for(let j=0;j<5;j++)for(let m=0;m<6;m++){const t=j/5,t2=(j+1)/5,s=m/3-1,s2=(m+1)/3-1;face([petal(t,s),petal(t,s2),petal(t2,s2),petal(t2,s)],flowerPalette,ri===0?0:ri===1?-1:0,delay+ri*.25+j*.075);}
  }});
 }
 const blooms=[[-3,161,0,23],[-39,142,12,22],[37,143,10,21],[-23,119,28,21],[22,118,29,22],[-24,134,-27,19],[23,136,-26,20]];
 blooms.forEach(([x,y,z,s],i)=>{
  const c=[x,y,z],a=[(i-3)*1.3,11,-2],mid=[x*.46,72,z*.42];tube(a,mid,1.7,leafPalette,.3);tube(mid,c,1.65,leafPalette,.6);
  for(let k=0;k<3;k++){const t=.40+k*.21,p=a.map((q,j)=>q+(c[j]-q)*t),sign=(i+k)%2?1:-1;leaf(p,[p[0]+sign*(19+k*4),p[1]+16,p[2]+(i%3-1)*13],8,sign*.9,.8+k*.3);}
  rose(c,s,[x*.018,.94,z*.027+.22],1.35+i*.22,i*.84);
 });
 // Broad folded charcoal wrapping; an antique wine edge and tied ribbon.
 const rim=[[-50,98,-18],[-42,112,10],[-29,94,38],[6,86,43],[35,98,34],[49,111,4],[36,105,-27],[0,116,-37]];
 rim.forEach((p,i)=>{const q=rim[(i+1)%rim.length],a=[-5,21,-2],b=[6,21,1],m=p.map((v,j)=>(v+q[j])/2);m[1]-=8;face([a,b,m,p],paperPalette,-1+i%2,3.8);face([b,q,m],paperPalette,0,4);face([p,m,m.map((v,j)=>v+(j===1?-2:0)),p.map((v,j)=>v+(j===1?-2:0))],ribbonPalette,-1,4.2);});
 for(let k=0;k<12;k++){const a=k*Math.PI/6,b=a+Math.PI/6,p=(t,y)=>[8*Math.cos(t),y,6*Math.sin(t)];face([p(a,23),p(b,23),p(b,30),p(a,30)],ribbonPalette,0,4.4);}
 for(const sign of [-1,1]){const a=[0,27,8],b=[sign*17,36,9],c=[sign*23,30,9],d=[sign*17,23,9];face([a,b,c,d],ribbonPalette,0,4.5);face([a,[sign*10,12,6],[sign*16,5,6],[sign*7,23,8]],ribbonPalette,-1,4.5);}
 return {faces,points};
}
function flowerProjection(angle,scale,cx,cy){const c=Math.cos(angle),s=Math.sin(angle),tilt=.34,ct=Math.cos(tilt),st=Math.sin(tilt);return p=>{const x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c,y=p[1]-87;return [cx+x*scale,cy-(y*ct-z*st)*scale,z*ct+y*st];};}
function petalColor(f,angle){const n=f.normal,c=Math.cos(angle),s=Math.sin(angle),x=n[0]*c+n[2]*s,z=-n[0]*s+n[2]*c;const light=.25+.75*Math.abs(x*-.35+n[1]*.68+z*.64);return f.pal[Math.max(0,Math.min(f.pal.length-1,Math.round(light*(f.pal.length-1))+f.offset-1))];}
function paintFlowers(g,w,h,t,token){
 g.fillStyle='#000';g.fillRect(0,0,w,h);const angle=finale.reduced?.22:token?.22+(t-12)*.22:.2+t*.39;
 const zoom=token?1:1+.25*(1-ease((t-2)/5));const scale=(token?.94:1.16)*h/272*zoom;
 const project=flowerProjection(angle,scale,w/2,h*(token?.43:.50));
 const meshAlpha=token?1:ease((t-5.8)/2.1);
 if(meshAlpha>0){const ordered=finale.faces.map(f=>({f,z:project(f.center)[2]})).sort((a,b)=>a.z-b.z);g.globalAlpha=meshAlpha;
  for(const {f} of ordered){const p=f.v.map(project);g.fillStyle=petalColor(f,angle);g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);g.closePath();g.fill();}g.globalAlpha=1;}
 if(!token&&meshAlpha<1){const dots=[];for(const d of finale.points){const f=ease((t-d.delay)/1.3);if(f<=0)continue;const p=d.p.map((v,i)=>v+(1-f)*d.spread*Math.sin(d.phase+i*2.1));const q=project(p);dots.push({q,d,f});}dots.sort((a,b)=>a.q[2]-b.q[2]);const size=Math.max(1,Math.round(h/272));for(const {q,d,f} of dots){g.globalAlpha=f*(1-meshAlpha);g.fillStyle=petalColor(d.f,angle);g.fillRect(Math.round(q[0]),Math.round(q[1]),size,size);}g.globalAlpha=1;}
}
function beginEnding(){if(finale.active)return;finale.active=true;finale.time=0;finale.complete=false;finale.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;Object.assign(finale,bloomMesh());keys.clear();clearHeld();P.moving=false;document.querySelector('.cartridge').classList.add('ending','menu');el('ending').hidden=false;el('ending-copy').hidden=true;cv.blur();}
let keepsakeCanvas;
function drawEnding(dt){finale.time+=dt;const t=finale.reduced?12:finale.time,canvas=el('ending-canvas'),g=canvas.getContext('2d');canvas.style.opacity=String(ease(t/.9));
 if(t<10.4){paintFlowers(g,canvas.width,canvas.height,Math.max(0,t-.65),false);if(t>9.5){g.fillStyle=`rgba(0,0,0,${ease((t-9.5)/.9)})`;g.fillRect(0,0,canvas.width,canvas.height);}return;}
 if(!keepsakeCanvas){keepsakeCanvas=document.createElement('canvas');keepsakeCanvas.width=192;keepsakeCanvas.height=136;}
 paintFlowers(keepsakeCanvas.getContext('2d'),192,136,t,true);g.imageSmoothingEnabled=false;g.fillStyle='#000';g.fillRect(0,0,canvas.width,canvas.height);g.globalAlpha=ease((t-10.4)/.8);g.drawImage(keepsakeCanvas,0,0,canvas.width,canvas.height);g.globalAlpha=1;
 if(t>=11.2&&!finale.complete){finale.complete=true;el('ending-copy').hidden=false;el('ending-replay').focus({preventScroll:true});}
}
