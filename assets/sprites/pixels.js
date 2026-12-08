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

// Larger, irregular boughs share a restricted warm palette with the rose borders.
const BARK={...ART_PALETTE,m:'#231d24',r:'#39282a',s:'#745043',t:'#a36a48'};
const AUTUMN={...ART_PALETTE,m:'#351d28',n:'#592733',o:'#82363d',p:'#b04b41',q:'#d67b54'};
art('bough',[
'...........mmmmm........',
'.........mmnnnnmmm......',
'.....mmmnnnooonnnmm.....',
'...mmnnooopppooonnmm....',
'..mnnooppqqppopooonnm...',
'.mnnooppqqqppooopoonnm..',
'.mnooppqppppooopppoonm..',
'mnnooopppooopppqppoonnm.',
'mnnooopooonooopppoonnnm.',
'.mnnnoooonnoooppoonmm...',
'..mmnnnoonmnnnooonnm....',
'....mmnnnmmnnnoonnm.....',
'.......mm...mmnnmm......',
'..............mm........'],AUTUMN);
art('boughShade',[
'...........mmmmm........',
'.........mmnnnnmmm......',
'.....mmmnnnooonnnmm.....',
'...mmnnooopppooonnmm....',
'..mnnooppqqppopooonnm...',
'.mnnooppqqqppooopoonnm..',
'.mnooppqppppooopppoonm..',
'mnnooopppooopppqppoonnm.',
'mnnooopooonooopppoonnnm.',
'.mnnnoooonnoooppoonmm...',
'..mmnnnoonmnnnooonnm....',
'....mmnnnmmnnnoonnm.....',
'.......mm...mmnnmm......',
'..............mm........'],{...AUTUMN,m:'#25202a',n:'#462631',o:'#682c37',p:'#8c3b3c',q:'#af5845'});
art('trunk',[
'.............rr.........','.............rs.........','...rr.......rss.....rr..',
'....rs......rss....rs...','.....rs....rssr...rs....','......rss..rssr..rs.....',
'.......rss.rssr.rs......','........rssrssrss.......','.........rsssssr........',
'..........rsssr.........','..........rsssr.........','..........rsssr.........',
'..........rsssr.........','..........rsssr.........','.........rssssr.........',
'.........rssssr.........','.........rssssr.........','.........rssssr.........',
'........rsssssr.........','.......rssrssssr........','.....rrssr.rssrrr.......',
'...rrrssr...rrsrrr......','..rrr.........rrr.......'],BARK);
art('fern',[
'........i.......','.......iji......','..i....ji...i...','..ji...ji..ij...',
'...ji..ji.iji...','i..iji.ji.ij...i','ij..ij.ji.ij..ji','iji..ijjiij..ji.',
'.iji..ijjj..ij..','..ijjjijijjiji..','....ijjjjjji....','.......ih.......']);
art('groundleaf',[
'...h....h...','..hih..hih..','.hijiiihiih.','hiiijiiiiihh',
'.hiijijiiih.','..hhiiihhh..','....hhh.....']);
art('petals',[
'..p...q...','...o......','......op..','..........','p......q..','...o......']);
art('climbingRose',[
'......i.....','....ji......','...ijii.....','.....i......','.....ipp....',
'....hopqp...','...hoppop...','....hopo....','...h.i......','..ijhi......',
'.ijjii......','..ihh.......','...h........','...hii......','..hijji.....',
'..hiih......','...h........','....h.......','....hop.....','...hopqp....',
'...hopo.....','...hh.......']);
// A compact, readable 15 x 23 heroine: copper curls, lace collar, velvet dress.
const newFront=[
'.....mmmm......','....mttttm.....','...mtsuutsm....','..mtsuutttsm...',
'..mtttyyttsm...','..mtxyyyyxtsm..','..mtybybyytm...','..mtyyyyyytm...',
'..mttxyyxttm...','...mtsffstm....','...mGffGm......','..mGGfGGGm.....',
'.myGGoGGGym....','.myGooGOGym....','..mGooGoGm.....','..mGooGoGm.....',
'.mGoooGooGm....','.mGooGoGoGm....','mGoooGoooGGm...','mGffGffGffGm...',
'.mmmmmmmmmm....','...mb..bm......','...bb..bb......'].map(r=>r.replace('O','o'));
const newBack=[
'.....mmmm......','....mttttm.....','...mtsuutsm....','..mtsuutttsm...',
'..mttuutttsm...','..mtsuutttsm...','..mtsutsttsm...','..mtsutsttsm...',
'..mtsutsttsm...','...mtsutstm....','...mttttm......','..mGGfGGGm.....',
'.myGGoGGGym....','.myGooGoGym....','..mGooGoGm.....','..mGooGoGm.....',
'.mGoooGooGm....','.mGooGoGoGm....','mGoooGoooGGm...','mGffGffGffGm...',
'.mmmmmmmmmm....','...mb..bm......','...bb..bb......'];
const newSide=[
'.....mmmm......','....mttttm.....','...mtsuutsm....','..mtsuutttsm...',
'..mtttyyttsm...','..mtsxyyyyxm...','..mtsybyyyxm...','..mtsy yyyyxm..'.replace(' ',''),
'..mtsxyyxm.....','...mttsfm......','...mtsfGm......','..mGGfGGm......',
'..mGGoGymm.....','..mGooGymm.....','..mGooGom......','..mGooGom......',
'.mGoooGooGm....','.mGooGoGoGm....','.mGoooGooGm....','.mGffGffGGm....',
'..mmmmmmmm.....','....mbbm.......','....bbbb.......'];
for(let o=0;o<2;o++)for(let d=0;d<3;d++)for(let f=0;f<3;f++){
 const rows=[newFront,newBack,newSide][d].slice();
 if(f===1)rows.splice(-2,2,'...mb..bm......','..bb....bb.....');
 if(f===2)rows.splice(-2,2,'....mbbm.......','....bbbb.......');
 art('player'+o+d+f,rows,o?{...ART_PALETTE,G:'#293e51',o:'#527283'}:{...ART_PALETTE,G:'#402b3b',o:'#803444'});
}
