'use strict';
// First musical chapter. All coordinates share the native estate pixel grid.
const cemeteryFragments=[{x:47,y:196,range:19},{x:145,y:139,range:19},{x:269,y:210,range:19},{x:330,y:157,range:19}];
const cemeteryRecord={x:86,y:162,range:22}, cemeteryExit={x:318,y:97,range:23};
const cemeteryBlocks=[{x:57,y:105,w:73,h:53},...[[38,189,19],[144,127,18],[233,161,19],[267,200,23],[333,149,18],[93,214,22],[127,237,19],[307,246,21],[353,177,17]].map(([x,y,w])=>({x:x-w/2-2,y:y-10,w:w+4,h:12})),...[[204,126,24],[55,258,24],[17,177,14],[371,226,14],[19,121,10],[49,125,10],[142,105,10],[189,108,10],[259,120,10],[367,128,10],[20,265,10],[158,259,10],[354,268,10],[153,205,8],[213,206,8],[289,135,8],[342,115,8],[118,170,8]].map(([x,y,w])=>({x:x-w/2,y:y-5,w,h:8}))];
const recoveredPieces=new Set();let cemeteryRecovered=false;
function cemeteryStatus(){el('objective').textContent=`COVER ${recoveredPieces.size}/4 · RECORD ${cemeteryRecovered?1:0}/1`;el('status').textContent=cemeteryRecovered?'Follow the path to the garden.':recoveredPieces.size===4?'Find the record in the chapel.':'Recover the four pieces of the cover.';}
function resetCemetery(){recoveredPieces.clear();cemeteryRecovered=false;cemeteryStatus();}
function cemeteryTarget(){return cemeteryFragments.find((f,i)=>!recoveredPieces.has(i)&&near(f))||(near(cemeteryRecord)&&!cemeteryRecovered?cemeteryRecord:near(cemeteryExit)?cemeteryExit:null);}
function interactCemetery(){
 const target=cemeteryTarget();if(!target){el('status').textContent='Move closer to a shining object.';return;}
 const index=cemeteryFragments.indexOf(target);
 if(index>=0){recoveredPieces.add(index);cemeteryStatus();if(recoveredPieces.size===4){openDialog('Emily','All four pieces! Now where did the record go? The chapel, perhaps.');showRecoveredCover();}else{openDialog('Emily',`A piece of the album cover. ${recoveredPieces.size} of 4 found.`);showRecoveredCover();}return;}
 if(target===cemeteryRecord){if(recoveredPieces.size<4){openDialog('Emily','The record is here, but its cover is scattered through the cemetery.');return;}cemeteryRecovered=true;cemeteryStatus();openDialog('Emily','Avenged Sevenfold (2007). Found it! One album down. The rose garden is just ahead.');showRecoveredCover();return;}
 if(cemeteryRecovered)enterGarden();else openDialog('Emily','Not yet. I still have an album to find.');
}
// Offline placeholder retained from the previous version; the label artwork is loaded separately.
const coverMotif=['........................','........................','..##................##..','..####............####..','...#####........#####...','....##.###.##.###.##....','.....##.######.##.....','.......##########.......','........########........','.........######.........','.........#.#..#.#.......','.........########.......','..........######........','...........####.........','...........#..#.........','........................','........................','........................','........................','........................','........................','........................','........................','........................'];
// Front cover as displayed by Hopeless Records. No external artwork bytes are bundled
// in the public repository; a local 64px master can replace this source when supplied.
const avengedCoverURL='https://d1rgjmn2wmqeif.cloudfront.net/r/b/504713-1.jpg';
const coverRaster=document.createElement('canvas');coverRaster.width=coverRaster.height=64;
const coverImage=new Image();let coverSource='loading';
coverImage.onload=()=>{const g=coverRaster.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(coverImage,0,0,64,64);coverSource='original';if(!el('recovered-cover').hidden)showRecoveredCover();};
coverImage.onerror=()=>{coverSource='fallback';if(!el('recovered-cover').hidden)showRecoveredCover();};
coverImage.src=avengedCoverURL;
function coverPixel(g,index,x,y,size=32){
 if(coverSource==='original'){g.save();g.imageSmoothingEnabled=false;g.drawImage(coverRaster,index%2*32,Math.floor(index/2)*32,32,32,x,y,size,size);g.restore();return;}
 const ox=(index%2)*12,oy=Math.floor(index/2)*12;
 for(let v=0;v<size;v++)for(let u=0;u<size;u++)rect(g,x+u,y+v,1,1,coverMotif[oy+Math.floor(v*12/size)]?.[ox+Math.floor(u*12/size)]==='#'?'#302c38':'#e3d9ca');
}
function showRecoveredCover(){const c=el('recovered-cover'),g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);rect(g,0,0,c.width,c.height,'#34313e');for(let i=0;i<4;i++){const x=2+i%2*32,y=2+Math.floor(i/2)*32;if(recoveredPieces.has(i))coverPixel(g,i,x,y);else{rect(g,x+1,y+1,30,30,'#514451');rect(g,x+12,y+12,8,8,'#6b5a68');}}c.dataset.coverSource=coverSource;c.setAttribute('aria-label',`Avenged Sevenfold (2007), ${recoveredPieces.size} of 4 cover fragments${coverSource==='original'?'':' (placeholder)'}`);c.hidden=false;}
function drawCemetery(g){g.drawImage(cemeteryLayer,0,0);char(g,P);for(let i=0;i<4;i++){if(recoveredPieces.has(i))continue;const f=cemeteryFragments[i],y=f.y+Math.round(Math.sin(anim*2.8+i)*1.5);rect(g,f.x-5,y-5,11,11,'#292634');rect(g,f.x-4,y-4,9,9,'#b7a795');if(coverSource==='original')coverPixel(g,i,f.x-4,y-4,9);else{rect(g,f.x-3,y-3,7,7,'#e9d9b9');rect(g,f.x-2,y-1,4,2,'#45404b');}if(Math.sin(anim*3+i)>0){rect(g,f.x+7,y-9,1,5,'#e9d9b9');rect(g,f.x+5,y-7,5,1,'#e9d9b9');}}
 if(recoveredPieces.size===4&&!cemeteryRecovered){const {x,y}=cemeteryRecord;rect(g,x-6,y-6,13,13,'#b7a795');ellipse(g,x,y,5,5,'#292533');ellipse(g,x,y,2,2,'#92705f');rect(g,x,y,1,1,'#e9d9b9');}
 if(cemeteryRecovered){const {x,y}=cemeteryExit;rect(g,x,y-9,1,5,'#e9d9b9');rect(g,x-2,y-7,5,1,'#e9d9b9');}
 const o=cemeteryTarget();if(o&&!dialogue){const x=o.x,y=o.y-17;rect(g,x-5,y-5,11,10,'#1d1928');rect(g,x-4,y-6,9,1,'#bc92a2');g.fillStyle='#e9d9b9';g.font='8px monospace';g.textAlign='center';g.fillText('E',x,y+3);}
}
