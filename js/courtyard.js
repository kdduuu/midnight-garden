// Approved garden geometry, with original indexed scene assets and crimson floral sprites.
function buildCourtyard(){
  const g=bg, ink='#101321', stone=['#29283a','#403b4e','#625769','#918078','#c0a28b'];
  const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
  function poly(g,pts,c){let lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){let [a,b]=pts[i],[d,e]=pts[j];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){let a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)rect(g,a,y,b-a+1,1,c);}}}
  // Two native-resolution art assets replace the previously procedural skyline.
  // Consume the original skyline's 385 random draws so the approved garden arrangement stays stable.
  for(let i=0;i<385;i++)rand();
  paintEstateHorizon(g);block(0,0,W,85);
  // Broken paving and irregular paths, with a circular fountain court.
  // Meadow in contiguous dark planes, using the approved entrance palette instead of a tiled checkerboard.
  R(0,85,W,H-85,'#20383a');
  poly(g,[[0,85],[384,85],[384,104],[337,99],[293,113],[250,105],[200,119],[146,103],[102,115],[48,104],[0,119]],'#142a2e');
  poly(g,[[0,213],[33,226],[58,252],[108,264],[162,272],[0,272]],'#142a2e');
  poly(g,[[384,190],[352,201],[340,235],[288,258],[243,272],[384,272]],'#142a2e');
  // Keep the exact historic random consumption before road drawing, so its masonry stays identical.
  for(let y=85;y<H;y+=5)for(let x=0;x<W;x+=5){const n=rand(),m=rand();if(m<.43){R(x+1,y+2,1+Math.floor(n*3),1,n<.18?'#3a514a':'#2c4943');if(n>.89)R(x+2,y+1,1,1,'#536b53');}}

  function road(points,width){
    const minX=Math.max(0,Math.floor(Math.min(...points.map(p=>p[0]))-width/2-3));
    const maxX=Math.min(W-1,Math.ceil(Math.max(...points.map(p=>p[0]))+width/2+3));
    const minY=Math.max(85,Math.floor(Math.min(...points.map(p=>p[1]))-width/2-3));
    const maxY=Math.min(H-1,Math.ceil(Math.max(...points.map(p=>p[1]))+width/2+3));
    for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++){
      let d=Infinity;
      for(let j=1;j<points.length;j++){const [ax,ay]=points[j-1],[bx,by]=points[j],dx=bx-ax,dy=by-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy)));d=Math.min(d,Math.hypot(x-ax-t*dx,y-ay-t*dy));}
      if(d<=width/2+2.5)R(x,y,1,1,d<=width/2?'#403c4b':d<=width/2+1?'#716473':'#0c1922');
    }
  }
  road([[166,84],[166,111],[184,140],[190,189],[192,272]],34);
  road([[53,118],[89,118],[126,137],[184,145],[246,128],[311,128],[344,157]],28);
  road([[65,247],[91,223],[131,211],[192,205],[252,223],[322,212],[344,157]],32);
  ellipse(g,184,164,55,43,'#131c28');ellipse(g,184,162,53,40,'#746675');ellipse(g,184,162,50,38,'#484451');
  const ground=g.getImageData(0,0,W,H).data;
  // Staggered masonry, clipped to the approved paths. Preserve the original random draws.
  for(let y=86;y<H;y+=7)for(let x=4;x<W-3;x+=12){const red=ground[(y*W+x)*4];if(red===64||red===72){const n=rand(),row=Math.floor((y-86)/7),offset=row%2?5:0;const stonePixel=(xx,yy)=>xx>=0&&xx<W&&yy>=85&&yy<H&&[64,72].includes(ground[(yy*W+xx)*4]);const xx=x+offset;for(let i=0;i<11;i++){if(stonePixel(xx+i,y))R(xx+i,y,1,1,'#34313f');if(i<5+Math.floor(n*4)&&stonePixel(xx+i,y+1))R(xx+i,y+1,1,1,'#514c5b');}for(let j=1;j<6;j++)if(stonePixel(xx,y+j))R(xx,y+j,1,1,'#34313f');if(n>.55&&stonePixel(xx+4,y+4)&&stonePixel(xx+5,y+4))R(xx+4,y+4,2,1,'#5b5361');}}
  for(let k=0;k<12;k++){let a=k*Math.PI/6,x=Math.round(184+43*Math.cos(a)),y=Math.round(162+32*Math.sin(a));poly(g,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],'#b29a80');R(x,y,1,1,'#e0c5a4');}
  // Keep the established bed centers, but break the oval silhouettes into planted foliage masses.
  // The existing paths and fountain court remain the geometry and gameplay anchors.
  const meadowPalette=['#142a2e','#20383a','#2c4943','#3c5a4b','#536b53'];
  const roadMask=g.getImageData(0,0,W,H).data;
  const grass=(x,y)=>x>=0&&x<W&&y>=85&&y<H&&[20,32,44,58,83].includes(roadMask[(y*W+x)*4]);
  function thicket(x,y,rx,ry){
    const pts=[[-1,.05],[-.89,-.35],[-.65,-.7],[-.36,-.65],[-.12,-.94],[.20,-.86],[.42,-.62],[.65,-.76],[.83,-.42],[1,-.06],[.89,.4],[.66,.58],[.39,.87],[.05,.80],[-.28,.97],[-.56,.65],[-.83,.51]].map(([u,v])=>[x+u*rx,y+v*ry]);
    const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;const t=tmp.getContext('2d');poly(t,pts,meadowPalette[0]);
    for(let v=-ry+3;v<ry-2;v+=5)for(let u=-rx+3;u<rx-2;u+=6){const a=u+Math.floor(rand()*5)-2,b=v+Math.floor(rand()*3)-1;if((a/rx)**2+(b/ry)**2>.83)continue;stamp(t,'foliage',x+a-3,y+b-3,(u+v)%2===0);}
    // A varied rose rhythm: red, blush, buds and a few ivory flowers, without glitter or noise.
    for(let i=0;i<Math.ceil(rx*.43);i++){const theta=i*2.399+x*.04,r=.34+.44*(i%3)/2,u=Math.round(x+Math.cos(theta)*rx*r),v=Math.round(y+Math.sin(theta)*ry*r);rect(t,u,v+2,1,3,meadowPalette[2]);if(i%4===3){rect(t,u,v,2,2,'#b34b60');rect(t,u,v,1,1,'#e6a39a');}else stamp(t,'crimson'+i%4,u-3,v-4);}
    const d=t.getImageData(0,0,W,H);for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)if(!grass(xx,yy))d.data[(yy*W+xx)*4+3]=0;t.putImageData(d,0,0);g.drawImage(tmp,0,0);
  }
  // Low connecting foliage at the feet of the existing beds, clipped to meadow, never the paths.
  // Broad clusters make a planted border rather than isolated ovals; keep the large blossoms as focal points.
  const savedSeed=seed;
  for(const [x,y,rx,ry] of [[19,178,15,12],[45,200,14,13],[18,218,13,9],[82,177,12,8],[125,185,13,9],[251,176,13,9],[295,187,13,9],[344,215,12,10],[364,226,13,9],[112,103,13,7],[274,101,14,8],[112,260,12,7],[285,260,14,7]]){
    const t=document.createElement('canvas');t.width=W;t.height=H;const c=t.getContext('2d');
    poly(c,[[x-rx,y],[x-rx+3,y-ry+3],[x-3,y-ry],[x+5,y-ry+2],[x+rx,y-2],[x+rx-3,y+ry-3],[x+2,y+ry],[x-rx+4,y+ry-2]],meadowPalette[0]);
    for(let i=0;i<7;i++){const u=Math.round(x+(rand()-.5)*rx*1.5),v=Math.round(y+(rand()-.5)*ry*1.2);stamp(c,'foliage',u-3,v-3,i%2===0);}
    const img=c.getImageData(0,0,W,H);for(let yy=0;yy<H;yy++)for(let xx=0;xx<W;xx++)if(!grass(xx,yy))img.data[(yy*W+xx)*4+3]=0;c.putImageData(img,0,0);g.drawImage(t,0,0);
  }
  seed=savedSeed;
  for(const [x,y,rx,ry] of [[104,171,29,20],[272,179,32,23],[95,96,23,9],[288,101,25,12],[126,251,19,10],[267,252,23,13],[32,195,20,29],[350,234,19,18],[16,106,12,8],[220,98,13,8],[14,231,11,8],[366,177,12,8]])thicket(x,y,rx,ry);
  for(const [x,y] of [[82,162],[260,168],[117,248]])stamp(g,'lily',x,y);
  for(const [x,y] of [[15,219],[53,176],[99,190],[289,205],[352,249]])stamp(g,'fern',x,y,x%2===0);
  function cypress(x,y,h){block(x-5,y-5,10,7);object(y,g=>{ellipse(g,x+3,y,10,4,'#10202a');rect(g,x-2,y-h+9,4,h-8,'#44313b');poly(g,[[x,y-h],[x-8,y-h/2],[x-9,y-7],[x,y-2],[x+9,y-7],[x+8,y-h/2]],'#10252c');poly(g,[[x-1,y-h+4],[x-6,y-h/2],[x-6,y-9],[x,y-5],[x+3,y-12],[x+2,y-h/2]],'#345445');for(let k=8;k<h-7;k+=5)rect(g,x-3,y-h+k,3,2,'#557052');});}
  for(let [x,y,h] of [[10,133,43],[69,106,32],[125,108,31],[218,110,39],[327,112,38],[375,149,42],[15,261,39],[369,266,45]])cypress(x,y,h);
  function autumn(x,y){block(x-6,y-5,12,8);object(y,g=>paintRosewood(g,x<200?'treeWest':'treeEast',x-37,y-73));}
  autumn(40,173);autumn(343,195);
  // Same native-grid winged statue as the entrance and cemetery.
  function statue(x,y){
    block(x-9,y-7,18,10);
    object(y,g=>{
      const pal={17:'#142a2e',31:'#3b3545',32:'#4e4757',33:'#655d69',34:'#857b82',35:'#a19a94',36:'#c7b4a0',55:'#a28e84'};
      const a={rect:(x,y,w,h,c)=>rect(g,x,y,w,h,pal[c]),poly:(pts,c)=>poly(g,pts,pal[c]),line:(x,y,u,v,c)=>line(g,x,y,u,v,pal[c]),ell:(x,y,rx,ry,c)=>ellipse(g,x,y,rx,ry,pal[c])};
      // Scope aliases so the adapter above continues to use the global drawing primitives.
      {
 const {rect,poly,line}=a;a.ell(x,y,13,4,17);rect(x-11,y-5,22,5,31);rect(x-10,y-7,20,2,35);rect(x-7,y-17,14,10,33);rect(x-5,y-16,2,8,35);rect(x+5,y-16,1,8,32);rect(x-8,y-18,16,2,35);
 // Small winged stone figure: distinct wings, head, robe and light-facing folds.
 poly([[x-2,y-20],[x-9,y-22],[x-13,y-29],[x-12,y-36],[x-7,y-32],[x-2,y-26]],34);
 poly([[x+2,y-20],[x+9,y-23],[x+13,y-30],[x+11,y-35],[x+6,y-31],[x+2,y-26]],33);
 line(x-11,y-34,x-5,y-24,35);line(x+11,y-32,x+6,y-24,34);
 poly([[x-4,y-18],[x-4,y-25],[x-2,y-31],[x+3,y-31],[x+5,y-24],[x+6,y-18]],35);poly([[x+1,y-29],[x+4,y-24],[x+5,y-18],[x+1,y-18]],34);line(x-2,y-27,x-3,y-20,36);a.ell(x,y-34,3,4,36);rect(x-2,y-37,3,1,55);line(x-3,y-27,x+3,y-25,36);
      }
    });
  }
  statue(78,204);statue(307,113);
  block(164,154,40,20);object(177,g=>{ellipse(g,184,174,29,13,'#151d2b');ellipse(g,184,169,28,12,'#625769');for(let x=162;x<=206;x+=7){rect(g,x,169,2,5,'#383849');rect(g,x+2,169,1,4,'#91808a');}ellipse(g,184,166,28,11,'#b1a2a0');ellipse(g,184,165,24,8,'#23384b');ellipse(g,184,165,21,6,'#3e6371');rect(g,180,139,8,24,'#625769');rect(g,181,139,2,24,'#b1a2a0');rect(g,185,140,2,23,'#383849');ellipse(g,184,161,6,2,'#91808a');ellipse(g,184,151,5,2,'#91808a');ellipse(g,184,139,12,4,stone[3]);ellipse(g,184,137,10,3,stone[4]);ellipse(g,184,137,7,2,'#4d7480');rect(g,183,130,3,8,stone[4]);let q=Math.floor(anim*12)%14;for(let j=0;j<6;j++){let d=(q+j*3)%18;rect(g,184+(j%2?1:-1)*(5+Math.floor(d/3)),141+d,1,2,'#bad5c5');}rect(g,169+q,165,5,1,'#a4b9b1');
    // Broken rings and drifting glints within the existing basin.
    for(const [u,v,w] of [[168,163,4],[192,164,5],[176,168,7],[194,168,4]]){const d=Math.floor(anim*3+u)%3;rect(g,u+d-1,v,w,1,'#6c9297');if(d===1)rect(g,u+1,v,w-2,1,'#b0c7bb');}rect(g,180,136,3,1,'#9ab7b4');},true);
  function lamp(x,y){
    lamps.push([x,y-24]);block(x-3,y-3,6,6);
    object(y,g=>{const t=y-26,R=(u,v,w,h,c)=>rect(g,x+u,t+v,w,h,c);ellipse(g,x,y,6,3,'#142a2e');
      R(-5,26,11,2,'#242c3b');R(-4,24,9,3,'#211d2c');R(-3,22,7,2,'#655d69');R(-2,18,5,4,'#211d2c');R(-1,10,3,9,'#211d2c');R(0,11,1,8,'#655d69');R(-2,9,5,2,'#857b82');
      poly(g,[[x-5,t-1],[x+5,t-1],[x+4,t+7],[x+2,t+9],[x-2,t+9],[x-4,t+7]],'#211d2c');R(-3,0,7,7,'#d9a46e');R(-2,1,4,6,'#f7d591');R(0,0,1,7,'#623b37');R(-5,-2,11,2,'#655d69');
      poly(g,[[x-6,t-2],[x-4,t-4],[x,t-8],[x+4,t-4],[x+6,t-2]],'#211d2c');line(g,x-5,t-3,x,t-8,'#857b82');R(0,-10,1,2,'#a19a94');R(0,-11,1,1,'#d9a46e');
    });
  }
  for(let p of [[145,105],[205,112],[116,203],[253,206],[154,243],[232,242],[329,153]]){
    lamp(...p);const [x,y]=p;
    // Warm native-pixel reflected light, restricted to grass and broken into broad clusters.
    // Paving, fountain and their existing masonry remain untouched.
    const left=x-23,top=y-17,ww=47,hh=33,img=g.getImageData(left,top,ww,hh);
    for(let v=0;v<hh;v++)for(let u=0;u<ww;u++){
      if(!grass(left+u,top+v))continue;
      const i=(v*ww+u)*4,red=img.data[i],green=img.data[i+1];
      if(red>90||green<red)continue;
      const d=Math.hypot((u-23)/23,(v-14)/15),strength=Math.max(0,1-d+.04*Math.sin(u*.7+v*.8));
      const pattern=((Math.imul((left+u)>>1,374761393)^Math.imul((top+v)>>1,668265263))>>>0)%101/101;
      if(pattern>strength*.70)continue;
      const warm=strength>.52?1:.52;
      img.data[i]=Math.min(255,red+Math.round(23*warm));
      img.data[i+1]=Math.min(255,green+Math.round(15*warm));
      img.data[i+2]=Math.min(255,img.data[i+2]+Math.round(3*warm));
    }g.putImageData(img,left,top);

  }
}
// Native-pixel finishing touches on indexed art, preserving every silhouette.
function drawTitle(g){paintEstateTitle(g);const img=g.getImageData(0,0,384,272),d=img.data,base=d.slice();
 const match=(i,r,b,c)=>base[i]===r&&base[i+1]===b&&base[i+2]===c;
 for(let y=102;y<246;y++)for(let x=0;x<384;x++){const i=(y*384+x)*4;
  // Sparse contours in nearer hills, leaving distant planes subdued.
  if(match(i,60,77,87)||match(i,48,61,75)){const ridge=Math.floor(Math.sin(x*.058)*3+Math.sin(x*.025)*7),pattern=(y+ridge)%23;const k=pattern===0&&((x+Math.floor(y/23)*9)%37)<15?5:0;d[i]+=k;d[i+1]+=k+Math.floor(k/2);d[i+2]+=k;}
  if(y>153&&match(i,99,119,121)&&((x*7+y*13)%53)<4){d[i]+=5;d[i+1]+=5;d[i+2]+=3;}
 }g.putImageData(img,0,0);
}
function paintRefinedCastleGates(g){paintCastleGates(g);const img=g.getImageData(0,0,384,272),d=img.data;
 for(let y=150;y<237;y++)for(let x=165;x<220;x++){const i=(y*384+x)*4;if(!((d[i]===78&&d[i+1]===71)||(d[i]===59&&d[i+1]===53)||(d[i]===101&&d[i+1]===93)))continue;const distance=Math.min(Math.hypot((x-128)/70,(y-200)/28),Math.hypot((x-256)/70,(y-200)/28));const n=Math.floor(Math.max(0,1-distance)*9);d[i]+=n*4;d[i+1]+=n*2;d[i+2]+=n;}
 g.putImageData(img,0,0);
}
