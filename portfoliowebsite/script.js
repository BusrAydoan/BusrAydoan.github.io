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
    navHero:'Hero', navAbout:'About', navFacts:'Fun facts', navProjects:'Projects', navContact:'Contact',
    promise:'Roast the bean, poke the eye, and the whole site answers.',
    themeLegend:'Choose how this site looks',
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
    navHero:'Giri\u015f', navAbout:'Hakk\u0131mda', navFacts:'\u0130lgin\u00e7 bilgiler', navProjects:'Projeler', navContact:'\u0130leti\u015fim',
    promise:'\u00c7ekirde\u011fi kavur, g\u00f6ze dokun, t\u00fcm site yan\u0131t versin.',
    themeLegend:'Sitenin nas\u0131l g\u00f6r\u00fcnece\u011fini se\u00e7',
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
menu.addEventListener('click',e=>{if(e.target.tagName==='A') closeMenu(false);});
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
    splide = new Splide('.splide');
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

/* keyboard controls: Left/Right change folder, O opens hovered folder or flips card, B blinks hovered eye */
document.addEventListener('keydown', e => {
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
  if(splide) splide.destroy(true);
  mountSlider();
  mailSync();
  say(L().replyDefault);
}
langBtn.addEventListener('click', ()=>{
  setLang(lang === 'en' ? 'tr' : 'en');
  poke();
});