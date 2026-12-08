// Original pixel-art environment. Static scenery is baked by the game renderer.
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
  function masonry(x,y,w,h){R(x,y,w,h,stone[0]);for(let yy=y;yy<y+h;yy+=7){for(let xx=x-((yy-y)/7%2)*7;xx<x+w;xx+=14){let a=Math.max(x,xx),b=Math.min(x+w,xx+13);if(b<=a)continue;R(a,yy,b-a,Math.min(6,y+h-yy),stone[1+Math.floor(rand()*2)]);R(a,yy,b-a,1,stone[2]);}}}
  function arch(x,y,w,h,lit){poly(g,[[x,y+h],[x,y+12],[x+w/2,y],[x+w,y+12],[x+w,y+h]],stone[3]);poly(g,[[x+3,y+h],[x+3,y+13],[x+w/2,y+4],[x+w-3,y+13],[x+w-3,y+h]],lit?'#60404c':ink);if(lit){R(x+6,y+15,w-12,h-16,'#a76655');R(x+w/2-1,y+8,2,h-8,'#392b42');R(x+4,y+20,w-8,2,'#392b42');R(x+7,y+16,2,4,'#e1a775');}}
  function tower(x,w,top){masonry(x,top+23,w,76-top-23);poly(g,[[x-4,top+24],[x+w/2,top],[x+w+4,top+24]],'#101522');poly(g,[[x-1,top+22],[x+w/2,top+3],[x+w/2+4,top+22]],'#4c465b');R(x+w/2,top-4,1,7,'#c2a17a');R(x-3,top+23,w+6,3,stone[3]);arch(x+Math.floor(w/2)-7,top+31,14,24,true);}
  masonry(0,46,W,29);masonry(81,25,164,50);poly(g,[[73,28],[111,13],[215,13],[252,28]],'#171824');R(82,27,162,2,'#8b6e73');
  for(let x of [89,119,198,228])arch(x,34,16,32,true);
  tower(14,30,9);tower(58,24,2);tower(246,25,10);tower(354,25,16);
  arch(145,30,38,45,false);for(let x=151;x<181;x+=5)R(x,48,1,24,'#82717b');R(149,59,33,2,'#8f7372');R(149,70,33,2,'#8f7372');
  for(let x of [2,45,80,137,186,240,275,337,380]){R(x,47,5,29,'#252436');R(x,47,2,28,'#9e8581');R(x-2,72,9,4,'#6e6271');}
  R(0,76,W,4,'#aa9282');R(0,80,W,5,'#191c2a');block(0,0,W,85);
  // Broken paving and irregular paths, with a circular fountain court.
  for(let y=85;y<H;y+=5)for(let x=0;x<W;x+=5){R(x,y,5,5,['#142629','#192d30','#1d3635','#233b36'][Math.floor(rand()*4)]);if(rand()<.5)R(x+1,y+2,2,1,'#31473d');}
  function road(points,width){g.save();g.lineJoin='round';g.lineCap='round';for(let [w,c] of [[width+5,'#0c1922'],[width+2,'#716473'],[width,'#403c4b']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();}g.restore();}
  road([[166,84],[166,111],[184,140],[190,189],[192,272]],34);
  road([[53,118],[89,118],[126,137],[184,145],[246,128],[311,128],[344,157]],28);
  road([[65,247],[91,223],[131,211],[192,205],[252,223],[322,212],[344,157]],32);
  ellipse(g,184,164,55,43,'#131c28');ellipse(g,184,162,53,40,'#746675');ellipse(g,184,162,50,38,'#484451');
  const ground=g.getImageData(0,0,W,H).data;for(let y=86;y<H;y+=7)for(let x=4;x<W-3;x+=12){let red=ground[(y*W+x)*4];if(red===64||red===72){R(x,y,6+Math.floor(rand()*5),1,'#68606a');R(x+2,y+2,2,1,'#302f3d');}}
  for(let k=0;k<12;k++){let a=k*Math.PI/6,x=Math.round(184+43*Math.cos(a)),y=Math.round(162+32*Math.sin(a));poly(g,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],'#b29a80');R(x,y,1,1,'#e0c5a4');}
  for(let [x,y] of [[32,74],[126,74],[244,74],[370,74]]){for(let i=0;i<22;i++){let xx=x+Math.round(Math.sin(i*.41)*4),yy=y-i;R(xx,yy,1,3,'#2c4a3d');if(i%3===0){R(xx-3,yy,3,2,'#365644');R(xx+1,yy-1,3,2,'#59704c');}}}
  function rose(g,x,y,c){rect(g,x,y,1,5,'#41644c');rect(g,x-2,y+2,2,1,'#67875c');rect(g,x+1,y+3,2,1,'#35543e');rect(g,x-2,y-2,5,3,'#502338');rect(g,x-1,y-3,3,4,c);rect(g,x-2,y-1,5,1,c);rect(g,x,y-2,1,1,'#efaf99');}
  function thicket(x,y,rx,ry,palette){ellipse(g,x,y,rx+2,ry+2,'#0e1b23');ellipse(g,x,y,rx,ry,palette[0]);for(let n=0;n<rx*ry/3;n++){let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;if((a/rx)**2+(b/ry)**2>1)continue;R(x+a,y+b,2+Math.floor(rand()*3),2,palette[1+Math.floor(rand()*(palette.length-1))]);}for(let i=0;i<rx/2;i++){let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;if((a/rx)**2+(b/ry)**2<.85)rose(g,x+a,y+b,['#b64059','#e17d83','#ead1b7','#935068'][Math.floor(rand()*4)]);}}
  for(let [x,y,rx,ry] of [[104,171,29,20],[272,179,32,23],[95,96,23,9],[288,101,25,12],[126,251,19,10],[267,252,23,13],[32,195,20,29],[350,234,19,18]])thicket(x,y,rx,ry,['#203d35','#305445','#496044','#5b754d']);
  function cypress(x,y,h){block(x-5,y-5,10,7);object(y,g=>{ellipse(g,x+3,y,10,4,'#10202a');rect(g,x-2,y-h+9,4,h-8,'#44313b');poly(g,[[x,y-h],[x-8,y-h/2],[x-9,y-7],[x,y-2],[x+9,y-7],[x+8,y-h/2]],'#10252c');poly(g,[[x-1,y-h+4],[x-6,y-h/2],[x-6,y-9],[x,y-5],[x+3,y-12],[x+2,y-h/2]],'#345445');for(let k=8;k<h-7;k+=5)rect(g,x-3,y-h+k,3,2,'#557052');});}
  for(let [x,y,h] of [[10,133,43],[69,106,32],[125,108,31],[218,110,39],[327,112,38],[375,149,42],[15,261,39],[369,266,45]])cypress(x,y,h);
  function autumn(x,y){block(x-6,y-5,12,8);object(y,g=>{ellipse(g,x+6,y,24,7,'#10202a');rect(g,x-3,y-37,7,38,'#38252e');rect(g,x-2,y-31,2,30,'#94615a');line(g,x,y-17,x-18,y-39,'#563641');line(g,x,y-24,x+15,y-45,'#563641');for(let [a,b,r,s] of [[-14,-38,17,13],[5,-48,20,14],[19,-35,15,13],[-2,-30,21,16]]){ellipse(g,x+a,y+b,r,s,'#47283b');ellipse(g,x+a-1,y+b-2,r-2,s-2,'#8a3c48');}let z=12345+x;for(let n=0;n<150;n++){z=(Math.imul(z,1664525)+1013904223)>>>0;let a=z%55-27;z=(Math.imul(z,1664525)+1013904223)>>>0;let b=z%36-59;if((a/28)**2+((b+40)/20)**2<1)rect(g,x+a,y+b,2+z%3,2,['#a6504b','#bf7255','#783747','#d78c65'][z%4]);}});}
  autumn(40,173);autumn(343,195);
  function statue(x,y){block(x-9,y-7,18,10);object(y,g=>{ellipse(g,x+5,y+1,15,5,'#10202a');rect(g,x-11,y-9,22,9,stone[0]);rect(g,x-12,y-10,24,3,stone[3]);rect(g,x-8,y-17,16,7,stone[2]);poly(g,[[x-3,y-37],[x-12,y-49],[x-16,y-38],[x-14,y-26],[x-4,y-21]],stone[2]);poly(g,[[x+3,y-37],[x+12,y-49],[x+16,y-38],[x+14,y-26],[x+4,y-21]],stone[1]);for(let a of [-1,1])for(let k=0;k<4;k++)line(g,x+a*4,y-26-k*4,x+a*(13-k),y-31-k*4,stone[3]);poly(g,[[x-4,y-37],[x+4,y-37],[x+5,y-27],[x+8,y-17],[x-8,y-17],[x-5,y-28]],stone[3]);rect(g,x-3,y-44,7,8,stone[4]);rect(g,x-4,y-45,7,3,stone[2]);line(g,x-3,y-34,x-5,y-19,stone[4]);line(g,x+2,y-28,x+4,y-18,stone[1]);});}
  statue(78,204);statue(307,113);
  block(164,154,40,20);object(177,g=>{ellipse(g,184,174,29,13,'#151d2b');ellipse(g,184,169,28,12,stone[2]);ellipse(g,184,166,28,11,stone[4]);ellipse(g,184,165,24,8,'#23384b');ellipse(g,184,165,21,6,'#3e6371');rect(g,181,138,6,25,stone[3]);rect(g,181,139,2,22,stone[4]);ellipse(g,184,139,12,4,stone[3]);ellipse(g,184,137,10,3,stone[4]);ellipse(g,184,137,7,2,'#4d7480');rect(g,183,130,3,8,stone[4]);let q=Math.floor(anim*12)%14;for(let j=0;j<6;j++){let d=(q+j*3)%18;rect(g,184+(j%2?1:-1)*(5+Math.floor(d/3)),141+d,1,2,'#bad5c5');}rect(g,169+q,165,5,1,'#a4b9b1');},true);
  function lamp(x,y){lamps.push([x,y-17]);block(x-3,y-3,6,6);object(y,g=>{ellipse(g,x,y,6,3,'#12202a');rect(g,x-1,y-17,3,18,'#292637');rect(g,x,y-15,1,15,'#9b7869');rect(g,x-5,y-23,11,3,'#41313b');rect(g,x-4,y-20,9,10,'#97624e');rect(g,x-2,y-19,5,7,'#ffd18a');rect(g,x,y-19,1,7,'#fff0c3');rect(g,x-5,y-10,11,2,'#3d303b');rect(g,x-2,y-25,5,2,'#b18c70');});}
  for(let p of [[145,105],[205,112],[116,203],[253,206],[154,243],[232,242],[329,153]])lamp(...p);
}
