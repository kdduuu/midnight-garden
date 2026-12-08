// Tile composition, collision layout and title scene. All sprites use indexed pixel art.
function buildCourtyard(){
  const g=bg;
  const grid=Array.from({length:17},()=>Array(24).fill('g'));
  function area(x,y,w,h,value){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(grid[j]&&i>=0&&i<24)grid[j][i]=value;}
  area(0,0,24,5,'#');area(8,5,7,2,'.');area(3,7,19,2,'.');area(3,9,3,4,'.');
  area(7,9,10,4,'.');area(19,9,3,4,'.');area(3,13,19,2,'.');area(10,15,4,2,'.');
  area(6,11,2,3,'.');area(17,10,3,3,'.');area(8,6,8,1,'.');area(15,6,4,1,'.');
  // The path is built from hand-painted stone tiles, with stepped edges and shaded moss.
  for(let y=5;y<17;y++)for(let x=0;x<24;x++){
    const t=grid[y][x];stamp(g,t==='.'?'stone':'grass',x*16,y*16,(x+y)%2===1);
    if(t==='g' && (x*7+y*3)%4===0)stamp(g,'leaf',x*16+1,y*16+3,(x+y)%2===0);
    if(t==='.' && grid[y-1]?.[x]==='g')rect(g,x*16,y*16,16,2,'#263e3a');
  }
  // An old manor with recessed wings, separate buttresses and arched glass.
  rect(g,0,0,W,80,'#182438');
  for(let x=0;x<W;x+=16)for(let y=16;y<80;y+=16)stamp(g,'masonry',x,y);
  rect(g,0,0,W,4,'#111820');
  for(let x=0;x<W;x+=16){rect(g,x,4,13,4,'#38414a');rect(g,x,8,16,1,'#858079');}
  // The central entrance projects forward, with flanking wings set back.
  for(let x=112;x<256;x+=16)for(let y=0;y<80;y+=16)stamp(g,'masonry',x,y);
  for(let x of [0,102,258,372]){rect(g,x,0,12,80,'#202a32');stamp(g,'column',x,4);stamp(g,'column',x,32);stamp(g,'column',x,52);}
  for(let x of [21,49,79,125,236,280,310,340]){
    stamp(g,'window',x,22+(x%3)*3);
    rect(g,x-1,48+(x%3)*3,18,2,'#b7a795');
  }
  for(let x of [117,255])stamp(g,'column',x,43);
  // A recessed pointed entrance built from a stepped, mirrored stone arch.
  for(let yy=0;yy<53;yy++){
    const half=yy<23?Math.floor(yy*21/23)+2:23;
    rect(g,184-half-4,11+yy,(half+4)*2,1,'#858079');
    rect(g,184-half-2,11+yy,(half+2)*2,1,'#555962');
    rect(g,184-half,11+yy,half*2,1,'#111820');
  }
  for(let x=166;x<=202;x+=6){rect(g,x,35,2,27,'#555962');rect(g,x,35,1,27,'#858079');}
  rect(g,162,51,44,2,'#555962');stamp(g,'crest',178,26);
  for(let i=0;i<4;i++){rect(g,153-i*4,64+i*4,62+i*8,4,'#38414a');rect(g,153-i*4,64+i*4,62+i*8,1,'#858079');}
  for(let x of [13,94,268,356])stamp(g,'ivy',x,49,x%2===0);
  block(0,0,W,82);
  // Rose borders have hand-painted leaves, stems and contrasting flower heads.
  function border(x,y,w,h,variant=0){
    block(x+3,y+4,w-6,h-8);
    for(let yy=y;yy<y+h;yy+=10)for(let xx=x;xx<x+w;xx+=12){
      const n=(xx*13+yy*7+variant)%9;
      stamp(g,'leaf',xx,yy,n%2===0);
      if(n<5)stamp(g,n===0?'lily':'rose',xx+2,yy-4,n%2===1);
    }
  }
  border(0,91,33,37);border(47,83,53,19);border(276,82,64,20,2);
  border(95,151,20,48,3);border(254,153,39,45,5);
  border(4,200,37,57,7);border(345,150,30,65,2);
  border(63,245,78,25,4);border(231,245,86,25,3);
  function tree(x,y,mirror=false){block(x-5,y-7,10,9);object(y,g=>{stamp(g,'tree',x-16,y-24,mirror);});}
  function cypress(x,y){block(x-4,y-5,8,7);object(y,g=>stamp(g,'cypress',x-7,y-20));}
  tree(28,149);tree(352,126,true);tree(44,235,true);tree(342,245);
  for(let p of [[39,95],[109,109],[268,105],[348,94],[19,188],[366,198],[142,255],[242,255]])cypress(...p);
  function angel(x,y,mirror){block(x-10,y-9,20,11);object(y,g=>stamp(g,'angel',x-11,y-31,mirror));}
  angel(77,151,false);angel(320,112,true);
  // Fountain courtyard: water and a carved pedestal. The collision is only the basin.
  for(let y=129;y<188;y++)for(let x=144;x<224;x++){
    const dx=(x-184)/40,dy=(y-158)/29;const d=dx*dx+dy*dy;
    if(d<1)rect(g,x,y,1,1,d>.87?'#b7a795':d>.73?'#38414a':'#555962');
  }
  block(163,146,42,31);
  object(174,g=>{
    stamp(g,'water',154,146);stamp(g,'water',169,151);
    rect(g,158,167,52,3,'#555962');rect(g,159,170,50,3,'#38414a');
    rect(g,182,137,4,23,'#858079');rect(g,182,137,1,23,'#b7a795');
    rect(g,177,137,14,2,'#b7a795');rect(g,180,135,8,2,'#858079');
    const q=Math.floor(anim*9)%10;
    for(let i=0;i<4;i++){let y=140+(q+i*3)%15;rect(g,181-Math.floor((y-140)/2),y,1,2,'#bdd0c5');rect(g,187+Math.floor((y-140)/2),y,1,1,'#8098a9');}
    rect(g,167+q,159,4,1,'#bdd0c5');rect(g,197-q,163,3,1,'#8098a9');
  },true);
  function lantern(x,y){block(x-3,y-3,6,6);object(y,g=>stamp(g,'lamp',x-5,y-19));lamps.push([x,y-14]);}
  for(let p of [[147,106],[221,106],[56,195],[332,198],[153,246],[230,226]])lantern(...p);
  // Fallen petals are sparse, intentionally placed accents rather than noise.
  for(let [x,y] of [[108,126],[112,129],[131,215],[147,218],[241,204],[297,123],[301,128],[320,217],[87,221]]){rect(g,x,y,2,1,'#923b45');rect(g,x,y-1,1,1,'#c65b52');}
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
