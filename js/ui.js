'use strict';
// Native language selection and bilingual invitation copy; no network or automatic translation.
let language='en';
try{if(localStorage.getItem('midnight-garden-language')==='pt')language='pt';}catch{}
const portuguese={
 'PLAY':'JOGAR','BACK':'VOLTAR','CONTINUE':'CONTINUAR','RESET':'REINICIAR','INTERACT':'INTERAGIR',
 'Choose your outfit.':'Escolha seu vestido.','BLACK DRESS':'VESTIDO PRETO','WHITE DRESS':'VESTIDO BRANCO',
 'Break the seal':'Rompa o selo',
 'THE CASTLE GATES':'OS PORTÕES DO CASTELO','THE SILENT GRAVES':'OS TÚMULOS SILENCIOSOS','THE ROSE COURTYARD':'O JARDIM DAS ROSAS','THE MUSIC ROOM':'A SALA DE MÚSICA','PROLOGUE':'PRÓLOGO',
 'Find the missing record.':'Encontre o disco perdido.','Approach the iron gate.':'Aproxime-se do portão de ferro.','Move closer to a shining object.':'Aproxime-se de um objeto brilhante.',
 'Recover the four pieces of the cover.':'Recupere as quatro partes da capa.','Find the record in the chapel.':'Encontre o disco na capela.','Follow the path to the garden.':'Siga o caminho até o jardim.',
 'Follow the path to the castle.':'Siga o caminho até o castelo.','Look near the eastern rose bed.':'Procure perto das rosas a leste.','Both albums recovered.':'Os dois álbuns recuperados.',
 'Approach the record player.':'Aproxime-se da vitrola.','Place the second record.':'Coloque o segundo disco.','Both records returned.':'Os dois discos devolvidos.','The musical journey is complete.':'A jornada musical está completa.',
 "I wanted to listen to my favorite albums, but they've gone missing. Will you help me find them?":'Eu queria ouvir meus álbuns favoritos, mas eles sumiram. Você me ajuda a encontrá-los?',
 'Four pieces of an album cover are scattered here. Let’s find them, and then the record.':'Quatro partes de uma capa estão espalhadas por aqui. Vamos encontrá-las e depois o disco.',
 'One album found. Four more pieces are waiting among the roses. Let’s find them, then the record.':'Um álbum encontrado. Mais quatro partes esperam entre as rosas. Vamos encontrá-las e depois o disco.',
 'All four pieces! Now where did the record go? The chapel, perhaps.':'As quatro partes! Onde será que foi parar o disco? Na capela, talvez.',
 'The record is here, but its cover is scattered through the cemetery.':'O disco está aqui, mas sua capa está espalhada pelo cemitério.',
 'Avenged Sevenfold. Found it! One album down. The rose garden is just ahead.':'Avenged Sevenfold. Achei! Um álbum a menos. O jardim de rosas fica logo à frente.',
 'Not yet. I still have an album to find.':'Ainda não. Preciso encontrar um álbum.',
 'All four pieces. I think the record is near the roses on the east side.':'As quatro partes. Acho que o disco está perto das rosas do lado leste.',
 'Ultraviolence. Found it! Both albums are safe. Time to head inside.':'Ultraviolence. Achei! Os dois álbuns estão a salvo. Hora de entrar.',
 'Not yet. There is still a record to find.':'Ainda não. Falta encontrar um disco.',
 'Courtyard inscription':'Inscrição do jardim','The castle awaits beyond the iron gate.':'O castelo espera além do portão de ferro.',
 'Look among the roses to the east.':'Procure entre as rosas a leste.','Four pieces lie among the paths and roses.':'Quatro partes estão entre os caminhos e as rosas.',
 'Finally, somewhere to play my records.':'Finalmente, um lugar para ouvir meus discos.',
 'Avenged Sevenfold. Right where it belongs.':'Avenged Sevenfold. No lugar certo.','Ultraviolence. Both records, finally.':'Ultraviolence. Os dois discos, finalmente.',
 'Well, that was worth the trouble.':'Bem, valeu a pena todo esse trabalho.',
 'Sealed letter':'Carta selada','Break the wax seal':'Romper o selo de cera','Selected outfit':'Vestido selecionado','Change outfit':'Trocar vestido','Recovered album cover fragments':'Partes recuperadas da capa do álbum','Movement':'Movimento','Up':'Cima','Down':'Baixo','Left':'Esquerda','Right':'Direita','Interact':'Interagir','Moonlit courtyard. Use arrow keys or touch controls to explore.':'Pátio ao luar. Use as setas ou os controles de toque para explorar.'
};
function tr(s){if(language!=='pt')return s;if(Object.hasOwn(portuguese,s))return portuguese[s];let m;
 if((m=s.match(/^COVER (\d\/4) · RECORD (\d\/1)$/)))return `CAPA ${m[1]} · DISCO ${m[2]}`;
 if((m=s.match(/^RECORDS (\d\/2)$/)))return `DISCOS ${m[1]}`;
 if((m=s.match(/^RECORD (\d\/1)$/)))return `DISCO ${m[1]}`;
 if((m=s.match(/^A piece of the album cover\. (\d) of 4 found\.$/)))return `Uma parte da capa. ${m[1]} de 4.`;
 if((m=s.match(/^Another piece among the roses\. (\d) of 4 found\.$/)))return `Outra parte entre as rosas. ${m[1]} de 4.`;
 return s;
}
function setText(id,s){document.getElementById(id).textContent=tr(s);}
// Portuguese accents on the same hand-drawn bitmap alphabet, with no external font.
for(const [letter,base,accent] of [['á','a','00100'],['à','a','01000'],['â','a','01100'],['ã','a','01010'],['é','e','00100'],['ê','e','01100'],['í','i','001'],['ó','o','00100'],['ô','o','01100'],['õ','o','01010'],['ú','u','00100']]){
 const rows=inkGlyphs[base].slice();rows[0]=accent; if(base==='i')rows[1]='010';inkGlyphs[letter]=rows;
}
inkGlyphs['ç']=[...inkGlyphs.c,'0010','0100'];
// The nickname and the message are drawn independently once per loaded game.
const invitationNames=[
 {
  "en": "To my little menace,",
  "pt": "Para a minha malvadeza,"
 },
 {
  "en": "To my nheco nheco,",
  "pt": "Para o meu nheco nheco,"
 }
];
const invitationLetters=[
 {
  "pt": [
   "A noite está linda. A vida é estranha. Nada faz muito sentido.",
   "Enfim, temos um castelo. Tente demonstrar surpresa."
  ],
  "en": [
   "The night is beautiful. Life is strange. Nothing makes much sense.",
   "Anyway, we have a castle. Try to look surprised."
  ]
 },
 {
  "pt": [
   "A noite está linda. Você foi oficialmente convocada para uma aventura. Qualificações: nenhuma.",
   "Sua presença é obrigatória. Seu entusiasmo é opcional."
  ],
  "en": [
   "The night is beautiful. You've been officially summoned for an adventure. Qualifications: none.",
   "Attendance is mandatory. Enthusiasm is optional."
  ]
 },
 {
  "pt": [
   "A noite está linda. Nem tudo está no seu devido lugar.",
   "Mas seria um jogo bastante ruim se estivesse."
  ],
  "en": [
   "The night is beautiful. Not everything is where it belongs.",
   "But it would be a pretty bad game if it were."
  ]
 },
 {
  "pt": [
   "A noite está linda. A vida é estranha. Nada faz muito sentido.",
   "Mas você está bem vestida e temos um castelo. Já é alguma coisa."
  ],
  "en": [
   "The night is beautiful. Life is strange. Nothing makes much sense.",
   "But you're well dressed and we have a castle. That's something."
  ]
 },
 {
  "pt": [
   "A noite está linda. Temos um castelo.",
   "Felizmente, não exigimos sanidade. Nenhuma avaliação psicológica será necessária."
  ],
  "en": [
   "The night is beautiful. We have a castle.",
   "Fortunately, sanity isn't required. No psychological evaluation will be necessary."
  ]
 }
];
function chooseInvitationLetter(){
 let previous=-1;
 try{const saved=localStorage.getItem('midnight-garden-last-letter');if(saved!==null&&/^[0-4]$/.test(saved))previous=Number(saved);}catch{}
 const count=invitationLetters.length;
 const index=previous<0?Math.floor(Math.random()*count):(previous+1+Math.floor(Math.random()*(count-1)))%count;
 try{localStorage.setItem('midnight-garden-last-letter',String(index));}catch{}
 return index;
}
const invitationNameIndex=Math.floor(Math.random()*invitationNames.length);
const invitationLetterIndex=chooseInvitationLetter();
function applyInvitationCopy(){
 document.getElementById('letter-heading').textContent=invitationNames[invitationNameIndex][language];
 document.querySelectorAll('#letter .letter-body').forEach((p,i)=>{p.textContent=invitationLetters[invitationLetterIndex][language][i];});
}
function applyLanguage(){
 applyInvitationCopy();
 document.documentElement.lang=language==='pt'?'pt-BR':'en';
 for(const e of document.querySelectorAll('[data-copy]'))e.textContent=tr(e.dataset.copy);
 for(const e of document.querySelectorAll('[data-label]')){e.setAttribute('aria-label',tr(e.dataset.label));if(e.hasAttribute('title'))e.title=tr(e.dataset.label);}
 for(const e of document.querySelectorAll('[data-language]'))e.setAttribute('aria-pressed',String(e.dataset.language===language));
}
function chooseLanguage(next){language=next;try{localStorage.setItem('midnight-garden-language',next);}catch{}applyLanguage();setText('skin-label',outfit?'WHITE DRESS':'BLACK DRESS');paintInvitationDesk(paperLayer.getContext('2d'),true);reset();}
applyLanguage();
// Dialogue-only cover artwork. Map fragments and the record cabinet retain their original raster.
function showAlbumPanel(kind,pieces){
 const av=kind==='avenged',name=av?'Avenged Sevenfold':'Ultraviolence',source=av?coverSource:lanaSource;
 const canvas=document.getElementById('recovered-cover'),g=canvas.getContext('2d'),sample=document.createElement('canvas');sample.width=sample.height=48;const sg=sample.getContext('2d',{willReadFrequently:true});
 sg.imageSmoothingEnabled=true;sg.imageSmoothingQuality='high';
 if(source==='original')sg.drawImage(av?coverRaster:lanaRaster,0,0,48,48);
 else for(let i=0;i<4;i++)(av?coverPixel:gardenCoverPixel)(sg,i,i%2*24,Math.floor(i/2)*24,24);
 const img=sg.getImageData(0,0,48,48);for(let i=0;i<img.data.length;i+=4){const l=Math.round((img.data[i]*.299+img.data[i+1]*.587+img.data[i+2]*.114)/23)*23;img.data[i]=Math.min(250,l+2);img.data[i+1]=Math.min(247,l);img.data[i+2]=Math.min(244,l);}
 sg.putImageData(img,0,0);g.clearRect(0,0,48,48);g.imageSmoothingEnabled=false;
 for(let i=0;i<4;i++){const x=i%2*24,y=Math.floor(i/2)*24;if(pieces.has(i))g.drawImage(sample,x,y,24,24,x,y,24,24);else{rect(g,x,y,24,24,'#342b3b');rect(g,x+1,y+1,22,1,'#69515e');rect(g,x+1,y+1,1,22,'#69515e');rect(g,x+10,y+10,4,4,'#795766');}}
 canvas.dataset.coverSource=source;canvas.setAttribute('aria-label',`${name} · ${pieces.size}/4`);canvas.hidden=false;document.getElementById('album-panel').hidden=false;
}
