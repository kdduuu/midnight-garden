// Original indexed pixel drawings. A character is one pixel; no vector rasterization.
// Palette and silhouettes are shared by the courtyard, player, objects and opening.
const ART_PALETTE={
  a:'#111820', b:'#202a32', c:'#38414a', d:'#555962', e:'#858079', f:'#b7a795', 
  g:'#182e31', h:'#25443e', i:'#385c49', j:'#58765a', k:'#80916a',
  m:'#351e2a', n:'#602b39', o:'#923b45', p:'#c65b52', q:'#e48a69',
  r:'#47312c', s:'#855039', t:'#bc744b', u:'#e9a565', v:'#f4d5a4',
  w:'#a76e68', x:'#d69b89', y:'#f1c9ad', z:'#fff0cd',
  A:'#182438', B:'#2a3d55', C:'#47617a', D:'#8098a9', E:'#bdd0c5',
  F:'#27202c', G:'#50394c', H:'#8f6570', I:'#c78d96'
};
const ART = {};
function art(name, rows, colors=ART_PALETTE) {
  const image=document.createElement('canvas');
  image.width=Math.max(...rows.map(r=>r.length));image.height=rows.length;
  const g=image.getContext('2d');g.imageSmoothingEnabled=false;
  rows.forEach((row,y)=>[...row].forEach((p,x)=>{if(p!=='.'){if(!colors[p])throw Error('Unknown pixel '+p);g.fillStyle=colors[p];g.fillRect(x,y,1,1);}}));
  ART[name]=image;return image;
}
function stamp(g,name,x,y,mirror=false){
  const s=ART[name]; if(!s)throw Error('Unknown sprite '+name);
  if(mirror){g.save();g.translate(Math.round(x)+s.width,Math.round(y));g.scale(-1,1);g.drawImage(s,0,0);g.restore();}
  else g.drawImage(s,Math.round(x),Math.round(y));
}
art('grass',[
'ggggghgggggggggg','ggghihggggggghgg','gggghgggggggihgg','ggggggggggggghgg',
'gggggggggggggggg','ggggggghgggggggg','ghggggghiggggggg','gihggggghggggggg',
'gghggggggggghggg','ggggggggggggihgg','gggggggggggghggg','gggggggggggggggg',
'ggghgggggggggggg','ggghiggggggggggg','gggghggggggggghg','gggggggggggggggg']);
art('stone',[
'ccccccbbbbcccccc','cddddcbbbccccdcc','cdeedcbbccddedcc','cddddcbbccddddcc',
'ccccccbbbccccccc','bbbbbbbbbbbbbbbb','bcccccccccbbbbbb','bcdddddddcbbcccc',
'bcdddddddcbbcdcc','bcdddddddcbbcccc','bcccccccccbbbbbb','bbbbbbbbbbbbbbbb',
'cccccbbbbccccccc','cdddcbbbccddedcc','cdddcbbbccddddcc','cccccbbbbccccccc'],{...ART_PALETTE,b:'#31343a',c:'#45454a',d:'#505054',e:'#62605d'});
art('masonry',[
'cddddddddddddddc','cdeeeeeedddddddc','cddddddddddddddc','cccccccccccccccc',
'bbbbbbbbbbbbbbbb','dddddddcdddddddc','eeeeeddcdeeedddc','dddddddcdddddddc',
'dddddddcdddddddc','cccccccccccccccc','bbbbbbbbbbbbbbbb','cddddddddddddddc',
'cdeeeddddddddddc','cddddddddddddddc','cddddddddddddddc','cccccccccccccccc']);
art('window',[
'.......e........','......efe.......','.....efcfe......','....efcc cfe....'.replace(' ','c'),
'...efcbbb cfe...'.replace(' ','b'),'..efcbbbbbcfe...','..efcbuvubcfe...','..efcbtvubcfe...',
'..efcbuvubcfe...','..efcbtvubcfe...','..efcccccccfe...','..efcbtvubcfe...',
'..efcbuvubcfe...','..efcbtvubcfe...','..efcbuvubcfe...','..efcccccccfe...',
'..efcbtvubcfe...','..efcbuvubcfe...','..efcbtvubcfe...','..efcbuvubcfe...',
'..efcccccccfe...','.effffffffffe..','..eeeeeeeeee....','...cccccccc.....']);
art('column',[
'..effffffe..','.effffffff e.'.replace(' ','f'),'eeeeeeeeeeee','ccddddddddcc',
'..efdddce...','..efdddce...','..efdddce...','..efdddce...',
'..efdddce...','..efdddce...','..efdddce...','..efdddce...',
'..efdddce...','..efdddce...','..efdddce...','..efdddce...',
'..efdddce...','..efdddce...','..efdddce...','..efdddce...',
'..efdddce...','..efdddce...','..efdddce...','..efdddce...',
'ccedddddeccc','eeeeeeeeeeee','effffffffffe','cccccccccccc']);
art('crest',[
'......e......','.....efe.....','...eefeeef...','..efcccccfe..',
'.efcfcfcfcfe.','efcfcfcfcfcfe','efccfcfcfccfe','efcfcfcfcfcfe',
'.efcfcfcfcfe.','..efcccccfe..','...eefeeef...','.....efe.....','......e......']);
art('rose',[
'....oopp....','...opqqpo...','..oppooqpo..','..opoqoppo..',
'...opppoo...','....nno.....','.....i......','...jiij.....',
'..ijiiiii...','...iiij.....','.....i......','.....h......']);
art('lily',[
'.x..x..x.','.yx.y.xy.','..yyyxy..','...zyz...','..xyyyx..','..x...x..',
'....i....','..iji....','...iij...','....i....']);
art('leaf',[
'......ih......','....ijihh.....','..ijjiiihh....','.hijiiihii....',
'hhijjiiihih...','hiiijiiijhhh..','.hhiiijiiihh..','..hijiiihh....','....hhih......']);
art('ivy',[
'......h.....','....iji.....','...ijii.....','.....h......','.....hi.....','....hijii...',
'...hijjii...','....hih.....','...h.h......','..ijhh......','.ijjii......','..ihh.......',
'...h........','...hii......','..hijji.....','..hiih......','...h........','....h.......',
'....hi......','...ijji.....','..hiiii.....','...hh.......']);
art('tree',[
'.............nnn................','..........nnoonno...............',
'......nnnooopponno..............','.....noooppppopoonnn............',
'...nnopppqppoooopoonnn..........','..nnooppqppoppppooooonn.........',
'..nooopppooopqpoppopponn........','.nooopopoooooppppoooopon........',
'.noppopopppoooooppoooponn.......','..nnoooppopoooopoppooonnn.......',
'...nnooopooonnnooopopon.........','....nnnoonnnrnnooponnn..........',
'......nnn..rrs.nnnn.............','..........rrssr.................',
'.........rrsrrsr................','........rrsrrsrr................',
'.......rrs.rrsr.................','......rrs..rrsrr................',
'...........rrsrr................','...........rrsrr................',
'...........rrsrr................','..........rrssrr................',
'.........rrrssrrr...............','........rrr...rrrr..............']);
art('cypress',[
'.......i.......','......iji......','......iji......','.....ihjii.....',
'.....ijiii.....','....ihijiii....','....ijiiihi....','...hijiiihhh...',
'...hijijiiih...','..hijiiijiiih..','..hiiijiiihhh..','..hiijiiijhhh..',
'.hijiiijiiihhh.','.hijijiiiiihhh.','hhijiiijiiihhhh','hhiiijiiiiihhhh',
'.hiiijiiihhhhh.','..hhhhhhhhhhh..','.....hhrh......','......rrr......','......rrr......']);
art('angel',[
'...........ff.........','..........feef........','..........fdef........',
'.........efef.........','.........eff..........','..cde...effe..........',
'.cdefe..efeed.........','cdefedeefeeedd........','cdeefefefeeeddd.......',
'cdefefefeeeeeddd......','.cdefefefeeeddd.......','..cdeffefeeedddd......',
'...cdeeefefeeddd......','....cdeefefeedddd.....','.....ceeefeeedddd.....',
'......ceeefeeddddd....','.......efeeedddddd....','.......efeeeddddddc...',
'......efeeeeddddddc...','.....efeeeedddddddcc..','....efeeeeddddddddcc..',
'...effeeeeedddddddccc.','..effffffffffffffffe.','..cccccccccccccccccc..',
'.effffffffffffffffffe.','.eeeeeeeeeeeeeeeeeeee.','..cddddddddddddddddc..',
'..cdeedddddddddddddc..','..cdeedddddddddddddc..','..cddddddddddddddddc..',
'.effffffffffffffffffe.','cccccccccccccccccccccc']);
art('lamp',[
'.....r.....','....rsr....','...rsssr...','..rsssssr..','..rtuvtrr..',
'..ruvzurr..','..ruvzurr..','..rtuvtrr..','..rrrrrrr..','...sssss...',
'.....s.....','.....r.....','.....s.....','.....r.....','.....s.....',
'.....r.....','.....s.....','.....r.....','....rrr....','...rrrrr...']);
art('record',[
'....fffff....','..ffcccccff..','.fcccBBBcccf.','.fccBccBcccf.','fccBcccBccccf',
'fccBcnpccBccf','fccBcpqccBccf','fccBcnpccBccf','fccccBcccBccf','.fcccBBBcccf.',
'.fcccccccccf.','..ffcccccff..','....fffff....']);
art('sign',[
'..eeeeeeeeeee..','.efffffffffffe.','efrrrrrrrrrrrfe','efrttttttttrrfe',
'efrrrrrrrrrrrfe','efrttttttrrrrfe','efrrrrrrrrrrrfe','.efffffffffffe.',
'..eeeeeeeeeee..','......rrr......','......rsr......','......rrr......','.....rrrrr.....']);
art('water',[
'.............ccccc.............','.........cccccDDDccccc.........',
'......ccccDDDDCCCCDDDcccc......','....ccDDCCCBBBBBBBBCCCDDcc....',
'..ccDDCCBBBBBBBBBBBBBCCCDDcc..','.cDDCCBBBBBCCDDCCBBBBBCCDDc.',
'cDDCCBBBBCCDDEEDCCBBBBBCCDDc','cDCCBBBBCCDEEEDCCBBBBBBBCD c'.replace(' ','D'),
'cDCCBBBBBCCDDCCBBBBBBBBBCDDc','cDDCCBBBBBBBBBBBBBBBBBCCDDc',
'.cDDCCBBBBBCCCCBBBBBBCCDDc.','..ccDDCCBBBBBBBBBBCCCDDcc..',
'....ccDDCCCBBBBCCCCDDcc....','......ccccDDDDDDcccc......',
'.........cccccccc.........']);
const playerFront=[
'....mmm....','...mtttm...','..mtsuttm..','.mtsuttsmm.','mttttttsssm',
'mttsxyyxssm','mtsxyyyyxsm','mtsyb ybyxsm'.replace(' ','y'),'mtsyyyyyxsm','mttsxyyxssm',
'mttsfyyfst m'.replace(' ',''),'mttsfffsttm','.mttfGfttm.','..mGfGfGm..',
'..mGooGom..','.mGGofoGGm.','.mGGoGoGGm.','.mGooGooGm.','mGooGGo oGm'.replace(' ','o'),
'mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGffGffGGGm',
'.mmmmmmmmm.','..mb...bm..','..mb...bm..','..bb...bb..'];
const playerBack=[
'....mmm....','...mtttm...','..mtsuttm..','.mtsuttsmm.','mttttttsssm',
'mttutttstsm','mtsutttstsm','mtsutttstsm','mtsuttsstsm','mttsutstssm',
'mttstttsttm','mttsutstttm','.mtttstttm.','..mttsttm..',
'..mGooGom..','.mGGoGoGGm.','.mGGoGoGGm.','.mGooGooGm.','mGooGooGGGm',
'mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGffGffGGGm',
'.mmmmmmmmm.','..mb...bm..','..mb...bm..','..bb...bb..'];
const playerSide=[
'....mmm....','...mtttm...','..mtsuttm..','.mtsuttsmm.','mttttttsssm',
'mtttstyyxsm','mtsstyy yxm'.replace(' ',''),'mtsstyb yym'.replace(' ',''),'mtsstyyyyx.','mtsstxyyx..',
'mtttstyy...','mtttstf....','.mtttsfGm..','..mttfGfm..',
'..mGooGom..','.mGGofoGGm.','.mGGoGoGGm.','.mGooGooGm.','mGooGooGGGm',
'mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGooGooGGGm','mGffGffGGGm',
'.mmmmmmmmm.','....mbm....','....mbm....','....bbb....'];
for(let outfit=0;outfit<2;outfit++)for(let d=0;d<3;d++)for(let frame=0;frame<3;frame++){
 const rows=[playerFront,playerBack,playerSide][d].slice();
 if(frame===1)rows.splice(-3,3,'..mb...bm..','..bb...bm..','.......bb..');
 if(frame===2)rows.splice(-3,3,'..mb...bm..','..mb...bb..','..bb.......');
 const pal=outfit?{...ART_PALETTE,G:'#2b3e4e',o:'#547081'}:ART_PALETTE;
 art('player'+outfit+d+frame,rows,pal);
}
