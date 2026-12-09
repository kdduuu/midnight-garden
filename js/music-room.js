'use strict';
// Native 384×272 pixel art. A small, walkable Victorian music room, not a new quest map.
const musicTarget={x:305,y:151,range:25};
const musicBlocks=[{x:270,y:116,w:70,h:35},{x:149,y:108,w:86,h:14},{x:27,y:107,w:80,h:14},{x:62,y:177,w:43,h:22},{x:110,y:155,w:30,h:14},{x:272,y:216,w:71,h:18},{x:30,y:230,w:22,h:12}];
let roomPlayed=0,roomRecord=-1,roomFinished=false;
function paintMusicRoom(g){
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c),L=(x,y,a,b,c)=>line(g,x,y,a,b,c),E=(x,y,a,b,c)=>ellipse(g,x,y,a,b,c);
 const P=(pts,c)=>{for(let y=Math.ceil(Math.min(...pts.map(p=>p[1])));y<=Math.floor(Math.max(...pts.map(p=>p[1])));y++){const xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[j],[d,e]=pts[i];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){const a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)R(a,y,b-a+1,1,c);}}};
 const D=(x,y,r,c)=>P([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],c);
 const ink='#252433',oak='#49313a',trim='#927363',stone='#625969',gold='#bb9570';
 // Recessed private chamber, with side returns and a continuous walnut dado.
 R(0,0,384,272,'#20202e');R(15,0,354,114,'#343141');
 for(let y=8,row=0;y<77;y+=11,row++){for(let x=15-(row%2)*15;x<369;x+=30){R(x+1,y+1,29,10,['#3b3749','#373445','#3e394a'][(Math.floor((x+30)/30)+row)%3]);R(x+2,y+1,25,1,'#484152');}R(15,y,354,1,'#2b2938');}
 R(15,0,354,5,'#272534');R(15,5,354,2,'#75646b');R(15,7,354,3,'#494151');
 R(15,76,354,36,'#3c2935');R(15,76,354,2,'#9a7768');R(15,78,354,3,'#262330');
 for(let x=21;x<359;x+=37){R(x,83,31,23,'#251f2c');R(x+1,84,29,1,'#775663');R(x+1,85,1,19,'#75515a');R(x+3,87,25,16,'#4a303d');R(x+5,89,21,1,'#60404b');R(x+5,90,1,11,'#60404b');D(x+15,96,3,'#88695e');D(x+15,96,1,'#c09a7b');}
 R(15,108,354,3,'#795b57');R(15,111,354,3,'#211f2d');
 // Staggered walnut boards; smaller towards the back of the room.
 R(0,114,384,158,'#342a35');let y=114,row=0;while(y<272){const h=9+Math.floor((y-114)/37);for(let x=-((row%3)*19);x<384;x+=57){const n=((Math.floor((x+114)/57)+row*3)%5+5)%5;R(x+1,y+1,56,h-1,['#4b383e','#503b41','#46353e','#543d43','#48363e'][n]);R(x+2,y+1,53,1,'#61474a');if(n%2===0){R(x+8,y+3,19,1,'#584044');R(x+29,y+h-3,20,1,'#3d3039');}R(x+4,y+h-2,1,1,'#73534e');}y+=h;row++;}
 // A more intimate open casement in the east bay, with a deep carved reveal.
 g.save();g.translate(278,10);
 const opening=[[5,82],[5,30],[11,20],[22,12],[34,4],[46,12],[57,20],[63,30],[63,82]];
 const surround=(d)=>[[5-d,82+d],[5-d,30],[11-d,20-d],[22-d,12-d],[34,4-d],[46+d,12-d],[57+d,20-d],[63+d,30],[63+d,82+d]];
 P(surround(7),'#242333');P(surround(5),'#6f6575');P(surround(3),'#96838a');P(surround(1),'#4c4558');P(opening,'#1c2334');
 g.save();g.beginPath();opening.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 const view=document.createElement('canvas');view.width=384;view.height=85;paintEstateHorizon(view.getContext('2d'));g.imageSmoothingEnabled=false;g.drawImage(view,49,0,74,85,5,15,58,67);g.restore();
 // Narrow, angled wooden casements and leaded glass; moon remains clear.
 for(const side of [-1,1]){const x=side<0?5:63;const q=(u,v)=>[x+side*u,v];P([q(0,30),q(13,22),q(13,83),q(0,80)],'#242330');P([q(2,32),q(11,27),q(11,79),q(2,77)],'#65515e');P([q(3,35),q(9,31),q(9,75),q(3,74)],'#29394c');L(x+side*6,33,x+side*6,75,'#9b8074');L(x+side*3,53,x+side*10,51,'#887174');R(x+side*2,63,2,3,gold);}
 R(-2,82,72,3,'#a18d8c');R(-5,85,78,3,'#675d70');R(-2,88,72,2,ink);
 for(const x of [-4,65]){R(x-1,23,3,51,'#887580');R(x,26,1,44,'#a08b8c');D(x,19,2,'#b29a88');}g.restore();
 // One gathered velvet curtain and an ornamental brass rod, rather than mirrored drapes.
 R(257,9,108,2,'#97725e');E(258,10,4,4,gold);E(364,10,4,4,gold);
 P([[258,11],[275,11],[272,35],[266,52],[274,82],[270,100],[251,100],[255,80],[258,53],[255,29]],'#49263a');
 P([[260,12],[265,12],[264,39],[261,53],[265,78],[260,98],[256,98],[260,77],[259,53]],'#763d54');P([[270,12],[273,12],[270,40],[266,53],[271,82],[268,98],[264,80],[263,54]],'#5e3046');R(257,53,13,2,gold);R(263,55,2,10,'#b58a68');R(262,65,4,2,'#c6a17e');
 // Material wear: short, grouped marks, no random speckle across the scene.
 for(let i=0;i<47;i++){const xx=20+(i*71)%343,yy=117+(i*43)%150;const c=i%3===0?'#61464a':'#3c3038';R(xx,yy,3+i%7,1,c);if(i%5===0)R(xx+2,yy+1,2,1,c);}
 for(let i=0;i<25;i++){const xx=20+(i*47)%340,yy=12+(i*19)%62; if(xx>119&&xx<250)continue;R(xx,yy,2+i%4,1,'#474052');}

 // Central fireplace and carved mantel; retain the existing stonework silhouette.
 g.save();g.translate(129,0);
 R(25,43,76,74,'#24212f');R(29,49,68,62,'#544958');R(32,52,62,56,'#665868');
 P([[40,107],[40,78],[45,69],[63,57],[81,69],[86,78],[86,107]],'#3b3342');P([[44,105],[44,80],[48,72],[63,62],[78,72],[82,80],[82,105]],'#1d1c28');
 for(const x of [34,88]){R(x,53,5,54,'#98807d');R(x+1,56,1,45,'#b49a8b');R(x+5,56,2,47,'#4e4151');R(x-2,104,9,4,'#82717b');}R(24,45,78,4,'#a3897c');R(27,49,72,3,'#423747');R(22,111,82,5,'#7a6b72');R(20,116,86,6,'#37303d');R(24,116,78,2,'#574957');
 R(49,19,29,22,'#211f2c');R(50,20,27,20,'#947463');R(52,22,23,16,'#4d3446');E(63,30,6,5,'#6f3e50');E(62,29,3,3,'#b65b6b');R(64,31,1,5,'#587158');R(57,34,5,1,'#67806a');
 for(const x of [32,92]){for(let yy=58;yy<102;yy+=9){R(x,yy,2,3,'#86737a');R(x+1,yy+1,1,1,'#b49a8b');}}for(let x=29;x<98;x+=9){D(x,47,2,'#76606a');R(x,46,1,1,'#c1a28d');}
 // Books, a little brass clock and flowers live on the mantel.
 R(31,41,13,3,'#58424b');R(32,39,10,2,'#8e7161');E(84,37,6,7,'#60404a');E(84,37,4,5,'#bd9e75');L(84,37,84,34,'#4b3640');L(84,37,86,38,'#4b3640');R(79,42,10,2,'#78574f');
 g.restore();
 // Library built into the west bay. Irregular bindings, cabinets and carved crown.
 const bx=31,by=15;R(bx-4,by+4,81,95,'#211f2b');R(bx,by,73,92,'#563943');R(bx+4,by+5,65,78,'#292430');
 P([[bx-3,by],[bx+10,by-6],[bx+63,by-6],[bx+76,by]],'#6f5057');R(bx-3,by,79,3,'#ac846c');R(bx,by+3,73,2,'#332737');
 for(let j=0;j<3;j++){const yy=by+8+j*22;let xx=bx+9,i=0;while(xx<bx+63){const w=Math.min(4+(i*3+j)%4,bx+64-xx),h=11+(i*5+j*2)%8,col=['#794750','#4c5a65','#716044','#3c5550','#644458','#936956'][((i+j*2)%6)];R(xx,yy+19-h,w,h,col);R(xx+1,yy+20-h,1,h-3,'#957e68');if(i%3!==1)R(xx,yy+16,w,1,'#b19878');xx+=w+1;i++;}R(bx+5,yy+19,63,3,'#845e56');R(bx+5,yy+22,63,1,'#211e29');}
 for(const x of [bx+2,bx+67]){R(x,by+5,4,83,'#8b635d');R(x+1,by+7,1,77,'#b28b76');}R(bx+6,by+76,61,14,'#402b39');for(const x of [bx+8,bx+38]){R(x,by+78,27,10,'#60404c');R(x+1,by+79,25,1,'#986e64');R(x+12,by+82,3,2,gold);}R(bx-2,by+90,77,4,'#9c7664');R(bx-3,by+94,79,4,'#2b2330');
 // The bookcase is furnished, not a repeated grid: stacks, gaps, angled volumes and carved finials.
 for(const x of [bx+2,bx+67]){E(x+2,by+1,3,5,'#ab816b');R(x,by+9,4,2,'#b18c75');for(let yy=by+15;yy<by+76;yy+=11){R(x+1,yy,1,5,'#634550');R(x+2,yy+1,1,3,'#ad826c');}}
 for(const [xx,yy] of [[bx+34,by+23],[bx+12,by+45],[bx+47,by+67]]){R(xx,yy-15,16,15,'#292430');R(xx,yy-4,15,3,'#79505a');R(xx+1,yy-5,13,1,'#a18b73');R(xx+2,yy-8,12,3,'#4f665c');R(xx+3,yy-9,10,1,'#9a9a77');P([[xx+10,yy-10],[xx+13,yy-17],[xx+16,yy-16],[xx+13,yy-9]],'#8c6459');}
 R(bx+5,by+90,63,1,'#bf9876');
 // A small oil landscape and carved sconce fill the quiet wall next to the reading corner.
 R(117,24,24,23,'#24202d');R(118,25,22,21,'#8f6e60');R(120,27,18,17,'#2e3a47');P([[120,41],[125,34],[130,38],[134,31],[138,41]],'#4c5a57');R(120,41,18,3,'#354840');R(129,30,2,2,'#c5bca1');R(118,25,22,1,'#b18e73');
 R(132,66,3,12,'#74565b');E(133,68,4,6,'#9f795e');R(129,65,9,2,gold);R(132,57,3,8,'#c7ac83');R(133,54,1,4,'#ecc28c');
 // Side wall returns: visible thickness, carved pilasters, and a low skirting.
 for(const s of [-1,1]){const x=s<0?0:384,t=-s;P([[x,0],[x+t*15,0],[x+t*15,114],[x+t*7,272],[x,272]],'#282636');R(s<0?7:374,0,8,113,'#494354');R(s<0?9:375,6,2,100,'#766977');R(s<0?5:367,108,17,5,'#70616c');L(x+t*15,114,x+t*7,271,'#6e535d');L(x+t*13,115,x+t*5,271,'#261f2c');}
 // A compact woven rug, with floral border and rose motif rather than a ceremonial aisle.
 g.save();g.translate(-10,-3);
 const rug=[[145,160],[239,160],[256,173],[263,231],[246,248],[138,248],[121,231],[128,173]];
 P(rug.map(([x,y])=>[x+2,y+3]),'#292330');P(rug,'#382539');P([[146,163],[238,163],[253,175],[259,230],[244,245],[140,245],[125,230],[131,175]],'#987269');P([[148,166],[236,166],[250,177],[256,229],[242,242],[142,242],[128,229],[134,177]],'#4d293e');P([[151,171],[233,171],[246,180],[251,227],[239,237],[145,237],[133,227],[138,180]],'#653348');
 for(let x=151;x<=233;x+=13)for(const yy of [168,240]){D(x,yy,2,'#be917b');L(x-4,yy,x+4,yy,'#9b716e');}for(let y=180;y<=229;y+=12)for(const s of [-1,1]){const x=192+s*(55+Math.floor((y-180)/13));D(x,y,3,'#b28c77');L(x,y-4,x-s*3,y-1,'#877b6e');L(x,y+3,x-s*3,y+1,'#877b6e');}
 E(192,204,23,19,'#48273b');E(192,204,21,17,'#aa7f74');E(192,204,19,15,'#603147');for(const [x,y] of [[185,201],[199,201],[192,196],[192,211]])E(x,y,6,5,'#934b5c');E(192,202,5,5,'#c16b78');E(192,202,2,2,'#e3a1a0');L(192,209,192,218,'#998d78');L(192,214,185,210,'#998d78');L(192,214,199,210,'#998d78');
 g.restore();
 // Lighting comes from the actual hearth and the window. Quantized levels retain native pixel art.
 const image=g.getImageData(0,0,384,272);for(let yy=0;yy<272;yy++)for(let xx=0;xx<384;xx++){const i=(yy*384+xx)*4;if(xx>=278&&xx<=346&&yy<99)continue;const warm=Math.max(0,1-Math.hypot((xx-192)/86,(yy-109)/88)),cool=yy>=101?Math.max(0,1-Math.abs(xx-(312-(yy-101)*.55))/(24+(yy-101)*.28)-(yy-101)/160):Math.max(0,1-Math.hypot((xx-311)/55,(yy-70)/52));const a=Math.floor(warm*8),b=Math.floor(cool*7);image.data[i]+=a*5-b;image.data[i+1]+=a*2+b*2;image.data[i+2]-=a;image.data[i+2]+=b*5;}g.putImageData(image,0,0);
 // Candles on the central mantel and one beside the window.
 for(const [x,y] of [[164,43],[220,43],[355,92]]){R(x-4,y-2,9,2,gold);R(x-1,y-9,3,8,'#d8b98e');R(x,y-8,1,6,'#f3d9ab');R(x,y-12,1,3,'#f4c482');}

}
function roomFurniture(g,x,y,kind){
 const R=(u,v,w,h,c)=>rect(g,x+u,y+v,w,h,c),L=(a,b,c,d,k)=>line(g,x+a,y+b,x+c,y+d,k),E=(u,v,a,b,c)=>ellipse(g,x+u,y+v,a,b,c);
 if(kind==='chair'){
  const reading=x>192,velvet=reading?'#36534e':'#69364b',lit=reading?'#45655b':'#824457',seam=reading?'#2d443f':'#613044',seat=reading?'#557367':'#985263',stitch=reading?'#8da190':'#b87580';
  E(1,2,25,7,'#28232e');E(0,-25,20,17,'#312331');R(-20,-27,40,22,'#3a2837');E(0,-26,16,14,velvet);R(-16,-26,32,16,velvet);E(0,-28,13,10,lit);R(-12,-22,24,9,lit);
  for(const u of [-8,0,8]){L(u-4,-27,u,-23,seam);L(u,-23,u+4,-27,seam);R(u,-24,1,2,'#b59a83');}R(-16,-13,32,10,seam);R(-13,-12,26,7,seat);R(-12,-11,24,1,stitch);
  for(const s of [-1,1]){const u=s*17;E(u,-17,7,5,'#5c3743');R(u-6,-17,12,12,'#6d414c');R(u-5,-19,10,3,'#a37a69');R(u-3,-16,2,9,'#a16b64');R(u-2,-4,4,8,'#3b2834');R(u-1,-3,1,5,'#976c60');}R(-17,-4,34,4,'#966c60');R(-13,-3,26,1,'#c18b71');
  for(const [u,v] of [[-10,-32],[-7,-30],[8,-28],[-5,-15],[5,-15]]){R(u,v,3,1,stitch);R(u+1,v+1,1,1,lit);}
 }else if(kind==='settee'){
  E(0,3,38,8,'#262331');R(-35,-17,70,17,'#352731');E(-24,-23,13,15,'#3a2b39');E(-24,-23,10,12,'#36534e');R(-25,-22,51,12,'#395850');R(-24,-21,48,2,'#526d60');E(27,-15,9,7,'#4b695e');R(-30,-12,60,10,'#4c695e');E(-29,-15,7,6,'#557368');R(-32,-14,5,10,'#456359');R(-32,-17,6,2,'#7a8877');R(-27,-11,53,2,'#71877a');R(-34,-4,67,4,'#936e60');for(const u of [-28,25]){R(u,0,4,6,'#513741');R(u+1,1,1,4,'#a37a64');}for(const u of [-18,-6,6,18]){L(u,-20,u+4,-16,'#2e4542');R(u+3,-16,2,1,'#a69d7f');}R(-20,-15,13,5,'#774354');R(-20,-16,10,1,'#9b5c70');R(-8,-14,2,4,'#b17d76');R(-19,-15,11,1,'#b3787f');R(8,-11,14,4,'#66586b');R(9,-11,12,1,'#9b8390');for(const [u,v] of [[-25,-8],[-8,-6],[4,-8],[20,-6]])R(u,v,4,1,'#637d6e');
 }else if(kind==='table'){
  E(0,3,15,5,'#28232e');R(-2,-14,4,18,'#63414a');R(-1,-13,1,14,'#a17b66');R(-9,2,19,2,'#815b55');E(0,-15,16,6,'#362833');E(0,-17,16,6,'#936d5b');E(0,-18,14,4,'#66444d');
  R(-10,-21,12,3,'#bfab8c');R(-9,-24,12,3,'#5d495b');R(-8,-23,10,1,'#ae9b83');R(6,-31,3,11,'#d8b68c');R(7,-30,1,9,'#f1d6a5');R(7,-35,1,4,'#edb273');R(6,-32,3,2,'#f8d999');
 }else{
  E(0,1,15,4,'#282530');R(-8,-14,16,14,'#534b5e');R(-6,-13,3,11,'#9c8b83');R(5,-12,2,10,'#383443');R(-10,-16,20,3,'#ad9685');R(-9,0,18,2,'#3c303d');
  for(let i=0;i<7;i++){const u=(i-3)*3,v=-21-(i%3)*4;L(0,-15,u,v,'#47644f');R(u-3,v+4,4,2,'#617e61');R(u-2,v-2,5,4,'#8d354a');R(u-1,v-3,3,2,'#ba4e60');R(u,v-1,1,1,'#e89194');}
 }
}
function drawRecordCabinet(g){
 g.save();g.translate(113,0);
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
 g.restore();
}
function musicStatus(){el('objective').textContent=`RECORDS ${roomPlayed}/2`;el('status').textContent=roomPlayed===2?'Both records returned.':roomPlayed===1?'Place the second record.':'Approach the record player.';if(roomFinished)el('status').textContent='The musical journey is complete.';}
function resetMusic(){roomPlayed=0;roomRecord=-1;roomFinished=false;P.x=192;P.y=238;P.dir='up';el('area-name').textContent='THE MUSIC ROOM';musicStatus();}
function enterMusicRoom(){if(!cemeteryRecovered||!found)return;area='music';reset();openDialog('Emily','Finally, somewhere to play my records.');el('close').focus({preventScroll:true});}
function showRoomCover(i){const c=el('recovered-cover'),g=c.getContext('2d');g.clearRect(0,0,68,68);rect(g,0,0,68,68,'#34313e');for(let k=0;k<4;k++)(i===0?coverPixel:gardenCoverPixel)(g,k,2+k%2*32,2+Math.floor(k/2)*32);c.dataset.coverSource=i===0?coverSource:lanaSource;c.setAttribute('aria-label',i===0?'Avenged Sevenfold':'Ultraviolence');c.hidden=false;}
function interactMusic(){if(!near(musicTarget)){el('status').textContent='Approach the record player.';return;}if(roomPlayed<2){roomRecord=roomPlayed++;musicStatus();openDialog('Emily',roomRecord===0?'Avenged Sevenfold. Right where it belongs.':'Ultraviolence. Both records, finally.');showRoomCover(roomRecord);return;}roomFinished=true;musicStatus();openDialog('Emily','Well, that was worth the trouble.');}
function drawMusicRoom(g){g.drawImage(musicLayer,0,0);
 // Flames in the hearth and tiny sparks, drawn at native pixel scale.
 g.save();g.translate(129,0);
 const f=Math.floor(anim*5)%3;ellipse(g,63,103,17,4,'#613a3b');rect(g,49,102,28,3,'#49313a');line(g,50,102,76,99,'#865047');line(g,53,99,73,103,'#9f694d');
 // Layered flame silhouettes, animated as clusters of pixels rather than columns.
 for(const [x,y,w,h,c] of [[53,97,20,5,'#b85b43'],[50,96,8,4,'#c36b47'],[55,91,5,10,'#d18451'],[58,87+f,4,12-f,'#e6a25f'],[62,92,9,9,'#df9556'],[65,83+(2-f),3,14+f,'#d28651'],[68,89,4,11,'#e9ab65'],[72,94-f,3,7+f,'#b96a4b'],[57,97,13,5,'#e7ab63'],[60,92+f,4,8-f,'#f5cb83'],[64,96,4,5,'#f7d99b']])rect(g,x,y,w,h,c);
 if(f===1)rect(g,67,79,1,1,'#d49b6b');if(f===2)rect(g,58,83,1,1,'#e7ad72');
 g.restore();
 const props=[{y:195,draw:()=>roomFurniture(g,83,195,'chair')},{y:166,draw:()=>roomFurniture(g,125,166,'table')},{y:229,draw:()=>roomFurniture(g,307,229,'settee')},{y:238,draw:()=>roomFurniture(g,41,238,'vase')},{y:151,draw:()=>drawRecordCabinet(g)},{y:P.y,draw:()=>char(g,P)}];props.sort((a,b)=>a.y-b.y);for(const p of props)p.draw();
 if(near(musicTarget)&&!dialogue){rect(g,300,132,11,10,'#1d1928');rect(g,301,131,9,1,'#bc92a2');g.fillStyle='#e9d9b9';g.font='8px monospace';g.textAlign='center';g.fillText('E',305,140);}else if(!roomFinished&&!dialogue&&Math.sin(anim*3)>.1){rect(g,343,111,1,5,'#e9d9b9');rect(g,341,113,5,1,'#e9d9b9');}
}
