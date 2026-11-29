/* ===== Rules and numbers: change them here ===== */
const GITHUB_USER = 'busraydoan';
const BUBBLE_MS = 2000;
const IDLE_MS = 14000;
const SUN_SCALE = [1.15,1.05,.95,.8,.65];
const PUPIL_RANGE = 22;
const THEMES = {
  sun:   {pop:'#f6d737',pop2:'#b9a6f2',en:'Sun',tr:'G\u00fcne\u015f'},
  lilac: {pop:'#b9a6f2',pop2:'#f6d737',en:'Lilac',tr:'Leylak'},
  tomato:{pop:'#f3573a',pop2:'#f6d737',en:'Tomato',tr:'Domates'},
  coffee:{pop:'#c58a5a',pop2:'#f1ddc0',en:'Coffee',tr:'Kahve'}
};
const TILTS = [-1.5,1,-.5,1.5,-1,.8];
const MUSIC_VOLUME = .12;
const CHORD_SECONDS = 8;
const CHORDS = [[196,246.94,293.66,392],[174.61,220,261.63,349.23],[164.81,207.65,246.94,329.63],[196,246.94,293.66,370]];
const BELLS = [523.25,587.33,659.25,783.99];

const ROASTS = {
  en: [
    {name:'Light',color:'#c9a26b',note:'Bright and fruity, like a morning by the sea.',eyeReply:'Too bright!!',stampTop:'FIRST CRACK \u00b7',stampMain:'CITRUS'},
    {name:'Medium-light',color:'#a97c46',note:'Sweet and balanced.',eyeReply:'Ooh, smooth!',stampTop:'BALANCED \u00b7',stampMain:'HONEY'},
    {name:'Medium',color:'#85582c',note:'Round, nutty, easy to love.',eyeReply:'Ouch!!',stampTop:'SWEET SPOT \u00b7',stampMain:'HAZELNUT'},
    {name:'Medium-dark',color:'#5e3a1d',note:'Chocolate and caramel.',eyeReply:'Toasty!!',stampTop:'RICH BODY \u00b7',stampMain:'CARAMEL'},
    {name:'Dark',color:'#2f1c10',note:'Bold and smoky, no turning back.',eyeReply:'Too hot!!',stampTop:'SECOND CRACK \u00b7',stampMain:'CACAO'}
  ],
  tr: [
    {name:'A\u00e7\u0131k',color:'#c9a26b',note:'Deniz kenar\u0131nda bir sabah gibi parlak ve meyvemsi.',eyeReply:'\u00c7ok parlak!!',stampTop:'\u0130LK \u00c7ATLAMA \u00b7',stampMain:'NARENC\u0130YE'},
    {name:'Orta-a\u00e7\u0131k',color:'#a97c46',note:'Tatl\u0131 ve dengeli.',eyeReply:'Ooh, yumu\u015fac\u0131k!',stampTop:'DENGEL\u0130 \u00b7',stampMain:'BAL'},
    {name:'Orta',color:'#85582c',note:'Yuvarlak, f\u0131nd\u0131ks\u0131, sevilmesi kolay.',eyeReply:'Ay!!',stampTop:'TAM KIVAM \u00b7',stampMain:'FINDIK'},
    {name:'Orta-koyu',color:'#5e3a1d',note:'\u00c7ikolata ve karamel.',eyeReply:'Kavruldu!!',stampTop:'YO\u011eUN G\u00d6VDE \u00b7',stampMain:'KARAMEL'},
    {name:'Koyu',color:'#2f1c10',note:'Yo\u011fun ve isli, geri d\u00f6n\u00fc\u015f yok.',eyeReply:'\u00c7ok s\u0131cak!!',stampTop:'\u0130K\u0130NC\u0130 \u00c7ATLAMA \u00b7',stampMain:'KAKAO'}
  ]
};

const FACTS = {
  en: [
    {q:'How long have I been roasting coffee?',a:'Since 2021. I own a coffee roasting business.'},
    {q:'Is a coffee bean really a bean?',a:'Not quite. It is the seed of a cherry-like fruit.'},
    {q:'What do beans do while they roast?',a:'They crack twice: a first crack, then a quieter second crack. Roasters listen for both.'},
    {q:'Who drinks the most coffee?',a:'Finland is famous for it: Finns drink more coffee per person than almost anyone.'},
    {q:'Ciao! What am I learning right now?',a:'Italian. Fun fact: espresso means \u201cpressed out\u201d in Italian.'},
    {q:'What am I designing right now?',a:'A website for a law firm. I am working on it at the moment.'}
  ],
  tr: [
    {q:'Ne zamand\u0131r kahve kavuruyorum?',a:'2021\u2019den beri. Kendi kahve kavurma i\u015fletmem var.'},
    {q:'Kahve \u00e7ekirde\u011fi ger\u00e7ekten fasulye mi?',a:'Tam olarak de\u011fil. Kiraza benzeyen bir meyvenin \u00e7ekirde\u011fi.'},
    {q:'\u00c7ekirdekler kavrulurken ne yapar?',a:'\u0130ki kez \u00e7atlar: ilk \u00e7atlama ve daha sessiz ikinci \u00e7atlama. Kavurucular ikisini de dinler.'},
    {q:'En \u00e7ok kahveyi kim i\u00e7er?',a:'Finlandiya bununla \u00fcnl\u00fc: Finliler ki\u015fi ba\u015f\u0131na neredeyse herkesten fazla kahve i\u00e7er.'},
    {q:'Ciao! \u015eu an ne \u00f6\u011freniyorum?',a:'\u0130talyanca. \u0130talyancada espresso \u201cd\u0131\u015fa bas\u0131lm\u0131\u015f\u201d anlam\u0131na gelir.'},
    {q:'\u015eu an ne tasar\u0131yorum?',a:'Bir hukuk b\u00fcrosu i\u00e7in web sitesi tasar\u0131yorum.'}
  ]
};

const MOVIES = [
  {
    id:'harry-potter-half-blood-prince',
    enTitle:'Harry Potter and the Half-Blood Prince',
    trTitle:'Harry Potter ve Melez Prens',
    year:'2009',
    enGenre:'Fantasy',
    trGenre:'Fantastik',
    img:'images/IMG_3714.JPG'
  },
  {
    id:'knives-out',
    enTitle:'Knives Out',
    trTitle:'B\u0131\u00e7aklar \u00c7ekildi',
    year:'2019',
    enGenre:'Mystery',
    trGenre:'Polisiye',
    img:'images/IMG_3715.JPG'
  },
  {
    id:'parasite',
    enTitle:'Parasite',
    trTitle:'Parazit',
    year:'2019',
    enGenre:'Thriller',
    trGenre:'Gerilim',
    img:'images/IMG_3716.JPG'
  },
  {
    id:'shrek',
    enTitle:'Shrek',
    trTitle:'\u015eirek',
    year:'2001',
    enGenre:'Animation',
    trGenre:'Animasyon',
    img:'images/IMG_3712_2.JPG',
    fallbackImg:'images/IMG_3712.JPG'
  },
  {
    id:'me-before-you',
    enTitle:'Me Before You',
    trTitle:'Senden \u00d6nce Ben',
    year:'2016',
    enGenre:'Romance',
    trGenre:'Romantik',
    img:'images/IMG_3717.JPG'
  },
  {
    id:'pride-and-prejudice',
    enTitle:'Pride & Prejudice',
    trTitle:'A\u015fk ve Gurur',
    year:'2005',
    enGenre:'Romance',
    trGenre:'Romantik',
    img:'images/IMG_3718.JPG'
  },
  {
    id:'coco',
    enTitle:'Coco',
    trTitle:'Coco',
    year:'2017',
    enGenre:'Music',
    trGenre:'M\u00fczik',
    img:'images/IMG_3713.JPG'
  },
  {
    id:'tangled',
    enTitle:'Tangled',
    trTitle:'Karmakar\u0131\u015f\u0131k',
    year:'2010',
    enGenre:'Musical',
    trGenre:'M\u00fczikal',
    img:'images/IMG_3711.JPG'
  }
];

const PROJECTS = [
  {id:'sn8',title:'SN8',en:'An interactive piece from the first weeks of the course.',tr:'Dersin ilk haftalar\u0131ndan etkile\u015fimli bir \u00e7al\u0131\u015fma.'},
  {id:'ZamansalKARNAVAL',title:'Zamansal Karnaval',en:'A carnival where the passing of time changes the scene.',tr:'Zaman\u0131n ge\u00e7i\u015finin sahneyi de\u011fi\u015ftirdi\u011fi bir karnaval.'},
  {id:'feedback',title:'Feedback',en:'A study in how a screen answers what a visitor does.',tr:'Ekran\u0131n ziyaret\u00e7inin hareketlerine nas\u0131l yan\u0131t verdi\u011fine dair bir \u00e7al\u0131\u015fma.'},
  {id:'cicekk',title:'\u00c7i\u00e7ek',en:'A flower that grows and reacts to the visitor.',tr:'B\u00fcy\u00fcyen ve ziyaret\u00e7iye tepki veren bir \u00e7i\u00e7ek.'},
  {id:'agency',title:'Agency',en:'Premise 01: the visitor chooses and the work changes.',tr:'\u00d6nerme 01: ziyaret\u00e7i se\u00e7er ve i\u015f de\u011fi\u015fir.'},
  {id:'spillthebeans',title:'Spill the Beans',en:'A playful coffee-themed piece, close to my roastery.',tr:'Kahve kavurma at\u00f6lyeme yak\u0131n, e\u011flenceli bir kahve \u00e7al\u0131\u015fmas\u0131.'},
  {id:'30seconds',title:'30 Seconds',en:'A short piece about what can happen in thirty seconds.',tr:'Otuz saniyede neler olabilece\u011fine dair k\u0131sa bir \u00e7al\u0131\u015fma.'}
];

const TEXT = {
  en: {
    skip:'Skip to content', menu:'Menu',
    navHero:'Hero', navAbout:'About', navFacts:'Fun facts', navProjects:'Projects', navMovies:'Movies', navGame:'Game', navContact:'Contact',
    promise:'Roast the bean, poke the eye, and the whole site answers.',
    themeLegend:'Choose how this site looks',
    themeSun:'Sun', themeLilac:'Lilac', themeTomato:'Tomato', themeCoffee:'Coffee',
    replyDefault:'The eye is watching your pointer. Pick a look or roast the bean.',
    replyIdle:'Still there? Pick a look or roast the bean.',
    roastLabel:'Roast the bean:',
    aboutTitle:'About',
    aboutParas:[
      'Hello, my name is B\u00fc\u015fra Aydo\u011fan. I am 23, and I am a student at Ya\u015far University in \u0130zmir.',
      'I like to draw, explore new places and design new stuff. Drawing is how I think: a sketch comes before almost everything I make. Walking through a city I do not know teaches me how people find their way, and that feeds straight into how I plan navigation and layout.',
      'Since 2021 I have also owned a coffee roasting business. Roasting taught me patience, small adjustments and listening to customers. A roast is never finished until someone tastes it, and I want my websites to work the same way: they answer the visitor.',
      'In the future I want to be a web designer and a good communicator, someone who can talk with a client, understand what they need and turn it into a site that feels clear, friendly and a little surprising.'
    ],
    interestsTitle:'Interests',
    interests:['Drawing and sketching','Exploring new places','Web and interaction design','Coffee roasting','Communication'],
    factsTitle:'Fun facts', flipAll:'Flip all cards', cardHint:'Tap or press O',
    projectsTitle:'Projects', sortCourse:'Course order', sortAz:'A to Z', sortShuffle:'Shuffle',
    openFolder:'Open folder',
    moviesTitle:"B\u00fc\u015fra's Favorite Movies",
    moviesSub:'Get to know me from my favorite movies!',
    moviesBadge:"B\u00dc\u015eRA'S CINEMA LIST \u00b7 2026",
    ticketLabel:'TICKET',
    gameKicker:'POSTCARD QUEST',
    wantGame:'Want to play a game!',
    gameSub:'Fly to five cities, design custom postcards for local clients, and collect passport stamps.',
    openGameBtn:'Want to play a game!',
    contactTitle:'Contact', emailBtn:'Email: busraaydogan875@gmail.com',
    msgLabel:'Write a note and it becomes an email', msgPlaceholder:'Hi B\u00fc\u015fra\u2026',
    mailIdle:'Start typing: the button below fills itself in.',
    mailReady:n=>'Ready: '+n+' characters will open in your email app.',
    mailSubject:'Hello from your portfolio', openMail:'Open email',
    creditClaude:'Credits: site built with Claude (Anthropic)', creditSplide:'Carousel:',
    creditFonts:'Fonts: Anton, Space Grotesk (Google Fonts)', backTop:'Back to top',
    musicOff:'\u266a Calm music: off', musicOn:'\u266a Calm music: on',
    pickedTheme:n=>'You picked '+n+'. The whole site follows.',
    roasted:n=>'You roasted it '+n.toLowerCase()+'. Watch the sun and stamp respond.',
    reordered:n=>'Folders reordered: '+n+'.',
    folderMove:'Changed folder.',
    openedFolder:t=>'Opened folder: '+t+'.',
    blinkMsg:'Eye blinked!'
  },
  tr: {
    skip:'\u0130\u00e7eri\u011fe atla', menu:'Men\u00fc',
    navHero:'Giri\u015f', navAbout:'Hakk\u0131mda', navFacts:'\u0130lgin\u00e7 bilgiler', navProjects:'Projeler', navMovies:'Filmler', navGame:'Oyun', navContact:'\u0130leti\u015fim',
    promise:'\u00c7ekirde\u011fi kavur, g\u00f6ze dokun, t\u00fcm site yan\u0131t versin.',
    themeLegend:'Sitenin nas\u0131l g\u00f6r\u00fcnece\u011fini se\u00e7',
    themeSun:'G\u00fcne\u015f', themeLilac:'Leylak', themeTomato:'Domates', themeCoffee:'Kahve',
    replyDefault:'G\u00f6z imlecini izliyor. Bir g\u00f6r\u00fcn\u00fcm se\u00e7 veya \u00e7ekirde\u011fi kavur.',
    replyIdle:'H\u00e2l\u00e2 orada m\u0131s\u0131n? Bir g\u00f6r\u00fcn\u00fcm se\u00e7 veya \u00e7ekirde\u011fi kavur.',
    roastLabel:'\u00c7ekirde\u011fi kavur:',
    aboutTitle:'Hakk\u0131mda',
    aboutParas:[
      'Merhaba, ad\u0131m B\u00fc\u015fra Aydo\u011fan. 23 ya\u015f\u0131nday\u0131m ve \u0130zmir\u2019de Ya\u015far \u00dcniversitesi\u2019nde \u00f6\u011frenciyim.',
      '\u00c7izim yapmay\u0131, yeni yerler ke\u015ffetmeyi ve yeni \u015feyler tasarlamay\u0131 seviyorum. \u00c7izim benim d\u00fc\u015f\u00fcnme bi\u00e7imim; yapt\u0131\u011f\u0131m neredeyse her \u015feyden \u00f6nce bir eskiz gelir. Bilmedi\u011fim bir \u015fehirde y\u00fcr\u00fcmek bana insanlar\u0131n y\u00f6nlerini nas\u0131l buldu\u011funu \u00f6\u011fretiyor ve bu do\u011frudan gezinme ile yerle\u015fim plan\u0131ma yans\u0131yor.',
      '2021\u2019den beri kendi kahve kavurma i\u015fletmem var. Kavurmak bana sabr\u0131, k\u00fc\u00e7\u00fck ayarlamalar\u0131 ve m\u00fc\u015fterileri dinlemeyi \u00f6\u011fretti. Bir kavrum biri onu tadana kadar bitmi\u015f say\u0131lmaz; web sitelerimin de b\u00f6yle \u00e7al\u0131\u015fmas\u0131n\u0131 istiyorum: ziyaret\u00e7iye yan\u0131t versinler.',
      'Gelecekte iyi bir ileti\u015fimci ve web tasar\u0131mc\u0131s\u0131 olmak istiyorum; bir m\u00fc\u015fteriyle konu\u015fup neye ihtiyac\u0131 oldu\u011funu anlayan ve bunu net, samimi ve biraz da \u015fa\u015f\u0131rt\u0131c\u0131 bir siteye d\u00f6n\u00fc\u015ft\u00fcren biri.'
    ],
    interestsTitle:'\u0130lgi alanlar\u0131',
    interests:['\u00c7izim ve eskiz','Yeni yerler ke\u015ffetmek','Web ve etkile\u015fim tasar\u0131m\u0131','Kahve kavurma','\u0130leti\u015fim'],
    factsTitle:'\u0130lgin\u00e7 bilgiler', flipAll:'T\u00fcm kartlar\u0131 \u00e7evir', cardHint:'Dokun veya O tu\u015funa bas',
    projectsTitle:'Projeler', sortCourse:'Ders s\u0131ras\u0131', sortAz:'A\u2019dan Z\u2019ye', sortShuffle:'Kar\u0131\u015ft\u0131r',
    openFolder:'Klas\u00f6r\u00fc a\u00e7',
    moviesTitle:'B\u00fc\u015fra\u2019n\u0131n Favori Filmleri',
    moviesSub:'Favori filmlerimden beni tan\u0131!',
    moviesBadge:'B\u00dc\u015eRA\u2019NIN S\u0130NEMA L\u0130STES\u0130 \u00b7 2026',
    ticketLabel:'B\u0130LET',
    gameKicker:'KARTPOSTAL MACERASI',
    wantGame:'Bir oyun oynamak ister misin!',
    gameSub:'Be\u015f \u015fehre u\u00e7, yerel m\u00fc\u015fteriler i\u00e7in kartpostallar tasarla ve pasaport m\u00fch\u00fcrleri topla.',
    openGameBtn:'Bir oyun oynamak ister misin!',
    contactTitle:'\u0130leti\u015fim', emailBtn:'E-posta: busraaydogan875@gmail.com',
    msgLabel:'Bir not yaz, e-postaya d\u00f6n\u00fcss\u00fcn', msgPlaceholder:'Merhaba B\u00fc\u015fra\u2026',
    mailIdle:'Yazmaya ba\u015fla: a\u015fa\u011f\u0131daki buton kendili\u011finden dolsun.',
    mailReady:n=>'Haz\u0131r: '+n+' karakter e-posta uygulamanda a\u00e7\u0131lacak.',
    mailSubject:'Portfolyondan merhaba', openMail:'E-postay\u0131 a\u00e7',
    creditClaude:'Te\u015fekk\u00fcrler: site Claude (Anthropic) ile olu\u015fturuldu', creditSplide:'Kayd\u0131r\u0131c\u0131:',
    creditFonts:'Yaz\u0131 tipleri: Anton, Space Grotesk (Google Fonts)', backTop:'Yukar\u0131 \u00e7\u0131k',
    musicOff:'\u266a Sakin m\u00fczik: kapal\u0131', musicOn:'\u266a Sakin m\u00fczik: a\u00e7\u0131k',
    pickedTheme:n=>n+' g\u00f6r\u00fcn\u00fcm\u00fcn\u00fc se\u00e7tin. T\u00fcm site uyum sa\u011fl\u0131yor.',
    roasted:n=>n+' kavurma derecesini se\u00e7tin. G\u00fcne\u015f ve tad\u0131m damgas\u0131 yan\u0131t veriyor.',
    reordered:n=>'Klas\u00f6rler s\u0131raland\u0131: '+n+'.',
    folderMove:'Klas\u00f6r de\u011fi\u015ftirildi.',
    openedFolder:t=>'Klas\u00f6r a\u00e7\u0131ld\u0131: '+t+'.',
    blinkMsg:'G\u00f6z k\u0131rpt\u0131!'
  }
};
/* ================================================ */

const $ = s => document.querySelector(s);
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
let lang = 'en';
let idleTimer;
const L = () => TEXT[lang];

/* menu */
const burger = $('#burger'), menu = $('#menu');
function closeMenu(returnFocus){
  if(!menu.classList.contains('open')) return;
  menu.classList.remove('open');
  burger.setAttribute('aria-expanded','false');
  if(returnFocus) burger.focus();
}
burger.addEventListener('click',()=>{
  const o = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',o);
  if(o) menu.querySelector('a').focus();
});
menu.addEventListener('click',e=>{
  const a = e.target.closest('a');
  if(!a) return;
  closeMenu(false);
  if(a.getAttribute('href') === '#play-game'){
    e.preventDefault();
    openGameModal();
  }
});
document.addEventListener('click',e=>{if(!e.target.closest('header')) closeMenu(false);});
document.addEventListener('keydown',e=>{if(e.key==='Escape') closeMenu(true);});

/* reply + idle */
function say(t){ $('#reply').textContent = t; }
function poke(){ clearTimeout(idleTimer); idleTimer = setTimeout(()=>say(L().replyIdle),IDLE_MS); }
poke();

/* theme */
function setTheme(name){
  const t = THEMES[name]; if(!t) return;
  root.style.setProperty('--pop',t.pop); root.style.setProperty('--pop2',t.pop2);
  document.querySelectorAll('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===name));
}
document.querySelectorAll('.chip[data-theme]').forEach(b=>b.addEventListener('click',()=>{
  setTheme(b.dataset.theme);
  say(L().pickedTheme(THEMES[b.dataset.theme][lang])); poke();
}));

/* roast + tasting stamp */
const roast = $('#roast');
const roastStamp = $('#roastStamp');
function roastIt(silent){
  const n = roast.value-1, r = ROASTS[lang][n];
  $('#roastName').textContent = r.name;
  $('#roastNote').textContent = r.note;
  $('#stampTop').textContent = r.stampTop;
  $('#stampMain').textContent = r.stampMain;
  $('#beanBody').setAttribute('fill', r.color);
  root.style.setProperty('--sunScale', SUN_SCALE[n]);
  if(!silent){
    look(0,10);
    if(!reduce){
      $('#bean').animate([{transform:'rotate(-14deg) scale(1.12)'},{transform:'none'}],{duration:350});
      roastStamp.classList.remove('stamp-hit');
      void roastStamp.offsetWidth;
      roastStamp.classList.add('stamp-hit');
    }
    say(L().roasted(r.name));
  }
}
roast.addEventListener('input',()=>{ roastIt(); poke(); });
roastIt(true);

/* eye look */
const iris = $('#iris');
let pupilX = 0, pupilY = 0;
function look(dx,dy){
  pupilX = Math.max(-PUPIL_RANGE*1.6, Math.min(PUPIL_RANGE*1.6, dx));
  pupilY = Math.max(-PUPIL_RANGE, Math.min(PUPIL_RANGE, dy));
  iris.setAttribute('transform','translate('+pupilX+' '+pupilY+')');
}
document.addEventListener('pointermove',e=>{
  if(reduce) return;
  const r = $('.eye').getBoundingClientRect();
  const a = Math.atan2(e.clientY-(r.top+r.height/2), e.clientX-(r.left+r.width/2));
  const d = Math.min(1, Math.hypot(e.clientX-(r.left+r.width/2), e.clientY-(r.top+r.height/2))/300);
  look(Math.cos(a)*PUPIL_RANGE*d*1.6, Math.sin(a)*PUPIL_RANGE*d);
});
document.addEventListener('focusin',e=>{
  if(e.target.closest('.hero') && !reduce){
    const r = e.target.getBoundingClientRect();
    look(0, r.top > innerHeight/2 ? PUPIL_RANGE : -PUPIL_RANGE/2);
  }
});

/* eye blink + reaction (click or hover + B) */
const logo = $('#logoEye'), bubble = $('#bubble'); let bubbleTimer;
const heroEye = $('#heroEye'), eyeSvg = $('.eye'), eyeBubble = $('#eyeBubble'); let eyeTimer;
let hoveredEye = null;

function triggerLogoBlink(){
  logo.classList.remove('blink'); void logo.offsetWidth; logo.classList.add('blink');
  bubble.textContent = ROASTS[lang][roast.value-1].eyeReply; bubble.classList.add('show');
  clearTimeout(bubbleTimer); bubbleTimer = setTimeout(()=>bubble.classList.remove('show'),BUBBLE_MS);
  say(L().blinkMsg); poke();
}
function triggerHeroBlink(){
  eyeSvg.classList.remove('blink'); void eyeSvg.getBoundingClientRect(); eyeSvg.classList.add('blink');
  eyeBubble.textContent = ROASTS[lang][roast.value-1].eyeReply; eyeBubble.classList.add('show');
  clearTimeout(eyeTimer); eyeTimer = setTimeout(()=>eyeBubble.classList.remove('show'),BUBBLE_MS);
  say(L().blinkMsg); poke();
}
logo.addEventListener('click', triggerLogoBlink);
heroEye.addEventListener('click', triggerHeroBlink);
logo.addEventListener('mouseenter', ()=>{ hoveredEye = 'logo'; });
logo.addEventListener('mouseleave', ()=>{ if(hoveredEye === 'logo') hoveredEye = null; });
heroEye.addEventListener('mouseenter', ()=>{ hoveredEye = 'hero'; });
heroEye.addEventListener('mouseleave', ()=>{ if(hoveredEye === 'hero') hoveredEye = null; });

/* fun facts (tap/click or hover/focus + O to flip) */
let hoveredCard = null;
function setFlip(b,on){
  b.classList.toggle('on',on); b.setAttribute('aria-pressed',on);
  b.querySelector('.front').setAttribute('aria-hidden',on); b.querySelector('.back').setAttribute('aria-hidden',!on);
}
function renderFacts(){
  const states = [...document.querySelectorAll('.fc')].map(b=>b.classList.contains('on'));
  hoveredCard = null;
  $('#deck').innerHTML = FACTS[lang].map((f,i)=>
    '<div class="cardwrap" style="--tilt:'+TILTS[i%TILTS.length]+'deg"><button class="fc" type="button" aria-pressed="false" data-c="'+(i%3)+'">'
    +'<span class="face front"><span class="fq">'+f.q+'</span><span class="hint">'+L().cardHint+'</span></span>'
    +'<span class="face back" aria-hidden="true"><span class="fa">'+f.a+'</span></span></button></div>').join('');
  document.querySelectorAll('.fc').forEach((b,i)=>{
    if(states[i]) setFlip(b,true);
    b.addEventListener('click',()=>{ setFlip(b,!b.classList.contains('on')); poke(); });
    b.addEventListener('mouseenter',()=>{ hoveredCard = b; });
    b.addEventListener('mouseleave',()=>{ if(hoveredCard === b) hoveredCard = null; });
  });
}
renderFacts();
$('#flipAll').addEventListener('click',e=>{
  const on = e.currentTarget.getAttribute('aria-pressed')!=='true';
  e.currentTarget.setAttribute('aria-pressed',on);
  document.querySelectorAll('.fc').forEach(b=>setFlip(b,on)); poke();
});

/* music */
let ac, master, chordTimer, chordStep = 0, musicOn = false;
function playChord(){
  const t = ac.currentTime, chord = CHORDS[chordStep++%CHORDS.length], len = CHORD_SECONDS;
  chord.forEach((f,i)=>{
    const o = ac.createOscillator(), g = ac.createGain();
    o.type='sine'; o.frequency.value=f; o.detune.value=(i-1.5)*4;
    g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.25,t+3); g.gain.linearRampToValueAtTime(0,t+len+2);
    o.connect(g); g.connect(master); o.start(t); o.stop(t+len+2.1);
  });
  [1,3.5,6].forEach(d=>{
    const o = ac.createOscillator(), g = ac.createGain(), at = t+d;
    o.type='triangle'; o.frequency.value=BELLS[Math.floor(Math.random()*BELLS.length)];
    g.gain.setValueAtTime(0,at); g.gain.linearRampToValueAtTime(.07,at+.05); g.gain.exponentialRampToValueAtTime(.0005,at+3);
    o.connect(g); g.connect(master); o.start(at); o.stop(at+3.1);
  });
}
function toggleMusic(){
  const btn = $('#music');
  if(!musicOn){
    ac = ac || new (window.AudioContext||window.webkitAudioContext)();
    ac.resume();
    if(!master){
      master = ac.createGain(); master.gain.value = 0;
      const lp = ac.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=900;
      const echo = ac.createDelay(); echo.delayTime.value=.45;
      const fb = ac.createGain(); fb.gain.value=.5; echo.connect(fb); fb.connect(echo);
      master.connect(lp); lp.connect(ac.destination); lp.connect(echo); echo.connect(ac.destination);
    }
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(MUSIC_VOLUME,ac.currentTime+2);
    playChord(); chordTimer = setInterval(playChord,CHORD_SECONDS*1000);
    musicOn = true; btn.textContent=L().musicOn;
  } else {
    clearInterval(chordTimer);
    master.gain.cancelScheduledValues(ac.currentTime); master.gain.linearRampToValueAtTime(0,ac.currentTime+1.5);
    musicOn = false; btn.textContent=L().musicOff;
  }
  btn.setAttribute('aria-pressed',musicOn); poke();
}
$('#music').addEventListener('click',toggleMusic);

/* projects */
function art(i){
  const c = ['#f6d737','#b9a6f2','#f3573a'], a=c[i%3], b=c[(i+1)%3], k='#141210';
  const shapes = [
    '<g stroke="'+k+'" stroke-width="10" fill="none">'+[0,1,2,3,4,5].map(n=>'<path d="M0 '+(30+n*28)+' Q50 '+(n*28)+' 100 '+(30+n*28)+' T200 '+(30+n*28)+' T300 '+(30+n*28)+'"/>').join('')+'</g>',
    [0,1,2,3].map(n=>'<circle cx="150" cy="100" r="'+(85-n*22)+'" fill="'+(n%2?a:b)+'" stroke="'+k+'" stroke-width="4"/>').join(''),
    '<g fill="'+k+'">'+Array.from({length:60},(_,n)=>'<circle cx="'+(20+(n%10)*28)+'" cy="'+(20+Math.floor(n/10)*32)+'" r="'+(3+(n%5))+'"/>').join('')+'</g>',
    Array.from({length:8},(_,n)=>'<rect x="'+(n*40)+'" y="0" width="20" height="200" fill="'+k+'"/>').join('')+'<circle cx="150" cy="100" r="50" fill="'+b+'" stroke="'+k+'" stroke-width="5"/>',
    '<g transform="translate(150 100)">'+Array.from({length:8},(_,n)=>'<ellipse rx="22" ry="62" cy="-48" fill="'+(n%2?b:a)+'" stroke="'+k+'" stroke-width="4" transform="rotate('+(n*45)+')"/>').join('')+'<circle r="22" fill="'+k+'"/></g>',
    '<g stroke="'+k+'" stroke-width="5">'+Array.from({length:30},(_,n)=>'<rect x="'+((n%6)*50)+'" y="'+(Math.floor(n/6)*40)+'" width="50" height="40" fill="'+((n+Math.floor(n/6))%2?b:a)+'"/>').join('')+'</g>',
    '<path d="M20 100 Q150 -10 280 100 Q150 210 20 100Z" fill="#efe9dc" stroke="'+k+'" stroke-width="6"/><circle cx="150" cy="100" r="40" fill="'+b+'" stroke="'+k+'" stroke-width="5"/><circle cx="150" cy="100" r="18" fill="'+k+'"/>'
  ];
  return '<svg viewBox="0 0 300 200" role="img" aria-label="Cover art for project" style="background:'+a+'">'+shapes[i%shapes.length]+'</svg>';
}
let order = PROJECTS.map((p,i)=>({...p,i}));
let splide;
let hoveredFolder = null;

function mountSlider(){
  hoveredFolder = null;
  $('#slides').innerHTML = order.map(p=>
    '<li class="splide__slide"><a class="proj" data-title="'+p.title+'" href="https://'+GITHUB_USER+'.github.io/'+p.id+'/" target="_blank" rel="noopener">'
    +'<div class="shot">'+art(p.i)+'<img src="images/'+p.id.toLowerCase()+'.png" alt="Screenshot of '+p.title+'" loading="lazy"></div><div class="t"><strong>'+p.title+'</strong><small>'+p[lang]+'</small><em>'+L().openFolder+'</em></div></a></li>').join('');
  document.querySelectorAll('.shot img').forEach(im=>im.addEventListener('error',()=>im.remove()));
  document.querySelectorAll('.proj').forEach(card=>{
    card.addEventListener('mouseenter',()=>{ hoveredFolder = card; });
    card.addEventListener('mouseleave',()=>{ if(hoveredFolder === card) hoveredFolder = null; });
  });
  if(typeof Splide !== 'undefined'){
    splide = new Splide('.projects-splide');
    splide.mount();
  }
}
mountSlider();

document.querySelectorAll('.chip[data-sort]').forEach(b=>b.addEventListener('click',()=>{
  const m = b.dataset.sort, base = PROJECTS.map((p,i)=>({...p,i}));
  order = m==='az' ? base.sort((x,y)=>x.title.localeCompare(y.title,'tr'))
        : m==='shuffle' ? base.sort(()=>Math.random()-.5) : base;
  document.querySelectorAll('.chip[data-sort]').forEach(x=>x.setAttribute('aria-pressed',x===b));
  if(splide) splide.destroy(true);
  mountSlider();
  say(L().reordered(b.textContent)); poke();
}));

/* Büşra's Favorite Movies - single row loop with AutoScroll */
let moviesSplide;
function renderMovies(){
  const grid = $('#moviesGrid');
  if(!grid) return;
  if(moviesSplide){
    moviesSplide.destroy(true);
    moviesSplide = null;
  }
  const movieTilts = [-1.2, 1, -0.8, 1.2, 1, -1.1, 0.8, -1];
  grid.innerHTML = MOVIES.map((m, i) => {
    const title = lang === 'tr' ? m.trTitle : m.enTitle;
    const genre = lang === 'tr' ? m.trGenre : m.enGenre;
    const fb = m.fallbackImg ? ' data-fallback="'+m.fallbackImg+'"' : '';
    return '<li class="splide__slide">'
      + '<article class="movie-card" data-c="'+(i%3)+'" style="--mtilt:'+movieTilts[i%movieTilts.length]+'deg">'
        + '<div class="movie-stub"><span>'+L().ticketLabel+'</span><span>#'+String(i+1).padStart(2,'0')+' \u00b7 '+m.year+'</span></div>'
        + '<div class="movie-poster">'
          + '<span class="movie-fallback-title">'+title+'</span>'
          + '<img src="'+m.img+'"'+fb+' alt="'+title+' poster">'
        + '</div>'
        + '<div class="movie-info">'
          + '<strong>'+title+'</strong>'
          + '<div class="movie-meta"><span class="movie-genre">'+genre+'</span><span class="movie-stars" aria-label="5 stars">\u2605\u2605\u2605\u2605\u2605</span></div>'
        + '</div>'
      + '</article>'
    + '</li>';
  }).join('');

  grid.querySelectorAll('.movie-poster img').forEach(im => {
    im.addEventListener('error', () => {
      if(im.dataset.fallback && !im.dataset.triedFallback){
        im.dataset.triedFallback = '1';
        im.src = im.dataset.fallback;
      } else {
        im.remove();
      }
    });
  });

  if(typeof Splide !== 'undefined'){
    const extensions = window.splide && window.splide.Extensions ? window.splide.Extensions : {};
    moviesSplide = new Splide('.movies-splide', {
      type: 'loop',
      drag: 'free',
      focus: 'center',
      perPage: 3,
      arrows: false,
      pagination: false,
      autoScroll: {
        speed: 1
      }
    });
    moviesSplide.mount(extensions);
  }
}
renderMovies();

/* keyboard controls: Left/Right change folder, O opens hovered folder or flips card, B blinks hovered eye */
document.addEventListener('keydown', e => {
  if($('#gameModal') && !$('#gameModal').classList.contains('hidden')) return;
  const tag = e.target.tagName;
  if(tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

  if(e.key === 'ArrowLeft'){
    if(heroEye && document.activeElement === heroEye){
      e.preventDefault(); look(pupilX-10, pupilY); poke(); return;
    }
    if(splide){ splide.go('<'); say(L().folderMove); poke(); }
  } else if(e.key === 'ArrowRight'){
    if(heroEye && document.activeElement === heroEye){
      e.preventDefault(); look(pupilX+10, pupilY); poke(); return;
    }
    if(splide){ splide.go('>'); say(L().folderMove); poke(); }
  } else if(e.key === 'ArrowUp' && heroEye && document.activeElement === heroEye){
    e.preventDefault(); look(pupilX, pupilY-10); poke();
  } else if(e.key === 'ArrowDown' && heroEye && document.activeElement === heroEye){
    e.preventDefault(); look(pupilX, pupilY+10); poke();
  } else if(e.key.toLowerCase() === 'o'){
    if(hoveredFolder){
      e.preventDefault();
      window.open(hoveredFolder.href, '_blank', 'noopener');
      say(L().openedFolder(hoveredFolder.dataset.title || ''));
      poke();
    } else if(hoveredCard){
      e.preventDefault();
      setFlip(hoveredCard, !hoveredCard.classList.contains('on'));
      poke();
    } else if(document.activeElement && document.activeElement.classList.contains('fc')){
      e.preventDefault();
      const card = document.activeElement;
      setFlip(card, !card.classList.contains('on'));
      poke();
    }
  } else if(e.key.toLowerCase() === 'b'){
    if(hoveredEye === 'logo'){ e.preventDefault(); triggerLogoBlink(); }
    else if(hoveredEye === 'hero'){ e.preventDefault(); triggerHeroBlink(); }
  }
});

/* contact mailto */
function mailSync(){
  const t = $('#msg').value.trim();
  $('#mailBtn').href = 'mailto:busraaydogan875@gmail.com?subject='+encodeURIComponent(L().mailSubject)+'&body='+encodeURIComponent(t);
  $('#mailStatus').textContent = t ? L().mailReady(t.length) : L().mailIdle;
}
$('#msg').addEventListener('input',mailSync);

/* postcard quest modal + game */
const PQ_MAX_STICKERS = 12, PQ_STEP = 8, PQ_FLIGHT_MS = 900;
const PQ_COL  = {sun:'#f6d737', lilac:'#b9a6f2', tomato:'#f3573a', mint:'#7be0b0', pink:'#ff7eb6', sky:'#62c6ff'};
const PQ_INK2 = {sun:'#f3573a', lilac:'#6b4fd8', tomato:'#f6d737', mint:'#12906a', pink:'#8a1fb0', sky:'#1b4fd8'};
const PQ_PATTERNS = ['solid','stripes','halftone','sunburst','checker','zigzag'];
const PQ_VOICES = ['formal','friendly','playful','excited','poetic'];
const PQ_HEADS = ['city','hello','wow','pow','none'];
const PQ_FONTS = ['pop','comic','script'];
const PQ_TEXTCOL = {ink:'#141210', white:'#ffffff', red:'#e8322a', yellow:'#ffe600'};
const PQ_UNIVERSAL = ['\u2b50','\u2764\ufe0f','\u2728','\ud83c\udf08','\ud83d\ude0e','\ud83d\udca5'];
const PQ_PLACES = [
  {n:'Osaka',tr:'Osaka',lon:135.5,lat:34.7,dx:16,dy:6,hello:'Konnichiwa',local:['\ud83c\udfef','\ud83c\udf38','\ud83c\udf5c','\ud83d\udc19','\ud83c\udf8e'],want:{c:'tomato',p:'sunburst',t:'playful'},
   req:'A street-food market wants a bold, hot colour with a loud sunburst, and a playful voice!',reqTr:'Bir sokak lezzetleri pazar\u0131 cesur, s\u0131cak bir renk, g\u00fcr\u00fclt\u00fcl\u00fc bir g\u00fcne\u015f \u0131\u015f\u0131n\u0131 deseni ve e\u011flenceli bir ses istiyor!'},
  {n:'\u0130zmir',tr:'\u0130zmir',lon:27.1,lat:38.4,dx:14,dy:10,hello:'Merhaba',local:['\u2615','\ud83c\udf0a','\ud83e\uddff','\ud83d\udd70\ufe0f','\ud83c\udf47'],want:{c:'sun',p:'halftone',t:'friendly'},
   req:'A coffee roaster wants a sunny colour with halftone dots, like a print, and a friendly voice.',reqTr:'Bir kahve kavurucusu bask\u0131 gibi yar\u0131m ton noktal\u0131 g\u00fcne\u015fli bir renk ve samimi bir ses istiyor.'},
  {n:'Belgrade',tr:'Belgrad',lon:20.5,lat:44.8,dx:12,dy:-10,hello:'Zdravo',local:['\ud83c\udff0','\ud83c\udf09','\ud83c\udfb6','\ud83d\udea3','\ud83e\udd85'],want:{c:'mint',p:'zigzag',t:'playful'},
   req:'A riverside bar wants fresh mint with zigzag waves and a playful voice.',reqTr:'Nehir kenar\u0131ndaki bir bar ferah nane rengi, zikzak dalgalar ve e\u011flenceli bir ses istiyor.'},
  {n:'Utrecht',tr:'Utrecht',lon:5.1,lat:52.1,dx:-2,dy:-16,hello:'Hallo',local:['\ud83c\udf37','\ud83d\udeb2','\u26ea','\ud83e\uddc0','\ud83e\udeb8'],want:{c:'sky',p:'stripes',t:'formal'},
   req:'A canal-side bookshop wants canal-sky blue, calm stripes and a polite voice.',reqTr:'Kanal k\u0131y\u0131s\u0131ndaki bir kitap\u00e7\u0131 kanal g\u00f6ky\u00fcz\u00fc mavisi, sakin \u00e7izgiler ve kibar bir ses istiyor.'},
  {n:'Paris',tr:'Paris',lon:2.35,lat:48.9,dx:-18,dy:6,hello:'Bonjour',local:['\ud83d\uddfc','\ud83e\udd50','\ud83c\udfa8','\ud83e\udd56','\ud83d\udc8b'],want:{c:'pink',p:'checker',t:'poetic'},
   req:'A small gallery wants soft pink, a checker floor and a poetic voice.',reqTr:'K\u00fc\u00e7\u00fck bir galeri yumu\u015fak pembe, dama zemin ve \u015fiirsel bir ses istiyor.'}
];
const PQ_TEXT = {
  en:{title:'Postcard',sub:'Explore \u00b7 Communicate \u00b7 Design',passport:'Passport stamps',
    how:'Click a pin to fly there. Each city has a client who wants a postcard: read the request, design the card, then stamp your passport. Click \u2715 at top right anytime to return to the site.',
    tab_look:'Look',tab_words:'Words',tab_stk:'Stickers',back:'\u2190 Map',fly:n=>'Flying to '+n+'...',
    colour:'Colour',pattern:'Background',voice:'Voice',headline:'Headline',font:'Font',textcol:'Text colour',stickers:'Stickers (drag them anywhere)',
    hint:'Drag a sticker anywhere with mouse or finger. Keyboard: Tab to the card, Enter picks a sticker, arrows move it, + and \u2212 resize, Delete removes it.',
    bigger:'Bigger',smaller:'Smaller',remove:'Remove',surprise:'Surprise me',done:'Done: stamp it',dl:'Download card',next:'Keep exploring',again:'Play again',
    c_sun:'Sun',c_lilac:'Lilac',c_tomato:'Tomato',c_mint:'Mint',c_pink:'Pink',c_sky:'Sky',
    p_solid:'Plain',p_stripes:'Stripes',p_halftone:'Halftone dots',p_sunburst:'Sunburst',p_checker:'Checker',p_zigzag:'Zigzag',
    t_formal:'Formal',t_friendly:'Friendly',t_playful:'Playful',t_excited:'Excited',t_poetic:'Poetic',
    h_city:'City name',h_hello:'Hello word',h_wow:'WOW!',h_pow:'POW!',h_none:'None',f_pop:'Pop',f_comic:'Comic',f_script:'Script',
    k_ink:'Black',k_white:'White',k_red:'Red',k_yellow:'Yellow',
    status0:'Pick a pin on the world map.',visited:'VISITED',
    s_formal:h=>h+'. We hope you enjoy this card.',s_friendly:h=>h+'! Wish you were here.',s_playful:h=>h+'!! Guess where I am?',s_excited:h=>h+'!!! Best trip ever!',s_poetic:h=>h+'... the sky here sings.',
    rep:['Hmm. That is not quite us. Listen again to what we asked for.','Close! One part felt right, the rest missed us.','Nice. Two things fit us. Try the last one again next time.','Perfect. It feels like it was made for us!'],
    bonus:' Nice local touch with the sticker!',says:(n,h)=>n+' says: '+h+'/3',final:s=>' All stamps collected! Your total: '+s+'/15.',
    arrive:n=>'You arrived in '+n+'. Design a postcard.',finished:n=>n+' is finished. Find another pin.',sent:'Stamped! Download your card or keep exploring.'},
  tr:{title:'Kartpostal',sub:'Ke\u015ffet \u00b7 \u0130leti\u015fim Kur \u00b7 Tasarla',passport:'Pasaport m\u00fch\u00fcrleri',
    how:'Bir i\u011fneye t\u0131kla ve oraya u\u00e7. Her \u015fehirde kartpostal isteyen bir m\u00fc\u015fteri var: iste\u011fi oku, kart\u0131 tasarla, sonra pasaportunu m\u00fch\u00fcrle. Siteye d\u00f6nmek i\u00e7in sa\u011f \u00fcstteki \u2715 butonuna bas.',
    tab_look:'G\u00f6r\u00fcn\u00fcm',tab_words:'Yaz\u0131',tab_stk:'\u00c7\u0131kartmalar',back:'\u2190 Harita',fly:n=>n+' \u015fehrine u\u00e7uluyor...',
    colour:'Renk',pattern:'Arka plan',voice:'Ses',headline:'Ba\u015fl\u0131k',font:'Yaz\u0131 tipi',textcol:'Yaz\u0131 rengi',stickers:'\u00c7\u0131kartmalar (\u0130stedi\u011fin yere s\u00fcr\u00fckle)',
    hint:'\u00c7\u0131kartmay\u0131 fare ya da parmakla istedi\u011fin yere s\u00fcr\u00fckle. Klavye: karta Tab ile gel, Enter \u00e7\u0131kartma se\u00e7er, oklar ta\u015f\u0131r, + ve \u2212 boyutland\u0131r\u0131r, Delete siler.',
    bigger:'B\u00fcy\u00fct',smaller:'K\u00fc\u00e7\u00fclt',remove:'Sil',surprise:'\u015ea\u015f\u0131rt beni',done:'Bitti: m\u00fch\u00fcrle',dl:'Kart\u0131 indir',next:'Ke\u015ffetmeye devam',again:'Tekrar oyna',
    c_sun:'G\u00fcne\u015f',c_lilac:'Leylak',c_tomato:'Domates',c_mint:'Nane',c_pink:'Pembe',c_sky:'G\u00f6ky\u00fcz\u00fc',
    p_solid:'D\u00fcz',p_stripes:'\u00c7izgili',p_halftone:'Yar\u0131m ton noktalar',p_sunburst:'G\u00fcne\u015f \u0131\u015f\u0131nlar\u0131',p_checker:'Dama',p_zigzag:'Zikzak',
    t_formal:'Kibar',t_friendly:'Samimi',t_playful:'E\u011flenceli',t_excited:'Heyecanl\u0131',t_poetic:'\u015eiirsel',
    h_city:'\u015eehir ad\u0131',h_hello:'Selamlama',h_wow:'WOW!',h_pow:'POW!',h_none:'Yok',f_pop:'Pop',f_comic:'\u00c7izgi roman',f_script:'El yaz\u0131s\u0131',
    k_ink:'Siyah',k_white:'Beyaz',k_red:'K\u0131rm\u0131z\u0131',k_yellow:'Sar\u0131',
    status0:'D\u00fcnya haritas\u0131nda bir i\u011fne se\u00e7.',visited:'Z\u0130YARET',
    s_formal:h=>h+'. Bu kart\u0131 be\u011fenmenizi dileriz.',s_friendly:h=>h+'! Ke\u015fke burada olsayd\u0131n.',s_playful:h=>h+'!! Tahmin et neredeyim?',s_excited:h=>h+'!!! En g\u00fczel yolculuk!',s_poetic:h=>h+'... burada g\u00f6ky\u00fcz\u00fc \u015fark\u0131 s\u00f6yl\u00fcyor.',
    rep:['Hmm. Tam biz de\u011fil. \u0130stedi\u011fimizi tekrar dinle.','Yakla\u015ft\u0131n! Bir \u015fey do\u011fruydu, gerisi bizi tutmad\u0131.','G\u00fczel. \u0130ki \u015fey bize uydu. Sonuncuyu bir dahaki sefere dene.','M\u00fckemmel! Sanki bizim i\u00e7in yap\u0131lm\u0131\u015f!'],
    bonus:' \u00c7\u0131kartmadaki yerel dokunu\u015f \u00e7ok ho\u015f!',says:(n,h)=>n+' diyor ki: '+h+'/3',final:s=>' T\u00fcm m\u00fch\u00fcrler topland\u0131! Toplam: '+s+'/15.',
    arrive:n=>n+' \u015fehrine vard\u0131n. Bir kartpostal tasarla.',finished:n=>n+' tamam. Ba\u015fka bir i\u011fne bul.',sent:'M\u00fch\u00fcrlen\u00f6i! Kart\u0131 indir ya da ke\u015ffetmeye devam et.'}
};

const pqT = (k,...a)=>{ const v = PQ_TEXT[lang][k]; return typeof v==='function' ? v(...a) : v; };
const pqNm = p => lang==='tr' ? p.tr : p.n;
const pqNewSel = () => ({c:'sun',p:'stripes',t:'friendly',h:'city',f:'pop',k:'ink',s:[]});
let pqDone = {}, pqCur = null, pqStamped = false, pqScore = 0, pqSel = pqNewSel(), pqSelIdx = -1, pqDrag = null, pqFlying = false;
const pqCv = $('#pqCv');
const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
const VB = {x:0,y:10,w:360,h:135};
const pos = (lon,lat) => ({x:lon+180,y:90-lat});
const pc = (x,y) => ({l:(x-VB.x)/VB.w*100,t:(y-VB.y)/VB.h*100});
const LAND = [
 ['#f6d737',[[-168,66],[-156,71],[-125,70],[-95,72],[-80,70],[-62,58],[-56,52],[-66,45],[-76,36],[-81,30],[-80,25],[-90,29],[-97,26],[-97,19],[-88,16],[-83,9],[-78,8],[-86,13],[-92,15],[-105,20],[-110,24],[-117,32],[-124,40],[-125,49],[-135,58],[-150,60],[-165,60]]],
 ['#ffffff',[[-55,60],[-44,60],[-22,70],[-20,82],[-45,83],[-65,80],[-72,76]]],
 ['#7be0b0',[[-78,8],[-62,11],[-50,0],[-35,-6],[-40,-22],[-48,-27],[-58,-38],[-66,-46],[-72,-52],[-75,-45],[-71,-30],[-70,-18],[-81,-5]]],
 ['#ff9ec7',[[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,57],[6,62],[14,68],[25,71],[40,67],[60,69],[80,73],[105,77],[130,72],[160,69],[180,66],[175,62],[160,59],[155,52],[142,54],[140,47],[132,43],[129,35],[126,38],[122,40],[119,35],[122,30],[120,24],[110,20],[108,15],[106,9],[100,13],[101,3],[98,9],[94,17],[89,22],[80,16],[77,8],[73,18],[68,23],[58,25],[56,27],[50,29],[48,30],[52,24],[57,23],[59,22],[52,16],[43,13],[39,21],[35,28],[34,31],[36,36],[29,36],[26,40],[23,38],[20,40],[19,42],[13,45],[12,42],[16,38],[10,44],[3,43],[-1,37]]],
 ['#ffb347',[[-17,21],[-10,30],[-5,36],[10,37],[20,32],[32,31],[34,28],[43,12],[51,12],[40,-3],[40,-15],[33,-26],[20,-35],[17,-32],[12,-18],[9,-1],[9,4],[-8,4],[-17,14]]],
 ['#b9a6f2',[[114,-22],[122,-18],[131,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[140,-38],[130,-32],[115,-34]]],
 ['#f3573a',[[131,34],[135,33.5],[140,35],[141,38],[142,41],[140,40],[137,37],[133,35.5]]],
 ['#7be0b0',[[-5,50],[1,51],[2,53],[-2,56],[-5,58],[-6,55],[-3,53]]],
 ['#ffb347',[[44,-13],[50,-15],[47,-25],[44,-22]]]
];

function buildPqWorld(){
  const P = pts => pts.map(q=>{ const r = pos(q[0],q[1]); return r.x+','+r.y; }).join(' ');
  let g = '<defs><pattern id="pqHt" width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".7" fill="#fff" opacity=".6"/></pattern></defs>';
  g += '<rect x="0" y="10" width="360" height="135" fill="#8fd0ff"/><rect x="0" y="10" width="360" height="135" fill="url(#pqHt)"/>';
  for(let lon=-150;lon<=150;lon+=30) g += '<line x1="'+(lon+180)+'" y1="10" x2="'+(lon+180)+'" y2="145" stroke="#fff" stroke-width="1" opacity=".5" vector-effect="non-scaling-stroke"/>';
  for(let lat=60;lat>=-30;lat-=30) g += '<line x1="0" y1="'+(90-lat)+'" x2="360" y2="'+(90-lat)+'" stroke="#fff" stroke-width="1" opacity=".5" vector-effect="non-scaling-stroke"/>';
  LAND.forEach(l=>{ g += '<polygon points="'+P(l[1])+'" fill="'+l[0]+'" stroke="#141210" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>'; });
  PQ_PLACES.forEach(p=>{ const q = pos(p.lon,p.lat);
    g += '<line x1="'+q.x+'" y1="'+q.y+'" x2="'+(q.x+p.dx)+'" y2="'+(q.y+p.dy)+'" stroke="#141210" stroke-width="2" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/><circle cx="'+q.x+'" cy="'+q.y+'" r="1.3" fill="#f3573a" stroke="#141210" stroke-width="1.5" vector-effect="non-scaling-stroke"/>'; });
  $('#pqWsvg').innerHTML = g;
}
function buildPqPins(){
  $('#pqPins').innerHTML = PQ_PLACES.map((p,i)=>{ const q = pos(p.lon,p.lat), c = pc(q.x+p.dx,q.y+p.dy), ok = i in pqDone;
    return '<button class="pq-pin'+(ok?' got':'')+'" data-i="'+i+'" style="left:'+c.l+'%;top:'+c.t+'%" aria-label="'+pqNm(p)+(ok?' \u2713':'')+'"><b></b><span>'+(ok?'\u2713 ':'')+pqNm(p)+'</span></button>'; }).join('');
  $('#pqPassport').innerHTML = PQ_PLACES.map((p,i)=>'<li class="'+(i in pqDone?'got':'')+'">'+pqNm(p)+'</li>').join('');
}
function placePqEye(lon,lat){ const c = pc(...Object.values(pos(lon,lat))); $('#pqEye').style.left = c.l+'%'; $('#pqEye').style.top = c.t+'%'; }
function pqSay(s){ $('#pqStatus').textContent = s; }

function pqTravel(i){
  if(pqCur!==null || pqFlying) return;
  const p = PQ_PLACES[i]; if(i in pqDone){ pqSay(pqT('finished',pqNm(p))); return; }
  pqFlying = true; pqSay(pqT('fly',pqNm(p))); placePqEye(p.lon,p.lat);
  setTimeout(()=>openPqStudio(i), reduce ? 0 : PQ_FLIGHT_MS);
}
$('#pqPins').addEventListener('click',e=>{ const b = e.target.closest('.pq-pin'); if(b) pqTravel(+b.dataset.i); });

const PQ_EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
const pqFontOf = s => ({pop:'italic 400 '+s+'px Anton,Impact,sans-serif',comic:'400 '+s+'px Bangers,Impact,cursive',script:'400 '+s+'px Pacifico,cursive'})[pqSel.f];
function pqPattern(g,type,c2){
  g.save(); g.fillStyle = c2; g.strokeStyle = c2;
  if(type==='stripes'){ g.lineWidth=10; g.globalAlpha=.8; for(let i=-320;i<480;i+=26){ g.beginPath(); g.moveTo(i,320); g.lineTo(i+320,0); g.stroke(); } }
  else if(type==='halftone'){ for(let y=8;y<320;y+=16) for(let x=(y/16)%2?0:8;x<488;x+=16){ g.beginPath(); g.arc(x,y,1.5+7*((x/480+y/320)/2),0,7); g.fill(); } }
  else if(type==='sunburst'){ g.globalAlpha=.7; for(let i=0;i<24;i+=2){ const a=i*Math.PI/12, b=(i+1)*Math.PI/12; g.beginPath(); g.moveTo(240,160); g.lineTo(240+600*Math.cos(a),160+600*Math.sin(a)); g.lineTo(240+600*Math.cos(b),160+600*Math.sin(b)); g.closePath(); g.fill(); } }
  else if(type==='checker'){ g.globalAlpha=.65; for(let y=0;y<320;y+=40) for(let x=0;x<480;x+=40) if((x+y)/40%2===0) g.fillRect(x,y,40,40); }
  else if(type==='zigzag'){ g.lineWidth=6; g.globalAlpha=.85; for(let y=10;y<340;y+=30){ g.beginPath(); for(let x=0;x<=480;x+=24) g.lineTo(x,y+((x/24)%2?10:-10)); g.stroke(); } }
  g.restore();
}
function pqHeadline(g,p,name){
  if(pqSel.h==='none') return;
  const txt = {city:name+'!',hello:p.hello.toUpperCase()+'!',wow:'WOW!',pow:'POW!'}[pqSel.h], fs = pqSel.f==='script' ? 60 : 84;
  g.save(); g.translate(240,125); g.fillStyle='#fff'; g.strokeStyle='#141210'; g.lineWidth=5; g.beginPath();
  for(let i=0;i<28;i++){ const r = i%2 ? 78 : 100, a = i*Math.PI/14; g.lineTo(r*2*Math.cos(a), r*.92*Math.sin(a)); }
  g.closePath(); g.fill(); g.stroke(); g.restore();
  g.save(); g.font = pqFontOf(fs); g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round';
  g.fillStyle='#141210'; g.fillText(txt,244,130,330);
  g.lineWidth=9; g.strokeStyle = pqSel.k==='ink' ? '#fff' : '#141210'; g.strokeText(txt,240,125,330);
  g.fillStyle = PQ_TEXTCOL[pqSel.k]; g.fillText(txt,240,125,330); g.restore();
}
function pqDraw(k,noSel){
  if(pqCur===null) return;
  const g = pqCv.getContext('2d'), p = PQ_PLACES[pqCur], name = pqNm(p).toUpperCase();
  g.clearRect(0,0,480,320); g.fillStyle = PQ_COL[pqSel.c]; g.fillRect(0,0,480,320);
  pqPattern(g,pqSel.p,PQ_INK2[pqSel.c]); pqHeadline(g,p,name);
  const msg = pqT('s_'+pqSel.t,p.hello); let fs = 18; g.font = '700 '+fs+'px "Space Grotesk",Arial,sans-serif';
  while(g.measureText(msg).width > 330 && fs>11){ fs--; g.font='700 '+fs+'px "Space Grotesk",Arial,sans-serif'; }
  const mw = g.measureText(msg).width+26;
  g.fillStyle='#fff'; g.strokeStyle='#141210'; g.lineWidth=3; g.fillRect(20,250,mw,42); g.strokeRect(20,250,mw,42);
  g.beginPath(); g.moveTo(44,291); g.lineTo(32,312); g.lineTo(68,291); g.fill(); g.stroke();
  g.strokeStyle='#fff'; g.lineWidth=4; g.beginPath(); g.moveTo(47,291); g.lineTo(65,291); g.stroke();
  g.fillStyle='#141210'; g.textAlign='left'; g.textBaseline='middle'; g.fillText(msg,33,272);
  g.textAlign='center'; pqSel.s.forEach(s=>{ g.font = s.z+'px '+PQ_EMOJI_FONT; g.fillText(s.e,s.x,s.y); });
  if(!noSel && !pqStamped && pqSel.s[pqSelIdx]){ const s = pqSel.s[pqSelIdx]; g.save(); g.setLineDash([6,4]); g.strokeStyle='#141210'; g.lineWidth=2; g.strokeRect(s.x-s.z*.6,s.y-s.z*.6,s.z*1.2,s.z*1.2); g.restore(); }
  if(pqStamped){
    g.save(); g.translate(398,232); g.rotate(-.21); g.scale(k||1,k||1); g.textBaseline='alphabetic';
    g.fillStyle='rgba(247,242,230,.93)'; g.beginPath(); g.arc(0,0,62,0,7); g.fill();
    g.globalAlpha=.9; g.strokeStyle=g.fillStyle='#b3261e'; g.textAlign='center';
    g.lineWidth=5; g.beginPath(); g.arc(0,0,62,0,7); g.stroke(); g.lineWidth=2; g.beginPath(); g.arc(0,0,54,0,7); g.stroke();
    g.font='700 13px "Space Grotesk",Arial'; g.fillText(pqT('visited'),0,-22);
    g.font='italic 400 32px Anton,Impact,sans-serif'; g.fillText(name,0,12,100);
    g.font='700 12px "Space Grotesk",Arial'; g.fillText(new Date().toLocaleDateString(lang==='tr'?'tr-TR':'en-GB'),0,34); g.restore();
  }
  g.strokeStyle='#141210'; g.lineWidth=8; g.strokeRect(0,0,480,320);
  pqCv.setAttribute('aria-label', pqNm(p)+': '+msg+' '+pqSel.s.map(s=>s.e).join(' '));
}

function buildPqOpts(){
  if(pqCur===null) return;
  const lists = {c:Object.keys(PQ_COL),p:PQ_PATTERNS,t:PQ_VOICES,h:PQ_HEADS,f:PQ_FONTS,k:Object.keys(PQ_TEXTCOL)};
  document.querySelectorAll('.pq-opts[data-g]').forEach(box=>{
    const g = box.dataset.g;
    box.innerHTML = lists[g].map(v=>{
      const st = g==='c' ? ' style="background:'+PQ_COL[v]+'"' : g==='k' ? ' style="background:'+PQ_TEXTCOL[v]+';color:'+(v==='ink'?'#fff':'#141210')+'"' : '';
      return '<label'+st+'><input type="radio" name="'+g+'" value="'+v+'"'+(pqSel[g]===v?' checked':'')+'>'+pqT(g+'_'+v)+'</label>';
    }).join('');
  });
  $('#pqStk').innerHTML = PQ_UNIVERSAL.concat(PQ_PLACES[pqCur].local).map(e=>'<button type="button" data-e="'+e+'" aria-label="+ '+e+'">'+e+'</button>').join('');
}

document.addEventListener('change',e=>{ if(e.target.matches('.pq-opts input')){ pqSel[e.target.name] = e.target.value; pqDraw(1); } });
$('#pqStk').addEventListener('click',e=>{
  const b = e.target.closest('button'); if(!b || pqStamped || pqSel.s.length>=PQ_MAX_STICKERS) return;
  pqSel.s.push({e:b.dataset.e,x:90+Math.random()*300,y:60+Math.random()*130,z:46}); pqSelIdx = pqSel.s.length-1; pqDraw(1);
});
const pqSizeSel = d => { const s = pqSel.s[pqSelIdx]; if(s && !pqStamped){ s.z = clamp(s.z+d,20,120); pqDraw(1); } };
const pqDelSel = () => { if(pqSel.s[pqSelIdx] && !pqStamped){ pqSel.s.splice(pqSelIdx,1); pqSelIdx = -1; pqDraw(1); } };
$('#pqBig').addEventListener('click',()=>pqSizeSel(8));
$('#pqSmall').addEventListener('click',()=>pqSizeSel(-8));
$('#pqDel').addEventListener('click',pqDelSel);
$('#pqRand').addEventListener('click',()=>{
  const pick = a => a[Math.floor(Math.random()*a.length)];
  Object.assign(pqSel,{c:pick(Object.keys(PQ_COL)),p:pick(PQ_PATTERNS),t:pick(PQ_VOICES),h:pick(PQ_HEADS.slice(0,4)),f:pick(PQ_FONTS),k:pick(Object.keys(PQ_TEXTCOL))});
  buildPqOpts(); pqDraw(1);
});
const pqPt = e => { const r = pqCv.getBoundingClientRect(); return {x:(e.clientX-r.left)*480/r.width, y:(e.clientY-r.top)*320/r.height}; };
pqCv.addEventListener('pointerdown',e=>{
  if(pqStamped) return; const q = pqPt(e); pqSelIdx = -1;
  for(let i=pqSel.s.length-1;i>=0;i--){ const s = pqSel.s[i]; if(Math.abs(q.x-s.x)<s.z*.6 && Math.abs(q.y-s.y)<s.z*.6){ pqSelIdx = i; pqDrag = {dx:s.x-q.x,dy:s.y-q.y}; pqCv.setPointerCapture(e.pointerId); break; } }
  pqDraw(1);
});
pqCv.addEventListener('pointermove',e=>{ if(!pqDrag) return; const q = pqPt(e), s = pqSel.s[pqSelIdx]; s.x = clamp(q.x+pqDrag.dx,10,470); s.y = clamp(q.y+pqDrag.dy,10,310); pqDraw(1); });
pqCv.addEventListener('pointerup',()=>{ pqDrag = null; });
pqCv.addEventListener('keydown',e=>{
  if(pqStamped) return; const k = e.key;
  if(k==='Enter' || k===' '){ e.preventDefault(); if(pqSel.s.length){ pqSelIdx = (pqSelIdx+1)%pqSel.s.length; pqDraw(1); } return; }
  const s = pqSel.s[pqSelIdx]; if(!s) return;
  const d = e.shiftKey ? 24 : PQ_STEP, mv = {ArrowLeft:[-d,0],ArrowRight:[d,0],ArrowUp:[0,-d],ArrowDown:[0,d]}[k];
  if(mv){ e.preventDefault(); s.x = clamp(s.x+mv[0],10,470); s.y = clamp(s.y+mv[1],10,310); pqDraw(1); }
  else if(k==='+' || k==='='){ pqSizeSel(8); } else if(k==='-'){ pqSizeSel(-8); }
  else if(k==='Delete' || k==='Backspace'){ e.preventDefault(); pqDelSel(); }
});

const pqLockUI = on => document.querySelectorAll('.pq-tabpanel input,.pq-tabpanel button').forEach(x=>x.disabled=on);
function showPqTab(n){
  document.querySelectorAll('.pq-tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===n));
  document.querySelectorAll('.pq-tabpanel').forEach(p=>p.classList.toggle('hidden',p.dataset.p!==n));
}
document.querySelector('.pq-tabs').addEventListener('click',e=>{ const b = e.target.closest('button'); if(b) showPqTab(b.dataset.tab); });

function openPqStudio(p){
  pqFlying = false; pqCur = p; pqStamped = false; pqSel = pqNewSel(); pqSelIdx = -1;
  $('#pqStudioOv').classList.remove('hidden');
  $('#pqAfter').classList.add('hidden'); $('#pqDoneRow').classList.remove('hidden'); showPqTab('look');
  pqTexts(); pqSay(pqT('arrive',pqNm(PQ_PLACES[p])));
}
function closePqStudio(){
  pqCur = null; pqFlying = false; $('#pqStudioOv').classList.add('hidden');
  buildPqPins(); pqSay(pqT('status0'));
}
$('#pqBack').addEventListener('click',closePqStudio);
function pqTexts(){
  if(pqCur===null) return;
  $('#pqPlace').textContent = pqNm(PQ_PLACES[pqCur]); $('#pqReq').textContent = lang==='tr' ? PQ_PLACES[pqCur].reqTr : PQ_PLACES[pqCur].req;
  buildPqOpts(); pqDraw(1); pqLockUI(pqStamped);
}
$('#pqDone').addEventListener('click',()=>{
  const p = PQ_PLACES[pqCur], hits = ['c','p','t'].filter(g=>pqSel[g]===p.want[g]).length, local = pqSel.s.some(s=>p.local.includes(s.e));
  pqStamped = true; pqSelIdx = -1; pqDone[pqCur] = {hits}; pqScore += hits; pqLockUI(true); $('#pqDoneRow').classList.add('hidden');
  const all = Object.keys(pqDone).length===PQ_PLACES.length;
  $('#pqRt').textContent = pqT('says',pqNm(p),hits); $('#pqRm').textContent = pqT('rep')[hits]+(local?pqT('bonus'):'')+(all?pqT('final',pqScore):'');
  $('#pqNext').textContent = all ? pqT('again') : pqT('next'); $('#pqAfter').classList.remove('hidden');
  let k = reduce ? 1 : 1.8;
  (function step(){ pqDraw(k); if(k>1){ k = Math.max(1,k-.1); requestAnimationFrame(step); } })();
  buildPqPins(); pqSay(pqT('sent'));
});
$('#pqDl').addEventListener('click',()=>{
  pqDraw(1,true);
  pqCv.toBlob(b=>{ const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'postcard-'+PQ_PLACES[pqCur].n.toLowerCase().replace('\u0130','i')+'.png'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),2000); });
  pqDraw(1);
});
$('#pqNext').addEventListener('click',()=>{
  if(Object.keys(pqDone).length===PQ_PLACES.length){ pqDone = {}; pqScore = 0; placePqEye(-45,25); }
  closePqStudio();
});

function syncPqLanguage(){
  $('#gameModal').querySelectorAll('[data-i]').forEach(el=>{ el.textContent = pqT(el.dataset.i); });
  $('#pqWorld').setAttribute('aria-label', lang==='tr' ? 'D\u00fcnya haritas\u0131' : 'World map');
  if(pqCur!==null && pqStamped){ $('#pqRt').textContent = pqT('says',pqNm(PQ_PLACES[pqCur]),pqDone[pqCur].hits); $('#pqRm').textContent = pqT('rep')[pqDone[pqCur].hits]; }
  $('#pqNext').textContent = Object.keys(pqDone).length===PQ_PLACES.length ? pqT('again') : pqT('next');
  buildPqPins(); pqTexts(); pqSay(pqCur===null ? pqT('status0') : pqT('arrive',pqNm(PQ_PLACES[pqCur])));
}

function openGameModal(){
  $('#gameModal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  buildPqWorld();
  placePqEye(-45,25);
  syncPqLanguage();
  $('#closeGameBtn').focus();
}
function closeGameModal(){
  closePqStudio();
  $('#gameModal').classList.add('hidden');
  document.body.style.overflow = '';
  $('#openGameBtn').focus();
}
$('#openGameBtn').addEventListener('click', openGameModal);
$('#closeGameBtn').addEventListener('click', closeGameModal);
$('#closeGameBtnStudio').addEventListener('click', closeGameModal);
document.addEventListener('keydown', e=>{
  if(e.key === 'Escape' && !$('#gameModal').classList.contains('hidden')){
    e.preventDefault();
    if(pqCur !== null) closePqStudio();
    else closeGameModal();
  }
});

/* language toggle */
const langBtn = $('#langBtn');
function setLang(next){
  lang = next;
  root.setAttribute('lang', lang);
  const isTr = lang === 'tr';
  langBtn.textContent = isTr ? 'EN' : 'TR';
  langBtn.setAttribute('aria-pressed', isTr ? 'true' : 'false');

  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.dataset.i18n;
    if(L()[key] !== undefined) el.textContent = L()[key];
  });
  document.querySelectorAll('.chip[data-theme]').forEach(b=>{
    b.textContent = THEMES[b.dataset.theme][lang];
  });
  $('#aboutText').innerHTML = L().aboutParas.map(p=>'<p>'+p+'</p>').join('');
  $('#interestsList').innerHTML = L().interests.map(i=>'<li>'+i+'</li>').join('');
  $('#msg').placeholder = L().msgPlaceholder;
  $('#music').textContent = musicOn ? L().musicOn : L().musicOff;

  roastIt(true);
  renderFacts();
  renderMovies();
  if(splide) splide.destroy(true);
  mountSlider();
  mailSync();
  if(!$('#gameModal').classList.contains('hidden')) syncPqLanguage();
  say(L().replyDefault);
}
langBtn.addEventListener('click', ()=>{
  setLang(lang === 'en' ? 'tr' : 'en');
  poke();
});
