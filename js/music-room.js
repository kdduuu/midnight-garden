'use strict';
// Native 384×272 pixel art. A small, walkable Victorian music room, not a new quest map.
const musicTarget={x:192,y:151,range:25};
const musicBlocks=[{x:157,y:116,w:70,h:35},{x:30,y:165,w:76,h:18},{x:302,y:163,w:46,h:22},{x:34,y:223,w:22,h:15},{x:328,y:223,w:22,h:15}];
let roomPlayed=0,roomRecord=-1,roomFinished=false;
function paintMusicRoom(g){
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c),L=(x,y,xx,yy,c)=>line(g,x,y,xx,yy,c);
 const P=(pts,c)=>{const low=Math.ceil(Math.min(...pts.map(p=>p[1]))),high=Math.floor(Math.max(...pts.map(p=>p[1])));for(let y=low;y<=high;y++){const xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[j],[d,e]=pts[i];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)R(a,y,b-a+1,1,c);}}};
 const D=(x,y,r,c)=>P([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],c);
 const ink='#302a38',stone='#655d69',edge='#a08b89',ivory='#c7b4a0',gold='#d2b18e';
 // The same cool masonry and pointed silhouettes as the exterior estate.
 R(0,0,384,114,'#45404c');
 for(let y=0,j=0;y<114;y+=11,j++)for(let x=-(j%2)*17;x<384;x+=34){R(x+1,y+1,33,10,['#514953','#4c454f','#554c55','#4e4650'][((x+68+j*3)%4+4)%4]);R(x+2,y+1,31,1,'#60535d');R(x,y+10,34,1,'#3a333f');}
 // Recessed bays. Stepped stone mouldings are drawn as nested pointed arches.
 function arch(x,y,w,b,c){const m=x+w/2;P([[x,b],[x,y+34],[x+3,y+24],[x+12,y+13],[m,y],[x+w-12,y+13],[x+w-3,y+24],[x+w,y+34],[x+w,b]],c);}
 function lancet(x,y,w,b){arch(x-4,y-4,w+8,b+3,ink);arch(x-2,y-2,w+4,b+1,edge);arch(x,y,w,b,stone);arch(x+3,y+4,w-6,b-3,'#292b40');arch(x+5,y+7,w-10,b-5,'#553b43');
  const m=x+w/2;g.save();g.beginPath();g.moveTo(x+5,b-5);g.lineTo(x+5,y+35);g.lineTo(x+15,y+21);g.lineTo(m,y+8);g.lineTo(x+w-15,y+21);g.lineTo(x+w-5,y+35);g.lineTo(x+w-5,b-5);g.closePath();g.clip();
  // Amber and antique rose glass echo the illuminated lancets of the manor.
  for(let yy=y+9;yy<b;yy+=13)for(let xx=x+5;xx<x+w;xx+=12){let i=(Math.floor((xx-x)/12)+Math.floor((yy-y)/13))%5;R(xx+1,yy+1,10,11,['#a77a65','#93685f','#986778','#b98b6b','#b08a75'][i]);R(xx+2,yy+2,2,8,['#d9a46e','#c69a7b','#bf8c8d','#e4be92','#d2b18e'][i]);}
  for(let xx=x+5;xx<x+w;xx+=12)R(xx,y,1,b-y,'#473341');for(let yy=y+9;yy<b;yy+=13)R(x,yy,w,1,'#473341');g.restore();
  // Slender stone tracery, a small quatrefoil in the crown, and a carved sill.
  R(m-1,y+35,3,b-y-38,'#82747e');R(m,y+35,1,b-y-38,'#a39595');
  for(const s of [-1,1]){L(m,y+34,m+s*10,y+23,edge);L(m+s*10,y+23,m+s*15,y+34,edge);R(m+s*15-1,y+34,2,b-y-37,'#716876');}
  ellipse(g,m,y+20,7,7,'#252b3b');for(const [dx,dy] of [[0,-3],[-3,0],[3,0],[0,3]])ellipse(g,m+dx,y+20+dy,3,3,'#a39391');D(m,y+20,3,'#754654');
  R(x-4,b,w+9,3,edge);R(x-7,b+3,w+15,3,'#62596a');R(x-5,b+6,w+11,2,ink);
 }
 // Tall central rose window and side lancets set into a continuous arcade.
 lancet(39,12,58,90);lancet(148,15,88,101);lancet(287,12,58,90);
 // Narrow velvet hangings frame the central bay without hiding the masonry.
 for(const x of [130,243]){R(x-2,8,18,3,'#88706a');R(x-1,9,16,1,'#c7a699');P([[x,11],[x+13,11],[x+12,52],[x+9,66],[x+13,91],[x,91],[x+3,65],[x+1,51]],'#573747');P([[x+2,11],[x+6,11],[x+6,51],[x+5,65],[x+3,89],[x+1,89],[x+4,65]],'#805065');P([[x+8,11],[x+11,11],[x+10,51],[x+8,65],[x+11,89],[x+8,89],[x+6,65]],'#6b3a4d');R(x+3,63,7,2,'#b99a81');R(x+6,65,1,7,'#d2b18e');R(x+5,72,3,2,'#d2b18e');R(x,90,13,2,'#a48979');}
 function pier(x){R(x-8,0,17,96,'#303041');R(x-5,0,11,97,'#5d5668');R(x-4,0,2,97,'#827583');R(x+3,0,2,97,'#403c50');R(x-9,9,19,4,edge);R(x-7,13,15,3,'#62596a');R(x-8,96,17,4,edge);R(x-11,100,23,4,stone);R(x-13,104,27,5,'#393647');R(x-14,109,29,4,'#272735');}
 for(const x of [14,117,267,370])pier(x);
 // Shallow side wall panelling, continuous plinth and carved rosettes.
 R(0,108,384,3,'#81717b');R(0,111,384,4,'#2a2938');
 for(const x of [68,316]){R(x-22,101,44,7,'#302b3b');R(x-21,102,42,1,'#776671');D(x,104,3,gold);D(x,104,1,'#e1c1a0');}
 // Warm aged limestone flags with small natural variations and staggered joints.
 R(0,115,384,157,'#443a43');
 for(let y=115,j=0;y<272;y+=14,j++)for(let x=-(j%2)*22;x<384;x+=44){const n=((x+88+j*5)%5+5)%5;R(x+1,y+1,43,13,['#66565a','#605157','#695a5d','#594d55','#625458'][n]);R(x+2,y+1,40,1,'#79666a');R(x+2,y+12,41,1,'#50434c');if((j+Math.floor(x/44))%3===0){R(x+7,y+4,10,1,'#716064');R(x+28,y+9,6,1,'#594b53');}}
 // Pools of reflected amber light fade across the flags in discrete pixel bands.
 const light=g.getImageData(0,115,384,70);for(let y=0;y<70;y++)for(let x=0;x<384;x++){
  const d=Math.min(Math.abs(x-68-y*.18),Math.abs(x-316+y*.18),Math.abs(x-192)*1.3),strength=Math.max(0,1-d/(32+y*.25)-y/85),n=Math.floor(strength*8),i=(y*384+x)*4;light.data[i]+=n*3;light.data[i+1]+=n*2;light.data[i+2]+=n;
 }g.putImageData(light,0,115);
 R(0,115,384,3,'#403541');R(0,118,384,1,'#52464d');
 for(const x of [0,374]){R(x,115,10,157,'#3a333f');R(x===0?10:373,115,1,157,'#756978');}
 // Delicate brass inlay frames the side bays and ties the floor to the floral runner.
 for(const x of [26,357]){R(x,120,2,152,'#8c7370');R(x+3,120,1,152,'#54434c');for(let y=135;y<270;y+=24){D(x+1,y,3,'#a48979');D(x+1,y,1,'#d2b18e');}}
 // A long ceremonial runner in wine and antique gold, floral rather than geometric.
 const carpet=[[151,144],[233,144],[247,158],[247,272],[137,272],[137,158]];
 P(carpet.map(([x,y])=>[x+3,y+2]),'#292634');P(carpet,'#39243a');P([[152,147],[232,147],[244,159],[244,272],[140,272],[140,159]],'#987565');P([[154,150],[230,150],[241,161],[241,272],[143,272],[143,161]],'#502b43');P([[157,154],[227,154],[237,163],[237,272],[147,272],[147,163]],'#733c50');
 for(let y=169;y<272;y+=13){for(const x of [151,233]){L(x,y-5,x,y+6,'#976d73');L(x,y,x+(x===151?4:-4),y-3,'#b08a7d');L(x,y+4,x+(x===151?4:-4),y+1,'#906e70');D(x,y,2,'#b58e80');}}
 // The rose of the invitation appears as a woven medallion.
 ellipse(g,192,206,26,25,'#4b293e');ellipse(g,192,206,23,22,'#9d7775');ellipse(g,192,206,21,20,'#6b384e');
 for(let i=0;i<8;i++){const a=i*Math.PI/4,x=192+Math.round(Math.cos(a)*13),y=206+Math.round(Math.sin(a)*13);D(x,y,3,'#b48a7c');L(x,y,192+Math.round(Math.cos(a)*19),206+Math.round(Math.sin(a)*19),'#a27c73');}
 for(const [x,y] of [[186,202],[198,202],[192,195],[192,211]])ellipse(g,x,y,7,6,'#934f62');ellipse(g,192,203,6,6,'#bd747b');ellipse(g,192,203,3,3,'#e0a09a');L(192,211,192,219,'#a28b80');L(192,216,185,212,'#a28b80');L(192,216,199,212,'#a28b80');
 // The record player stands on a small architectural dais, not a new gameplay area.
 P([[143,114],[241,114],[248,124],[248,144],[239,153],[145,153],[136,144],[136,124]],'#292733');P([[143,114],[241,114],[245,123],[245,140],[237,148],[147,148],[139,140],[139,123]],'#756b78');P([[145,116],[239,116],[242,124],[242,139],[235,145],[149,145],[142,139],[142,124]],'#514a5d');R(149,145,86,2,'#a29397');R(147,149,90,2,'#41394b');
 // Shaped candlelight on stone, with no blur or global colour overlay.
 const glow=g.getImageData(0,0,384,114);for(let y=15;y<100;y++)for(let x=0;x<384;x++){const dx=Math.min(Math.abs(x-117),Math.abs(x-267)),dy=y-46;const n=Math.floor(Math.max(0,1-Math.sqrt((dx/33)**2+(dy/42)**2))*8),i=(y*384+x)*4;glow.data[i]+=n*3;glow.data[i+1]+=n*2;glow.data[i+2]+=n;}g.putImageData(glow,0,0);
 // Brass wall lights on the masonry piers. Warm accents on aged stone.
 for(const x of [117,267]){R(x-4,56,9,13,'#503b43');R(x-2,51,5,18,'#59434a');R(x-1,58,3,10,gold);L(x-8,56,x,61,'#8f6d59');L(x+8,56,x,61,'#8f6d59');R(x-10,53,6,3,gold);R(x+5,53,6,3,gold);R(x-8,44,3,10,'#dbbf96');R(x+7,44,3,10,'#dbbf96');R(x-7,45,1,8,'#f3dab0');R(x+8,45,1,8,'#f3dab0');}
}
function roomFurniture(g,x,y,kind){
 const R=(u,v,w,h,c)=>rect(g,x+u,y+v,w,h,c),L=(a,b,c,d,k)=>line(g,x+a,y+b,x+c,y+d,k);
 if(kind==='bench'){
  ellipse(g,x,y,39,6,'#2b2937');R(-36,-24,72,18,'#392b37');R(-33,-30,66,19,'#49313e');R(-30,-32,60,3,'#aa8172');R(-34,-29,4,19,'#977064');R(30,-29,4,19,'#977064');R(-29,-28,58,13,'#794358');R(-28,-29,56,1,'#c39384');R(-36,-20,6,13,'#b18a75');R(30,-20,6,13,'#b18a75');R(-35,-19,5,5,'#8f5264');R(30,-19,5,5,'#8f5264');
  for(let u=-24;u<=24;u+=12){L(u-5,-23,u,-27,'#996273');L(u,-27,u+5,-23,'#996273');R(u,-22,1,2,'#d0a08f');}R(-35,-13,70,9,'#8b5263');R(-32,-12,64,2,'#c58c8e');R(-25,-17,13,5,'#9b5968');R(10,-17,13,5,'#9b5968');R(-37,-5,74,4,'#9a7468');for(const u of [-31,27]){R(u,-1,4,5,'#382936');R(u-1,4,6,2,'#292633');}
 }else if(kind==='table'){
  ellipse(g,x,y,25,6,'#2c2835');for(const u of [-17,14]){R(u,-14,4,18,'#50353e');R(u+1,-13,1,15,'#9a7061');}R(-20,-15,40,5,'#4b303d');R(-23,-20,46,5,'#9e7869');R(-20,-23,40,3,'#65444e');R(-17,-22,34,1,'#bb9180');R(-18,-21,35,3,'#bfa68f');for(let u=-16;u<18;u+=4)R(u,-19,2,2,'#e0c7a6');
  R(-12,-25,22,3,'#b89b80');R(-10,-29,23,4,'#5c4256');R(-9,-28,20,2,'#b8a58d');R(13,-36,4,13,'#d9bb92');R(14,-35,1,10,'#f3d9b0');R(14,-40,1,4,'#edb47c');R(14,-39,1,2,'#f7d591');
 }else{
  ellipse(g,x,y+1,15,4,'#292735');R(-9,-13,18,13,'#535064');R(-7,-14,14,11,'#8b7d80');R(-6,-12,3,9,'#b2a09a');R(6,-12,2,9,'#4d4658');R(-11,-16,22,3,'#a99890');R(-10,0,20,2,'#484153');
  for(let i=0;i<7;i++){const u=(i-3)*3,v=-21-(i%3)*4;L(0,-15,u,v,'#426053');R(u-2,v+4,4,2,'#68816a');R(u-2,v-2,5,4,'#934052');R(u-1,v-3,3,1,'#d76a74');R(u,v-1,1,1,'#f3989c');}
 }
}
function drawRecordCabinet(g){
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
 ellipse(g,192,150,38,8,'#28222e');R(159,124,66,25,'#3b2834');R(162,126,60,21,'#60404b');R(157,122,70,4,'#a07b6b');R(160,149,5,5,'#2d2331');R(219,149,5,5,'#2d2331');
 for(const x of [165,195]){R(x,128,24,17,'#302536');R(x+1,129,22,1,'#ad8473');R(x+1,130,1,14,'#8d665f');R(x+3,131,18,12,'#513344');line(g,x+5,139,x+12,132,'#956977');line(g,x+12,132,x+18,139,'#956977');R(x+11,137,3,3,'#c69e82');}
 for(const x of [161,190,220]){R(x,126,3,20,'#9d7568');R(x+1,128,1,16,'#c19a80');}R(158,146,68,3,'#886457');
 // Turntable in a dark walnut cabinet, open lid and visible tonearm.
 R(172,94,40,19,'#231e2c');R(174,96,36,16,'#865b53');R(176,98,32,12,'#362a39');R(170,112,44,13,'#a27d64');R(172,113,40,10,'#47323c');ellipse(g,187,117,12,4,'#1a1a27');ellipse(g,187,116,9,3,'#333341');
 if(roomRecord>=0){ellipse(g,187,116,11,4,'#12141f');ellipse(g,187,116,8,3,'#41404d');ellipse(g,187,116,3,2,roomRecord===0?'#d6c8b8':'#a19aa5');R(187,116,1,1,'#f2d6a9');const a=anim*4;R(187+Math.round(Math.cos(a)*7),116+Math.round(Math.sin(a)*2),2,1,'#8b8190');line(g,207,114,202,114,'#ccb18b');line(g,202,114,192,117,'#ccb18b');}
 else{line(g,207,114,207,120,'#ccb18b');line(g,207,120,204,120,'#ccb18b');}
 R(206,121,3,1,'#d9ad78');
 // Recovered album sleeves sit beside the turntable.
 R(157,113,13,12,'#211e2b');R(214,113,13,12,'#211e2b');for(let i=0;i<4;i++){coverPixel(g,i,158+i%2*5,114+Math.floor(i/2)*5,5);gardenCoverPixel(g,i,215+i%2*5,114+Math.floor(i/2)*5,5);}
}
function musicStatus(){el('objective').textContent=`RECORDS ${roomPlayed}/2`;el('status').textContent=roomPlayed===2?'Both records returned.':roomPlayed===1?'Place the second record.':'Approach the record player.';if(roomFinished)el('status').textContent='The musical journey is complete.';}
function resetMusic(){roomPlayed=0;roomRecord=-1;roomFinished=false;P.x=192;P.y=238;P.dir='up';el('area-name').textContent='THE MUSIC ROOM';musicStatus();}
function enterMusicRoom(){if(!cemeteryRecovered||!found)return;area='music';reset();openDialog('Emily','Finally, somewhere to play my records.');el('close').focus({preventScroll:true});}
function showRoomCover(i){const c=el('recovered-cover'),g=c.getContext('2d');g.clearRect(0,0,68,68);rect(g,0,0,68,68,'#34313e');for(let k=0;k<4;k++)(i===0?coverPixel:gardenCoverPixel)(g,k,2+k%2*32,2+Math.floor(k/2)*32);c.dataset.coverSource=i===0?coverSource:lanaSource;c.setAttribute('aria-label',i===0?'Avenged Sevenfold':'Ultraviolence');c.hidden=false;}
function interactMusic(){if(!near(musicTarget)){el('status').textContent='Approach the record player.';return;}if(roomPlayed<2){roomRecord=roomPlayed++;musicStatus();openDialog('Emily',roomRecord===0?'Avenged Sevenfold. Right where it belongs.':'Ultraviolence. Both records, finally.');showRoomCover(roomRecord);return;}roomFinished=true;musicStatus();openDialog('Emily','Well, that was worth the trouble.');}
function drawMusicRoom(g){g.drawImage(musicLayer,0,0);
 // Warm flames remain tiny accents; the stone architecture is the primary silhouette.
 const f=Math.floor(anim*5)%3;for(const x of [110,125,260,275]){rect(g,x,40-f%2,1,4+f%2,'#e9ad78');rect(g,x-1,42,3,2,'#f7d89c');rect(g,x,43,1,1,'#fff0cd');}
 const props=[{y:180,draw:()=>roomFurniture(g,68,180,'bench')},{y:181,draw:()=>roomFurniture(g,325,181,'table')},{y:233,draw:()=>roomFurniture(g,45,233,'vase')},{y:233,draw:()=>roomFurniture(g,339,233,'vase')},{y:151,draw:()=>drawRecordCabinet(g)},{y:P.y,draw:()=>char(g,P)}];props.sort((a,b)=>a.y-b.y);for(const p of props)p.draw();
 if(near(musicTarget)&&!dialogue){rect(g,187,132,11,10,'#1d1928');rect(g,188,131,9,1,'#bc92a2');g.fillStyle='#e9d9b9';g.font='8px monospace';g.textAlign='center';g.fillText('E',192,140);}else if(!roomFinished&&!dialogue&&Math.sin(anim*3)>.1){rect(g,230,111,1,5,'#e9d9b9');rect(g,228,113,5,1,'#e9d9b9');}
}
