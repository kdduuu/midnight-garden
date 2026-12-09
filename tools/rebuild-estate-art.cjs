// Rebuild the native PNG masters and synchronous runtime data together.
// Run from the repository root: node tools/rebuild-estate-art.cjs
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
const root=path.resolve(__dirname,'..'), file=path.join(root,'assets/sprites/estate-art.js');
const src=fs.readFileSync(file,'utf8'), match=src.match(/const ESTATE_ASSETS=(\{.*\});/);
if(!match)throw Error('Estate catalog not found');
const catalog=JSON.parse(match[1]), {colors,images}=require('./paint-estate.cjs')();
const rgba=colors.map(c=>Buffer.from(c.slice(1)+(c.length===7?'ff':''),'hex'));
const palette=rgba.map(c=>'#'+c.toString('hex'));
function crc32(b){let c=0xffffffff;for(const n of b){c^=n;for(let j=0;j<8;j++)c=(c>>>1)^((c&1)?0xedb88320:0)}return (c^0xffffffff)>>>0;}
function chunk(type,data){const t=Buffer.from(type),n=Buffer.alloc(4),c=Buffer.alloc(4);n.writeUInt32BE(data.length);c.writeUInt32BE(crc32(Buffer.concat([t,data])));return Buffer.concat([n,t,data,c]);}
function png(a,pal){const header=Buffer.alloc(13);header.writeUInt32BE(a.w);header.writeUInt32BE(a.h,4);header[8]=8;header[9]=6;const rows=Buffer.alloc((a.w*4+1)*a.h);for(let y=0;y<a.h;y++)for(let x=0;x<a.w;x++)pal[a.p[y*a.w+x]].copy(rows,y*(a.w*4+1)+1+x*4);return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',header),chunk('IDAT',zlib.deflateSync(rows,{level:9})),chunk('IEND',Buffer.alloc(0))]);}
function rle(p){const out=[];let n=0,last=p[0];for(const v of p){if(v!==last||n===255){out.push(n,last);n=0;last=v;}n++;}out.push(n,last);return Buffer.from(out).toString('base64');}
function write(k,name,a,pal){catalog[k]={w:a.w,h:a.h,p:pal.map(c=>'#'+c.toString('hex')),r:rle(a.p)};fs.writeFileSync(path.join(root,'assets/maps',name+'.png'),png(a,pal));}
for(const [k,n] of Object.entries({title:'title',gates:'castle-gates',horizon:'courtyard-horizon',treeWest:'rosewood-west',treeEast:'rosewood-east',cemetery:'silent-graves'}))write(k,n,images[k],rgba);
// Keep the established lettering, replace the generic diamond with a tiny rose crest.
const l=catalog.logo,lp=l.p.map(c=>Buffer.from(c.slice(1),'hex')),pixels=[],raw=Buffer.from(l.r,'base64');for(let i=0;i<raw.length;i+=2)for(let n=0;n<raw[i];n++)pixels.push(raw[i+1]);
function idx(hex){let i=lp.findIndex(c=>c.toString('hex')===hex);if(i<0){i=lp.length;lp.push(Buffer.from(hex,'hex'));}return i;}
const clear=idx('00000000'),gold=idx('c9b494ff'),dark=idx('633044ff'),rose=idx('b32c43ff'),pink=idx('df8a86ff'),green=idx('56735aff');
function pt(x,y,c){pixels[y*l.w+x]=c;}
for(let y=2;y<=15;y++)for(let x=48;x<=143;x++)pt(x,y,clear);
for(let x=50;x<=141;x++){if(x<90||x>101){pt(x,8,gold);if(x%9===0)pt(x,9,dark);}}
for(const x of [52,58,66,74,82,109,117,125,133,139]){pt(x,7,green);pt(x+1,6,green);pt(x,9,dark);pt(x-1,10,green);}
const emblem=['...dd...','..drrd..','.drpprd.','drprrrrd','drprrprd','.drrrrd.','..ddrd..','...gg...'];const cm={d:dark,r:rose,p:pink,g:green};emblem.forEach((row,y)=>[...row].forEach((c,x)=>{if(cm[c]!==undefined)pt(92+x,4+y,cm[c]);}));
write('logo','title-logo',{w:l.w,h:l.h,p:pixels},lp);
let tail=src.slice(match.index+match[0].length);const head='// Native PNG masters; generated synchronous indexed mirror. Rebuild with node tools/rebuild-estate-art.cjs.\n';fs.writeFileSync(file,head+'const ESTATE_ASSETS='+JSON.stringify(catalog)+';'+tail);
