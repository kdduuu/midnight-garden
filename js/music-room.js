'use strict';
// Native 384×272 pixel art. A small, walkable Victorian music room, not a new quest map.
const musicTarget={x:192,y:151,range:25};
const musicBlocks=[{x:157,y:116,w:70,h:35},{x:22,y:104,w:66,h:18},{x:296,y:105,w:65,h:22},{x:35,y:174,w:43,h:26},{x:306,y:175,w:42,h:25},{x:30,y:225,w:22,h:15},{x:334,y:225,w:22,h:15}];
let roomPlayed=0,roomRecord=-1,roomFinished=false;
function paintMusicRoom(g){
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c),L=(x,y,xx,yy,c)=>line(g,x,y,xx,yy,c);
 const P=(pts,c)=>{const low=Math.ceil(Math.min(...pts.map(p=>p[1]))),high=Math.floor(Math.max(...pts.map(p=>p[1])));for(let y=low;y<=high;y++){const xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[j],[d,e]=pts[i];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){let a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)R(a,y,b-a+1,1,c);}}};
 const ink='#191925',wood='#46303a',edge='#947464',gold='#b69a77',stone='#625769';
 // Deep masonry, wainscot and structural piers; related to the estate outside.
 R(0,0,384,112,'#2b2939');
 for(let y=12;y<76;y+=12){R(0,y,384,1,'#201f30');for(let x=(y%24?0:13);x<384;x+=26){R(x,y,1,12,'#242332');R(x+1,y+1,12,1,'#363344');}}
 R(0,76,384,34,'#392b38');R(0,76,384,3,'#78606a');R(0,79,384,2,'#1e1c29');R(0,105,384,3,'#795d57');R(0,108,384,4,'#171923');
 for(let x=12;x<384;x+=44){R(x,85,35,17,'#261f2d');R(x+1,86,33,1,'#73555c');R(x+1,87,1,14,'#563c49');R(x+3,89,29,10,'#422e3c');}
 // The parquet floor is made of staggered long wooden boards, not a checkerboard.
 R(0,112,384,160,'#48363c');
 for(let y=112,row=0;y<272;y+=12,row++){
  for(let x=-((row%3)*17);x<384;x+=51){const n=((x+row*11)%7+7)%7;R(x+1,y+1,50,11,['#503a40','#4b373c','#543d40','#49343b','#4d393e','#513c40','#49363c'][n]);R(x,y,1,12,'#352933');R(x+2,y+2,23,1,'#5a4245');R(x+28,y+8,17,1,'#443039');}R(0,y,384,1,'#322732');
 }
 // Rich burgundy runner and formal central carpet. Stepped edges at native resolution.
 const carpet=[[145,153],[239,153],[259,173],[259,235],[242,254],[142,254],[125,235],[125,173]];
 P(carpet.map(([x,y])=>[x+2,y+3]),'#30232e');P(carpet,'#3b253b');
 P([[147,156],[237,156],[255,174],[255,233],[240,250],[144,250],[129,233],[129,174]],'#9e776e');
 P([[149,159],[235,159],[251,175],[251,232],[238,247],[146,247],[133,232],[133,175]],'#532d46');
 P([[153,165],[231,165],[245,178],[245,228],[235,241],[149,241],[139,228],[139,178]],'#63334a');
 for(let x=153;x<234;x+=10){R(x,161,3,2,'#c6a286');R(x,244,3,2,'#c6a286');}
 for(let y=178;y<232;y+=9){R(135,y,2,3,'#b58e76');R(247,y,2,3,'#b58e76');}
 const diamond=(x,y,r,c)=>P([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],c);
 diamond(192,203,25,'#4a2940');diamond(192,203,20,'#906477');diamond(192,203,17,'#532d46');diamond(192,203,9,'#bc917e');diamond(192,203,6,'#733d50');
 for(let x of [151,233])for(let y of [179,229]){diamond(x,y,5,'#9c746e');diamond(x,y,2,'#dec1a1');}
 // Pointed stained-glass windows, with shared stone and muted jewel colours.
 function windowArch(x,y,w,h,central=false){
  const mid=x+w/2,arch=(d)=>[[x+d,y+h-d],[x+d,y+22],[mid-9+d,y+9],[mid,y+d],[mid+9-d,y+9],[x+w-d,y+22],[x+w-d,y+h-d]];
  P(arch(0),'#181925');P(arch(2),'#86767b');P(arch(5),'#373646');P(arch(7),'#1b273b');
  for(let yy=y+25;yy<y+h-8;yy+=12)for(let xx=x+9;xx<x+w-8;xx+=10){const i=(Math.floor((xx-x)/10)+Math.floor((yy-y)/12))%4;R(xx,yy,8,10,['#504357','#614154','#345366','#85616a'][i]);R(xx+1,yy+1,2,7,['#6b596c','#8b5366','#4e6974','#aa7f7e'][i]);}
  P([[mid-11,y+25],[mid,y+9],[mid+11,y+25]],'#805f75');diamond(mid,y+21,5,'#c4a68b');diamond(mid,y+21,3,'#704f68');
  R(mid-1,y+25,3,h-30,'#232633');for(let yy=y+36;yy<y+h-8;yy+=12)R(x+7,yy,w-13,1,'#252b3a');
  R(x-2,y+h-3,w+5,3,'#625769');R(x-4,y+h,w+9,3,'#8e7979');R(x-3,y+h+3,w+7,2,'#211f2e');
  if(central){diamond(mid,y+47,9,'#342d3e');diamond(mid,y+47,6,'#b68a86');diamond(mid,y+47,3,'#663c55');}
 }
 windowArch(105,17,43,64);windowArch(165,10,54,72,true);windowArch(236,17,43,64);
 function pier(x){R(x-6,0,14,9,'#5b5265');R(x-4,9,10,95,'#454052');R(x-3,12,2,89,'#6c5e70');R(x+4,12,2,89,'#282638');R(x-8,102,18,5,'#70616b');R(x-10,107,22,5,'#282638');}
 for(const x of [9,95,155,229,289,375])pier(x);
 // Velvet curtains frame the central window without covering the glass.
 for(const x of [158,221]){P([[x-5,10],[x+5,10],[x+5,53],[x+9,70],[x-7,73],[x-5,45]],'#522b43');R(x-3,13,2,43,'#794052');R(x+2,16,2,40,'#351e32');R(x-5,53,10,2,'#ad8770');}
 // Stone fireplace and gilded mantle; warm light restricted to the surrounding wood.
 function hearth(){const x=23,y=46;R(x-4,y+57,72,15,'#292431');R(x-1,y+56,66,9,'#51444e');R(x,y+6,62,51,'#524653');R(x+3,y+10,56,44,'#655663');P([[x+12,y+53],[x+12,y+30],[x+31,y+15],[x+50,y+30],[x+50,y+53]],'#2a2331');P([[x+16,y+53],[x+16,y+32],[x+31,y+21],[x+46,y+32],[x+46,y+53]],'#161923');R(x-4,y+2,70,5,'#8f7774');R(x-2,y+7,66,3,'#3b3444');R(x+5,y+13,3,40,'#998178');R(x+54,y+13,3,40,'#998178');for(let v=16;v<52;v+=9){R(x+9,y+v,3,1,'#3d3542');R(x+50,y+v,3,1,'#3d3542');}R(x+18,y+49,27,4,'#52333a');R(x+21,y+48,20,2,'#b37b5e');}
 hearth();
 // Carved bookcase, shelves of muted old bindings, brass fittings.
 function bookcase(x,y){R(x-2,y+4,64,76,'#211f2c');R(x,y,60,73,'#4a3037');R(x+3,y+3,54,67,'#2b2530');R(x-3,y-3,66,5,'#956b5a');R(x,y+73,60,5,'#8a6155');
  for(let j=0;j<3;j++){const yy=y+5+j*21;let xx=x+7;for(let i=0;i<8;i++){let w=4+(i+j)%3,h=12+(i*3+j)%6;R(xx,yy+17-h,w,h,['#7a4c4b','#57596c','#6c5946','#3c5955','#755068'][i%5]);R(xx+1,yy+19-h,1,h-4,'#a18b72');if(i%2===0)R(xx,yy+14,w,1,'#b79a76');xx+=w+1;}R(x+4,yy+18,52,3,'#865f54');R(x+4,yy+21,52,1,'#211c29');}
  for(let xx of [x+2,x+55]){R(xx,y+2,3,72,'#956e61');R(xx+1,y+4,1,67,'#bc9680');}R(x+4,y+78,6,5,'#2a2430');R(x+50,y+78,6,5,'#2a2430');}
 bookcase(299,32);
 // Candle sconces and rose vases, visual continuity with the invitation and gardens.
 function sconce(x,y){ellipse(g,x,y+8,10,14,'#463643');R(x-1,y+7,3,12,'#8a6b58');R(x-5,y+10,11,2,'#b69776');R(x-2,y-2,5,12,'#ddbc88');R(x-1,y,1,9,'#f7e2b1');R(x,y-7,1,5,'#f1ac73');R(x-1,y-4,3,3,'#ffdd93');}
 sconce(91,57);sconce(292,57);
 // Amber light on floor near hearth; avoid noisy per-pixel texture.
 const glow=g.getImageData(0,112,384,50);for(let y=0;y<50;y++)for(let x=0;x<100;x++){const d=Math.hypot((x-54)/55,y/48),i=(y*384+x)*4;if(d<1){let s=Math.floor((1-d)*4)*4;glow.data[i]+=s;glow.data[i+1]+=Math.round(s*.45);}}g.putImageData(glow,0,112);
 // Window light, shallow wall shadows and side skirting clarify the room's depth.
 const light=g.getImageData(0,112,384,160);for(let y=0;y<160;y++)for(let x=0;x<384;x++){
  const i=(y*384+x)*4;if(light.data[i]<65||light.data[i]>90||light.data[i+1]>65)continue;
  const d=Math.min(Math.hypot((x-126-y*.15)/24,y/78),Math.hypot((x-257+y*.12)/24,y/78));
  const n=d<1?Math.floor((1-d)*4):0;light.data[i+2]+=n*3;light.data[i+1]+=n;
 }g.putImageData(light,0,112);
 for(const x of [0,375]){R(x,112,9,160,'#2a2733');R(x===0?9:374,112,1,160,'#725862');}
 // Small carved wall panels and brass rosettes sit beneath each side window.
 for(const x of [126,258]){R(x-16,90,33,10,'#2d2432');R(x-15,91,31,1,'#866968');R(x-13,93,27,5,'#4b3442');diamond(x,95,3,'#a78069');diamond(x,95,1,'#e0b68d');}
 // Wall crest echoes the rose seal.
 R(181,88,22,12,'#211e2b');R(182,89,20,10,'#8c716a');R(184,91,16,6,'#533143');diamond(192,94,3,'#c77a82');R(191,94,2,2,'#e6a6a1');
}
function roomFurniture(g,x,y,kind){
 const R=(u,v,w,h,c)=>rect(g,x+u,y+v,w,h,c);
 if(kind==='chair'){
  ellipse(g,x,y,24,7,'#2d2530');R(-20,-35,40,29,'#2c202e');R(-17,-39,34,29,'#3b2537');R(-13,-36,26,24,'#73384b');R(-10,-34,20,19,'#834457');R(-13,-14,26,9,'#552c43');R(-11,-13,22,6,'#9a5964');R(-22,-22,6,17,'#6b4651');R(16,-22,6,17,'#6b4651');R(-22,-23,7,3,'#b08772');R(15,-23,7,3,'#b08772');R(-18,-5,36,4,'#996c60');R(-17,-1,4,6,'#382831');R(13,-1,4,6,'#382831');for(let u of [-7,6])R(u,-26,2,2,'#c38484');
 }else{
  ellipse(g,x,y+1,14,4,'#29232d');R(-8,-14,16,15,'#6b4f49');R(-6,-12,2,11,'#a5836c');R(5,-12,2,11,'#3b3038');R(-10,-16,20,3,'#b49779');R(-9,0,18,2,'#3d3037');
  for(let i=0;i<5;i++){const u=(i-2)*3,v=-19-(i%3)*3;R(u,v,1,7,'#48624e');R(u-2,v+4,4,2,'#58745a');R(u-2,v-2,5,4,'#8c3e53');R(u-1,v-2,3,1,'#c8757c');R(u,v-1,1,1,'#e2a2a0');}
 }
}
function drawRecordCabinet(g){
 const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
 ellipse(g,192,150,38,8,'#28222e');R(159,124,66,25,'#3b2834');R(162,126,60,21,'#61404a');R(163,129,26,15,'#3d2837');R(195,129,25,15,'#3d2837');R(165,130,22,1,'#926d61');R(197,130,21,1,'#926d61');for(let x of [175,208]){R(x-6,134,13,1,'#77525a');R(x-6,139,13,1,'#77525a');R(x,133,1,8,'#77525a');R(x-1,136,3,2,'#b38b74');}R(187,135,2,3,'#c6a07c');R(195,135,2,3,'#c6a07c');R(157,122,70,4,'#a07b6b');R(160,149,5,5,'#2d2331');R(219,149,5,5,'#2d2331');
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
 // Fire and candle animation stays subtle; all props retain the same pixel grid.
 const f=Math.floor(anim*5)%3;ellipse(g,54,96,12,4,'#633b3b');rect(g,48,87+f,4,11-f,'#c07a52');rect(g,54,84+(f+1)%3,5,14-(f+1)%3,'#e7a76b');rect(g,58,90-f,4,8+f,'#b4674c');rect(g,53,92,4,6,'#f8d594');
 const props=[{y:196,draw:()=>roomFurniture(g,56,196,'chair')},{y:196,draw:()=>roomFurniture(g,328,196,'chair')},{y:235,draw:()=>roomFurniture(g,41,235,'vase')},{y:235,draw:()=>roomFurniture(g,345,235,'vase')},{y:151,draw:()=>drawRecordCabinet(g)},{y:P.y,draw:()=>char(g,P)}];props.sort((a,b)=>a.y-b.y);for(const p of props)p.draw();
 if(near(musicTarget)&&!dialogue){rect(g,187,132,11,10,'#1d1928');rect(g,188,131,9,1,'#bc92a2');g.fillStyle='#e9d9b9';g.font='8px monospace';g.textAlign='center';g.fillText('E',192,140);}else if(!roomFinished&&!dialogue&&Math.sin(anim*3)>.1){rect(g,230,111,1,5,'#e9d9b9');rect(g,228,113,5,1,'#e9d9b9');}
}
