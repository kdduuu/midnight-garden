'use strict';
// The second chapter uses the frozen courtyard art, with only quest overlays.
const gardenFragments=[{x:101,y:119,range:19},{x:54,y:221,range:19},{x:299,y:111,range:19},{x:302,y:231,range:19}];
const gardenExit={x:166,y:89,range:20};
const gardenPieces=new Set();let gardenComplete=false;
// Local adaptation of the Ultraviolence cover supplied by Kadu.
const lanaCoverURL='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABABAMAAABYR2ztAAABCGlDQ1BJQ0MgUHJvZmlsZQAAeJxjYGA8wQAELAYMDLl5JUVB7k4KEZFRCuwPGBiBEAwSk4sLGHADoKpv1yBqL+viUYcLcKakFicD6Q9ArFIEtBxopAiQLZIOYWuA2EkQtg2IXV5SUAJkB4DYRSFBzkB2CpCtkY7ETkJiJxcUgdT3ANk2uTmlyQh3M/Ck5oUGA2kOIJZhKGYIYnBncAL5H6IkfxEDg8VXBgbmCQixpJkMDNtbGRgkbiHEVBYwMPC3MDBsO48QQ4RJQWJRIliIBYiZ0tIYGD4tZ2DgjWRgEL7AwMAVDQsIHG5TALvNnSEfCNMZchhSgSKeDHkMyQx6QJYRgwGDIYMZAKbWPz9HbOBQAAAAMFBMVEXg4ODMzMy5ubmpqambm5uJiYl0dHRfX19ISEg3NzcvLy8rKysoKCgnJycmJiYjIyOIwVAkAAAF0UlEQVR42k2Tz49edRXGP+f73kqhfd97vvdtCa125t53wEZI2s6UJgYTpZ3gCsMP3bnAP8CIYeOKhawgapSVxA0L40JDbcW4IJS2iboxnR+FaIR25t4ZjLSUeb/nvlNKS2fucVEwPNvnSU7O5zxHfm9Jk4DkBt7ml9fK1YvbO/rHKk1QVNmoiR4t0uYS1ZtuT9HMTwYPn/KKKB7Jiun1Os+q7VhXTchTWjv0JZmjrMpJf4ZuTUKXLzSrj7ezzYwWpR3e+d37n2+Lx7KnZGNvXfY8l6W/nAdtX/LKJ/3T8/23LHHwg9dff9V0dW/JINhKGq82H10Uk6+8XfWXbHx6+MjC9u+qvJ07kNwCoibekIPpLA7Hj56dsCrlx8OqnCboXDE6UT38hEJvYJ7yFMsaOi32tcMUPZv+2sf86AUZrOe4dN1aXsSt3uwSgtw+e8mmej+5eXyLx/Z/Etu72HnrSuzah67/59DFuX0xNftv3ro7o9ceDj7dFCDu6IYdf+XSp70fXLSYfRMnQBBHKh+0SIEUwOrC4FUZsfu8UwSMO5rkAJsL6qp0dYWpVKaBHIBGNgS4X30zVTKTyJG1afseIbWYQUlpIG9cGg2bRmFHm+YtxgULmrupY95TsNVgu0srRGO69iv3sRFEpHTGkAz6D8xH0lPjcftMru9KHUYarHNrpVWxzkjzWxNte7kN8ySpUHUL48YcKqgMH9YIIjFGa9dmUxbRjBg/27NQx9/xkoT14uTI9SdOViHPRl6nuRRxUZpY/jkJaviLk63lN19eNs+QSokgQOSvNxZP8L7H/EwztjP3PrKZB4PPZ6D6SX32sO+OurFsAi/hhMQX1D26Z76VBRuvugPd8arJ9IuBcLVfNYMmpRocts+t8f+AC9Bda/YeOJXS2FxErTsLmQB0Ym5Ae+LkwbfODVJtagrelJ55rbV0rZIUS7/Oin8uHCHdOTFLqtlikjxF3Dxv/dPXOLi5sTRoc1QThJFnKcWg5ghrpHPENw96PVA3BbjrsX5A1CXHEjLOM51MNdK1mBsGH753Kph+jsJFvOpvLBMVJSrgtQboIntm8ZTMz0S9YKDA2AAPnintiZV/pDohfpWwOZ1MWwADpLJMdPybZMkGtck1RAOA3iFJULLuQrK00fM6NXsmuShqAoDMaPWv6bo3c9P8xrv5yr+5757901v3GhDt7p23vqE345fjf8Nq7YutpkYlHVhoPKJCkihRjd630krmtp2SyIuM68tMjrm3MQExoLbX5dthZlZKKXvleP23o6oSIkhUKJA47FvKYhpR1JJ8/IvRWqtADRCVFHcNb3SZuhXI9aLoyfrTvyT89NlYJ0iJIpRtR4hRI1HLmrXqx4qfr8NoFGOMkXAkRLLoCC7n6V/YfHIOWWVcVDEBRIOY7Xjjvjy6rMju9NXXpiwu46ujqIbbA626Bx2qIlFpxr4Uys5USEhUiSWIhamXXICobbj77XDcjAQJJIbvADHI251FhUEaLs9VF4/gqKc6JZNYIUVg6jlBkORTm5W7dyaAp7SyHIqjY89WY+dq0epeV1S07xV1BW7gELc2lkIh1yuJTC1Va7O0o0b0jg/evfL99lIYWDqh6Ir1J+rpcfOKO32ydPtnF84dD1bmYuXU4nAxqIcFsQjgCoOXZ+Xy+71n4k7ZePdvtX2w7+aV6YVGrt68ceXWFb8Vb+W7+lc+zCoszv/hT90Ku052D/7RWnpbxDSeQdKMph0BlHcua4CjT1fYRFWKMhHUu4de4FgZgO7B09OHwLHPGMDQQa780ITM243e31vpqKCFYEpuiFvuH7V78hjErX8q6LIAggASFA8KFp5sCeR6TxO3k3hL3pjc+akNB2K+6AS4/nwqjEF5nmp92qW9PWgFTyIRwzJPX38uO7Hd3t8dzNfK0dmobiQSZhIRDfX7P2/mn+Wot3Zt0TcfdUQh4ckNySfBd50bHjsvJJdp1sczeZ0suSccT8gD/wNiaRxI2GznyQAAAABJRU5ErkJggg==';
const lanaRaster=document.createElement('canvas');lanaRaster.width=lanaRaster.height=64;
const lanaImage=new Image();let lanaSource='loading';
lanaImage.onload=()=>{const g=lanaRaster.getContext('2d');g.drawImage(lanaImage,0,0,64,64);lanaSource='original';if(typeof area!=='undefined'&&area==='garden'&&!el('recovered-cover').hidden)showGardenCover();};
lanaImage.onerror=()=>{lanaSource='fallback';if(typeof area!=='undefined'&&area==='garden'&&!el('recovered-cover').hidden)showGardenCover();};
lanaImage.src=lanaCoverURL;
function gardenCoverPixel(g,i,x,y,size=32){
 if(lanaSource==='original'){g.save();g.imageSmoothingEnabled=false;g.drawImage(lanaRaster,i%2*32,Math.floor(i/2)*32,32,32,x,y,size,size);g.restore();}
 else{rect(g,x,y,size,size,'#b7b0a7');rect(g,x+Math.floor(size/4),y+Math.floor(size/4),Math.ceil(size/2),Math.ceil(size/2),'#57545b');}
}
function showGardenCover(){showAlbumPanel('lana',gardenPieces);}
function gardenStatus(){setText('objective',`COVER ${gardenPieces.size}/4 · RECORD ${found?1:0}/1`);setText('status',gardenComplete?'Both albums recovered.':found?'Follow the path to the castle.':gardenPieces.size===4?'Look near the eastern rose bed.':'Recover the four pieces of the cover.');}
function resetGarden(){gardenPieces.clear();gardenComplete=false;found=false;gardenStatus();}
function gardenTarget(){return gardenFragments.find((f,i)=>!gardenPieces.has(i)&&near(f))||(!found&&gardenPieces.size===4&&near(disc)?disc:near(gardenExit)?gardenExit:null);}
function interactGarden(){const t=gardenTarget();if(!t){setText('status','Move closer to a shining object.');return;}const i=gardenFragments.indexOf(t);
 if(i>=0){gardenPieces.add(i);gardenStatus();if(gardenPieces.size===4)openStory('gardenCover',showGardenCover);return;}
 if(t===disc){found=true;gardenStatus();openStory('gardenRecord',showGardenCover);return;}
 if(t===gardenExit){if(!found){gardenStatus();return;}gardenComplete=true;enterMusicRoom();return;}
 gardenStatus();
}
function gardenFragment(g,i){const f=gardenFragments[i],y=f.y+Math.round(Math.sin(anim*2.8+i)*1.5);rect(g,f.x-5,y-5,11,11,'#292634');rect(g,f.x-4,y-4,9,9,'#b7a795');gardenCoverPixel(g,i,f.x-4,y-4,9);if(Math.sin(anim*3+i)>0){rect(g,f.x+7,y-9,1,5,'#e9d9b9');rect(g,f.x+5,y-7,5,1,'#e9d9b9');}}
function gardenObjects(){const a=[];for(let i=0;i<4;i++)if(!gardenPieces.has(i))a.push({y:gardenFragments[i].y+3,draw:g=>gardenFragment(g,i)});if(gardenPieces.size===4&&!found)a.push({y:disc.y+3,draw:vinyl});return a;}
function gardenExitLight(g){if(found&&!gardenComplete){const {x,y}=gardenExit;rect(g,x,y-9,1,5,'#e9d9b9');rect(g,x-2,y-7,5,1,'#e9d9b9');}}
