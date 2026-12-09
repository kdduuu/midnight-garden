// Native-grid estate art. Deliberate silhouettes, limited palette, hand-shaped foliage clusters.
function makeEstate(){
const colors=['#00000000','#151827','#1c2334','#273247','#35445a','#47576a','#68717b','#8e91a0','#b6b6b0','#e4d9b4','#f6e8bf','#242c3b','#303d4b','#3c4d57','#465c62','#637779','#80918b','#142a2e','#20383a','#2c4943','#3c5a4b','#536b53','#70835a','#352536','#512b42','#70364b','#934052','#b24d60','#d76a74','#f3989c','#211d2c','#3b3545','#4e4757','#655d69','#857b82','#a19a94','#c7b4a0','#d9a46e','#f7d591','#623b37','#8f5d4c','#ba8065','#292e46','#484867','#666280','#a0828e','#233147','#3d3e52','#55566b','#744d6a','#8c657d','#292b36','#383b48','#514b56','#6c6369','#a28e84','#ddd1ad','#733047','#9d4155','#c25b68','#d78583','#202b40','#303b52','#404b62','#576075','#733044','#984056','#ba5464','#da7b80','#415d4d','#58725a','#80936e','#a47d71','#d2b18e','#30283c','#50465a','#736572','#a08b89','#c7a699','#151f2e','#283e3e','#3a514a','#6b3a4d','#4c273d','#c04c62','#ad8a80','#82677b','#e4be92'];
let seed=1;const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);const ir=(a,b)=>a+Math.floor(rnd()*(b-a+1));
function art(w,h,base=0){let p=new Uint8Array(w*h);p.fill(base);const dot=(x,y,c)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&x<w&&y>=0&&y<h)p[y*w+x]=c;};const rect=(x,y,a,b,c)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)dot(x+i,y+j,c);};function poly(v,c){const lo=Math.max(0,Math.floor(Math.min(...v.map(q=>q[1])))),hi=Math.min(h-1,Math.ceil(Math.max(...v.map(q=>q[1]))));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0,j=v.length-1;i<v.length;j=i++){let [a,b]=v[i],[d,e]=v[j];if((b>y)!=(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2)rect(Math.ceil(xs[i]),y,Math.floor(xs[i+1])-Math.ceil(xs[i])+1,1,c);}}function line(x,y,a,b,c,t=1){x=Math.round(x);y=Math.round(y);a=Math.round(a);b=Math.round(b);let dx=Math.abs(a-x),dy=-Math.abs(b-y),sx=x<a?1:-1,sy=y<b?1:-1,e=dx+dy;while(true){rect(x,y,t,t,c);if(x===a&&y===b)break;let z=2*e;if(z>=dy){e+=dy;x+=sx}if(z<=dx){e+=dx;y+=sy}}}function ell(x,y,rx,ry,c){for(let j=-ry;j<=ry;j++){let a=Math.floor(rx*Math.sqrt(1-(j/ry)**2));rect(x-a,y+j,a*2+1,1,c)}}function sprite(x,y,rows,pal){rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(v!=='.')dot(x+i,y+j,pal[+v])}));}return {w,h,p,dot,rect,poly,line,ell,sprite};}
// Brushwork based on shaped pixel clusters, with distinct highlights and shadow masses.
const leaf=['...111....','..122211..','.12233221.','1223332211','123322221.','.2222211..','..1111....'];
const leaf2=['..11....','.12211..','1233221.','12322221','.222211.','..111...'];
function bush(a,x,y,rx,ry,pal,n=25){const {ell,sprite}=a;ell(x,y,rx,ry,pal[0]);const rows=['..111...','.12221..','1223321.','12322221','.222211.','..111...'];for(let v=-ry+3;v<=ry-2;v+=5)for(let u=-rx+3;u<=rx-2;u+=7){let dx=u+ir(-2,2),dy=v+ir(-1,1);if((dx/rx)**2+(dy/ry)**2>.86)continue;sprite(x+dx-3,y+dy-3,rows,[pal[0],pal[1],pal[2],pal[3]]);}}
function rose(a,x,y){a.sprite(x-3,y-3,['..11...','.1221..','123321.','1234321','.12321.','..11...','..0....'],[20,24,25,26,28]);a.dot(x+2,y+3,21);}
function shrub(a,x,y,rx,ry,flowers=4){bush(a,x,y,rx,ry,[17,19,20,21],Math.max(12,rx*2));for(let i=0;i<flowers;i++){let u=ir(-rx+3,rx-3),v=ir(-ry+2,ry-2);if((u/rx)**2+(v/ry)**2<.85)rose(a,x+u,y+v);}}
// Large, contiguous pixel clusters rather than tiny repeated leaf brush marks.
function tree(a,x,y,s=1,mode=0){
 const q=(u,v)=>[Math.round(x+u*s),Math.round(y+v*s)],shape=(pts,c)=>a.poly(pts.map(p=>q(...p)),c),br=(u,v,m,n,c,t=1)=>a.line(...q(u,v),...q(m,n),c,Math.max(1,Math.round(t*s)));
 const pal=mode?[17,18,19,20,69,70]:[23,24,65,66,67,68];
 shape([[-9,0],[-5,-7],[-4,-25],[-13,-38],[-9,-42],[-1,-30],[5,-40],[13,-45],[10,-35],[4,-20],[4,-5],[10,0],[2,-2]],30);br(-3,-3,-2,-30,39,2);br(-2,-23,-14,-40,39);br(2,-20,12,-40,39);br(1,-4,2,-18,40);
 // The canopy is a silhouette first, then large connected planes of foliage, then a few leaf groups.
 const crown=[[-34,-35],[-35,-43],[-31,-48],[-28,-49],[-28,-55],[-22,-60],[-17,-61],[-13,-67],[-6,-69],[2,-68],[7,-64],[14,-64],[20,-60],[23,-55],[29,-53],[33,-47],[32,-42],[36,-38],[35,-32],[31,-29],[27,-29],[24,-23],[16,-22],[10,-25],[6,-22],[-4,-21],[-9,-25],[-17,-24],[-23,-28],[-30,-28],[-34,-32]];
 shape(crown,pal[0]);shape([[-32,-40],[-29,-46],[-23,-48],[-24,-54],[-18,-59],[-12,-60],[-8,-65],[-1,-66],[6,-62],[15,-61],[21,-54],[28,-51],[30,-44],[27,-40],[33,-35],[27,-31],[18,-32],[14,-26],[7,-27],[1,-24],[-8,-27],[-15,-27],[-23,-32],[-28,-31]],pal[1]);
 const patches=[[-24,-50,13,9],[-13,-61,14,10],[0,-62,15,11],[13,-53,13,10],[-31,-39,14,9],[-18,-43,16,12],[-4,-51,15,12],[9,-39,16,12],[-15,-32,14,8],[1,-31,12,7],[21,-36,9,6]];
 for(const [u,v,w,h] of patches){shape([[u,v+3],[u+3,v+3],[u+3,v],[u+w-5,v],[u+w-5,v+2],[u+w-1,v+2],[u+w,v+5],[u+w-3,v+5],[u+w-3,v+h-1],[u+5,v+h-1],[u+5,v+h-3],[u,v+h-3]],pal[2]);shape([[u+2,v+3],[u+4,v+1],[u+w-5,v+1],[u+w-5,v+3],[u+w-2,v+3],[u+w-4,v+5],[u+6,v+5],[u+6,v+7],[u+2,v+6]],pal[3]);}
 for(const [u,v,w] of [[-17,-59,6],[-3,-59,5],[5,-56,4],[17,-50,4],[-23,-47,5],[-10,-40,5],[-25,-37,3],[2,-48,4],[12,-36,5],[-8,-30,4],[22,-32,3]]){shape([[u,v],[u+w,v],[u+w,v+2],[u+2,v+2],[u+2,v+3],[u,v+3]],pal[4]);if(!mode&&w>4)shape([[u+1,v],[u+3,v],[u+3,v+1],[u+1,v+1]],pal[5]);}
}
function sky(a,moonX,moonY,r,depth){const {rect,ell,poly,dot}=a;rect(0,0,a.w,a.h,2);poly([[0,depth*.65],[45,depth*.58],[100,depth*.67],[151,depth*.61],[215,depth*.70],[270,depth*.62],[330,depth*.69],[384,depth*.61],[384,a.h],[0,a.h]],61);for(let i=0;i<50;i++){let x=ir(0,a.w-1),y=ir(3,Math.floor(depth*.62));dot(x,y,i%9===0?8:6);}ell(moonX,moonY,r+3,r+3,62);ell(moonX,moonY,r+1,r+1,5);ell(moonX,moonY,r,r,9);ell(moonX-2,moonY-2,r-2,r-2,10);for(const [x,y,u,v] of [[-9,-8,7,4],[-5,-5,4,6],[10,-11,4,3],[7,4,8,5],[1,9,4,6],[-12,12,5,2]]){let k=r/25;ell(moonX+Math.round(x*k),moonY+Math.round(y*k),Math.max(1,Math.round(u*k)),Math.max(1,Math.round(v*k)),9);if(x===-9||x===7)ell(moonX+Math.round(x*k),moonY+Math.round((y-1)*k),Math.max(1,Math.round(u*k*.48)),Math.max(1,Math.round(v*k*.54)),8);}
 for(const [x,y,w] of [[12,20,57],[76,43,35],[157,17,47],[321,15,54],[308,58,67],[38,76,73],[150,83,55],[270,83,79]]){if(y>depth-2||Math.abs(x+w/2-moonX)<r+w/2&&Math.abs(y-moonY)<r+3)continue;poly([[x,y+2],[x+7,y+1],[x+16,y+1],[x+19,y-1],[x+w*.53,y-1],[x+w*.64,y+1],[x+w-7,y+1],[x+w,y+3],[x+w*.58,y+3],[x+w*.42,y+5],[x+11,y+4]],61);if(w>50)rect(x+12,y+1,Math.floor(w*.44),1,62);}
}
// Common estate grammar: steep slate roofs, projecting octagonal towers, paired lancets, warm windows, rose tracery.
function windowAt(a,x,y,w,h,lit=0){const {poly,rect,line,dot}=a;poly([[x,y+h],[x,y+4],[x+w/2,y],[x+w,y+4],[x+w,y+h]],34);poly([[x+1,y+h-1],[x+1,y+5],[x+w/2,y+2],[x+w-1,y+5],[x+w-1,y+h-1]],30);if(lit){rect(x+2,y+6,w-3,h-7,lit===1?37:49);line(x+Math.floor(w/2),y+4,x+Math.floor(w/2),y+h-1,31);rect(x+1,y+Math.floor(h*.65),w-1,1,31);}rect(x-1,y+h,w+3,1,35);}
function tower(a,x,b,w,h,roof,lit=1){const {poly,rect,line}=a;let y=b-h;rect(x,y,w,h,32);rect(x+w-4,y,4,h,31);rect(x+1,y+1,2,h-2,34);rect(x-2,y,w+4,3,33);rect(x-2,y+7,w+4,1,34);for(let i=y+13;i<b-5;i+=17)windowAt(a,x+4,i,Math.max(5,w-10),11,lit&&i%3!==0?1:0);poly([[x-4,y],[x-1,y-4],[x+w*.3,y-roof*.55],[x+w/2,y-roof],[x+w*.7,y-roof*.53],[x+w+3,y-3],[x+w+4,y]],30);poly([[x-2,y-1],[x+w/2,y-roof+2],[x+w/2-1,y-2]],42);line(x+w/2,y-roof-5,x+w/2,y-roof,36);a.dot(x+w/2,y-roof-5,37);a.dot(x+w/2,y-roof-6,36);rect(x-1,b-3,w+2,3,33);}
function wing(a,x,y,w,h,roof=17,lit=0){const {poly,rect,line}=a;rect(x,y,w,h,32);poly([[x-3,y],[x+4,y-roof],[x+w-7,y-roof],[x+w+4,y]],30);poly([[x-3,y-1],[x+4,y-roof],[x+w-7,y-roof],[x+w-3,y-roof+4],[x+7,y-roof+4],[x+2,y-1]],42);rect(x-1,y,w+2,2,34);for(let xx=x+8;xx<x+w-8;xx+=14)windowAt(a,xx,y+7,7,13,lit);for(let i=y+23;i<y+h;i+=7){rect(x,i,w,1,31);for(let xx=x+((i%2)*5);xx<x+w-2;xx+=14)rect(xx,i,1,6,31);}rect(x-2,y+h-3,w+4,3,33);}
function castle(a,x,b,s=1){ // paint at native size and scale only when needed, no resampling blur
const c=art(146,128);wing(c,6,79,50,36,14,1);wing(c,87,72,55,43,18,1);wing(c,45,55,54,60,25,1);tower(c,16,115,19,49,22);tower(c,106,115,21,64,27);tower(c,45,115,21,77,29);tower(c,78,115,20,86,30);tower(c,64,115,17,55,17);c.poly([[24,111],[24,89],[31,75],[38,89],[38,111]],31);c.line(24,89,31,75,34);c.line(31,75,38,89,34);windowAt(c,28,91,6,14,1);c.poly([[99,111],[99,87],[106,73],[113,87],[113,111]],31);c.line(99,87,106,73,34);windowAt(c,103,89,6,14,1);for(const x of [6,42,74,98,136]){c.rect(x,101,3,12,33);c.rect(x-1,99,5,2,34);}c.rect(5,113,137,4,31);c.rect(5,113,137,1,34);for(let i=4;i<142;i+=8)c.rect(i,109,4,5,32);for(let y=0;y<Math.round(c.h*s);y++)for(let u=0;u<Math.round(c.w*s);u++){let col=c.p[Math.min(c.h-1,Math.floor(y/s))*c.w+Math.min(c.w-1,Math.floor(u/s))];if(col)a.dot(x+u,b-Math.round(116*s)+y,col);}}
function ridge(a,y,amp,c){let pts=[[0,a.h],[0,y]];for(let x=0;x<=a.w;x+=8)pts.push([x,y+Math.sin(x*.043)*amp*.58+Math.sin(x*.091+2)*amp*.31+ir(-4,4)]);pts.push([a.w,y],[a.w,a.h]);a.poly(pts,c);}
// Distant silhouettes read as a single two-dimensional skyline, not miniature foreground castles.
function silhouette(a,x,b,w,h,body,roof){const R=(u,v,ww,hh,c)=>a.rect(x+u,b-v,ww,hh,c),P=(pts,c)=>a.poly(pts.map(([u,v])=>[x+u,b-v]),c);R(0,h,w,h,body);P([[-2,h],[Math.floor(w/2),h+Math.round(w*.55)],[w+2,h]],roof);R(Math.floor(w/2),h+Math.round(w*.55)+4,1,5,roof);for(let k=3;k<w-3;k+=7)R(k,h-5,2,5,roof);}
function distantEstate(a,x,b,scale=1,body=13,roof=12){for(const [u,w,h] of [[0,13,17],[14,22,13],[39,11,24],[51,23,16],[77,15,28],[93,24,12],[118,11,18]])silhouette(a,x+Math.round(u*scale),b,Math.max(4,Math.round(w*scale)),Math.max(5,Math.round(h*scale)),body,roof);}
// A continuous estate beyond the wall: three distinct plans, no miniature copy of the foreground.
function skyline(a,x,b,s,body,roof,edge,lights=false){
 const q=(u,v)=>[Math.round(x+u*s),Math.round(b+v*s)],R=(u,v,w,h,c)=>a.rect(...q(u,v),Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)),c),P=(v,c)=>a.poly(v.map(p=>q(...p)),c),L=(u,v,w,h,c)=>a.line(...q(u,v),...q(w,h),c);
 const roofline=(u,v,w,h)=>{P([[u-3,v],[u+1,v-4],[u+w*.27,v-h*.56],[u+w*.5,v-h],[u+w*.73,v-h*.55],[u+w+2,v-4],[u+w+3,v]],roof);L(u+w*.5,v-h-5,u+w*.5,v-h,edge);L(u+2,v-2,u+w*.5,v-h+2,edge);};
 const t=(u,w,h,r)=>{R(u,-h,w,h,body);R(u+w-4,-h,4,h,roof);R(u-2,-h,w+4,2,edge);roofline(u,-h,w,r);for(let v=-h+10;v<-5;v+=13){P([[u+w*.37,v+5],[u+w*.37,v],[u+w*.5,v-3],[u+w*.65,v],[u+w*.65,v+5]],roof);if(lights&&v%2===0)R(u+w*.48,v+1,1,3,37);}R(u,-h+6,1,h-6,edge);};
 R(0,-15,148,15,body);P([[0,-15],[6,-22],[30,-22],[37,-15],[57,-15],[63,-26],[89,-26],[97,-15],[119,-15],[125,-23],[145,-23],[148,-15]],roof);
 R(36,-31,70,31,body);P([[33,-31],[43,-49],[94,-49],[109,-31]],roof);L(43,-49,94,-49,edge);for(let u=44;u<100;u+=12){P([[u,-17],[u,-29],[u+3,-34],[u+6,-29],[u+6,-17]],roof);if(lights)R(u+2,-27,2,6,37);}
 t(11,13,29,17);t(31,15,38,16);t(61,14,51,25);t(87,17,41,21);t(119,15,31,19);R(0,-3,148,3,roof);
}
function fir(a,x,y,h,c,hi=c){let w=Math.max(2,Math.round(h*.24));a.poly([[x,y-h],[x-w*.7,y-h*.56],[x-w*.45,y-h*.56],[x-w,y-h*.25],[x-w*.7,y-h*.25],[x-w*1.25,y],[x+w*1.25,y],[x+w*.7,y-h*.25],[x+w,y-h*.25],[x+w*.45,y-h*.56],[x+w*.7,y-h*.56]],c);a.line(x,y-h+3,x,y-2,hi);}
function hills(a,base,amp,c,phase=0){const v=[[0,a.h]];for(let x=0;x<=a.w;x+=4)v.push([x,Math.round(base+Math.sin(x*.021+phase)*amp*.65+Math.sin(x*.061+phase)*amp*.26+Math.sin(x*.13+phase)*amp*.08)]);v.push([a.w,a.h]);a.poly(v,c);}
function farLandscape(a,kind){
 if(kind==='garden'){hills(a,48,17,62,1);hills(a,61,13,61,3);skyline(a,-17,70,.91,46,61,62);skyline(a,264,74,.83,46,61,62);skyline(a,175,74,.47,62,61,63);for(let x=0;x<384;x+=5){let y=70+Math.round(4*Math.sin(x*.051));fir(a,x,y,ir(6,17),46,46);}}
 else {hills(a,67,21,62,1.2);hills(a,82,16,61,2.8);skyline(a,8,88,.82,46,61,62);skyline(a,116,94,1.05,46,61,62);skyline(a,305,95,.74,46,61,62);for(let x=0;x<384;x+=6){let y=88+Math.round(5*Math.sin(x*.05));fir(a,x,y,ir(7,19),46,46);}}
}
function stoneArch(a,x,b,w,h,lit=false){const {poly,rect,line}=a;const pts=[[x-w/2,b],[x-w/2,b-h*.54],[x-w*.32,b-h*.79],[x,b-h],[x+w*.32,b-h*.79],[x+w/2,b-h*.54],[x+w/2,b]];poly(pts,75);for(let i=0;i<pts.length-1;i++)line(...pts[i],...pts[i+1],77,2);const inside=pts.map(([u,v])=>[x+(u-x)*.72,b+(v-b)*.85]);poly(inside,30);if(lit){poly(inside.map(([u,v])=>[x+(u-x)*.83,b+(v-b)*.85]),49);line(x,b-h*.65,x,b,31);line(x-w*.25,b-h*.35,x+w*.25,b-h*.35,31);}rect(x-w/2-2,b,w+4,2,33);}
function arcade(a,l,r,b,h){const {rect,poly,line}=a;let y=b-h;rect(l,y,r-l,h,75);rect(l,y,r-l,3,77);rect(l,y+3,r-l,2,74);rect(l,b-4,r-l,4,31);for(let x=l+11;x<r-5;x+=24){stoneArch(a,x,b-5,15,h-10,true);rect(x-12,y+5,3,h-8,74);rect(x-11,y+6,1,h-10,76);}rect(l,b-2,r-l,2,34);}
// Opening-only artwork: separate, deliberate native-pixel silhouettes.
function manor(a,x,b){
 const R=(u,v,w,h,c)=>a.rect(x+u,b+v,w,h,c),P=(pts,c)=>a.poly(pts.map(([u,v])=>[x+u,b+v]),c),L=(u,v,w,h,c,t=1)=>a.line(x+u,b+v,x+w,b+h,c,t),D=(u,v,c)=>a.dot(x+u,b+v,c);
 const lancet=(u,v,w,h,lit=false)=>{P([[u,v+h],[u,v+4],[u+w/2,v],[u+w,v+4],[u+w,v+h]],35);P([[u+1,v+h-1],[u+1,v+5],[u+w/2,v+2],[u+w-1,v+5],[u+w-1,v+h-1]],30);if(lit){R(u+2,v+6,w-3,h-7,37);L(u+w/2,v+5,u+w/2,v+h-1,31);R(u+1,v+h-4,w-1,1,31);D(u+2,v+7,38);}R(u-1,v+h,w+3,1,34);};
 const roof=(u,v,w,h)=>{P([[u-4,v],[u-2,v-3],[u+w*.2,v-h*.41],[u+w*.37,v-h*.73],[u+w*.5,v-h],[u+w*.64,v-h*.73],[u+w*.8,v-h*.41],[u+w+3,v-3],[u+w+4,v]],30);P([[u-3,v-1],[u+w*.2,v-h*.41],[u+w*.5,v-h],[u+w*.42,v-h*.52],[u+w*.23,v-1]],42);L(u-3,v,u+w+4,v,33);L(u+w*.5,v-h-5,u+w*.5,v-h,36);D(u+w*.5,v-h-6,37);};
 const turret=(u,w,h,spire,lit)=>{R(u,-h,w,h,32);R(u+w-4,-h,4,h,31);R(u+1,-h+4,1,h-6,34);R(u-2,-h,w+4,3,33);R(u-2,-h+6,w+4,1,34);for(let v=-h+12;v<-9;v+=15)lancet(u+4,v,w-9,11,lit&&v%3!==0);for(let v=-h+25;v<-4;v+=15)R(u+1,v,w-5,1,33);roof(u,-h,w,spire);};
 // Deep rear wing and slim towers: offset masses rather than a row of equal fronts.
 R(9,-42,112,42,31);P([[8,-42],[19,-62],[47,-62],[57,-42],[65,-42],[76,-66],[108,-66],[122,-42]],30);L(19,-62,47,-62,42);L(76,-66,108,-66,42);
 turret(10,17,53,18,true);turret(34,15,73,23,false);turret(79,15,75,23,true);turret(105,18,48,22,true);
 // Manor hall, distinct central high roof, moonlit gable and tall paired windows.
 R(37,-58,51,58,32);R(38,-57,2,54,34);R(83,-58,5,58,31);P([[34,-58],[45,-79],[75,-79],[91,-58]],30);P([[35,-59],[45,-79],[75,-79],[69,-75],[46,-75],[42,-59]],42);L(35,-58,90,-58,34);R(48,-81,3,6,31);R(47,-81,5,2,33);R(78,-83,3,8,31);R(77,-84,5,2,34);
 for(const u of [46,68]){P([[u,-61],[u,-67],[u+5,-73],[u+10,-67],[u+10,-61]],32);L(u,-67,u+5,-73,34);lancet(u+3,-67,5,6,true);}
 for(const u of [43,57,71]){lancet(u,-51,9,14,true);lancet(u,-30,9,13,u!==57);}
 R(40,-35,44,2,35);R(40,-33,44,1,31);for(let u=42;u<83;u+=4)R(u,-40,1,5,35);R(40,-41,44,1,34);
 for(const u of [39,54,69,84]){R(u,-31,2,24,33);R(u-1,-32,4,2,35);R(u-1,-7,4,3,34);}
 // Asymmetric nearer tower, side pavilion and little roof dormers.
 turret(23,16,44,17,true);turret(90,19,57,25,true);R(1,-23,20,23,32);P([[0,-23],[10,-40],[22,-23]],30);L(0,-23,10,-40,42);lancet(7,-20,7,13,true);
 R(110,-29,20,29,32);P([[107,-29],[120,-45],[133,-29]],30);L(107,-29,120,-45,42);lancet(116,-25,7,15,true);
 for(const [u,v] of [[19,-58],[98,-62],[111,-37]]){R(u,v,3,8,31);R(u-1,v,5,2,33);}
 // Entrance with recessed arch, buttresses and a terraced lantern-lit forecourt.
 R(51,-20,22,20,31);P([[48,-20],[62,-32],[76,-20]],33);L(48,-20,62,-32,35);L(62,-32,76,-20,35);P([[55,0],[55,-13],[62,-21],[69,-13],[69,0]],34);P([[57,0],[57,-12],[62,-18],[67,-12],[67,0]],30);R(55,-1,14,2,35);L(62,-13,62,-1,31);
 for(const u of [3,20,40,85,109,127]){R(u,-6,3,6,33);R(u-1,-7,5,1,34);}R(0,0,132,3,31);R(0,0,132,1,35);
}
function titleForest(a,cx,cy,count,spread,far=false){for(let i=0;i<count;i++){const x=cx+ir(-spread,spread),y=cy+ir(-4,5);if(x<0||x>=384||y<0||y>=272)continue;if(![12,13,18,14,17].includes(a.p[y*384+x]))continue;const h=far?ir(3,7):ir(6,13);fir(a,x,y,h,far?12:17,far?13:19);}}
function titleOak(a,x,y,scale){
 const q=(u,v)=>[Math.round(x+u*scale),Math.round(y+v*scale)],P=(v,c)=>a.poly(v.map(p=>q(...p)),c),L=(u,v,w,h,c,t=1)=>a.line(...q(u,v),...q(w,h),c,Math.max(1,Math.round(t*scale)));
 P([[-6,0],[-4,-11],[-4,-29],[-18,-45],[-15,-48],[-2,-36],[0,-48],[6,-54],[8,-52],[3,-35],[15,-46],[20,-47],[7,-29],[5,-8],[9,0],[2,-3],[-2,0]],30);L(-2,-4,-1,-31,39,2);L(-1,-29,-14,-44,39);L(2,-26,15,-43,39);L(2,-10,3,-23,40);
 // Irregular lobes are connected into a single shaded crown, with smaller leaf groups on lit edges.
 const lobes=[[-24,-50,17,14],[-12,-62,18,15],[5,-64,17,15],[20,-53,16,15],[-31,-38,15,13],[-12,-43,23,16],[9,-43,22,16],[27,-34,14,13],[-8,-29,18,12]];
 for(const [u,v,w,h] of lobes){P([[u-w,v],[u-w+2,v-h/2],[u-w/2,v-h+2],[u-3,v-h],[u+w*.3,v-h+1],[u+w*.7,v-h*.65],[u+w,v-3],[u+w-1,v+5],[u+w*.45,v+h-1],[u-1,v+h],[u-w*.6,v+h-3],[u-w,v+4]],23);}
 for(const [u,v,w,h] of lobes){P([[u-w+2,v],[u-w*.8,v-h/2],[u-w*.4,v-h+3],[u+1,v-h+2],[u+w*.5,v-h+4],[u+w*.8,v-2],[u+w*.6,v+5],[u+2,v+h*.55],[u-w*.6,v+h*.5]],24);P([[u-w*.72,v-2],[u-w*.35,v-h*.6],[u+1,v-h*.7],[u+w*.46,v-h*.42],[u+w*.52,v-1],[u+w*.18,v+3],[u-w*.4,v+2]],65);}
 // Paint smaller interlocking leaf groups inside the crown, not parallel bright bands.
 const groups=[[-32,-52,8],[-24,-61,7],[-18,-66,8],[-11,-69,6],[-5,-67,7],[3,-70,6],[12,-65,8],[20,-60,7],[25,-54,6],[-37,-44,7],[-29,-47,8],[-23,-52,7],[-17,-46,8],[-9,-57,8],[-2,-53,6],[6,-58,8],[15,-52,7],[23,-44,8],[-34,-36,6],[-27,-39,8],[-20,-33,7],[-13,-42,8],[-5,-37,7],[4,-44,8],[12,-38,7],[20,-34,7],[-10,-28,7],[-2,-30,6],[8,-26,5]];
 const shade=a.p.slice();
 for(let i=0;i<groups.length;i++){
  const [u,v,w]=groups[i],h=4+i%3;
  // The rim facing the moon receives small, stepped highlights; the lower lobes stay in shadow.
  P([[u-1,v+2],[u+1,v+2],[u+1,v],[u+3,v],[u+4,v-1],[u+w-2,v],[u+w-2,v+1],[u+w,v+2],[u+w-1,v+h-1],[u+w-4,v+h-1],[u+w-4,v+h],[u+2,v+h-1],[u,v+h-2]],i%4===0?26:66);
  P([[u+1,v+1],[u+3,v+1],[u+3,v],[u+w-3,v],[u+w-3,v+1],[u+w-4,v+2],[u+2,v+2]],i%4===0?66:67);
  if(i%3===0){const [px,py]=q(u+2,v+1);a.dot(px,py,27);}
 }
 // Keep the existing silhouette exactly: leaf highlights never leak into the sky or meadow.
 for(let k=0;k<a.p.length;k++)if(![23,24,65].includes(shade[k]))a.p[k]=shade[k];


}
function titleRoseBorder(a,cx,cy,w,h){
 const {poly,line,sprite}=a;poly([[cx-w,cy+5],[cx-w+4,cy-4],[cx-w*.6,cy-h*.55],[cx-w*.25,cy-h],[cx+w*.13,cy-h+2],[cx+w*.55,cy-h*.7],[cx+w,cy-3],[cx+w,cy+6]],17);
 for(let i=0;i<Math.floor(w*1.5);i++){const u=ir(-w+2,w-2),v=ir(-h+2,6);if((u/w)**2+((v+h*.25)/(h*.8))**2>1.05)continue;const x=cx+u,y=cy+v;sprite(x,y,i%3===0?leaf2:leaf,[17,19,20,21]);}
 for(const [u,v] of [[-.76,-.35],[-.48,-.63],[-.19,-.28],[.07,-.73],[.34,-.38],[.67,-.17]]){const x=cx+Math.round(u*w),y=cy+Math.round(v*h);line(x,y+6,x+2,y+10,19);sprite(x-3,y-3,['..11...','.1221..','123321.','1234321','.12321.','..11...'],[23,24,25,26,28]);if(u===-.48||u===.07){a.dot(x,y-1,29);a.dot(x-2,y+1,27);a.dot(x+2,y,26);}}
}

 // Title-only finishing pass: restored woodland, one roadside lantern and layered rose beds.
 function openingDetails(a){
  const {poly,line,dot,rect}=a;
  // Clusters are irregular, small in the middle distance and larger near the foreground.
  const smallTree=(x,y,h,c=17)=>{let w=Math.max(2,Math.round(h*.22));poly([[x,y-h],[x-w+1,y-h*.61],[x-w,y-h*.45],[x-w-1,y-2],[x-w+1,y],[x+w+1,y],[x+w,y-h*.45],[x+w-1,y-h*.61]],c);line(x,y-h+3,x,y-2,19);dot(x,y+1,17);};
  for(const [cx,cy,hs] of [[25,199,[9,13,8,11]],[61,206,[9,15,11,7,13]],[102,199,[10,13,8,11]],[145,187,[7,10,12,8]],[175,185,[7,11,8]],[269,170,[7,11,9]],[305,165,[7,12,9,7]],[344,174,[10,14,9,12]],[255,213,[12,9,14,7]]]){
   hs.forEach((h,i)=>{let x=cx+(i-Math.floor(hs.length/2))*6,y=cy+(i%3-1)*3; if([12,13,18,17,19].includes(a.p[y*a.w+x]))smallTree(x,y,h);});
  }
  // Restore the earlier scattered tree composition (from da06ea3); keep the manor, road and existing framing.
  // Reuse its native coordinates, not a fresh random landscape. Only meadow pixels below the protected skyline may change.
  const meadow=a.p.slice();
  const treeLayout=[[375,226,4,17],[348,148,10,17],[378,165,7,17],[148,199,12,17],[272,189,5,17],[3,154,8,17],[184,190,6,17],[36,149,13,17],[114,164,6,17],[369,202,14,17],[372,190,12,17],[352,194,5,17],[370,208,5,17],[69,169,5,17],[159,222,12,17],[336,204,13,17],[62,163,9,17],[218,217,9,17],[10,154,7,17],[329,157,9,17],[149,172,12,17],[284,202,9,17],[16,167,4,17],[201,226,10,17],[110,223,14,17],[5,163,12,17],[316,225,11,17],[164,164,10,17],[376,193,9,17],[339,170,6,17],[37,219,12,17],[298,219,12,17],[358,158,7,17],[155,153,7,17],[309,190,10,17],[266,185,5,17],[59,165,6,17],[346,188,5,17],[41,158,4,17],[310,209,4,17],[330,158,12,17],[224,213,9,17],[383,196,13,17],[351,224,12,17],[234,221,12,17],[258,204,7,17],[247,222,4,17],[141,178,10,17],[212,193,11,17],[317,200,9,17],[345,191,4,17],[11,148,10,17],[33,149,8,17],[68,151,4,17],[278,214,12,17],[298,202,5,17],[231,223,7,17],[211,185,5,17],[5,210,13,17],[272,213,14,17],[140,156,14,17],[348,189,7,17],[170,193,12,17],[255,212,5,17],[96,162,6,17],[199,218,9,17],[97,183,5,17],[206,193,6,17],[0,181,5,17],[20,197,9,17],[8,159,5,17],[251,225,7,17],[112,210,11,17],[96,213,4,17],[61,180,12,17],[366,171,6,17],[141,195,7,17],[87,171,11,17],[116,156,9,17],[247,210,12,17],[125,163,15,18],[137,158,15,18],[136,166,6,18],[120,159,8,18],[126,166,8,18],[146,166,7,18],[132,158,10,18],[163,170,10,18],[158,178,13,18],[169,172,15,18],[182,178,8,18],[162,169,15,18],[171,175,12,18],[160,170,15,18],[175,172,14,18],[168,180,7,18],[285,176,14,18],[307,170,10,18],[291,174,7,18],[280,175,13,18],[305,172,12,18],[292,177,12,18],[289,174,14,18],[288,176,7,18],[315,170,15,18],[335,170,11,18],[314,169,12,18],[320,172,6,18],[325,165,10,18],[324,165,8,18],[313,163,9,18],[328,167,11,18],[333,171,10,18],[76,196,11,18],[76,197,8,18],[70,198,14,18],[65,199,13,18],[77,200,11,18],[82,197,14,18],[78,204,10,18],[86,195,8,18],[70,204,15,18],[333,205,13,18],[329,209,7,18],[306,210,10,18],[333,210,14,18],[324,203,6,18],[324,205,10,18],[314,203,9,18],[332,211,12,18],[308,212,10,18]];
  for(const [x,y,h,c] of treeLayout){
   if(y<165||x<0||x>=a.w||![12,13,17,18,19].includes(meadow[y*a.w+x]))continue;
   if(c===17){poly([[x,y-h],[x-3,y],[x+4,y]],17);line(x,y-h+3,x,y-1,19);}
   else fir(a,x,y,h,18,19);
  }
  // The right-hand clearing is a continuation of the woods, not an isolated pond.
  for(const [x,y,h] of [[276,192,10],[282,199,13],[292,192,8],[298,207,13],[310,196,10],[318,203,12],[326,193,13],[335,205,10],[267,220,12],[287,226,9]]){
   if([12,13,17,18,19].includes(meadow[y*a.w+x]))fir(a,x,y,h,17,19);
  }
  for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++){const k=y*a.w+x;if(y<160||![12,13,17,18,19].includes(meadow[k]))a.p[k]=meadow[k];}
  // Fine cast-iron street lamp on the near left verge. Warm light remains local.
  function roadsideLamp(x,y){
   const t=y-30;
   // Small, broken pool of reflected light on the grass, not a luminous circle in the air.
   a.ell(x+1,y+1,12,4,18);a.ell(x+1,y,8,2,19);
   for(const [u,v,w] of [[-7,0,3],[-2,2,4],[5,-1,3]])rect(x+u,y+v,w,1,20);
   rect(x-6,y+1,2,1,21);rect(x+6,y-1,2,1,21);dot(x+8,y,40);
   // Base, fluted pedestal, narrow iron shaft and collar.
   rect(x-5,y+1,11,2,11);rect(x-4,y-2,9,3,30);rect(x-3,y-4,7,2,33);
   rect(x-2,y-8,5,4,30);rect(x-1,y-9,3,1,35);rect(x-1,t+11,3,y-t-19,30);line(x,t+12,x,y-10,33);
   rect(x-2,t+10,5,2,34);rect(x-3,t+9,7,1,30);
   // Glazed hexagonal lantern, carved cornice and pointed finial.
   poly([[x-5,t-1],[x+5,t-1],[x+4,t+7],[x+2,t+9],[x-2,t+9],[x-4,t+7]],30);
   poly([[x-4,t],[x+4,t],[x+3,t+7],[x-3,t+7]],37);
   rect(x-2,t+1,4,6,38);rect(x-3,t+1,1,5,40);line(x,t,x,t+7,39);rect(x+3,t+1,1,5,39);
   rect(x-5,t-2,11,2,33);rect(x-4,t-2,8,1,35);
   poly([[x-6,t-2],[x-4,t-4],[x-2,t-5],[x,t-8],[x+2,t-5],[x+4,t-4],[x+6,t-2]],30);
   line(x-5,t-3,x,t-8,34);rect(x,t-10,1,2,35);dot(x,t-11,37);
   // Tiny warm edge reflections on iron and nearby foliage; no blur or radial gradient.
   dot(x-6,t+2,40);dot(x+6,t+4,40);dot(x-2,t+8,37);
  }
  // Ground foliage has broken silhouettes, individual stems, paired leaves and rose heads.
  function bed(cx,cy,w,h,phase){
   const pts=[[cx-w,cy+2],[cx-w+3,cy-3],[cx-w*.72,cy-h*.48],[cx-w*.42,cy-h*.75],[cx-w*.12,cy-h],[cx+w*.18,cy-h+2],[cx+w*.48,cy-h*.68],[cx+w*.8,cy-h*.35],[cx+w,cy+2],[cx+w*.5,cy+5],[cx-w*.5,cy+5]];
   poly(pts,17);
   for(let i=0;i<Math.floor(w*.75);i++){const u=Math.round(-w+4+(w*2-8)*(i/Math.max(1,Math.floor(w*.75)-1))),v=Math.round(cy-h*(.35+.35*Math.sin((i+phase)*1.79)**2)*(1-Math.abs(u)/w));const x=cx+u;
    line(x,cy+1,x+(i%2?2:-2),v,19);const k=i%2?1:-1;
    poly([[x,v+3],[x+k*4,v+1],[x+k*6,v+2],[x+k*3,v+5],[x,v+5]],20);
    poly([[x,v+3],[x-k*3,v],[x-k*5,v],[x-k*4,v+3],[x,v+5]],19);
    if(i%3!==1){const f=v-2-(i%4===0?2:0);
     a.sprite(x-3,f-3,['..11...','.12221.','1232321','1234321','.12221.','..111..'],[23,24,26,27,29]);dot(x-1,f-2,28);
    }else{dot(x+k*3,v+2,21);}
   }
  }
  // These upper beds extend the existing foreground rather than repeating identical border strips.
  bed(25,238,23,13,1);bed(66,253,22,14,5);bed(100,269,20,14,2);
  // Right foreground: interconnected foliage with irregular layers and gaps.
  // Leaf clusters share the existing palette; flowers vary by size, shade and angle.
  const foliageSeed=seed;seed=173;
  for(const [x,y,rx,ry] of [[287,270,13,7],[306,262,17,10],[318,251,12,8],[336,255,13,11],[347,239,16,10],[364,246,15,10],[379,260,18,13]]){
   a.poly([[x-rx,y+2],[x-rx+3,y-4],[x-rx*.5,y-ry+2],[x-2,y-ry],[x+rx*.28,y-ry+1],[x+rx*.7,y-ry*.6],[x+rx,y+1],[x+rx*.55,y+5],[x-rx*.45,y+5]],17);
   for(let i=0;i<rx*2;i++){
    const u=ir(-rx+2,rx-2),v=ir(-ry+1,4);if((u/rx)**2+((v+ry*.28)/(ry*.8))**2>1)continue;
    const px=x+u,py=y+v;
    a.sprite(px-3,py-2,i%3===0?leaf2:leaf,[17,18,19,i%5===0?21:20]);
   }
  }
  const blooms=[[281,268,1],[294,262,2],[302,250,1],[311,257,0],[321,244,2],[327,260,1],[337,247,0],[343,235,2],[349,224,1],[355,243,0],[363,235,2],[369,253,1],[379,246,0],[371,269,2],[345,267,1],[316,271,0],[333,271,2],[303,268,2],[315,249,1],[352,250,2],[365,260,1],[383,265,1]];
  for(const [x,y,size] of blooms){
   line(x,y+2,x-1,y+7,19);a.sprite(x-4,y+3,leaf2,[17,18,19,20]);
   if(size===2){a.sprite(x-3,y-3,['..111..','.12221.','1232321','1234321','.12221.','..111..'],[23,24,25,27,29]);dot(x-1,y-2,28);}
   else if(size===1){a.sprite(x-2,y-2,['.111.','12221','12321','.121.','..1..'],[23,24,26,28]);}
   else {a.sprite(x-1,y-2,['.1.','121','.1.'],[23,25,27]);}
  }
  seed=foliageSeed;
  // Scattered grass tufts and small mossy stones, restricted to quiet meadow pixels.
  const ground=a.p.slice();
  for(const [x,y,h] of [[111,185,3],[119,194,4],[44,220,4],[89,226,3],[123,235,4],[134,247,3],[140,258,3],[266,232,4],[250,241,3],[257,258,4],[282,240,4],[294,232,3],[320,225,4],[226,223,3],[236,232,3],[214,254,3],[244,264,4],[274,251,3]]){
   if(![12,13,17,18,19].includes(ground[y*a.w+x]))continue;
   line(x,y,x-2,y-h+1,19);line(x,y,x+1,y-h,20);if(h>3)line(x+1,y,x+3,y-h+2,19);dot(x-1,y,18);
  }
  for(const [x,y] of [[87,238],[119,254],[256,252],[269,239],[333,223]]){poly([[x-2,y],[x,y-3],[x+4,y-2],[x+6,y],[x+2,y+1]],11);line(x,y-2,x+3,y-2,14);}
  roadsideLamp(146,263);
  roadsideLamp(230,263);
 }

function title(){seed=29;const a=art(384,272,2);sky(a,286,49,27,139);hills(a,106,29,5,2);hills(a,126,21,62,1.2);hills(a,151,29,12,3);hills(a,177,24,13,1);a.poly([[179,151],[203,140],[215,128],[232,124],[273,124],[300,127],[317,142],[337,163],[321,175],[268,184],[224,171]],12);a.poly([[204,146],[224,130],[274,128],[304,132],[315,147],[291,155],[253,166],[224,164]],14);skyline(a,134,122,.60,62,61,62);skyline(a,310,130,.47,61,46,61);for(let x=174;x<339;x+=5){let y=151+Math.round(6*Math.sin(x*.07));fir(a,x,y,ir(5,12),18,19);}manor(a,193,132);for(const [x,y,w,h] of [[211,146,15,10],[285,151,25,12],[306,151,19,14],[197,151,17,8]]){a.poly([[x,y],[x+5,y-h],[x+w-4,y-h+2],[x+w,y],[x+w-5,y+3],[x+2,y+2]],12);a.poly([[x+2,y-1],[x+5,y-h+1],[x+w-5,y-h+2],[x+w-9,y-h+5],[x+8,y-4]],14);a.line(x+5,y-h+1,x+2,y-2,13);}a.poly([[193,133],[327,133],[319,143],[288,146],[261,144],[236,145],[199,141]],31);a.line(194,133,326,133,35);for(let x=197;x<325;x+=9){if(x>241&&x<266)continue;a.rect(x,130,4,3,33);a.rect(x,130,4,1,35);}for(const [x,y] of [[204,139],[219,140],[281,143],[300,141],[313,138]]){a.poly([[x,y],[x,y-4],[x+2,y-7],[x+4,y-4],[x+4,y]],30);a.dot(x+2,y-3,37);}a.poly([[216,141],[235,141],[230,147],[210,145]],33);a.poly([[272,143],[315,142],[306,148],[274,149]],33);for(let x=277;x<314;x+=8){a.rect(x,139,3,5,34);}a.poly([[243,133],[266,133],[266,140],[243,140]],31);a.poly([[249,140],[249,135],[255,131],[261,135],[261,140]],30);a.line(249,135,255,131,35);a.line(255,131,261,135,35);a.rect(245,137,2,3,37);a.rect(263,137,2,3,37);a.line(249,141,260,141,34);a.line(247,143,259,143,33);a.poly([[248,141],[252,141],[249,149],[244,153],[241,150]],15);a.poly([[242,145],[249,150],[239,158],[225,164],[220,173],[238,179],[248,187],[225,203],[189,212],[178,227],[203,242],[234,259],[250,272],[115,272],[137,255],[153,242],[145,227],[159,208],[211,195],[232,187],[213,180],[209,171],[219,163],[239,155]],14);a.poly([[241,146],[246,151],[228,164],[214,173],[238,181],[241,187],[212,199],[166,212],[157,225],[167,239],[149,254],[128,271],[191,271],[188,258],[176,242],[171,225],[190,210],[222,203],[245,189],[241,181],[219,172],[232,161]],15);for(let i=0;i<55;i++){let x=ir(110,245),y=ir(151,271);if(a.p[y*384+x]===15)a.rect(x,y,ir(2,9),1,i%5?16:8);}hills(a,219,15,18,1.6); // banks are broken around the river; repaint the near channel
 a.poly([[153,272],[163,250],[154,234],[167,218],[201,208],[188,223],[183,234],[192,249],[225,272]],14);a.poly([[164,272],[173,250],[165,234],[177,220],[201,211],[190,225],[187,237],[202,252],[221,272]],15);for(let i=0;i<35;i++){let x=ir(155,220),y=ir(214,271);if(a.p[y*384+x]===15)a.rect(x,y,ir(2,6),1,16);}for(const [cx,cy,n,w] of [[27,178,10,17],[70,191,8,14],[109,166,11,18],[147,164,15,17],[177,176,13,13],[287,176,13,18],[329,170,13,17],[350,188,9,12],[91,211,10,16],[128,216,8,11],[274,207,7,11],[308,206,10,15]])titleForest(a,cx,cy,n,w,cy<180);for(const [x,y,h] of [[42,209,10],[116,204,8],[174,198,8],[286,192,11],[342,205,9]])if([12,13,18].includes(a.p[y*384+x]))fir(a,x,y,h,17,19);for(const [x,y,h] of [[197,151,15],[203,148,10],[214,143,13],[281,150,18],[294,153,13],[309,155,16],[318,166,11]]){a.poly([[x,y-h],[x-4,y-3],[x-4,y],[x+4,y],[x+4,y-3]],18);a.line(x,y-h+4,x,y-2,19);}
 a.poly([[0,221],[23,217],[51,226],[73,240],[105,252],[120,272],[0,272]],17);a.poly([[384,200],[352,196],[335,215],[315,222],[301,240],[266,249],[253,272],[384,272]],17);for(const [x,y,w,h] of [[110,262,23,13],[277,261,25,14],[310,238,15,9],[72,241,18,11]]){a.poly([[x,y],[x+2,y-h+4],[x+8,y-h],[x+w-4,y-h+2],[x+w,y],[x+5,y+3]],11);a.poly([[x+2,y-2],[x+8,y-h],[x+w-4,y-h+2],[x+w-8,y-h+5],[x+8,y-h+5],[x+6,y-2]],13);a.line(x+8,y-h+1,x+2,y-2,14);}titleOak(a,-27,218,1.48);titleOak(a,385,254,1.45);for(const [x,y,r,t] of [[12,252,25,16],[43,266,23,14],[83,272,28,11],[337,250,27,17],[376,263,25,15],[290,272,29,12]])titleRoseBorder(a,x,y,r,t);openingDetails(a);return a;}
function ironGate(a,x,b,w,h){const {line,rect,dot}=a;const l=Math.round(x-w/2),r=Math.round(x+w/2),top=b-h;const contour=(u)=>top+Math.round(h*.47*Math.pow(Math.abs(u-x)/(w/2),.72));
 for(let i=l;i<=r;i++){let y=contour(i);for(let j=0;j<2;j++){dot(i,y+j,77);dot(i,y+4+j,75);}if(i%5===l%5){line(i,y+5,i,b,74,2);line(i,y+5,i,b,76);dot(i,y-2,78);}}
 line(l,b-3,r,b-3,76,2);line(l,b-12,r,b-12,76);line(l,b-15,r,b-15,74);line(x,top,x,b,76,2);dot(x,top-3,78);dot(x,top-4,77);
 // Symmetrical wrought-iron curls use small connected pixel strokes, not decorative diamonds.
 for(const side of [-1,1]){const X=u=>x+Math.round(side*u*w/73),Y=v=>b-Math.round(v*h/74),curve=(pts,c)=>{for(let i=1;i<pts.length;i++)line(X(pts[i-1][0]),Y(pts[i-1][1]),X(pts[i][0]),Y(pts[i][1]),c);};
 curve([[2,21],[9,30],[15,37],[22,39],[28,35],[29,30],[26,26],[22,25],[19,28],[21,32],[24,31]],77);curve([[3,22],[10,17],[16,17],[20,20],[20,24],[16,26],[13,24],[14,21]],76);curve([[2,47],[9,53],[13,56],[17,53],[16,48],[12,46],[10,49],[12,51]],77);curve([[9,30],[9,40],[13,44],[17,43]],76);curve([[7,19],[6,10],[10,7],[14,8],[15,11]],77);}
 a.ell(x,b-Math.round(h*.25),6,6,74);a.ell(x,b-Math.round(h*.25),5,5,78);rose(a,x,b-Math.round(h*.25));
}
function pillar(a,x,b,h,w=12){const {rect,poly,line}=a;let l=Math.round(x-w/2),y=b-h;rect(l,y,w,h,75);rect(l,y,2,h,76);rect(l+w-3,y,3,h,74);rect(l+3,y+7,w-6,h-16,74);rect(l+4,y+9,1,h-19,75);rect(l-2,y-2,w+4,3,76);rect(l-1,y-5,w+2,3,75);poly([[l-2,y-5],[x,y-12],[l+w+2,y-5 ]],75);line(l-1,y-5,x,y-12,76);rect(x-1,y-15,3,3,78);rect(x,y-17,1,2,77);rect(l-2,b-6,w+4,3,75);rect(l-3,b-3,w+6,3,74);rect(l-3,b-3,w+6,1,76);}
function railing(a,l,r,b,h){const {rect,line,dot}=a;rect(l,b-3,r-l,3,33);for(let x=l+2;x<r;x+=6){rect(x,b-h,1,h-2,34);dot(x,b-h-1,36);line(x,b-h+6,x+3,b-h+9,35);line(x+3,b-h+9,x+6,b-h+6,35);}rect(l,b-h+4,r-l,1,35);rect(l,b-5,r-l,1,34);}
function ground(a){for(let y=113;y<272;y++)for(let x=0;x<384;x++)a.dot(x,y,18);
 // Broad irregular meadow planes, clipped by the path. Keep the grass quiet beneath the focal gate.
 for(const [x,y,rx,ry] of [[20,126,70,18],[106,149,49,21],[320,126,64,19],[278,173,55,23],[42,220,65,25],[343,241,77,29]]){const pts=[];for(let i=0;i<24;i++){let t=i*Math.PI/12,k=1+.12*Math.sin(t*3+x)+.09*Math.cos(t*5+y);pts.push([x+Math.cos(t)*rx*k,y+Math.sin(t)*ry*k]);}a.poly(pts,19);}
 for(let i=0;i<230;i++){let x=ir(0,383),y=ir(115,270),c=a.p[y*384+x]===19?20:19;a.sprite(x,y,['.1..','112.','.2..'],[0,c,c===20?69:20]);}
 for(let i=0;i<40;i++){let x=ir(8,375),y=ir(122,266);if(x>144&&x<240)continue;a.sprite(x,y,['..1..','1.1.2','.112.','..1..'],[0,69,70]);}}
// Castle entrance only: the approved manor and its same slate, rose and brass vocabulary.
function gateBackground(a){
 sky(a,294,32,23,115);
 // Separate distant mountain planes, village roofs and woodland from the actual manor.
 hills(a,61,22,62,1.4);hills(a,77,20,61,3.2);
 a.poly([[0,88],[27,76],[45,74],[64,83],[90,79],[117,87],[146,80],[172,89],[202,75],[224,78],[249,91],[269,82],[291,83],[322,70],[350,67],[384,77],[384,113],[0,113]],46);
 skyline(a,244,96,.63,62,61,62);
 for(let x=0;x<384;x+=4){const y=100+Math.round(4*Math.sin(x*.054));fir(a,x,y,ir(7,18),3,46);}
 // The same manor as the opening, shifted to the left of the gate sightline.
 // Keep the moonlit slate silhouette, recognizable roof dormers, balcony and warm windows.
 const m=art(150,112);manor(m,7,108);
 const shade={30:42,31:47,32:48,33:53,34:54,35:55,36:55,37:72,38:73,42:46};
 for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++){const c=m.p[y*m.w+x];if(c)a.dot(39+x,1+y,shade[c]??c);}
 // Near woodland at the perimeter is darker than the ridge, with broken, varied silhouettes.
 for(const [x,y,h] of [[9,105,22],[40,106,17],[170,110,24],[181,108,17],[210,109,22],[224,108,28],[237,108,18],[253,107,23],[277,105,15],[303,106,19],[318,107,23],[337,109,17],[376,106,24]])fir(a,x,y,h,3,46);
}
function gateMeadow(a){
 const {rect,poly,line,dot}=a;rect(0,113,384,159,18);
 poly([[0,113],[153,113],[163,130],[163,146],[126,144],[100,136],[75,140],[34,130],[0,140]],17);
 poly([[231,113],[384,113],[384,139],[344,135],[318,142],[278,134],[225,145],[220,132]],17);
 poly([[0,212],[24,203],[54,214],[77,237],[114,250],[157,254],[159,272],[0,272]],17);
 poly([[384,210],[350,208],[324,226],[285,244],[229,255],[227,272],[384,272]],17);
 // Soft broken grass planes: scatter low-contrast short blades in groups rather than large bright islands.
 for(const [cx,cy,rx,ry] of [[22,177,30,19],[117,150,24,19],[110,199,33,18],[44,237,26,18],[144,254,10,14],[268,154,27,16],[323,178,33,18],[278,217,23,18],[349,242,26,17]]){
  for(let i=0;i<36;i++){const x=cx+ir(-rx,rx),y=cy+ir(-ry,ry);if(x<0||x>=384||y<114||y>=272||x>150&&x<235||((x-cx)/rx)**2+((y-cy)/ry)**2>1)continue;const c=a.p[y*a.w+x];if(c===17||c===18){rect(x,y,ir(2,5),1,c===17?18:80);if(i%4===0)dot(x+1,y-1,19);}}
 }
 // Quiet irregular tufts, short moss strokes and small natural stones rather than blobs.
 for(let i=0;i<205;i++){const x=ir(2,381),y=ir(119,270);if(x>150&&x<235)continue;let h=y>202?ir(2,4):ir(1,3);if(i%3===0){line(x,y,x-1,y-h,19);line(x,y,x+1,y-h+1,20);}else{rect(x,y,ir(1,4),1,i%4===0?20:19);if(i%7===0)dot(x+2,y+1,21);}}
 for(const [x,y,w] of [[41,184,5],[104,160,4],[135,239,5],[16,226,5],[283,161,5],[340,220,5],[248,253,4]]){poly([[x-2,y],[x,y-3],[x+w-1,y-2],[x+w,y],[x+1,y+1]],11);line(x,y-2,x+w-2,y-2,14);}
}
function gateTower(a,x,b,w,h,spire){
 const {rect,poly,line,dot}=a,y=b-h;
 rect(x,y,w,h,32);rect(x+w-5,y,5,h,31);rect(x+2,y+3,1,h-5,34);rect(x-2,y,w+4,3,33);rect(x-2,y+6,w+4,1,34);
 poly([[x-5,y],[x-2,y-4],[x+w*.23,y-spire*.45],[x+w*.38,y-spire*.74],[x+w*.5,y-spire],[x+w*.64,y-spire*.73],[x+w*.79,y-spire*.45],[x+w+2,y-4],[x+w+5,y]],30);
 poly([[x-4,y-1],[x+w*.23,y-spire*.45],[x+w*.5,y-spire],[x+w*.42,y-spire*.52],[x+w*.23,y-1]],42);
 line(x-4,y,x+w+4,y,34);line(x+w*.5,y-spire-5,x+w*.5,y-spire,36);dot(x+w*.5,y-spire-6,37);
 for(let v=y+12;v<b-10;v+=19){windowAt(a,x+5,v,w-10,13,1);rect(x+2,v+14,w-7,1,33);}
 rect(x-2,b-6,w+4,2,33);rect(x-3,b-3,w+6,3,31);rect(x-3,b-3,w+6,1,35);
}
function gateWall(a,l,r,b){
 const {rect,poly,line}=a;rect(l,b-29,r-l,29,32);rect(l,b-29,r-l,3,33);rect(l,b-29,r-l,1,35);
 for(let x=l+10;x<r-5;x+=24){stoneArch(a,x,b-6,16,20,false);const u=x-5;poly([[u,b-7],[u,b-19],[x,b-23],[x+5,b-19],[x+5,b-7]],49);line(x,b-22,x,b-7,31);line(x-4,b-14,x+4,b-14,31);line(x-4,b-18,x-2,b-20,50);rect(x-12,b-25,3,22,31);rect(x-11,b-24,1,21,34);}
 rect(l,b-4,r-l,4,31);rect(l,b-4,r-l,1,35);
}
function gateOak(a,x,y,s,green=false){
 const tmp=art(384,272);titleOak(tmp,x,y,s);const pal={23:17,24:18,65:19,26:19,66:20,67:21,27:21,28:21};
 for(let i=0;i<tmp.p.length;i++){const c=tmp.p[i];if(c)a.p[i]=green?(pal[c]??c):c;}
}
function gateRoseBed(a,cx,cy,w,h,flowers){
 const {poly,line,dot,sprite}=a;
 // Related to the opening's rose borders, in a more compact top-down bed.
 poly([[cx-w,cy+2],[cx-w+2,cy-4],[cx-w*.65,cy-h*.6],[cx-w*.25,cy-h],[cx+w*.15,cy-h+1],[cx+w*.65,cy-h*.63],[cx+w,cy-1],[cx+w*.8,cy+h*.6],[cx+w*.22,cy+h],[cx-w*.3,cy+h-1],[cx-w*.8,cy+h*.5]],17);
 for(let i=0;i<w*3;i++){const u=ir(-w+2,w-2),v=ir(-h+2,h-2);if((u/w)**2+(v/h)**2>.78)continue;sprite(cx+u-3,cy+v-2,i%3?leaf2:leaf,[17,18,19,i%6===0?21:20]);}
 for(let i=0;i<flowers;i++){const t=i*2.399+cx*.1,r=.35+.4*(i%3)/2,x=Math.round(cx+Math.cos(t)*w*r),y=Math.round(cy+Math.sin(t)*h*r);line(x,y+2,x-1,y+5,19);if(i%3===0)rose(a,x,y);else if(i%3===1)sprite(x-2,y-2,['.111.','12221','12321','.121.','..1..'],[23,24,26,28]);else sprite(x-1,y-1,['.1.','121','.1.'],[23,25,27]);}
}
function gateCypress(a,x,y,h){
 const {poly,rect,line}=a;a.ell(x+3,y,10,4,17);rect(x-2,y-h+9,4,h-8,31);
 poly([[x,y-h],[x-8,y-h/2],[x-9,y-7],[x,y-2],[x+9,y-7],[x+8,y-h/2]],17);
 poly([[x-1,y-h+4],[x-6,y-h/2],[x-6,y-9],[x,y-5],[x+3,y-12],[x+2,y-h/2]],19);
 for(let k=8;k<h-7;k+=5)rect(x-3,y-h+k,3,2,21);
 line(x+2,y-5,x+2,y-2,18);
}
// Low, asymmetric rose borders knit the freestanding beds together, while leaving walking space.
function gateBorder(a,centers){
 for(const [x,y,w,h] of centers){
  a.poly([[x-w,y+2],[x-w+4,y-h*.5],[x-w*.45,y-h],[x+2,y-h+2],[x+w*.55,y-h*.75],[x+w,y],[x+w*.6,y+4],[x-w*.5,y+5]],17);
  for(let i=0;i<w*2;i++){const u=ir(-w+2,w-2),v=ir(-h+2,3);if((u/w)**2+((v+h*.25)/(h*.8))**2>1)continue;a.sprite(x+u-3,y+v-2,i%3===0?leaf2:leaf,[17,18,19,i%6===0?21:20]);}
  for(let i=0;i<Math.floor(w/4);i++){const u=ir(-w+4,w-4),v=ir(-h+2,0);if((u/w)**2+((v+h*.25)/(h*.8))**2>.92)continue;a.line(x+u,y+v+2,x+u-1,y+v+6,19);if(i%3===0)rose(a,x+u,y+v);else a.sprite(x+u-2,y+v-2,['.111.','12221','12321','.121.','..1..'],[23,24,26,28]);}
 }
}
function gateStatue(a,x,y){
 const {rect,poly,line}=a;a.ell(x,y,13,4,17);rect(x-11,y-5,22,5,31);rect(x-10,y-7,20,2,35);rect(x-7,y-17,14,10,33);rect(x-5,y-16,2,8,35);rect(x+5,y-16,1,8,32);rect(x-8,y-18,16,2,35);
 // Small winged stone figure: distinct wings, head, robe and light-facing folds.
 poly([[x-2,y-20],[x-9,y-22],[x-13,y-29],[x-12,y-36],[x-7,y-32],[x-2,y-26]],34);
 poly([[x+2,y-20],[x+9,y-23],[x+13,y-30],[x+11,y-35],[x+6,y-31],[x+2,y-26]],33);
 line(x-11,y-34,x-5,y-24,35);line(x+11,y-32,x+6,y-24,34);
 poly([[x-4,y-18],[x-4,y-25],[x-2,y-31],[x+3,y-31],[x+5,y-24],[x+6,y-18]],35);poly([[x+1,y-29],[x+4,y-24],[x+5,y-18],[x+1,y-18]],34);line(x-2,y-27,x-3,y-20,36);a.ell(x,y-34,3,4,36);rect(x-2,y-37,3,1,55);line(x-3,y-27,x+3,y-25,36);
}
  function gateLantern(a,x,y){
   const {poly,line,dot,rect}=a;
   const t=y-30;
   // Local reflected lamplight, on existing meadow pixels only. Dithered falloff preserves the grass texture.
   const light={17:18,18:80,19:81,20:69,21:70,80:81};
   const warm={17:80,18:81,19:69,20:70,21:71,80:81};
   for(let v=-21;v<=20;v++)for(let u=-29;u<=29;u++){
    const q=x+u,z=y+v,k=z*a.w+q,c=a.p[k];if(light[c]===undefined)continue;
    const d=Math.hypot(u/29,(v+3)/19),edge=.04*Math.sin(u*.7+v*.8),strength=Math.max(0,1-d+edge);
    const pattern=((Math.imul(q>>1,374761393)^Math.imul(z>>1,668265263))>>>0)%101/101;
    if(strength>.52&&pattern<strength*.70)a.p[k]=warm[c];else if(pattern<strength*.60)a.p[k]=light[c];
   }
   // Small, broken pool of reflected light on the grass, not a luminous circle in the air.
   a.ell(x+1,y+1,12,4,18);a.ell(x+1,y,8,2,19);
   for(const [u,v,w] of [[-7,0,3],[-2,2,4],[5,-1,3]])rect(x+u,y+v,w,1,20);
   rect(x-6,y+1,2,1,21);rect(x+6,y-1,2,1,21);dot(x+8,y,40);
   // Base, fluted pedestal, narrow iron shaft and collar.
   rect(x-5,y+1,11,2,11);rect(x-4,y-2,9,3,30);rect(x-3,y-4,7,2,33);
   rect(x-2,y-8,5,4,30);rect(x-1,y-9,3,1,35);rect(x-1,t+11,3,y-t-19,30);line(x,t+12,x,y-10,33);
   rect(x-2,t+10,5,2,34);rect(x-3,t+9,7,1,30);
   // Glazed hexagonal lantern, carved cornice and pointed finial.
   poly([[x-5,t-1],[x+5,t-1],[x+4,t+7],[x+2,t+9],[x-2,t+9],[x-4,t+7]],30);
   poly([[x-4,t],[x+4,t],[x+3,t+7],[x-3,t+7]],37);
   rect(x-2,t+1,4,6,38);rect(x-3,t+1,1,5,40);line(x,t,x,t+7,39);rect(x+3,t+1,1,5,39);
   rect(x-5,t-2,11,2,33);rect(x-4,t-2,8,1,35);
   poly([[x-6,t-2],[x-4,t-4],[x-2,t-5],[x,t-8],[x+2,t-5],[x+4,t-4],[x+6,t-2]],30);
   line(x-5,t-3,x,t-8,34);rect(x,t-10,1,2,35);dot(x,t-11,37);
   // Tiny warm edge reflections on iron and nearby foliage; no blur or radial gradient.
   dot(x-6,t+2,40);dot(x+6,t+4,40);dot(x-2,t+8,37);
  }

function gates(){seed=111;const a=art(384,272,2);gateBackground(a);gateMeadow(a);
 gateWall(a,-6,141,113);gateWall(a,247,390,113);
 gateTower(a,8,113,26,62,28);gateTower(a,105,113,19,32,14);gateTower(a,263,113,22,37,17);gateTower(a,349,113,25,62,27);
 railing(a,121,150,112,30);railing(a,234,266,112,30);pillar(a,149,113,72,12);pillar(a,235,113,72,12);
 // Gate-only ironwork: keep the opening and crest, simplify the scrolls and strengthen contrast.
 const iron=art(384,272), {line,rect,dot}=iron;
 const l=156,r=228,b=112,top=38,contour=x=>top+Math.round(74*.47*Math.pow(Math.abs(x-192)/36,.72));
 for(let x=l;x<=r;x++){const y=contour(x);dot(x,y,77);dot(x,y+1,75);dot(x,y+4,75);}
 for(let x=l;x<=r;x+=6){const y=contour(x);line(x,y+5,x,b,74,2);line(x,y+5,x,b,76);dot(x,y-2,77);}
 line(l,b-3,r,b-3,76,2);line(l,b-12,r,b-12,75);line(192,top,192,b,76,2);dot(192,34,77);
 for(const side of [-1,1]){const curve=(pts,c)=>{for(let i=1;i<pts.length;i++)line(192+side*pts[i-1][0],b-pts[i-1][1],192+side*pts[i][0],b-pts[i][1],c);};
  curve([[3,22],[11,30],[17,36],[23,38],[28,34],[28,29],[24,26],[20,28],[21,32]],77);
  curve([[4,24],[10,18],[16,17],[20,20],[19,23]],76);
  curve([[3,48],[9,53],[14,55],[17,51],[15,47],[12,48]],76);
 }
 // Offset dark backing isolates the iron from the distant landscape; highlights stay on the scrolls.
 for(let y=32;y<=112;y++)for(let x=155;x<=229;x++){const c=iron.p[y*384+x];if(c){a.dot(x+1,y,30);a.dot(x,y+1,30);}}
 for(let i=0;i<iron.p.length;i++){const c=iron.p[i];if(c)a.p[i]=c;}
 a.line(155,111,229,111,35);a.dot(192,32,37);
 a.ell(192,94,6,6,74);a.ell(192,94,5,5,78);rose(a,192,94);
 a.poly([[153,113],[231,113],[221,130],[220,157],[222,183],[224,208],[224,246],[227,272],[159,272],[162,241],[164,207],[162,181],[164,157],[164,130]],17);a.poly([[155,114],[229,114],[218,130],[217,157],[219,184],[221,210],[221,246],[224,272],[162,272],[165,241],[167,207],[165,181],[167,157],[167,130]],32);a.poly([[155,114],[229,114],[225,119],[159,119]],35);a.rect(159,120,66,3,33);a.rect(162,124,60,2,34);for(let y=130;y<272;y+=7){for(let x=145;x<239;x++){if(a.p[y*384+x]===32){a.dot(x,y,31);if(x%5!==0&&y%3===0)a.dot(x,y+1,33);}}for(let x=149+(y%3)*6;x<238;x+=17)for(let j=1;j<7;j++)if(a.p[(y+j)*384+x]===32)a.dot(x,y+j,31);}
 // Keep the central walkway clear and the old object footprints and interaction coordinates.
 // Irregular ribbons, not a row of identical islands. Dark foliage, sparse bright rose heads.
 gateBorder(a,[[10,127,19,9],[42,132,20,10],[91,137,21,11],[121,134,21,8],[141,145,12,9],[17,197,17,12],[44,189,23,11],[65,199,15,10],[80,214,18,10],[117,235,15,9],[23,258,22,13],[63,258,22,10],[96,264,20,10],[241,140,12,9],[260,132,20,8],[295,137,21,10],[338,135,21,11],[372,147,19,10],[359,205,19,10],[331,214,23,10],[310,221,18,10],[274,239,13,9],[293,260,20,10],[335,255,21,10],[380,251,22,12]]);
 for(const [x,y,w,h,n] of [[27,138,22,12,7],[108,137,18,8,5],[65,172,26,14,8],[94,218,23,16,9],[34,241,22,13,7],[316,144,26,14,8],[276,137,18,8,5],[350,191,28,17,9],[296,226,24,15,8],[367,259,25,14,8]])gateRoseBed(a,x,y,w,h,n);
 gateOak(a,22,162,.94);gateOak(a,362,171,.94,true);gateOak(a,37,271,.76,true);gateOak(a,373,273,.78);
 gateCypress(a,106,147,38);gateCypress(a,278,147,40);gateStatue(a,70,145);gateStatue(a,314,145);gateLantern(a,125,207);gateLantern(a,259,207);
 return a;}
function horizon(){
 seed=52;const a=art(384,85,2);sky(a,83,28,17,85);
 // Garden viewpoint: a coherent distant landscape, then the eastern manor, then the rose gallery.
 a.poly([[0,48],[25,44],[43,47],[62,50],[85,49],[106,48],[124,39],[139,32],[157,29],[175,32],[191,37],[209,43],[233,47],[260,39],[282,34],[302,36],[323,43],[349,38],[373,43],[384,46],[384,85],[0,85]],62);
 a.poly([[0,60],[25,55],[48,58],[74,55],[97,57],[120,50],[147,44],[168,43],[190,48],[215,55],[238,52],[265,48],[284,52],[305,45],[331,47],[358,50],[384,45],[384,85],[0,85]],61);
 a.poly([[0,65],[24,55],[43,50],[63,54],[86,49],[113,59],[139,55],[157,65],[183,54],[206,49],[231,58],[259,50],[284,55],[312,45],[336,49],[360,43],[384,52],[384,85],[0,85]],46);
 skyline(a,-23,67,.62,62,61,62);skyline(a,94,70,.47,61,46,61);
 for(let x=0;x<384;x+=4){const y=73+Math.round(3*Math.sin(x*.054));fir(a,x,y,ir(7,18),3,46);}
 // The same distinctive roofline and warm lancets as the approach, from a different viewpoint.
 const m=art(150,112);manor(m,7,108);
 const shade={30:42,31:47,32:48,33:53,34:54,35:55,36:55,37:72,38:73,42:46};
 const scale=.80;for(let y=0;y<Math.round(m.h*scale);y++)for(let x=0;x<Math.round(m.w*scale);x++){const c=m.p[Math.floor(y/scale)*m.w+Math.floor(x/scale)];if(c)a.dot(221+x,y,shade[c]??c);}
 // Quiet terrace and a winding passage on the far side of the gate. The manor remains above a low iron gallery.
 a.poly([[201,76],[234,69],[265,72],[296,68],[331,72],[350,82],[201,85]],12);
 a.poly([[151,82],[181,82],[205,74],[238,75],[263,70],[268,73],[240,80],[208,79],[184,85]],47);
 for(const [x,y,h] of [[8,75,20],[30,72,17],[48,73,22],[113,75,17],[125,74,12],[210,75,18],[221,75,13],[345,76,20],[374,75,22]])fir(a,x,y,h,3,46);
 // Taller end towers bookend the garden, the lower eastern arcade lets the manor silhouette breathe.
 gateWall(a,-8,116,83);gateWall(a,337,392,83);
 gateTower(a,3,83,20,44,23);gateTower(a,87,83,19,31,15);gateTower(a,354,83,24,45,23);
 railing(a,113,137,82,22);railing(a,196,226,82,22);
 // Deliberately low, dark iron foreground beneath the manor, separated by a stone plinth.
 a.rect(226,76,112,6,31);a.line(226,76,338,76,35);
 for(let x=228;x<338;x+=6){a.rect(x,65,1,11,74);a.dot(x,64,76);a.line(x,72,x,75,76);}
 a.line(226,68,338,68,76);a.line(226,74,338,74,74);
 pillar(a,136,82,45,10);pillar(a,196,82,45,10);pillar(a,226,82,25,8);pillar(a,336,82,30,9);
 // Cleaner iron tracery in the same family as the approved entrance, scaled for this smaller gate.
 const iron=art(384,85),l=143,r=189,b=81,cx=166,top=35,contour=x=>top+Math.round(22*Math.pow(Math.abs(x-cx)/23,.72));
 for(let x=l;x<=r;x++){const y=contour(x);iron.dot(x,y,77);iron.dot(x,y+2,75);}
 for(let x=l;x<=r;x+=5){const y=contour(x);iron.line(x,y+3,x,b,74,2);iron.line(x,y+3,x,b,76);}
 iron.line(l,b-3,r,b-3,76);iron.line(cx,top,cx,b,76,2);iron.dot(cx,top-3,77);
 for(const side of [-1,1]){const pts=[[2,14],[7,19],[11,24],[16,25],[19,21],[17,17],[13,19],[14,22]];for(let i=1;i<pts.length;i++)iron.line(cx+side*pts[i-1][0],b-pts[i-1][1],cx+side*pts[i][0],b-pts[i][1],77);}
 for(let y=31;y<82;y++)for(let x=l-1;x<=r+1;x++)if(iron.p[y*384+x]){a.dot(x+1,y,30);a.dot(x,y+1,30);}
 for(let i=0;i<iron.p.length;i++)if(iron.p[i])a.p[i]=iron.p[i];a.ell(cx,70,4,4,74);rose(a,cx,70);
 a.rect(0,82,384,3,34);
 // Climbing roses are distinct from the simpler entrance: low, irregular stems with spaced flowers.
 for(const x of [5,37,79,115,209,237,322,378]){const h=ir(13,21);a.line(x,81,x+ir(-4,4),81-h,19);for(let j=0;j<5;j++){const y=81-j*3;a.sprite(x+ir(-5,0),y,leaf2,[17,19,20,21]);if(j%2===0)rose(a,x+ir(-4,4),y);}}
 return a;
}
// Western burial garden: same estate craftsmanship, but an independent composition.
function cemetery(){
 seed=730;const a=art(384,272,2),{rect,poly,line,dot,ell}=a;
 sky(a,76,28,20,99);hills(a,52,19,62,2.8);hills(a,68,16,61,.8);hills(a,82,13,46,3.5);
 skyline(a,-20,83,.7,46,61,62);skyline(a,125,88,.57,46,61,62);
 const m=art(150,112);manor(m,7,108);const shade={30:42,31:47,32:48,33:53,34:54,35:55,36:55,37:72,38:73,42:46};
 for(let y=0;y<84;y++)for(let x=0;x<113;x++){const c=m.p[Math.floor(y/.75)*150+Math.floor(x/.75)];if(c)dot(126+x,3+y,shade[c]??c);}
 for(let x=0;x<384;x+=5)fir(a,x,88+ir(-2,3),ir(9,23),3,46);
 // The manor sits well to the left of the open passage. A receding stone path
 // joins the existing playable road, with the pillars in the foreground.
 poly([[290,94],[344,94],[339,85],[332,76],[315,72],[300,81]],12);
 poly([[305,94],[331,94],[327,85],[320,76],[316,70],[310,70],[313,80],[309,88]],47);
 line(305,93,309,88,53);line(309,88,313,80,53);line(331,93,327,85,46);line(327,85,320,76,46);
 line(307,90,329,90,42);line(311,84,325,84,42);line(313,79,321,79,42);line(312,74,318,74,42);
 gateWall(a,-4,282,94);gateWall(a,349,390,94);gateTower(a,6,94,24,43,24);gateTower(a,223,94,17,27,16);pillar(a,284,94,43,10);pillar(a,350,94,43,10);
 railing(a,40,79,93,22);rect(0,94,384,178,17);
 poly([[0,112],[39,101],[78,119],[126,110],[164,126],[203,108],[247,119],[284,107],[334,119],[384,111],[384,272],[0,272]],18);
 poly([[0,211],[30,204],[63,219],[104,232],[138,255],[150,272],[0,272]],17);poly([[384,189],[348,200],[328,229],[299,245],[274,272],[384,272]],17);
 // Winding, connected walkways: distinctive fork, no fountain or copied garden plan.
 const routes=[[[192,272],[192,225],[178,192],[179,165],[209,144],[253,138],[292,117],[318,94]],[[178,192],[139,180],[112,167],[88,168]],[[179,165],[146,145],[116,143]],[[192,225],[236,224],[270,210],[318,210],[350,185]]];
 function road(w){for(let y=94;y<272;y++)for(let x=0;x<384;x++){let d=999;for(const pts of routes)for(let i=1;i<pts.length;i++){const [u,v]=pts[i-1],[q,z]=pts[i],dx=q-u,dy=z-v,t=Math.max(0,Math.min(1,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy)));d=Math.min(d,Math.hypot(x-u-dx*t,y-v-dy*t));}if(d<w/2+2)dot(x,y,d<w/2?32:d<w/2+1?54:11);}}
 road(24);
 for(let y=98;y<272;y+=6)for(let x=0;x<384;x++){if(a.p[y*384+x]===32){dot(x,y,31);if((x+y)%5===0)dot(x,y+1,33);}if(a.p[y*384+x]===17||a.p[y*384+x]===18){if(rnd()<.035)rect(x,y,ir(1,3),1,19);}}
 for(let y=99;y<272;y+=6)for(let x=ir(0,11);x<384;x+=13)for(let j=1;j<6;j++)if(a.p[(y+j)*384+x]===32)dot(x,y+j,31);
 // Irregular beds, quieter than the rose courtyard. Clear walking lanes and fragment sites.
 gateBorder(a,[[18,111,21,10],[62,111,18,8],[127,106,20,9],[186,111,17,9],[260,102,17,7],[370,113,13,9],[17,219,17,12],[43,245,22,11],[110,249,22,11],[144,266,18,8],[281,260,22,10],[339,251,23,12],[375,231,15,9]]);
 for(const [x,y,w,h,n] of [[27,156,21,12,5],[133,188,16,10,4],[217,111,19,8,4],[243,182,19,11,5],[65,229,19,10,4],[309,163,18,9,4],[337,239,19,12,5]])gateRoseBed(a,x,y,w,h,n);
 // Mausoleum, a miniature chapel with the manor's native pointed windows and slate roofing.
 const cx=86,b=153;ell(cx+6,b+4,36,7,11);rect(64,104,46,46,31);rect(66,107,42,41,32);poly([[61,104],[85,79],[112,104]],30);poly([[61,104],[85,79],[80,91],[68,104]],42);line(60,105,85,79,35,2);line(85,79,112,105,33,2);
 rect(107,106,12,43,31);poly([[108,105],[119,98],[132,111],[119,111]],30);rect(119,111,10,36,31);windowAt(a,119,119,7,16,0);
 line(66,103,85,84,34);line(85,84,107,103,31);ell(86,97,6,6,35);ell(86,97,4,4,30);rect(85,93,2,8,34);rect(82,96,8,2,34);rect(82,72,2,9,36);rect(79,75,8,2,35);stoneArch(a,86,147,27,34,false);poly([[77,147],[77,125],[86,116],[95,125],[95,147]],30);line(86,119,86,145,33);rect(82,141,2,5,37);rect(89,139,2,7,37);dot(82,139,38);dot(89,137,38);
 for(const x of [63,108]){rect(x,107,4,42,33);rect(x-1,105,6,3,35);rect(x-1,146,6,3,35);}
 rect(63,149,50,3,35);rect(60,152,56,3,33);rect(57,155,62,3,34);
 // Different headstones and memorials, small carved silhouettes rather than repeated tiles.
 function grave(x,y,w,h,kind){ell(x+2,y+1,w/2+3,4,11);const l=x-Math.floor(w/2),r=l+w;rect(l-2,y-4,w+4,4,31);rect(l-2,y-5,w+4,1,35);
  if(kind===2){rect(x-3,y-h,6,h-4,33);rect(x-2,y-h,2,h-4,35);rect(x-9,y-h+5,18,5,33);rect(x-9,y-h+5,18,1,35);return;}
  const p=kind===1?[[l,y-5],[l,y-h+7],[x,y-h],[r,y-h+7],[r,y-5]]:[[l,y-5],[l,y-h+6],[l+4,y-h+2],[x,y-h],[r-4,y-h+2],[r,y-h+6],[r,y-5]];
  poly(p,33);line(l,y-6,l,y-h+7,35);line(l+1,y-h+6,x,y-h,35);line(x,y-h,r-1,y-h+6,34);rect(l+3,y-h+9,w-6,h-16,32);rect(x-1,y-h+10,2,7,35);rect(x-4,y-h+12,8,1,35);for(let i=0;i<2;i++)rect(l+5,y-11+i*3,w-10-i*2,1,34);}
 for(const v of [[38,189,19,25,0],[144,127,18,25,1],[233,161,19,23,2],[267,200,23,27,0],[333,149,18,26,1],[93,214,22,23,2],[127,237,19,25,0],[307,246,21,26,1],[353,177,17,21,0]])grave(...v);
 gateStatue(a,204,126);gateStatue(a,55,258);
 gateOak(a,17,177,.77);gateOak(a,371,226,.85,true);
 for(const [x,y,h] of [[19,121,35],[49,125,31],[142,105,32],[189,108,34],[259,120,40],[367,128,39],[20,265,38],[158,259,32],[354,268,39]])gateCypress(a,x,y,h);
 for(const p of [[153,205],[213,206],[289,135],[342,115],[118,170]])gateLantern(a,...p);
 return a;
}

function treeAsset(seed0){seed=seed0;const a=art(76,78);a.ell(42,74,25,4,17);titleOak(a,37,73,seed0===243?.77:.94);return a;}
return {colors,images:{title:title(),gates:gates(),horizon:horizon(),treeWest:treeAsset(77),treeEast:treeAsset(243),cemetery:cemetery()}};
}
if(typeof module!=='undefined')module.exports=makeEstate;
