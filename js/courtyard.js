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
  // A dedicated opening: a distant castle, moon, woods and a quiet valley.
  rect(g,0,0,384,272,'#111820');
  for(let y=0;y<156;y++)rect(g,0,y,384,1,y<52?'#182438':y<98?'#2a3d55':'#38414a');
  for(let y=-31;y<=31;y++){const w=Math.floor(Math.sqrt(31*31-y*y));rect(g,280-w,54+y,w*2+1,1,'#f4d5a4');}
  for(let [x,y,w,h] of [[264,35,8,4],[286,42,9,5],[274,65,10,4],[292,72,6,3]])rect(g,x,y,w,h,'#b7a795');
  for(let [x,y] of [[22,19],[58,40],[109,14],[150,29],[190,13],[226,26],[347,19],[367,55]])rect(g,x,y,1,1,'#bdd0c5');
  // Stepped skyline, no gradients or filtering.
  const ridge=[100,105,101,91,84,94,108,113,103,97,91,81,89,103,115,111,103,96,100,110,115,104,95,88,98,113,120,111,105,98,92,84];
  for(let i=0;i<ridge.length;i++)rect(g,i*12,ridge[i],12,272-ridge[i],'#202a32');
  for(let i=0;i<ridge.length;i++)rect(g,i*12,ridge[(i+11)%32]+32,12,272-ridge[(i+11)%32]-32,'#182438');
  function tower(x,top,w,bottom){
    rect(g,x,top+26,w,bottom-top-26,'#202a32');
    for(let y=0;y<26;y++){const half=Math.max(1,Math.floor(y*w/44));rect(g,x+w/2-half,top+y,half*2,1,'#111820');}
    rect(g,x+w/2,top-5,1,6,'#b7a795');
    rect(g,x-3,top+25,w+6,3,'#555962');
    rect(g,x+2,top+28,2,bottom-top-28,'#38414a');
    for(let y=top+34;y<bottom-9;y+=20){rect(g,x+w/2-2,y,4,9,'#111820');rect(g,x+w/2-1,y+2,2,6,'#e9a565');}
  }
  // Asymmetric towers, chapel and connecting wing form a single silhouette.
  rect(g,224,105,128,49,'#202a32');
  rect(g,240,87,65,64,'#202a32');
  for(let x=240;x<302;x+=12)rect(g,x,82,6,5,'#202a32');
  tower(208,61,19,157);tower(239,41,20,157);tower(273,19,26,157);
  tower(306,53,20,157);tower(338,79,17,157);
  for(let x of [253,268,297,324]){rect(g,x,112,5,14,'#111820');rect(g,x+1,115,2,9,'#e9a565');}
  for(let i=0;i<13;i++){rect(g,203+i*12,153+i*2,12,119-i*2,'#111820');}
  for(let i=0;i<12;i++){const x=200+i*13,y=161+i*3;rect(g,x,y,5,9,'#38414a');rect(g,x+3,y+3,6,2,'#555962');}
  for(let [x,y] of [[3,164],[29,179],[53,199],[85,225],[362,186],[333,227]])stamp(g,'cypress',x,y);
  for(let [x,y] of [[0,2],[21,11],[0,24],[27,0],[345,15],[358,36]])stamp(g,'tree',x,y,x>300);
  for(let [x,y] of [[8,240],[23,253],[48,249],[66,263],[345,250],[361,260]]){stamp(g,'leaf',x,y);stamp(g,'rose',x+2,y-5);}
}
