'use strict';
// Native 384×272 pixel art. A small, walkable Victorian music room, not a new quest map.
const musicTarget={x:192,y:151,range:25};
const musicBlocks=[{x:157,y:116,w:70,h:35},{x:20,y:108,w:86,h:14},{x:276,y:107,w:80,h:14},{x:54,y:173,w:48,h:23},{x:282,y:173,w:48,h:23},{x:24,y:190,w:32,h:14},{x:332,y:190,w:32,h:14},{x:34,y:230,w:22,h:12},{x:328,y:230,w:22,h:12}];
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
 // A real view outside: the approved garden horizon is reused, at its native pixel scale.
 const opening=[[131,91],[131,40],[138,26],[151,16],[170,10],[192,7],[214,10],[233,16],[246,26],[253,40],[253,91]];
 P([[123,96],[123,40],[132,23],[147,11],[170,4],[192,1],[214,4],[237,11],[252,23],[261,40],[261,96]],ink);
 P([[126,94],[126,40],[135,24],[149,14],[170,7],[192,4],[214,7],[235,14],[249,24],[258,40],[258,94]],'#82737c');
 P([[129,92],[129,40],[137,25],[150,15],[171,9],[192,6],[213,9],[234,15],[247,25],[255,40],[255,92]],stone);
 P(opening,'#1c2334');g.save();g.beginPath();opening.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.clip();
 const view=document.createElement('canvas');view.width=384;view.height=85;paintEstateHorizon(view.getContext('2d'));g.drawImage(view,25,0,122,85,131,7,122,85);g.restore();
 // Both casements swing into the room, leaving the moon unobstructed.
 for(const side of [-1,1]){const x=side<0?131:253;const q=(u,v)=>[x+side*u,v];P([q(0,40),q(20,31),q(20,91),q(0,89)],'#231f2c');P([q(2,41),q(17,35),q(17,87),q(2,86)],'#66515d');P([q(4,44),q(15,39),q(15,84),q(4,82)],'#2b3444');L(x+side*9,42,x+side*9,84,'#95776c');L(x+side*4,61,x+side*15,59,'#907267');R(x+side*4,69,2,4,gold);}
 R(124,91,136,3,'#9a8988');R(121,94,142,3,stone);R(124,97,136,2,ink);
 // Gathered velvet drapery, anchored beside the open window rather than across it.
 for(const s of [-1,1]){const x=s<0?113:271;const q=(u,v)=>[x+s*u,v];P([q(-4,10),q(15,10),q(12,29),q(9,53),q(16,84),q(14,101),q(-4,101),q(1,79),q(3,53),q(-1,26)],'#49263a');P([q(0,11),q(5,11),q(5,34),q(5,54),q(1,94),q(-2,100),q(3,75),q(2,53)],'#783b51');P([q(10,11),q(13,11),q(10,43),q(9,54),q(14,89),q(12,100),q(8,71),q(6,54)],'#5f3046');R(Math.min(x-5*s,x+16*s),10,21,2,'#a47e65');R(Math.min(x+1*s,x+11*s),54,11,2,gold);R(x+s*5,56,2,9,'#b78e6e');}
 // Firelight and moonlight touch the boards, not the entire palette.
 const floor=g.getImageData(0,114,384,158);for(let yy=0;yy<158;yy++)for(let xx=0;xx<384;xx++){const i=(yy*384+xx)*4,a=Math.max(0,1-Math.hypot((xx-62)/77,(yy-4)/83)),b=Math.max(0,1-Math.abs(xx-191-yy*.22)/(45+yy*.22)-yy/110);const u=Math.floor(a*5),v=Math.floor(b*4);floor.data[i]+=u*5+v;floor.data[i+1]+=u*2+v;floor.data[i+2]+=v*3;}g.putImageData(floor,0,114);
 // Fireplace, carved mantel and small framed rose above it.
 R(25,43,76,74,'#24212f');R(29,49,68,62,'#544958');R(32,52,62,56,'#665868');
 P([[40,107],[40,78],[45,69],[63,57],[81,69],[86,78],[86,107]],'#3b3342');P([[44,105],[44,80],[48,72],[63,62],[78,72],[82,80],[82,105]],'#1d1c28');
 for(const x of [34,88]){R(x,53,5,54,'#98807d');R(x+1,56,1,45,'#b49a8b');R(x+5,56,2,47,'#4e4151');R(x-2,104,9,4,'#82717b');}R(24,45,78,4,'#a3897c');R(27,49,72,3,'#423747');R(22,111,82,5,'#7a6b72');R(20,116,86,6,'#37303d');R(24,116,78,2,'#574957');
 R(49,19,29,22,'#211f2c');R(50,20,27,20,'#947463');R(52,22,23,16,'#4d3446');E(63,30,6,5,'#6f3e50');E(62,29,3,3,'#b65b6b');R(64,31,1,5,'#587158');R(57,34,5,1,'#67806a');
 // Library built into the right bay. Irregular bindings, cabinets and carved crown.
 const bx=280,by=22;R(bx-4,by+4,81,95,'#211f2b');R(bx,by,73,92,'#563943');R(bx+4,by+5,65,78,'#292430');
 P([[bx-3,by],[bx+10,by-6],[bx+63,by-6],[bx+76,by]],'#6f5057');R(bx-3,by,79,3,'#ac846c');R(bx,by+3,73,2,'#332737');
 for(let j=0;j<3;j++){const yy=by+8+j*22;let xx=bx+9,i=0;while(xx<bx+63){const w=Math.min(4+(i*3+j)%4,bx+64-xx),h=11+(i*5+j*2)%8,col=['#794750','#4c5a65','#716044','#3c5550','#644458','#936956'][((i+j*2)%6)];R(xx,yy+19-h,w,h,col);R(xx+1,yy+20-h,1,h-3,'#957e68');if(i%3!==1)R(xx,yy+16,w,1,'#b19878');xx+=w+1;i++;}R(bx+5,yy+19,63,3,'#845e56');R(bx+5,yy+22,63,1,'#211e29');}
 for(const x of [bx+2,bx+67]){R(x,by+5,4,83,'#8b635d');R(x+1,by+7,1,77,'#b28b76');}R(bx+6,by+76,61,14,'#402b39');for(const x of [bx+8,bx+38]){R(x,by+78,27,10,'#60404c');R(x+1,by+79,25,1,'#986e64');R(x+12,by+82,3,2,gold);}R(bx-2,by+90,77,4,'#9c7664');R(bx-3,by+94,79,4,'#2b2330');
 // Side wall returns: visible thickness, carved pilasters, and a low skirting.
 for(const s of [-1,1]){const x=s<0?0:384,t=-s;P([[x,0],[x+t*15,0],[x+t*15,114],[x+t*7,272],[x,272]],'#282636');R(s<0?7:374,0,8,113,'#494354');R(s<0?9:375,6,2,100,'#766977');R(s<0?5:367,108,17,5,'#70616c');L(x+t*15,114,x+t*7,271,'#6e535d');L(x+t*13,115,x+t*5,271,'#261f2c');}
 // A compact woven rug, with floral border and rose motif rather than a ceremonial aisle.
 const rug=[[145,160],[239,160],[256,173],[263,231],[246,248],[138,248],[121,231],[128,173]];
 P(rug.map(([x,y])=>[x+2,y+3]),'#292330');P(rug,'#382539');P([[146,163],[238,163],[253,175],[259,230],[244,245],[140,245],[125,230],[131,175]],'#987269');P([[148,166],[236,166],[250,177],[256,229],[242,242],[142,242],[128,229],[134,177]],'#4d293e');P([[151,171],[233,171],[246,180],[251,227],[239,237],[145,237],[133,227],[138,180]],'#653348');
 for(let x=151;x<=233;x+=13)for(const yy of [168,240]){D(x,yy,2,'#be917b');L(x-4,yy,x+4,yy,'#9b716e');}for(let y=180;y<=229;y+=12)for(const s of [-1,1]){const x=192+s*(55+Math.floor((y-180)/13));D(x,y,3,'#b28c77');L(x,y-4,x-s*3,y-1,'#877b6e');L(x,y+3,x-s*3,y+1,'#877b6e');}
 E(192,204,23,19,'#48273b');E(192,204,21,17,'#aa7f74');E(192,204,19,15,'#603147');for(const [x,y] of [[185,201],[199,201],[192,196],[192,211]])E(x,y,6,5,'#934b5c');E(192,202,5,5,'#c16b78');E(192,202,2,2,'#e3a1a0');L(192,209,192,218,'#998d78');L(192,214,185,210,'#998d78');L(192,214,199,210,'#998d78');
 // Brass candle holders beside the library and hearth; the small flames animate below.
 for(const [x,y] of [[35,43],[91,43],[271,90]]){R(x-4,y-2,9,2,gold);R(x-1,y-9,3,8,'#d8b98e');R(x,y-8,1,6,'#f3d9ab');R(x,y-12,1,3,'#f4c482');}
}
function roomFurniture(g,x,y,kind){
 const R=(u,v,w,h,c)=>rect(g,x+u,y+v,w,h,c),L=(a,b,c,d,k)=>line(g,x+a,y+b,x+c,y+d,k),E=(u,v,a,b,c)=>ellipse(g,x+u,y+v,a,b,c);
 if(kind==='chair'){
  const reading=x>192,velvet=reading?'#36534e':'#69364b',lit=reading?'#45655b':'#824457',seam=reading?'#2d443f':'#613044',seat=reading?'#557367':'#985263',stitch=reading?'#8da190':'#b87580';
  E(1,2,25,7,'#28232e');E(0,-25,20,17,'#312331');R(-20,-27,40,22,'#3a2837');E(0,-26,16,14,velvet);R(-16,-26,32,16,velvet);E(0,-28,13,10,lit);R(-12,-22,24,9,lit);
  for(const u of [-8,0,8]){L(u-4,-27,u,-23,seam);L(u,-23,u+4,-27,seam);R(u,-24,1,2,'#b59a83');}R(-16,-13,32,10,seam);R(-13,-12,26,7,seat);R(-12,-11,24,1,stitch);
  for(const s of [-1,1]){const u=s*17;E(u,-17,7,5,'#5c3743');R(u-6,-17,12,12,'#6d414c');R(u-5,-19,10,3,'#a37a69');R(u-3,-16,2,9,'#a16b64');R(u-2,-4,4,8,'#3b2834');R(u-1,-3,1,5,'#976c60');}R(-17,-4,34,4,'#966c60');R(-13,-3,26,1,'#c18b71');
 }else if(kind==='table'){
  E(0,3,15,5,'#28232e');R(-2,-14,4,18,'#63414a');R(-1,-13,1,14,'#a17b66');R(-9,2,19,2,'#815b55');E(0,-15,16,6,'#362833');E(0,-17,16,6,'#936d5b');E(0,-18,14,4,'#66444d');
  R(-10,-21,12,3,'#bfab8c');R(-9,-24,12,3,'#5d495b');R(-8,-23,10,1,'#ae9b83');R(6,-31,3,11,'#d8b68c');R(7,-30,1,9,'#f1d6a5');R(7,-35,1,4,'#edb273');R(6,-32,3,2,'#f8d999');
 }else{
  E(0,1,15,4,'#282530');R(-8,-14,16,14,'#534b5e');R(-6,-13,3,11,'#9c8b83');R(5,-12,2,10,'#383443');R(-10,-16,20,3,'#ad9685');R(-9,0,18,2,'#3c303d');
  for(let i=0;i<7;i++){const u=(i-3)*3,v=-21-(i%3)*4;L(0,-15,u,v,'#47644f');R(u-3,v+4,4,2,'#617e61');R(u-2,v-2,5,4,'#8d354a');R(u-1,v-3,3,2,'#ba4e60');R(u,v-1,1,1,'#e89194');}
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
 // Flames in the hearth and tiny sparks, drawn at native pixel scale.
 const f=Math.floor(anim*5)%3;ellipse(g,63,103,17,4,'#613a3b');rect(g,49,102,28,3,'#49313a');line(g,50,102,76,99,'#865047');line(g,53,99,73,103,'#9f694d');
 // Layered flame silhouettes, animated as clusters of pixels rather than columns.
 for(const [x,y,w,h,c] of [[53,97,20,5,'#b85b43'],[50,96,8,4,'#c36b47'],[55,91,5,10,'#d18451'],[58,87+f,4,12-f,'#e6a25f'],[62,92,9,9,'#df9556'],[65,83+(2-f),3,14+f,'#d28651'],[68,89,4,11,'#e9ab65'],[72,94-f,3,7+f,'#b96a4b'],[57,97,13,5,'#e7ab63'],[60,92+f,4,8-f,'#f5cb83'],[64,96,4,5,'#f7d99b']])rect(g,x,y,w,h,c);
 if(f===1)rect(g,67,79,1,1,'#d49b6b');if(f===2)rect(g,58,83,1,1,'#e7ad72');
 const props=[{y:191,draw:()=>roomFurniture(g,78,191,'chair')},{y:191,draw:()=>roomFurniture(g,306,191,'chair')},{y:200,draw:()=>roomFurniture(g,40,200,'table')},{y:200,draw:()=>roomFurniture(g,348,200,'table')},{y:238,draw:()=>roomFurniture(g,45,238,'vase')},{y:238,draw:()=>roomFurniture(g,339,238,'vase')},{y:151,draw:()=>drawRecordCabinet(g)},{y:P.y,draw:()=>char(g,P)}];props.sort((a,b)=>a.y-b.y);for(const p of props)p.draw();
 if(near(musicTarget)&&!dialogue){rect(g,187,132,11,10,'#1d1928');rect(g,188,131,9,1,'#bc92a2');g.fillStyle='#e9d9b9';g.font='8px monospace';g.textAlign='center';g.fillText('E',192,140);}else if(!roomFinished&&!dialogue&&Math.sin(anim*3)>.1){rect(g,230,111,1,5,'#e9d9b9');rect(g,228,113,5,1,'#e9d9b9');}
}
