// Approved garden geometry, with original indexed scene assets and crimson floral sprites.
function buildCourtyard(){
  const g=bg, ink='#101321', stone=['#29283a','#403b4e','#625769','#918078','#c0a28b'];
  const R=(x,y,w,h,c)=>rect(g,x,y,w,h,c);
  function poly(g,pts,c){let lo=Math.min(...pts.map(p=>p[1])),hi=Math.max(...pts.map(p=>p[1]));for(let y=lo;y<=hi;y++){let xs=[];for(let i=0,j=pts.length-1;i<pts.length;j=i++){let [a,b]=pts[i],[d,e]=pts[j];if((b>y)!==(e>y))xs.push(a+(y-b)*(d-a)/(e-b));}xs.sort((a,b)=>a-b);for(let i=0;i+1<xs.length;i+=2){let a=Math.ceil(xs[i]),b=Math.floor(xs[i+1]);if(b>=a)rect(g,a,y,b-a+1,1,c);}}}
  // Two native-resolution art assets replace the previously procedural skyline.
  // Consume the original skyline's 385 random draws so the approved garden arrangement stays stable.
  for(let i=0;i<385;i++)rand();
  paintEstateHorizon(g);block(0,0,W,85);
  // Broken paving and irregular paths, with a circular fountain court.
  for(let y=85;y<H;y+=5)for(let x=0;x<W;x+=5){R(x,y,5,5,['#15292c','#192e30','#1c3433','#203936'][Math.floor(rand()*4)]);if(rand()<.5)R(x+1,y+2,2,1,'#294039');}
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
  const ground=g.getImageData(0,0,W,H).data;for(let y=86;y<H;y+=7)for(let x=4;x<W-3;x+=12){let red=ground[(y*W+x)*4];if(red===64||red===72){R(x,y,6+Math.floor(rand()*5),1,'#625c66');R(x+2,y+2,2,1,'#302f3d');if(x%3===1)R(x+7,y+1,1,3,'#302f3d');}}
  for(let k=0;k<12;k++){let a=k*Math.PI/6,x=Math.round(184+43*Math.cos(a)),y=Math.round(162+32*Math.sin(a));poly(g,[[x,y-3],[x+3,y],[x,y+3],[x-3,y]],'#b29a80');R(x,y,1,1,'#e0c5a4');}
  // Preserve the placement and volume of every bed. Group pixels into leaf sprites, not random grain.
  function thicket(x,y,rx,ry,palette){
    ellipse(g,x,y,rx+2,ry+2,'#0e1b23');ellipse(g,x,y,rx,ry,palette[0]);
    for(let n=0;n<rx*ry/3;n++){
      let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;
      if((a/rx)**2+(b/ry)**2>1)continue;
      const w=2+Math.floor(rand()*3),tone=Math.floor(rand()*(palette.length-1));
      if(n%2===0&&((a/rx)**2+(b/ry)**2<.72))stamp(g,'foliage',x+a-3,y+b-3,tone===1);
      else R(x+a,y+b,w,2,palette[1+tone]);
    }
    for(let i=0;i<rx/2;i++){
      let a=Math.floor(rand()*rx*2)-rx,b=Math.floor(rand()*ry*2)-ry;
      if((a/rx)**2+(b/ry)**2<.85)stamp(g,'crimson'+Math.floor(rand()*4),x+a-3,y+b-4);
    }
  }
  for(let [x,y,rx,ry] of [[104,171,29,20],[272,179,32,23],[95,96,23,9],[288,101,25,12],[126,251,19,10],[267,252,23,13],[32,195,20,29],[350,234,19,18]])thicket(x,y,rx,ry,['#203d35','#305445','#496044','#5b754d']);
  for(const [x,y] of [[82,162],[260,168],[117,248]])stamp(g,'lily',x,y);
  for(const [x,y] of [[15,219],[53,176],[99,190],[289,205],[352,249]])stamp(g,'fern',x,y,x%2===0);
  function cypress(x,y,h){block(x-5,y-5,10,7);object(y,g=>{ellipse(g,x+3,y,10,4,'#10202a');rect(g,x-2,y-h+9,4,h-8,'#44313b');poly(g,[[x,y-h],[x-8,y-h/2],[x-9,y-7],[x,y-2],[x+9,y-7],[x+8,y-h/2]],'#10252c');poly(g,[[x-1,y-h+4],[x-6,y-h/2],[x-6,y-9],[x,y-5],[x+3,y-12],[x+2,y-h/2]],'#345445');for(let k=8;k<h-7;k+=5)rect(g,x-3,y-h+k,3,2,'#557052');});}
  for(let [x,y,h] of [[10,133,43],[69,106,32],[125,108,31],[218,110,39],[327,112,38],[375,149,42],[15,261,39],[369,266,45]])cypress(x,y,h);
  function autumn(x,y){block(x-6,y-5,12,8);object(y,g=>{ellipse(g,x+6,y,24,7,'#10202a');rect(g,x-3,y-37,7,38,'#38252e');rect(g,x-2,y-31,2,30,'#94615a');line(g,x,y-17,x-18,y-39,'#563641');line(g,x,y-24,x+15,y-45,'#563641');for(let [a,b,r,s] of [[-14,-38,17,13],[5,-48,20,14],[19,-35,15,13],[-2,-30,21,16]]){ellipse(g,x+a,y+b,r,s,'#47283b');ellipse(g,x+a-1,y+b-2,r-2,s-2,'#783444');}let z=12345+x;for(let n=0;n<150;n++){z=(Math.imul(z,1664525)+1013904223)>>>0;let a=z%55-27;z=(Math.imul(z,1664525)+1013904223)>>>0;let b=z%36-59;if((a/28)**2+((b+40)/20)**2<1)rect(g,x+a,y+b,2+z%3,2,['#a34b4b','#ad6555','#713343','#be795e'][z%4]);}});}
  autumn(40,173);autumn(343,195);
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
  block(164,154,40,20);object(177,g=>{ellipse(g,184,174,29,13,'#151d2b');ellipse(g,184,169,28,12,'#625769');for(let x=162;x<=206;x+=7){rect(g,x,169,2,5,'#383849');rect(g,x+2,169,1,4,'#91808a');}ellipse(g,184,166,28,11,'#b1a2a0');ellipse(g,184,165,24,8,'#23384b');ellipse(g,184,165,21,6,'#3e6371');rect(g,180,139,8,24,'#625769');rect(g,181,139,2,24,'#b1a2a0');rect(g,185,140,2,23,'#383849');ellipse(g,184,161,6,2,'#91808a');ellipse(g,184,151,5,2,'#91808a');ellipse(g,184,139,12,4,stone[3]);ellipse(g,184,137,10,3,stone[4]);ellipse(g,184,137,7,2,'#4d7480');rect(g,183,130,3,8,stone[4]);let q=Math.floor(anim*12)%14;for(let j=0;j<6;j++){let d=(q+j*3)%18;rect(g,184+(j%2?1:-1)*(5+Math.floor(d/3)),141+d,1,2,'#bad5c5');}rect(g,169+q,165,5,1,'#a4b9b1');},true);
  function lamp(x,y){lamps.push([x,y-17]);block(x-3,y-3,6,6);object(y,g=>{ellipse(g,x,y,6,3,'#12202a');rect(g,x-1,y-17,3,18,'#292637');rect(g,x,y-15,1,15,'#9b7869');rect(g,x-5,y-23,11,3,'#41313b');rect(g,x-4,y-20,9,10,'#97624e');rect(g,x-2,y-19,5,7,'#ffd18a');rect(g,x,y-19,1,7,'#fff0c3');rect(g,x-5,y-10,11,2,'#3d303b');rect(g,x-2,y-25,5,2,'#b18c70');});}
  for(let p of [[145,105],[205,112],[116,203],[253,206],[154,243],[232,242],[329,153]]){
    lamp(...p);const [x,y]=p;
    // Discrete light on nearby paving: no translucent gradient or blurred halo.
    for(let yy=y-4;yy<=y+6;yy++)for(let xx=x-11;xx<=x+11;xx++){
      const d=((xx-x)/11)**2+((yy-y-1)/5)**2;
      if(d<.40)R(xx,yy,1,1,'#766052');
      else if(d<.75)R(xx,yy,1,1,'#5e5150');
      else if(d<1&&(xx+yy)%3===0)R(xx,yy,1,1,'#685756');
    }
  }
}
function drawTitle(g){paintEstateTitle(g);}
