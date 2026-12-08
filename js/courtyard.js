// A compact moonlit estate. Paths are pixel masks; foliage and masonry are reusable sprites.
function buildCourtyard(){
 const g=bg;
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
 const ground=['#172c2b','#1d3832','#244239','#2e4b3d'];
 R(0,0,W,H,ground[1]);
 // Quiet grassy masses with intentional, sparse clusters instead of a full noise texture.
 for(let y=82;y<H;y++)for(let x=0;x<W;x++){
   const a=Math.sin(x*.043+y*.025)+Math.sin(y*.079-x*.012);
   R(x,y,1,1,ground[a<-.65?0:a<.4?1:a<1.2?2:3]);
 }
 // Curving walkways with stepped pixel boundaries; same small playable world.
 const routes=[
  {p:[[192,272],[190,239],[173,218],[156,205],[116,201],[81,207],[55,191],[50,164],[65,143],[92,132],[132,139],[157,150]],w:14},
  {p:[[192,239],[223,215],[261,210],[304,218],[331,197],[332,169],[309,147],[280,132],[245,139],[217,151]],w:14},
  {p:[[184,83],[184,106],[178,127],[183,150]],w:15},
  {p:[[76,130],[102,109],[143,109],[181,107],[226,106],[261,113],[303,137]],w:12}
 ];
 function segment(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t);}
 const walk=new Uint8Array(W*H);
 for(let y=84;y<H;y++)for(let x=0;x<W;x++){
   let dist=1000;
   for(const route of routes)for(let i=1;i<route.p.length;i++)dist=Math.min(dist,segment(x,y,route.p[i-1],route.p[i])-route.w);
   const basin=Math.hypot((x-184)/1.28,y-159)-34;
   dist=Math.min(dist,basin);
   if(dist<1.5){walk[y*W+x]=dist<-.8?2:1;R(x,y,1,1,dist<-.8?'#504b48':'#777061');}
   else if(dist<3.5)R(x,y,1,1,'#112625');
 }
 // Broad flagstones, broken joints and moss, clipped to the path.
 for(let y=86;y<H;y+=9)for(let x=-8;x<W;x+=18){
   const xx=x+((y%18===5)?8:0),tone=(Math.abs(xx*17+y*13)%7);
   for(let j=0;j<8;j++)for(let i=0;i<17;i++){
     const a=xx+i,b=y+j;if(a<0||a>=W||b>=H||walk[b*W+a]!==2)continue;
     if(j===0||i===0)R(a,b,1,1,'#393b3a');
     else if(j===1&&i>1&&i<13&&tone<4)R(a,b,1,1,'#686057');
     else if(tone===1)R(a,b,1,1,'#58534d');
   }
 }
 // The garden is enclosed by two manor wings, with a view of a distant chapel between.
 R(0,0,W,84,'#182438');
 for(let y=0;y<57;y++)R(0,y,W,1,y<17?'#182438':y<36?'#2a3d55':'#35465a');
 for(let y=-18;y<=18;y++){let a=Math.floor(Math.sqrt(324-y*y));R(217-a,23+y,a*2+1,1,'#e9d4ac');}
 for(const [x,y] of [[141,9],[161,15],[253,7],[272,19],[192,5]])R(x,y,1,1,'#bdd0c5');
 for(const [x,y,w] of [[133,33,15],[149,22,14],[163,39,14],[225,26,13],[241,16,14],[258,32,15]]){
   R(x,y+8,w,58-y,'#202a32');for(let k=0;k<10;k++){const a=Math.max(1,Math.floor(k*w/18));R(x+Math.floor(w/2)-a,y+k,a*2,1,'#202a32');}
   R(x+Math.floor(w/2),y+14,2,5,'#bc744b');
 }
 R(127,53,148,10,'#111820');
 // Wrought iron in front of the distant vista.
 for(let x=129;x<275;x+=7){R(x,43,1,29,'#858079');R(x-1,45,3,2,'#555962');R(x-1,41,3,1,'#b7a795');}
 R(129,52,146,2,'#38414a');R(129,65,146,2,'#38414a');
 function wing(x,w){
   R(x,6,w,76,'#202a32');R(x+3,10,w-6,69,'#555962');
   for(let y=13;y<79;y+=14)for(let a=x+4;a<x+w-4;a+=25){
     R(a,y,Math.min(23,x+w-4-a),1,'#38414a');
     if((a+y)%3===0)R(a,y+1,1,9,'#38414a');
   }
   R(x,6,w,3,'#858079');R(x,9,w,2,'#b7a795');R(x,77,w,3,'#858079');R(x,81,w,3,'#111820');
   for(let a=x+11;a<x+w-20;a+=32){stamp(g,'window',a,27);R(a-2,52,20,2,'#858079');}
   for(let a of [x+1,x+w-13]){stamp(g,'column',a,8);stamp(g,'column',a,32);stamp(g,'column',a,54);}
 }
 wing(0,128);wing(275,109);
 // Central gate has a carved pointed arch and stone steps, not a continuous wall.
 for(let y=0;y<54;y++){
   const half=y<24?Math.max(2,Math.floor(y*23/24)):24;
   for(let side of [-1,1]){
     const x=184+side*half;R(x-3,9+y,7,1,'#38414a');R(x-2,9+y,3,1,'#b7a795');R(x+1,9+y,2,1,'#858079');
   }
 }
 stamp(g,'crest',178,5);
 for(let x of [159,209])stamp(g,'column',x-5,47);
 for(let i=0;i<4;i++){R(156-i*3,72+i*3,56+i*6,3,'#38414a');R(156-i*3,72+i*3,56+i*6,1,'#858079');}
 for(let [x,y] of [[16,49],[105,49],[280,43],[362,52]])stamp(g,'climbingRose',x,y,x%2===0);
 block(0,0,W,84);
 // Scattered ferns and leaf clusters reinforce the green planes without uniform repetition.
 for(let [x,y] of [[8,92],[25,102],[39,116],[111,90],[134,119],[221,93],[251,95],[292,91],[360,95],[17,174],[10,188],[34,217],[61,248],[85,239],[112,247],[145,260],[239,252],[278,247],[319,252],[359,233],[369,187],[354,151],[105,165],[129,181],[242,174],[265,187]]){
   stamp(g,'groundleaf',x,y);if((x+y)%3!==0)stamp(g,'fern',x+3,y-5,(x+y)%2===0);
 }
 function roses(x,y,offsets){
   for(let [dx,dy,type] of offsets){
     stamp(g,'groundleaf',x+dx-2,y+dy+4,dx%2===0);
     stamp(g,type==='l'?'lily':'rose',x+dx,y+dy,type==='m');
   }
 }
 // Hand-composed rose and lily borders with irregular outlines and clear gaps.
 const flowerBeds=[
  [82,91,[[0,5],[9,1],[20,5,'l'],[27,0],[36,5],[42,12,'l'],[11,13],[24,16]]],
  [274,91,[[0,7,'l'],[8,1],[18,5],[27,0],[35,9,'l'],[45,5],[17,16],[32,15]]],
  [83,156,[[0,2],[8,-3],[16,6,'l'],[26,1],[31,11],[12,16],[21,23,'l'],[1,22],[12,33]]],
  [248,157,[[1,3,'l'],[11,-2],[21,3],[31,9],[8,14],[21,16,'l'],[33,23],[12,27],[23,32]]],
  [12,211,[[0,0],[11,-5,'l'],[22,2],[3,14],[15,19],[26,12,'l'],[7,28]]],
  [337,219,[[0,0],[12,6,'l'],[22,-2],[5,15],[22,16],[8,28,'l']]],
  [73,249,[[0,-4],[11,0],[23,-3,'l'],[32,6],[43,-1],[54,4,'l']]],
  [245,247,[[0,-1,'l'],[11,5],[23,-2],[35,5],[46,0,'l'],[56,6]]]
 ];
 for(const [x,y,o] of flowerBeds)roses(x,y,o);
 function shadow(g,x,y,w){for(let k=0;k<5;k++){const a=w-2*Math.abs(k-2);rect(g,x-Math.floor(a/2)+3,y+k-2,a,1,'#142524');}}
 function oak(x,y,mirror=false){
   block(x-6,y-7,12,10);
   object(y,g=>{
     shadow(g,x,y,36);g.save();g.translate(x,y);if(mirror)g.scale(-1,1);
     stamp(g,'trunk',-12,-23);
     for(const [a,b,k] of [[-28,-43,0],[-17,-50,1],[-4,-54,0],[10,-47,1],[17,-37,0],[-22,-33,1],[-7,-38,0],[6,-32,1],[-12,-27,1]])stamp(g,k?'bough':'boughShade',a,b);
     g.restore();
   });
 }
 oak(30,150);oak(352,194,true);
 function cypress(x,y){block(x-4,y-5,8,7);object(y,g=>stamp(g,'cypress',x-7,y-20));}
 for(let p of [[58,96],[111,114],[261,111],[337,102],[15,189],[365,247]])cypress(...p);
 function angel(x,y,mirror){block(x-10,y-9,20,11);object(y,g=>{shadow(g,x,y,25);stamp(g,'angel',x-11,y-31,mirror);});}
 angel(72,154,false);angel(320,112,true);
 // Quiet water basin on weathered stone. Only the basin blocks walking.
 for(let y=139;y<=179;y++)for(let x=155;x<=213;x++){
   const d=((x-184)/29)**2+((y-159)/20)**2;
   if(d<1)R(x,y,1,1,d>.85?'#b7a795':d>.72?'#343b41':'#2a3d55');
 }
 block(161,147,46,29);
 object(174,g=>{
   stamp(g,'water',153,149);stamp(g,'water',170,151);
   rect(g,158,166,52,2,'#858079');rect(g,160,168,48,3,'#555962');
   rect(g,182,137,4,23,'#858079');rect(g,182,137,1,23,'#b7a795');
   rect(g,176,137,16,2,'#b7a795');rect(g,179,135,10,2,'#858079');
   const q=Math.floor(anim*8)%10;
   for(let i=0;i<3;i++){let y=140+(q+i*5)%14;rect(g,181-Math.floor((y-140)/2),y,1,2,'#bdd0c5');rect(g,187+Math.floor((y-140)/2),y,1,1,'#8098a9');}
   rect(g,167+q,159,4,1,'#bdd0c5');rect(g,197-q,163,3,1,'#8098a9');
 },true);
 function lantern(x,y){block(x-3,y-3,6,6);object(y,g=>stamp(g,'lamp',x-5,y-19));lamps.push([x,y-12]);
   // Indexed light pools: hard pixel boundaries, a few warm paving highlights.
   for(let yy=y-5;yy<y+11;yy++)for(let xx=x-16;xx<x+17;xx++){
     if(xx<0||xx>=W||yy<0||yy>=H||walk[yy*W+xx]!==2)continue;
     const d=((xx-x)/16)**2+((yy-y-2)/8)**2;
     if(d<.47)R(xx,yy,1,1,'#75624f');else if(d<1&&(xx+yy)%2===0)R(xx,yy,1,1,'#65594b');
   }
 }
 for(let p of [[147,106],[221,106],[56,195],[332,198],[153,246],[230,226]])lantern(...p);
 for(let [x,y] of [[111,126],[127,211],[144,230],[245,203],[288,130],[301,203],[90,213],[177,252]])stamp(g,'petals',x,y);
}
function drawTitle(g){
  // Hand-arranged scanline contours and silhouettes, drawn at the native game resolution.
  const r=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
  function shape(points,color){
    const low=Math.min(...points.map(p=>p[1])),high=Math.max(...points.map(p=>p[1]));
    for(let y=low;y<=high;y++){const xs=[];for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[c,d]=points[j];if((b>y)!==(d>y))xs.push(a+(y-b)*(c-a)/(d-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)r(a,y,b-a+1,1,color);}}
  }
  r(0,0,384,272,'#182438');
  for(let y=0;y<180;y++)r(0,y,384,1,y<46?'#182438':y<82?'#25334a':y<114?'#35465a':y<145?'#47617a':'#555962');
  const clouds=[[[0,33],[25,31],[39,24],[61,27],[84,34],[123,35],[144,40],[110,43],[72,41],[48,45],[0,45]],[[175,88],[208,80],[228,81],[245,76],[264,80],[292,85],[335,81],[384,87],[384,95],[335,96],[304,92],[270,97],[229,91]],[[2,112],[39,106],[54,101],[91,105],[113,112],[149,115],[132,119],[73,117],[30,121],[0,119]]];
  for(const p of clouds)shape(p,'#2a3d55');
  for(let y=-34;y<=34;y++){const w=Math.floor(Math.sqrt(34*34-y*y));r(290-w,57+y,w*2+1,1,'#f4d5a4');}
  shape([[267,42],[278,35],[286,37],[283,45],[272,48]],'#d5bba0');
  shape([[302,66],[311,58],[317,64],[314,72],[303,75],[296,71]],'#d5bba0');
  shape([[279,76],[285,72],[294,76],[291,82],[281,81]],'#d5bba0');
  for(const [x,y,w] of [[207,91,19],[230,93,28],[259,92,23],[304,87,17],[326,89,22]])r(x,y,w,1,'#47617a');
  for(let [x,y] of [[22,19],[58,40],[109,14],[150,29],[190,13],[226,26],[347,19],[367,55]])r(x,y,1,1,'#bdd0c5');
  shape([[0,118],[17,111],[34,115],[60,91],[83,100],[94,118],[121,108],[153,92],[172,106],[190,117],[220,99],[247,108],[270,124],[295,111],[326,97],[350,111],[384,91],[384,272],[0,272]],'#35465a');
  shape([[0,148],[26,128],[43,134],[58,141],[78,124],[108,143],[124,151],[145,143],[169,123],[192,132],[219,146],[250,129],[278,137],[311,124],[343,144],[384,128],[384,272],[0,272]],'#25334a');
  shape([[0,178],[31,166],[61,178],[91,165],[124,181],[153,165],[179,161],[201,174],[230,162],[262,176],[293,168],[330,183],[357,165],[384,172],[384,272],[0,272]],'#182438');
  // Dark crag under the manor, irregular outline and cool exposed rock faces.
  shape([[197,154],[220,144],[255,143],[279,150],[321,149],[360,155],[374,174],[356,188],[355,201],[339,218],[329,233],[301,245],[284,272],[185,272],[193,248],[173,239],[180,213],[189,201],[183,186]],'#111820');
  shape([[201,159],[229,150],[265,150],[246,161],[228,182],[235,190],[214,211],[204,237],[188,244],[198,216],[195,198],[205,181],[195,172]],'#38414a');
  shape([[277,153],[305,154],[290,165],[276,191],[281,202],[260,222],[260,239],[242,254],[246,226],[258,205],[254,195],[267,176]],'#2a3d55');
  shape([[342,157],[363,162],[369,175],[349,192],[350,200],[331,213],[329,230],[306,242],[315,223],[316,203],[335,192],[328,180]],'#38414a');
  for(let p of [[[209,164],[218,160],[215,171],[204,182]],[[270,173],[279,166],[276,179],[264,191]],[[341,173],[352,168],[349,179],[339,187]],[[216,198],[223,191],[217,207],[209,215]]])shape(p,'#555962');
  // Distant building mass, crenellations, slender buttresses and uneven rooflines.
  function tower(x,top,w,bottom,lit=true){
    const roof=Math.max(18,Math.round(w*1.18));
    r(x,top+roof,w,bottom-top-roof,'#202a32');r(x+2,top+roof,2,bottom-top-roof,'#38414a');
    r(x+w-3,top+roof,3,bottom-top-roof,'#111820');
    for(let y=0;y<roof;y++){const half=Math.max(1,Math.floor(y*w/(roof*1.65)));r(x+Math.floor(w/2)-half,top+y,half*2,1,'#111820');if(y>6)r(x+Math.floor(w/2)-half+1,top+y,1,1,'#555962');}
    r(x+Math.floor(w/2),top-4,1,5,'#b7a795');r(x-2,top+roof,w+4,2,'#555962');r(x,top+roof+2,w,2,'#38414a');
    for(let y=top+roof+8;y<bottom-8;y+=19){const a=x+Math.floor(w/2)-2;r(a,y,5,10,'#111820');r(a+1,y+1,3,8,lit?'#bc744b':'#38414a');if(lit)r(a+1,y+2,1,5,'#e9a565');}
    r(x,bottom-3,w,3,'#38414a');
  }
  r(218,103,143,49,'#202a32');r(249,82,65,70,'#202a32');
  shape([[242,83],[273,58],[316,83]],'#111820');r(242,83,73,2,'#555962');
  for(let x of [223,232,241,316,325,334,343,352]){r(x,100,5,5,'#202a32');r(x,105,2,42,'#38414a');}
  tower(205,74,17,152,false);tower(229,51,20,153);tower(269,24,24,153);tower(306,48,19,153);tower(344,76,18,157);
  for(let [x,y] of [[251,97],[259,116],[296,97],[331,116]]){r(x,y,5,15,'#111820');r(x+1,y+3,3,10,'#bc744b');r(x+1,y+4,1,6,'#f4d5a4');}
  r(219,148,142,3,'#555962');
  // In the foreground, a framing branch grows from the ground, not disconnected icons.
  shape([[0,0],[17,0],[16,28],[27,48],[19,73],[12,103],[17,137],[10,169],[16,207],[29,241],[47,272],[0,272]],'#111820');
  shape([[5,5],[9,27],[17,48],[11,74],[5,105],[10,138],[5,169],[11,206],[19,236],[35,272],[28,272],[12,243],[3,214],[0,185],[0,0]],'#47312c');
  shape([[11,47],[23,34],[42,25],[68,22],[90,10],[99,8],[87,19],[67,29],[46,31],[29,45],[16,59]],'#111820');
  shape([[16,70],[32,54],[50,49],[71,37],[80,39],[64,50],[47,58],[33,64],[18,80]],'#47312c');
  shape([[0,0],[105,0],[96,8],[83,6],[69,15],[57,12],[47,21],[29,18],[14,27],[0,21]],'#351e2a');
  for(const [x,y] of [[0,0],[20,-3],[42,-5],[64,-7],[82,-12]])stamp(g,'tree',x,y);
  // Small foreground foliage clusters root into a continuous lower silhouette.
  shape([[0,242],[19,239],[37,248],[50,245],[72,256],[86,254],[104,267],[121,263],[143,272],[0,272]],'#111820');
  shape([[384,223],[366,229],[352,244],[338,241],[318,256],[303,266],[279,272],[384,272]],'#111820');
  for(let [x,y] of [[9,238],[27,249],[48,253],[73,259],[335,249],[352,239],[370,232]]){stamp(g,'leaf',x,y);stamp(g,'rose',x+2,y-5);}
  for(let [x,y] of [[159,163],[172,170],[185,178],[366,178]])stamp(g,'cypress',x,y);
}
