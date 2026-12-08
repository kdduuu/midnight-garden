// Courtyard composition recovered from edd2c39; retain its paths, gardens, trees and palette.
// Only selected architectural, statuary and pixel-edge details are refined.
function buildCourtyard(){
  const g=bg, ink='#101321', stone=['#29283a','#403b4e','#625769','#918078','#c0a28b'];
  const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
  function poly(g,pts,c){let lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){let [a,b]=pts[i],[d,e]=pts[j];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){let a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)rect(g,a,y,b-a+1,1,c);}}}
  R(0,0,W,H,'#15282c');
  // Moonlit horizon, tiered silhouettes, warm windows in an old manor.
  for(let y=0;y<76;y++)R(0,y,W,1,['#17192f','#21253d','#30334b','#4a3b4b'][Math.min(3,Math.floor(y/19))]);
  ellipse(g,313,36,23,23,'#aa9c92');ellipse(g,312,35,21,21,'#e5d3b8');ellipse(g,305,27,5,3,'#cdbba8');ellipse(g,320,42,6,4,'#cdbba8');
  for(let i=0;i<36;i++){let x=Math.floor(rand()*W),y=4+Math.floor(rand()*35);R(x,y,1,1,'#9c9aac');}
  poly(g,[[0,66],[0,49],[30,36],[56,52],[89,34],[130,59],[182,39],[230,58],[275,44],[335,55],[384,31],[384,77]],'#23263a');
  // Distant spires show through the open skyline behind the original manor.
  for(const [x,y,w,h] of [[278,25,12,34],[293,17,10,36],[332,18,12,38],[346,30,7,25]]){
    R(x,y+9,w,h-9,'#24283a');
    for(let k=0;k<10;k++){const a=Math.max(1,Math.floor(k*w/20));R(x+Math.floor(w/2)-a,y+k,a*2,1,'#24283a');}
    R(x+Math.floor(w/2),y-3,1,4,'#414253');
    R(x+Math.floor(w/2),y+15,1,3,'#806353');
  }
  // Distant chapel silhouettes sit behind the existing facade, not in the playable garden.
  // No random draws: keep the exact seeded foliage and stone arrangement.
  function distantSpire(x,top,w,bottom,tone){
    const c=x+Math.floor(w/2),roof=Math.max(8,Math.floor(w*1.3));
    for(let j=0;j<roof;j++){
      const a=Math.max(0,Math.floor(Math.pow(j/roof,1.45)*w/2));
      R(c-a,top+j,2*a+1,1,tone);
    }
    R(x,top+roof,w,Math.max(0,bottom-top-roof),tone);
    R(c,top-2,1,3,tone);
    R(x-1,top+roof,w+2,1,tone);
    if(bottom>top+roof+5)R(c,top+roof+3,1,3,'#69545b');
  }
  R(100,18,117,24,'#2c2b41');
  for(const x of [103,115,127,139,151,163,175,187,199])R(x,16,6,3,'#2c2b41');
  distantSpire(111,5,10,35,'#2c2b41');
  distantSpire(135,1,12,36,'#303047');
  distantSpire(181,3,11,37,'#303047');
  distantSpire(207,8,9,38,'#2c2b41');
  distantSpire(280,22,9,48,'#303047');
  distantSpire(341,23,10,51,'#303047');
  // A second, low-contrast ridge of pointed towers, set behind the nearby roofs.
  // The luminous moon stays unobstructed; these pixels do not affect collision or terrain.
  R(0,37,75,13,'#26263c');
  for(let x of [4,17,29,42,56])R(x,34,5,4,'#26263c');
  distantSpire(5,18,11,48,'#2e2c43');
  distantSpire(34,12,12,49,'#303047');
  distantSpire(53,20,8,47,'#2e2c43');
  R(219,32,53,14,'#2b2b42');
  distantSpire(226,14,11,49,'#33334a');
  distantSpire(263,12,9,49,'#2e2c43');
  function masonry(x,y,w,h){R(x,y,w,h,stone[0]);for(let yy=y;yy<y+h;yy+=7){for(let xx=x-((yy-y)/7%2)*7;xx<x+w;xx+=14){let a=Math.max(x,xx),b=Math.min(x+w,xx+13);if(b<=a)continue;R(a,yy,b-a,Math.min(6,y+h-yy),stone[1+Math.floor(rand()*2)]);R(a,yy,b-a,1,stone[2]);}}}
  function arch(x,y,w,h,lit){
    const cx=x+Math.floor(w/2), half=Math.floor(w/2);
    for(let j=0;j<h;j++){
      const a=j<13?Math.max(0,Math.floor(half*Math.pow(j/13,.72))):half;
      R(cx-a,y+j,2*a+1,1,stone[1]);
      if(a>1)R(cx-a+1,y+j,2*a-1,1,stone[3]);
      if(a>3)R(cx-a+3,y+j,2*a-5,1,lit?'#4c3039':ink);
    }
    if(lit){
      R(cx-2,y+13,5,h-14,'#a76655');R(cx-1,y+14,2,h-17,'#d99c6d');
      R(cx,y+9,1,h-9,'#392b42');R(cx-4,y+20,9,1,'#392b42');
      R(x-1,y+h, w+3,2,stone[3]);
    }
  }
  function tower(x,w,top){masonry(x,top+23,w,76-top-23);poly(g,[[x-4,top+24],[x+w/2,top],[x+w+4,top+24]],'#101522');poly(g,[[x-1,top+22],[x+w/2,top+3],[x+w/2+4,top+22]],'#4c465b');R(x+w/2,top-4,1,7,'#c2a17a');R(x-3,top+23,w+6,3,stone[3]);arch(x+Math.floor(w/2)-7,top+31,14,24,true);}
  masonry(0,46,W,29);masonry(81,25,164,50);poly(g,[[73,28],[111,13],[215,13],[252,28]],'#171824');R(82,27,162,2,'#8b6e73');
  for(let x of [89,119,198,228])arch(x,34,16,32,true);
  tower(14,30,9);tower(58,24,2);tower(246,25,10);tower(354,25,16);
  arch(145,30,38,45,false);for(let x=151;x<181;x+=5)R(x,48,1,24,'#82717b');R(149,59,33,2,'#8f7372');R(149,70,33,2,'#8f7372');
  // Fine wrought-iron arches between the existing bars, inspired by old estate gates.
  for(let x=151;x<176;x+=5){line(g,x,51,x+2,47,'#82717b');line(g,x+2,47,x+5,51,'#82717b');R(x+2,57,1,2,'#b09a86');}
  R(163,47,1,25,'#aa9282');R(160,61,7,1,'#aa9282');R(163,58,1,7,'#aa9282');
  // Two wine-and-amber stained-glass lancets, at the original window positions.
  for(const x of [89,228]){
    const cx=x+8;
    R(cx-2,49,5,10,'#72394e');R(cx-2,50,2,4,'#b55263');
    R(cx+1,54,2,4,'#c48863');R(cx,48,1,12,'#392b42');
    R(cx-2,53,5,1,'#392b42');
    R(cx-2,60,5,3,'#543447');R(cx+1,60,1,2,'#916775');
  }
  for(let x of [2,45,80,137,186,240,275,337,380]){R(x,47,5,29,'#252436');R(x,47,2,28,'#9e8581');R(x-2,72,9,4,'#6e6271');}
  // A compact rose-window relief and two little stone gargoyles flank the gate.
  const tracery=[
    '...sss...','..shhhs..','.shdsdhs.','shdldldhs','shslsls hs'.replace(' ',''),
    'shdldldhs','.shdsdhs.','..shhhs..','...sss...'
  ];
  const carved={s:'#403b4e',h:'#918078',d:'#29283a',l:'#b09a86'};
  function detail(rows,x,y,palette,mirror=false){
    rows.forEach((row,j)=>[...row].forEach((p,i)=>{
      if(p!=='.')R(x+(mirror?row.length-1-i:i),y+j,1,1,palette[p]);
    }));
  }
  detail(tracery,160,18,carved);
  const gargoyle=[
    '.d.......d.','.dd.....dd.','.dhd...dhd.','..dhdsdhd..',
    '..dshhsd...','...shhss...','....shd....','...dhsd....',
    '..dshssd...','.dddddddd..'
  ];
  detail(gargoyle,132,38,carved);
  detail(gargoyle,183,38,carved,true);
  for(const [x,y] of [[29,3],[258,4],[366,10]]){
    R(x,y,1,7,'#ad9384');R(x-2,y+2,5,1,'#ad9384');
  }
  // Reliefs and recessed stonework enrich the facade without replacing it.
  for(let x of [92,122,201,231]){R(x,31,8,1,'#ac8d7c');R(x+3,29,2,3,'#9a7e79');}
  for(let x of [14,58,246,354]){R(x+2,56,1,14,'#9a807c');R(x+3,69,8,2,'#242236');}
  for(let x of [32,103,212,279,340]){R(x,75,9,1,'#ccab94');}
  R(0,76,W,4,'#aa9282');R(0,80,W,5,'#191c2a');block(0,0,W,85);
  // Broken paving and irregular paths, with a circular fountain court.
  for(let y=85;y<H;y+=5)for(let x=0;x<W;x+=5){R(x,y,5,5,['#142629','#192d30','#1d3635','#233b36'][Math.floor(rand()*4)]);if(rand()<.5)R(x+1,y+2,2,1,'#31473d');}
  // Same original path coordinates and widths; rasterize at native pixel resolution.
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
  const ground=g.getImageData(0,0,W,H).data;for(let y=86;y<H;y+=7)for(let x=4;x<W-3;x+=12){let red=ground[(y*W+x)*4];if(red===64||red===72){R(x,y,6+Math.floor(rand()*5),1,'#68606a');R(x+2,y+2,2,1,'#302f3d');}}
  for(let k=0;k<12;k++){let a=k*Math.PI/6,x=Math.round(184+43*Math.cos(a)),y=Math.round(162+32*Math.sin(a));poly(g,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],'#b29a80');R(x,y,1,1,'#e0c5a4');}
  for(let [x,y] of [[32,74],[126,74],[244,74],[370,74]]){for(let i=0;i<22;i++){let xx=x+Math.round(Math.sin(i*.41)*4),yy=y-i;R(xx,yy,1,3,'#2c4a3d');if(i%3===0){R(xx-3,yy,3,2,'#365644');R(xx+1,yy-1,3,2,'#59704c');}}}
  function rose(g,x,y,c){rect(g,x,y,1,5,'#41644c');rect(g,x-2,y+2,2,1,'#67875c');rect(g,x+1,y+3,2,1,'#35543e');rect(g,x-2,y-2,5,3,'#4e1d30');rect(g,x-1,y-3,3,4,c);rect(g,x-2,y-1,5,1,c);rect(g,x,y-2,1,1,c==='#ead1b7'?'#fff0cd':'#ed8992');}
  function thicket(x,y,rx,ry,palette){ellipse(g,x,y,rx+2,ry+2,'#0e1b23');ellipse(g,x,y,rx,ry,palette[0]);for(let n=0;n<rx*ry/3;n++){let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;if((a/rx)**2+(b/ry)**2>1)continue;R(x+a,y+b,2+Math.floor(rand()*3),2,palette[1+Math.floor(rand()*(palette.length-1))]);}for(let i=0;i<rx/2;i++){let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;if((a/rx)**2+(b/ry)**2<.85)rose(g,x+a,y+b,['#b73750','#d05265','#ead1b7','#922c48'][Math.floor(rand()*4)]);}}
  for(let [x,y,rx,ry] of [[104,171,29,20],[272,179,32,23],[95,96,23,9],[288,101,25,12],[126,251,19,10],[267,252,23,13],[32,195,20,29],[350,234,19,18]])thicket(x,y,rx,ry,['#203d35','#305445','#496044','#5b754d']);
  // A few lilies and fern tips along the edges, not a new garden layout.
  for(const [x,y] of [[82,162],[114,181],[260,168],[290,181],[23,200],[117,248],[263,246]]){
    stamp(g,'lily',x,y);
  }
  for(const [x,y] of [[15,219],[53,176],[99,190],[289,205],[352,249]])stamp(g,'fern',x,y,x%2===0);
  function cypress(x,y,h){block(x-5,y-5,10,7);object(y,g=>{ellipse(g,x+3,y,10,4,'#10202a');rect(g,x-2,y-h+9,4,h-8,'#44313b');poly(g,[[x,y-h],[x-8,y-h/2],[x-9,y-7],[x,y-2],[x+9,y-7],[x+8,y-h/2]],'#10252c');poly(g,[[x-1,y-h+4],[x-6,y-h/2],[x-6,y-9],[x,y-5],[x+3,y-12],[x+2,y-h/2]],'#345445');for(let k=8;k<h-7;k+=5)rect(g,x-3,y-h+k,3,2,'#557052');});}
  for(let [x,y,h] of [[10,133,43],[69,106,32],[125,108,31],[218,110,39],[327,112,38],[375,149,42],[15,261,39],[369,266,45]])cypress(x,y,h);
  function autumn(x,y){block(x-6,y-5,12,8);object(y,g=>{ellipse(g,x+6,y,24,7,'#10202a');rect(g,x-3,y-37,7,38,'#38252e');rect(g,x-2,y-31,2,30,'#94615a');line(g,x,y-17,x-18,y-39,'#563641');line(g,x,y-24,x+15,y-45,'#563641');for(let [a,b,r,s] of [[-14,-38,17,13],[5,-48,20,14],[19,-35,15,13],[-2,-30,21,16]]){ellipse(g,x+a,y+b,r,s,'#47283b');ellipse(g,x+a-1,y+b-2,r-2,s-2,'#8a3c48');}let z=12345+x;for(let n=0;n<150;n++){z=(Math.imul(z,1664525)+1013904223)>>>0;let a=z%55-27;z=(Math.imul(z,1664525)+1013904223)>>>0;let b=z%36-59;if((a/28)**2+((b+40)/20)**2<1)rect(g,x+a,y+b,2+z%3,2,['#a6504b','#bf7255','#783747','#d78c65'][z%4]);}});}
  autumn(40,173);autumn(343,195);
  // Keep the original statue placements; a drawn angel and raised plinth replace abstract wings.
  function statue(x,y){
    block(x-9,y-7,18,10);
    object(y,g=>{
      ellipse(g,x+5,y+1,15,5,'#10202a');
      rect(g,x-12,y-8,24,8,stone[0]);rect(g,x-13,y-9,26,3,stone[3]);
      rect(g,x-9,y-16,18,8,stone[2]);rect(g,x-7,y-14,1,5,stone[4]);
      stamp(g,'angel',x-11,y-47,x>200);
    });
  }
  statue(78,204);statue(307,113);
  block(164,154,40,20);object(177,g=>{ellipse(g,184,174,29,13,'#151d2b');ellipse(g,184,169,28,12,stone[2]);ellipse(g,184,166,28,11,stone[4]);ellipse(g,184,165,24,8,'#23384b');ellipse(g,184,165,21,6,'#3e6371');rect(g,181,138,6,25,stone[3]);rect(g,181,139,2,22,stone[4]);ellipse(g,184,139,12,4,stone[3]);ellipse(g,184,137,10,3,stone[4]);ellipse(g,184,137,7,2,'#4d7480');rect(g,183,130,3,8,stone[4]);let q=Math.floor(anim*12)%14;for(let j=0;j<6;j++){let d=(q+j*3)%18;rect(g,184+(j%2?1:-1)*(5+Math.floor(d/3)),141+d,1,2,'#bad5c5');}rect(g,169+q,165,5,1,'#a4b9b1');},true);
  function lamp(x,y){lamps.push([x,y-17]);block(x-3,y-3,6,6);object(y,g=>{ellipse(g,x,y,6,3,'#12202a');rect(g,x-1,y-17,3,18,'#292637');rect(g,x,y-15,1,15,'#9b7869');rect(g,x-5,y-23,11,3,'#41313b');rect(g,x-4,y-20,9,10,'#97624e');rect(g,x-2,y-19,5,7,'#ffd18a');rect(g,x,y-19,1,7,'#fff0c3');rect(g,x-5,y-10,11,2,'#3d303b');rect(g,x-2,y-25,5,2,'#b18c70');});}
  for(let p of [[145,105],[205,112],[116,203],[253,206],[154,243],[232,242],[329,153]]){
    lamp(...p);
    const [x,y]=p;
    // Selective warm pixels on the stone, no blurred halo.
    for(let yy=y-2;yy<=y+4;yy++)for(let xx=x-8;xx<=x+8;xx++){
      const d=((xx-x)/8)**2+((yy-y-1)/4)**2;
      if(d<.55&&(xx+yy)%2===0)R(xx,yy,1,1,'#89705f');
      else if(d<1&&(xx+yy)%3===0)R(xx,yy,1,1,'#685756');
    }
  }
}

function drawTitle(g){
  // Hand-arranged scanline contours and silhouettes, drawn at the native game resolution.
  const r=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
  function shape(points,color){
    const low=Math.min(...points.map(p=>p[1])),high=Math.max(...points.map(p=>p[1]));
    for(let y=low;y<=high;y++){const xs=[];for(let i=0,j=points.length-1;i<points.length;j=i++){const [a,b]=points[i],[c,d]=points[j];if((b>y)!==(d>y))xs.push(a+(y-b)*(c-a)/(d-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)r(a,y,b-a+1,1,color);}}
  }
  r(0,0,384,272,'#182438');
  // Subdued night colours, short dither transitions rather than broad hard bands.
  const bands=['#171b30','#22243a','#303247','#414052','#54505b'];
  for(let y=0;y<180;y++)for(let x=0;x<384;x++){
    const a=Math.min(4,Math.floor(y/38)),t=y%38;
    const k=a<4&&t>28&&((x*3+y*5)%10)<t-28?a+1:a;
    r(x,y,1,1,bands[k]);
  }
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
  // Distant abbey and forest silhouettes give the valley a sense of scale.
  function farTower(x,y,w,b,c){
    r(x,y+8,w,b-y-8,c);
    for(let j=0;j<9;j++){const a=Math.max(0,Math.floor(j*w/16));r(x+Math.floor(w/2)-a,y+j,a*2+1,1,c);}
    r(x+Math.floor(w/2),y-2,1,3,c);
  }
  r(132,135,64,25,'#23283b');
  for(let x=134;x<191;x+=10)r(x,132,5,4,'#23283b');
  farTower(137,116,9,161,'#262a40');farTower(153,107,11,161,'#262a40');farTower(178,121,9,161,'#262a40');
  // Far treetops along the valley rim, in small connected pixel clusters.
  for(let i=0;i<21;i++){const x=5+i*10,y=174+Math.round(Math.sin(i*.9)*8),h=7+(i*7)%9;
    for(let k=0;k<h;k++){const a=Math.floor(k/3);r(x-a,y-h+k,a*2+1,1,'#16242e');}
  }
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
    for(let y=0;y<roof;y++){
      const half=Math.max(1,Math.floor(Math.pow(y/roof,1.45)*w/1.65));
      r(x+Math.floor(w/2)-half,top+y,half*2,1,'#111820');
      if(y>6)r(x+Math.floor(w/2)-half+1,top+y,1,1,'#555962');
    }
    r(x+Math.floor(w/2)-2,top-2,5,1,'#858079');
    r(x+Math.floor(w/2),top-4,1,5,'#b7a795');r(x-2,top+roof,w+4,2,'#555962');r(x,top+roof+2,w,2,'#38414a');
    for(let y=top+roof+8;y<bottom-8;y+=19){const a=x+Math.floor(w/2)-2;r(a,y,5,10,'#111820');r(a+1,y+1,3,8,lit?'#bc744b':'#38414a');if(lit)r(a+1,y+2,1,5,'#e9a565');}
    r(x,bottom-3,w,3,'#38414a');
  }
  r(218,103,143,49,'#202a32');r(249,82,65,70,'#202a32');
  shape([[242,83],[273,58],[316,83]],'#111820');r(242,83,73,2,'#555962');
  for(let x of [223,232,241,316,325,334,343,352]){r(x,100,5,5,'#202a32');r(x,105,2,42,'#38414a');}
  tower(205,74,17,152,false);tower(229,51,20,153);tower(269,24,24,153);tower(306,48,19,153);tower(344,76,18,157);
  for(let [x,y] of [[251,97],[259,116],[296,97],[331,116]]){r(x,y,5,15,'#111820');r(x+1,y+3,3,10,'#bc744b');r(x+1,y+4,1,6,'#f4d5a4');}
  // The manor has larger pointed openings, shadowed buttresses and warm glass.
  function lancet(x,y,w,h){
    const mid=x+Math.floor(w/2);
    for(let j=0;j<h;j++){const a=j<6?Math.floor(j*w/12):Math.floor(w/2);
      r(mid-a,y+j,a*2+1,1,'#111820');if(a>1)r(mid-a+1,y+j,a*2-1,1,'#79505a');
    }
    r(mid,y+5,1,h-5,'#202a32');r(mid-2,y+11,5,1,'#202a32');
    r(mid-1,y+8,1,3,'#e9a565');r(mid+1,y+13,1,4,'#b87664');
  }
  lancet(251,111,9,24);lancet(297,108,7,22);
  for(const [x,y,h] of [[244,105,44],[260,105,44],[315,108,40],[337,111,36]]){
    r(x,y,2,h,'#111820');r(x+2,y+4,1,h-4,'#38414a');r(x-1,y+h-2,5,2,'#555962');
  }
  for(const [x,y] of [[239,47],[281,20],[315,44]]){r(x,y-4,1,8,'#b7a795');r(x-2,y-2,5,1,'#b7a795');}
  // A chapel window, recessed stone courses and finials keep the castle silhouette readable.
  stamp(g,'crest',256,88);
  for(const [x,y] of [[246,134],[293,132],[326,138]]){r(x,y,14,1,'#38414a');r(x+3,y+4,10,1,'#38414a');}
  r(219,148,142,3,'#555962');
  // In the foreground, a framing branch grows from the ground, not disconnected icons.
  shape([[0,0],[17,0],[16,28],[27,48],[19,73],[12,103],[17,137],[10,169],[16,207],[29,241],[47,272],[0,272]],'#111820');
  shape([[5,5],[9,27],[17,48],[11,74],[5,105],[10,138],[5,169],[11,206],[19,236],[35,272],[28,272],[12,243],[3,214],[0,185],[0,0]],'#47312c');
  shape([[11,47],[23,34],[42,25],[68,22],[90,10],[99,8],[87,19],[67,29],[46,31],[29,45],[16,59]],'#111820');
  shape([[16,70],[32,54],[50,49],[71,37],[80,39],[64,50],[47,58],[33,64],[18,80]],'#47312c');
  shape([[0,0],[105,0],[96,8],[83,6],[69,15],[57,12],[47,21],[29,18],[14,27],[0,21]],'#351e2a');
  for(const [x,y] of [[0,-2],[19,0],[39,-3],[61,-7],[82,-9]])stamp(g,'boughShade',x,y);
  // Small foreground foliage clusters root into a continuous lower silhouette.
  shape([[0,242],[19,239],[37,248],[50,245],[72,256],[86,254],[104,267],[121,263],[143,272],[0,272]],'#111820');
  shape([[384,223],[366,229],[352,244],[338,241],[318,256],[303,266],[279,272],[384,272]],'#111820');
  for(let [x,y] of [[9,238],[27,249],[48,253],[73,259],[335,249],[352,239],[370,232]]){stamp(g,'leaf',x,y);stamp(g,'rose',x+2,y-5);}
  // Fine rocky edges and foreground stems tie the landscape to the garden palette.
  for(const [x,y,w] of [[207,186,7],[218,212,5],[276,194,8],[325,203,7],[304,231,6]]){r(x,y,w,1,'#47617a');r(x+1,y+1,3,1,'#38414a');}
  for(let [x,y] of [[159,163],[172,170],[185,178],[366,178]])stamp(g,'cypress',x,y);
  stamp(g,'fern',19,252);stamp(g,'fern',353,249,true);
  // Small dark crimson foliage clusters tie the cliff to the courtyard, not a new art style.
  for(const [x,y] of [[205,160],[221,153],[346,156],[358,169],[190,234],[317,230]])stamp(g,'boughShade',x,y,x>300);
}
