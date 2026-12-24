/* Небо моих желаний: звездное небо, 8 созвездий, три подтвержденные звезды, затем заветное желание в центре.
   Слои: wishes (исходные), links (связи), insights (наблюдения). В трекер три звезды — только после подтверждения. */
(function(){
'use strict';
var KEY='alch_v5_profile';
var HOLD_MS=2500;
var CONS=[
  {id:'health', wheel:'Здоровье и Энергия', name:'Здоровье и Энергия', short:'Здоровье', color:'#78b995',
    q:'Как ты хочешь себя чувствовать? Что хотелось бы изменить в теле, самочувствии или облике?',
    chips:["Больше энергии и сил", "Питаться регулярно и с удовольствием", "Двигаться каждый день", "Высыпаться", "Спокойнее проживать стресс"]},
  {id:'money', wheel:'Финансы', name:'Финансы', short:'Финансы', color:'#d8b657',
    q:'Какой уровень материальной свободы ты хочешь создать? Что приобрести или выстроить?',
    chips:["Увеличить доход", "Создать подушку безопасности", "Закрыть долги", "Начать копить и вкладывать", "Чувствовать себя спокойно в деньгах"]},
  {id:'career', wheel:'Карьера/Работа/Бизнес', name:'Карьера/Работа/Бизнес', short:'Карьера', color:'#77a9d3',
    q:'Какое дело ты хочешь создать или развивать? Чем хочешь заниматься?',
    chips:["Получать радость от работы", "Расти в профессии", "Наладить отношения с коллегами", "Найти баланс работы и жизни", "Заниматься делом по душе"]},
  {id:'love', wheel:'Отношения/Любовь', name:'Отношения/Любовь', short:'Отношения', color:'#d48eaa',
    q:'Какие отношения и какую близость ты хочешь переживать?',
    chips:["Встретить своего человека", "Больше доверия и поддержки в паре", "Гармонию в близости", "Больше тепла и близости", "Общие цели с партнером"]},
  {id:'family', wheel:'Семья', name:'Семья', short:'Семья', color:'#b69bd6',
    q:'Как ты хочешь проводить время с близкими? Какие семейные события хотелось бы пережить?',
    chips:["Теплые отношения с близкими", "Больше понимания в семье", "Больше времени с семьей", "Спокойно решать семейные споры", "Радоваться семейной жизни"]},
  {id:'friends', wheel:'Друзья/Социальная жизнь', name:'Друзья/Социальная жизнь', short:'Друзья', color:'#dfab77',
    q:'Какое окружение ты хочешь создать вокруг себя?',
    chips:["Близких друзей рядом", "Живое, глубокое общение", "Больше поддержки от друзей", "Найти свое сообщество", "Яркую социальную жизнь"]},
  {id:'growth', wheel:'Личностный рост/Развитие', name:'Личностный рост/Развитие', short:'Рост', color:'#79c1bf',
    q:'Чему ты хочешь научиться? Что изучить или развить в себе?',
    chips:["Узнавать новое", "Освоить новый навык", "Глубже понимать себя", "Учиться регулярно", "Раскрыть свой потенциал"]},
  {id:'rest', wheel:'Отдых и Хобби', name:'Отдых и Хобби', short:'Отдых', color:'#a8bb75',
    q:'Какие впечатления, путешествия или отдых ты хочешь себе подарить?',
    chips:["Больше времени на отдых", "Любимое хобби", "Путешествовать", "Уметь отключаться от забот", "Радостный досуг"]}
];
var HZ=[
  {id:'now', t:'Сейчас'},
  {id:'year', t:'В течение года'},
  {id:'years', t:'Несколько лет'},
  {id:'someday', t:'Когда-нибудь'}
];
var EXTRA=[
  {re:/путешеств|поездк|итал|стран[аыу]|остров|море/i, id:'rest'},
  {re:/язык|учи[тл]|курс|книг|навык/i, id:'growth'},
  {re:/дом|квартир|сад|дач/i, id:'family'},
  {re:/проект|дело|бизнес|работ/i, id:'career'},
  {re:/деньг|доход|зарплат|купи/i, id:'money'},
  {re:/семь|родител|дети|ребен/i, id:'family'},
  {re:/любов|партнер|отношен/i, id:'love'},
  {re:/здоров|тело|спорт|сон/i, id:'health'}
];

function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(P){if(window.GPro)GPro.save(P);else if(window.GProfile)GProfile.save(P);else localStorage.setItem(KEY,JSON.stringify(P))}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function gx(s){return String(s==null?'':s).replace(/\{([^|]*)\|([^}]*)\}/g,function(_,m,f){return window.GG?GG(m,f):m})}
function uid(){return 'w'+Date.now().toString(36)+Math.random().toString(36).slice(2,6)}
function now(){return Date.now()}
function consOf(id){return CONS.filter(function(c){return c.id===id})[0]||null}
function consIndex(id){for(var i=0;i<CONS.length;i++)if(CONS[i].id===id)return i;return -1}
function hzName(id){var h=HZ.filter(function(x){return x.id===id})[0];return h?h.t:''}

function ensure(P){
  P=P||load();
  P.wishMod=P.wishMod||{};
  var W=P.wishMod;
  if(W.v!==2){
    if(Array.isArray(W.wishes)&&W.wishes.length){
      W.wishes.forEach(function(w){if(!w.cid)w.cid='legacy'; if(!w.raw)w.raw=w.text||w.form||''});
    }
    W.v=2;
  }
  if(!Array.isArray(W.wishes))W.wishes=[];
  if(!W.links||typeof W.links!=='object')W.links={};
  if(!Array.isArray(W.insights))W.insights=[];
  if(!Array.isArray(W.pick))W.pick=[];
  var ok=['invite','sky','compare','pick3','review','quantum','check','center','accepted','map'];
  if(ok.indexOf(W.scene)<0){
    if(P.tracker&&P.tracker.declared&&Array.isArray(P.tracker.directions)&&P.tracker.directions.length>=1)W.scene='map';
    else if(W.confirmed&&W.confirmed.length>=1)W.scene='center';
    else W.scene='invite';
  }
  if(!W.scene)W.scene='invite';
  P.tracker=P.tracker||{};
  return P;
}

function liveWishes(P){return (P.wishMod.wishes||[]).filter(function(w){return w&&(w.text||w.raw)&&!w.archived})}
function wishById(P,id){return (P.wishMod.wishes||[]).filter(function(w){return w.id===id})[0]||null}
function labelOf(w){return (w&&(w.text||w.form||w.raw))||''}

function autoLinks(w){
  var set={}; if(w.cid&&w.cid!=='legacy')set[w.cid]=1;
  var t=labelOf(w);
  EXTRA.forEach(function(x){if(x.re.test(t)&&x.id!==w.cid)set[x.id]=1});
  return Object.keys(set);
}
function linksOf(P,w){
  var L=(P.wishMod.links&&P.wishMod.links[w.id])||w.spheres||autoLinks(w);
  if(!L.length)L=autoLinks(w);
  return L;
}
function refreshLinks(P,w){
  P.wishMod.links=P.wishMod.links||{};
  P.wishMod.links[w.id]=autoLinks(w);
  return P.wishMod.links[w.id];
}

function wheelInfo(P){
  var names=['Здоровье и Энергия','Финансы','Карьера/Работа/Бизнес','Отношения/Любовь','Семья','Друзья/Социальная жизнь','Личностный рост/Развитие','Отдых и Хобби'];
  var scores=null;
  if(Array.isArray(P.wheel)&&P.wheel.length===8)scores=P.wheel.map(function(x){return +x});
  return CONS.map(function(c,i){
    var sc=scores?scores[i]:null, want=false, urgent=false;
    var WT=P.wheelTest;
    if(WT&&Array.isArray(WT.spheres)){
      var s=WT.spheres.filter(function(x){return x.name===c.wheel||x.name===names[i]})[0];
      if(s&&Array.isArray(s.improvements)){
        s.improvements.forEach(function(im){
          if(im&&im.change==='yes'){want=true; if(im.urgency==='soon'||im.urgency==='now'||im.strength>=7)urgent=true}
        });
      }
      if(s&&s.average!=null&&scores==null)sc=+s.average;
    }
    var low=sc!=null&&sc<=4;
    return {id:c.id, wheel:c.wheel, name:c.name, score:sc, low:low, want:want||low, urgent:urgent, unsatisfied:want||low};
  });
}

function writeDeclared(P){
  var b=P.wishMod.big; if(!b||!(b.text||b.raw))return;
  P.tracker=P.tracker||{};
  P.tracker.declared={id:b.id||'big', text:b.text||b.raw, raw:b.raw||b.text, at:b.at||now(), scheme:'big'};
  P.log=P.log||[];
  P.log.push({t:now(),x:'Главное желание: '+(b.text||b.raw)});
  save(P);
}
function writeDirections(P){
  var ids=P.wishMod.confirmed||P.wishMod.pick||[];
  var list=ids.map(function(id){
    var w=wishById(P,id); if(!w)return null;
    return {id:w.id, text:labelOf(w), cid:w.cid||null, horizon:w.horizon||null};
  }).filter(Boolean);
  P.tracker=P.tracker||{};
  P.tracker.directions=list;
  P.tracker.directionsAt=now();
  P.log=P.log||[];
  P.log.push({t:now(),x:'Звезды ближайшего пути: '+list.map(function(x){return x.text}).join('; ')});
  save(P);
}

function priorityScore(P,w){
  var info=wheelInfo(P), links=linksOf(P,w), s=0;
  links.forEach(function(id){
    var g=info.filter(function(x){return x.id===id})[0];
    if(g&&g.unsatisfied)s+=3;
    if(g&&g.urgent)s+=1;
    if(g&&g.low)s+=1;
  });
  if(w.important)s+=3;
  if(w.horizon==='now')s+=2;
  else if(w.horizon==='year')s+=1;
  if(w.done)s-=8;
  return s;
}
function ranked(P){
  return liveWishes(P).filter(function(w){return !w.done}).slice().sort(function(a,b){
    return priorityScore(P,b)-priorityScore(P,a)||(b.at||0)-(a.at||0);
  });
}
function buildInsights(P){
  var notes=[], info=wheelInfo(P), wishes=liveWishes(P);
  var unsat=info.filter(function(x){return x.unsatisfied});
  var withMatch=wishes.filter(function(w){return linksOf(P,w).some(function(id){return unsat.some(function(u){return u.id===id})})});
  if(withMatch.length) notes.push({k:'match', t:'Есть желания, связанные со сферами, в которых сейчас ощущается неудовлетворенность: '+withMatch.slice(0,4).map(labelOf).join(', ')+'.'});
  var empty=unsat.filter(function(u){return !wishes.some(function(w){return linksOf(P,w).indexOf(u.id)>=0})});
  if(empty.length) notes.push({k:'gap', t:'В сфере «'+empty.map(function(x){return x.wheel}).join('», «')+'» оценка невысока, а звезд пока нет. Это наблюдение, не задача.'});
  var multi=wishes.filter(function(w){return linksOf(P,w).length>1});
  if(multi.length) notes.push({k:'multi', t:'Некоторые желания связаны сразу с несколькими сферами: '+multi.slice(0,3).map(function(w){return '«'+labelOf(w)+'»'}).join(', ')+'.'});
  var L=P.desireLab;
  if(L&&(L.desire||L.top)){
    notes.push({k:'lab', t:gx('В Лабиринте желаний ты {исследовал|исследовала} тему «'+(L.desire||L.top)+'». Это наблюдение, а не вывод о мотивах.')});
    var hy=(L.mechs||[]).filter(function(m){return m&&m.score!=null&&m.score>=2});
    if(hy.length) notes.push({k:'labm', t:'Там же проявились возможные функции привычного положения: '+hy.map(function(m){return m.name}).join(', ')+'. Это гипотеза для исследования, не диагноз.'});
  }
  P.wishMod.insights=notes;
  return notes;
}

var app=document.getElementById('wapp');
var sky=document.getElementById('wsky');
var starsLayer=null;
var linesEl=null;

function setScene(name){var P=ensure();P.wishMod.scene=name;save(P);render()}
function starSvg(){return '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 2.2l3.4 8.6 9.2.8-7 6.2 2.2 9-7.8-4.6-7.8 4.6 2.2-9-7-6.2 9.2-.8z"/></svg>'}
function clearStars(){
  if(starsLayer){starsLayer.remove();starsLayer=null}
  if(linesEl){linesEl.remove();linesEl=null}
}

function skyBox(){
  var top=Math.max(280,Math.min(innerHeight*0.32,320));
  var bot=Math.max(top+60,Math.min(innerHeight*0.45,380));
  return {top:top,bot:bot};
}
function ringCenter(){
  var b=skyBox();
  return {x:innerWidth/2, y:(b.top+b.bot)/2};
}
function constPos(i){
  var a=i*Math.PI/4-Math.PI/2+Math.PI/8;
  var c=ringCenter(), b=skyBox();
  var rx=Math.min(innerWidth*0.36, 200), ry=Math.max(90,(b.bot-b.top)/2-24);
  return {x:c.x+Math.cos(a)*rx, y:c.y+Math.sin(a)*ry, a:a};
}
function halton(i,b){var f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r}
var SLOTS=[[.15,.1],[.85,.22],[.25,.94],[.74,.92],[.12,.6],[.88,.66]];
function placeAt(w, idx){
  var bx=skyBox();
  if(idx<SLOTS.length){w.x=40+SLOTS[idx][0]*(innerWidth-80);w.y=bx.top+SLOTS[idx][1]*(bx.bot-bx.top);return}
  var x0=60, x1=innerWidth-60;
  w.x=x0+halton(idx+1,2)*(x1-x0);
  w.y=bx.top+halton(idx+1,3)*(bx.bot-bx.top);
}
function drawLines(P, wishes){
  if(linesEl)linesEl.remove();
  linesEl=document.createElementNS('http://www.w3.org/2000/svg','svg');
  linesEl.id='wlines';
  linesEl.setAttribute('width',innerWidth);
  linesEl.setAttribute('height',innerHeight);
  linesEl.style.cssText='position:fixed;inset:0;z-index:1;pointer-events:none';
  document.body.appendChild(linesEl);
  CONS.forEach(function(c){
    var pts=wishes.filter(function(w){return w.cid===c.id&&!w.done&&w.x});
    if(pts.length<2)return;
    pts=pts.slice().sort(function(a,b){return a.x-b.x||a.y-b.y});
    var d=pts.map(function(p,i){return (i?'L':'M')+p.x+' '+p.y}).join(' ');
    if(pts.length>=3)d+=' Z';
    var path=document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('d',d);
    path.setAttribute('fill',pts.length>=3?'rgba(240,200,112,.05)':'none');
    path.setAttribute('stroke',c.color||'#f0c870');
    path.setAttribute('stroke-opacity','0.55');
    path.setAttribute('stroke-width','1');
    path.setAttribute('stroke-linejoin','round');
    linesEl.appendChild(path);
  });
}

function drawStars(opts){
  opts=opts||{};
  if(starsLayer)starsLayer.remove();
  starsLayer=document.createElement('div');
  starsLayer.id='wstars';
  if(opts.viewonly)starsLayer.className='viewonly';
  document.body.appendChild(starsLayer);
  var P=ensure(), W=liveWishes(P), hide=opts.hideCaps, focus=opts.focus, dimOthers=opts.dim;
  W.forEach(function(w,i){placeAt(w,i)});
  var glow=opts.glow||{};
  var pick=opts.pick||[];
  var born=P.wishMod.lastBorn;
  W.forEach(function(w){
    if(opts.minY&&w.y<opts.minY)return;
    var b=document.createElement('button');
    b.type='button';
    var cls='star';
    if(w.important)cls+=' gold';
    if(focus&&w.id===focus)cls+=' front';
    if(dimOthers&&w.id!==focus&&pick.indexOf(w.id)<0)cls+=' dim';
    if(opts.faint&&pick.indexOf(w.id)<0&&w.id!==focus)cls+=' faint';
    if(glow[w.id]||pick.indexOf(w.id)>=0)cls+=' glow pick';
    if(born&&[].concat(born).indexOf(w.id)>=0)cls+=' born';
    if(w.done)cls+=' dim';
    b.className=cls;
    b.style.left=w.x+'px'; b.style.top=w.y+'px';
    var cap=esc(labelOf(w).slice(0,28));
    var side=w.x<70?'right':(w.x>innerWidth-70?'left':'center');
    b.innerHTML=starSvg()+(hide?'':'<span class="cap cap-'+side+'">'+cap+'</span>');
    b.onclick=function(){if(opts.onStar)opts.onStar(w)};
    starsLayer.appendChild(b);
  });
  if(born)setTimeout(function(){P=ensure(); if(String(P.wishMod.lastBorn)===String(born)){P.wishMod.lastBorn=null;save(P)}},1200);
}

function drawConstHits(P, onTap){ return;
  CONS.forEach(function(c,i){
    var p=constPos(i);
    var n=liveWishes(P).filter(function(w){return w.cid===c.id&&!w.done}).length;
    var hit=document.createElement('button');
    hit.type='button';
    hit.className='chit'+(n?' has':'')+(P.wishMod.openCid===c.id?' open':'');
    hit.style.left=p.x+'px'; hit.style.top=p.y+'px';
    hit.style.setProperty('--cc',c.color);
    hit.innerHTML='<span class="spark"></span>';
    hit.setAttribute('aria-label',c.short);
    hit.onclick=function(){if(onTap)onTap(c)};
    starsLayer.appendChild(hit);
    var lab=document.createElement('div');
    lab.className='clab'+(n?' has':'')+(P.wishMod.openCid===c.id?' open':'');
    lab.style.setProperty('--cc',c.color);
    var out=n?46:24, ly=Math.sin(p.a)>0?1:-1;
    lab.style.left=Math.max(52,Math.min(innerWidth-52,p.x+Math.cos(p.a)*out))+'px';
    lab.style.top=(p.y+Math.sin(p.a)*out+(ly>0?10:-30))+'px';
    lab.textContent=c.short+(n?' · '+n:'');
    starsLayer.appendChild(lab);
  });
}

function drawSky(){
  if(!sky)return;
  var c=sky.getContext('2d');
  var w=sky.width=innerWidth,h=sky.height=innerHeight;
  c.fillStyle='#0c0804';c.fillRect(0,0,w,h);
  var g=c.createRadialGradient(w*.5,h*.32,8,w*.5,h*.5,h*.85);
  g.addColorStop(0,'rgba(80,50,16,.4)');g.addColorStop(1,'rgba(12,8,4,0)');
  c.fillStyle=g;c.fillRect(0,0,w,h);
  var seed=17;
  function rnd(){seed=(seed*16807)%2147483647;return (seed-1)/2147483646}
  for(var i=0;i<90;i++){
    c.globalAlpha=.15+rnd()*.4;
    c.fillStyle='#f0c870';
    c.beginPath();c.arc(rnd()*w,rnd()*h,rnd()*1.2+.2,0,Math.PI*2);c.fill();
  }
  c.globalAlpha=1;
}
function consPosAngle(i){return i*Math.PI/4-Math.PI/2+Math.PI/8}

function shell(html,cls){
  app.innerHTML='<div class="wsc '+(cls||'')+'">'+html+'</div>';
}

function bindHold(el,done){
  var t0=0,raf=0,fill=el.querySelector('.declare-fill');
  function p(v){if(fill)fill.style.setProperty('--p',Math.max(0,Math.min(100,v)))}
  function stop(){t0=0;el.classList.remove('holding');if(raf)cancelAnimationFrame(raf);p(0)}
  function tick(){if(!t0)return;var k=(performance.now()-t0)/HOLD_MS;p(k*100);if(k>=1){stop();done();return}raf=requestAnimationFrame(tick)}
  function start(e){e.preventDefault();t0=performance.now();el.classList.add('holding');tick()}
  el.addEventListener('pointerdown',start);
  el.addEventListener('pointerup',stop);
  el.addEventListener('pointerleave',stop);
  el.addEventListener('pointercancel',stop);
}

function openWishCard(id){
  var P=ensure(), w=wishById(P,id); if(!w)return;
  var overlay=document.createElement('div'); overlay.className='wpop';
  overlay.innerHTML='<div class="panel wpop-in">'+
    '<b>'+esc(labelOf(w))+'</b>'+
    '<p class="mute">'+esc((consOf(w.cid)||{}).name||'Желание')+'</p>'+
    '<p class="mute">Горизонт</p>'+
    '<div class="chips" id="phz">'+HZ.map(function(h){return '<button type="button" class="chip'+(w.horizon===h.id?' on':'')+'" data-h="'+h.id+'">'+esc(h.t)+'</button>'}).join('')+'</div>'+
    '<label class="imp"><input type="checkbox" id="pimp"'+(w.important?' checked':'')+'> Это для меня важно</label>'+
    '<label class="imp"><input type="checkbox" id="pdone"'+(w.done?' checked':'')+'> Уже сбылось</label>'+
    '<button class="go" id="psave">Сохранить</button>'+
    '<button type="button" class="quiet" id="pclose">Закрыть</button>'+
    '</div>';
  document.body.appendChild(overlay);
  function close(){overlay.remove()}
  document.getElementById('pclose').onclick=close;
  overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
  document.getElementById('psave').onclick=function(){
    P=ensure(); w=wishById(P,id); if(!w)return;
    var on=document.querySelector('#phz .chip.on'); if(on)w.horizon=on.getAttribute('data-h');
    w.important=!!document.getElementById('pimp').checked;
    w.done=!!document.getElementById('pdone').checked;
    save(P); close(); render();
  };
  document.querySelectorAll('#phz .chip').forEach(function(b){
    b.onclick=function(){document.querySelectorAll('#phz .chip').forEach(function(x){x.classList.toggle('on',x===b)})};
  });
}

/* ---------- экраны ---------- */
function nightItems(P){
  var WT=P.wheelTest, out=[];
  if(!WT||!Array.isArray(WT.spheres))return out;
  var K={"health": ["Больше энергии и сил", "Питаться регулярно и с удовольствием", "Двигаться каждый день", "Высыпаться", "Спокойнее проживать стресс"], "money": ["Увеличить доход", "Создать подушку безопасности", "Закрыть долги", "Начать копить и вкладывать", "Чувствовать себя спокойно в деньгах"], "career": ["Получать радость от работы", "Расти в профессии", "Наладить отношения с коллегами", "Найти баланс работы и жизни", "Заниматься делом по душе"], "love": ["Встретить своего человека", "Больше доверия и поддержки в паре", "Гармонию в близости", "Больше тепла и близости", "Общие цели с партнером"], "family": ["Теплые отношения с близкими", "Больше понимания в семье", "Больше времени с семьей", "Спокойно решать семейные споры", "Радоваться семейной жизни"], "friends": ["Близких друзей рядом", "Живое, глубокое общение", "Больше поддержки от друзей", "Найти свое сообщество", "Яркую социальную жизнь"], "growth": ["Узнавать новое", "Освоить новый навык", "Глубже понимать себя", "Учиться регулярно", "Раскрыть свой потенциал"], "rest": ["Больше времени на отдых", "Любимое хобби", "Путешествовать", "Уметь отключаться от забот", "Радостный досуг"]};
  WT.spheres.forEach(function(s,i){
    if(s.attitude!=='improve'||s.term!=='month')return;
    var c=CONS.filter(function(x){return x.id===s.id})[0]||CONS[i]; if(!c)return;
    var ks=(K[c.id]||[]), r=(s.ratings||[]).map(function(v,j){return {j:j,v:+v}});
    r=r.filter(function(x){return ks[x.j]}).sort(function(a,b){return a.v-b.v}).slice(0,2);
    var crit=r.map(function(x){return ks[x.j]});
    out.push({cid:c.id, short:c.short, color:c.color, crit:crit});
  });
  return out;
}
function inviteView(){
  clearStars();
  var P=ensure(), items=nightItems(P), sel=[], active=liveWishes(P).filter(function(w){return !w.done}), have=active.length, maxSel=Math.max(0,3-have);
  if(have>=3){
    shell('<div class="kicker">Точка Б</div><h2>Твои желания уже сохранены</h2>'+
      '<p class="line">Выбери, какие из них станут звездами твоего ближайшего пути. Можно пересмотреть выбор или продолжить с теми, что уже отмечены.</p>'+
      '<div class="glass"><div class="mylist">'+active.slice(0,8).map(function(w,i){return '<div class="my"><span class="mn">'+(i+1)+'</span><span class="mt">'+esc(labelOf(w))+'</span></div>'}).join('')+'</div>'+
      '<button class="go" id="chooseSaved">Выбрать желания</button>'+
      '<button type="button" class="quiet" id="continueSaved">Продолжить с выбранными</button></div>');
    document.getElementById('chooseSaved').onclick=function(){P=ensure();P.wishMod.pick=ranked(P).slice(0,3).map(function(w){return w.id});save(P);setScene('pick3')};
    document.getElementById('continueSaved').onclick=function(){P=ensure();P.wishMod.pick=ranked(P).slice(0,3).map(function(w){return w.id});save(P);setScene('pick3')};
    window.gBack=function(){return false};
    return;
  }
  var list='';
  if(items.length){
    list='<p class="line">'+gx('Чуть раньше, на колесе баланса, ты {сказал|сказала}, что в течение месяца хочешь улучшить вот это. Выбери до трех желаний, над которыми будешь работать в следующий месяц.')+'</p>'+
      '<div class="night-list">'+items.map(function(it){
        return '<div class="nl-s" style="--cc:'+it.color+'"><b>'+esc(it.short)+'</b><div class="nl-o">'+
          (it.crit.length?it.crit:[it.short]).map(function(t){return '<button type="button" class="chip nl" data-c="'+it.cid+'" data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+
        '</div></div>'}).join('')+
        '<div class="nl-s" style="--cc:#f6c768"><b>Свое</b><div class="nl-o"><button type="button" class="chip nl" data-other="1">Загадать другое желание</button></div></div>'+
      '</div>'+
      
      '<button class="go" id="goLight" disabled>✦ Зажечь звезды</button>';
  } else {
    list='<p class="line mute">Загадай то, чего хочешь по-настоящему, в любой сфере жизни.</p><button class="go" id="goSky">Открыть небо</button>';
  }
  shell(
    '<div class="kicker">Точка Б</div>'+
    '<h2>Скоро наступит ночь</h2>'+
    '<p class="line">Когда на небе появляются первые звезды, можно загадывать желания.</p>'+list
  );
  var gl=document.getElementById('goLight');
  document.querySelectorAll('.night-list .nl').forEach(function(b){
    b.onclick=function(){
      var k=sel.indexOf(b);
      if(k>=0){sel.splice(k,1);b.classList.remove('on')}
      else{ if(sel.length>=maxSel)return; sel.push(b);b.classList.add('on') }
      gl.disabled=!sel.length;
      gl.textContent='✦ Зажечь '+(sel.length===1?'звезду':'звезды')+(sel.length?' ('+sel.length+')':'');
    };
  });
  if(gl)gl.onclick=function(){
    if(!sel.length)return;
    P=ensure(); var born=[];
    P.wishMod.wantOther=false;
    sel.forEach(function(b){
      if(b.getAttribute('data-other')){P.wishMod.wantOther=true;return}
      var t=b.getAttribute('data-t'), cid=b.getAttribute('data-c');
      var w={id:uid(), text:t, raw:t, cid:cid, horizon:'now', important:false, done:false, at:now(), from:'wheel'};
      P.wishMod.wishes.push(w); refreshLinks(P,w); born.push(w.id);
      P.wishMod.openCid=cid;
    });
    P.wishMod.lastBorn=born; save(P); setScene('sky');
  };
  var gs=document.getElementById('goSky');if(gs)gs.onclick=function(){setScene('sky')};
}

function skyView(){
  var P=ensure();
  var L=liveWishes(P).filter(function(w){return !w.done}), n=L.length, full=n>=3;
  var edit=P.wishMod.editId&&wishById(P,P.wishMod.editId);
  var open=consOf(P.wishMod.openCid)||CONS[0];
  drawStars({onStar:function(w){P=ensure();P.wishMod.editId=w.id;save(P);skyView()}, hideCaps:true});
  var mine='<div class="mylist">'+L.map(function(w,i){return '<div class="my'+(edit&&edit.id===w.id?' on':'')+'"><span class="mn">'+(i+1)+'</span><span class="mt">'+esc(labelOf(w))+'</span><button type="button" class="me" data-e="'+w.id+'" aria-label="Уточнить">✎</button><button type="button" class="mx" data-x="'+w.id+'" aria-label="Убрать">×</button></div>'}).join('')+'</div>';
  var add='';
  if(edit){
    add='<div class="composer"><label for="wishIn">Уточни желание</label><div class="row"><input id="wishIn" maxlength="160" autocomplete="off"><button class="send" id="addWish" aria-label="Сохранить">✓</button></div></div>';
  } else if(!full){
    var cnt={};L.forEach(function(w){cnt[w.cid]=(cnt[w.cid]||0)+1});
    add='<p class="line mute" style="margin:4px 0">Загадай свое желание. Выбери сферу:</p>'+
      '<div class="slist" id="slist">'+CONS.map(function(c){return '<button type="button" class="sph'+(c.id===open.id?' on':'')+'" data-c="'+c.id+'" style="--cc:'+c.color+'">'+esc(c.short)+(cnt[c.id]?'<b>'+cnt[c.id]+'</b>':'')+'</button>'}).join('')+'</div>'+
      '<div class="chips sky-chips" id="chips">'+open.chips.map(function(t){return '<button type="button" class="chip" data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div>'+
      '<div class="composer"><label for="wishIn">Я хочу...</label><div class="row"><input id="wishIn" maxlength="160" placeholder="напиши желание" autocomplete="off"><button class="send" id="addWish" aria-label="Зажечь">✦</button></div></div>';
  }
  var title=edit?'Сформулируй это желание очень точно':(n?'Теперь возьми каждую звезду и сформулируй желание очень точно':'Загадай до трех желаний на месяц');
  shell(
    '<p class="hint">'+esc(title)+'</p>'+
    '<div class="dock">'+(n?mine:'')+add+
      (n&&!edit?'<button class="go" id="goNext">Дальше: квантовое желание</button>':'')+
    '</div>',
    'sky-sc'
  );
  document.querySelectorAll('#slist .sph').forEach(function(b){
    b.onclick=function(){P=ensure();P.wishMod.openCid=b.getAttribute('data-c');save(P);skyView()};
  });
  document.querySelectorAll('.mylist .me').forEach(function(b){b.onclick=function(){P=ensure();P.wishMod.editId=b.getAttribute('data-e');save(P);skyView()}});
  document.querySelectorAll('.mylist .mx').forEach(function(b){b.onclick=function(){
    P=ensure();var id=b.getAttribute('data-x');
    P.wishMod.wishes=(P.wishMod.wishes||[]).filter(function(w){return w.id!==id});
    if(P.wishMod.editId===id)P.wishMod.editId=null;
    save(P);skyView();
  }});
  var inp=document.getElementById('wishIn');
  if(inp){
    if(edit)inp.value=labelOf(edit);
    function add(){
      var t=(inp.value||'').trim(); if(!t)return;
      P=ensure();
      if(edit){var w0=wishById(P,edit.id); if(w0){w0.text=t; w0.form=t;} P.wishMod.editId=null; P.wishMod.lastBorn=edit.id; save(P); skyView(); return}
      if(liveWishes(P).filter(function(w){return !w.done}).length>=3)return;
      var w={id:uid(), text:t, raw:t, cid:open.id, horizon:'now', important:false, done:false, at:now()};
      P.wishMod.wishes.push(w);
      P.wishMod.lastBorn=w.id; P.wishMod.wantOther=false;
      refreshLinks(P,w);
      save(P); skyView();
    }
    document.getElementById('addWish').onclick=add;
    inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();add()}};
    document.querySelectorAll('#chips .chip').forEach(function(b){
      b.onclick=function(){
        inp.value=b.getAttribute('data-t'); inp.focus();
        document.querySelectorAll('#chips .chip').forEach(function(x){x.classList.toggle('on',x===b)});
      };
    });
    if(edit)setTimeout(function(){try{inp.focus();inp.select()}catch(e){}},200);
  }
  var nx=document.getElementById('goNext');
  if(nx)nx.onclick=function(){
    P=ensure();
    var act=liveWishes(P).filter(function(w){return !w.done});
    if(act.length>3){
      P.wishMod.pick=ranked(P).slice(0,3).map(function(w){return w.id});
      save(P); setScene('pick3'); return;
    }
    /* Три желания или меньше: лишний экран выбора не нужен, сразу квантовое желание. */
    var ids=act.map(function(w){return w.id});
    P.wishMod.pick=ids.slice();
    P.wishMod.confirmed=ids.slice();
    P.wishMod.confirmedAt=now();
    act.forEach(function(w){w.paused=false});
    P.wishMod.paused=[];
    save(P); setScene('center');
  };
  window.gBack=function(){P=ensure();if(P.wishMod.editId){P.wishMod.editId=null;save(P);skyView();return true}setScene('invite');return true};
}

function compareView(){
  var P=ensure();
  var notes=buildInsights(P); save(P);
  var info=wheelInfo(P), wishes=liveWishes(P);
  var glow={};
  wishes.forEach(function(w){
    if(linksOf(P,w).some(function(id){var g=info.filter(function(x){return x.id===id})[0];return g&&g.unsatisfied}))glow[w.id]=1;
  });
  drawStars({glow:glow, onStar:function(w){openWishCard(w.id)}});
  var rows='';
  CONS.forEach(function(c){
    var list=wishes.filter(function(w){return w.cid===c.id&&!w.done});
    var g=info.filter(function(x){return x.id===c.id})[0]||{};
    rows+='<tr class="'+(g.unsatisfied?'unsat':'')+'"><th>'+esc(c.short)+(g.score!=null?'<small>'+g.score+'</small>':'')+'</th><td>';
    if(!list.length) rows+='<span class="mute">'+(g.unsatisfied?'Звезд пока нет':'—')+'</span>';
    else rows+=list.map(function(w){return '<div class="td-w">'+esc(labelOf(w))+'</div>'}).join('');
    rows+='</td></tr>';
  });
  var obs=notes.map(function(n){return '<p class="obs">'+esc(n.t)+'</p>'}).join('');
  shell(
    '<p class="kicker">Сопоставление</p>'+
    '<h2>Вот что у тебя есть</h2>'+
    '<div class="glass">'+
      '<div class="sky-table-wrap"><table class="sky-table">'+rows+'</table></div>'+
      (obs?'<div class="obs-box">'+obs+'</div>':'')+
      '<button class="go" id="go3">Выбрать звезды на 28 дней</button>'+
      '<button type="button" class="quiet" id="backSky">К небу</button>'+
    '</div>'
  );
  document.getElementById('go3').onclick=function(){setScene('pick3')};
  document.getElementById('backSky').onclick=function(){setScene('sky')};
  var eb=document.getElementById('editBig');if(eb)eb.onclick=function(){P=ensure();P.wishMod.bigDraft=P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw)||'';delete P.wishMod.big;save(P);centerView()};
  window.gBack=function(){setScene('sky');return true};
}

function pick3View(){
  var P=ensure();
  var list=ranked(P);
  if(list.length<3){
    drawStars({onStar:function(w){openWishCard(w.id)}});
    shell(
      '<p class="hint">Чтобы выбрать желания на 28 дней, зажги хотя бы одну звезду.</p>'+
      '<button class="go" id="goSky">К небу</button>'
    );
    document.getElementById('goSky').onclick=function(){setScene('sky')};
    window.gBack=function(){setScene('sky');return true};
    return;
  }
  var pick=P.wishMod.pick&&P.wishMod.pick.length>=1&&P.wishMod.pick.length<=3?P.wishMod.pick.slice():list.slice(0,3).map(function(w){return w.id});
  P.wishMod.pick=pick; save(P);
  function paint(){
    drawStars({
      pick:pick,
      dim:true,
      onStar:function(w){
        var i=pick.indexOf(w.id);
        if(i>=0)pick.splice(i,1);
        else if(pick.length<3)pick.push(w.id);
        P=ensure();P.wishMod.pick=pick.slice();save(P);
        paint(); sync();
      }
    });
  }
  var rows=list.map(function(w,i){
    var on=pick.indexOf(w.id)>=0;
    var hint=[];
    if(i<3)hint.push('подсказка');
    if(w.important)hint.push('важно');
    if(w.horizon==='now')hint.push('сейчас');
    return '<div class="pick-option"><button type="button" class="pick-row'+(on?' on':'')+'" data-id="'+w.id+'">'+
      '<span class="tick"></span><span class="ptx"><b>'+esc(labelOf(w))+'</b>'+
      '<small>'+esc((consOf(w.cid)||{}).short||'')+(hint.length?' · '+hint.join(' · '):'')+'</small></button>'+
      '<button type="button" class="choice-edit pick3-edit" data-edit="'+esc(w.id)+'" aria-label="Изменить целевое желание '+(i+1)+'">✎</button></div>';
  }).join('');
  shell(
    '<p class="kicker">Звезды моего ближайшего пути</p>'+
    '<p class="hint">Выбери три желания для ближайшего пути</p>'+
    '<div class="glass">'+
      '<p class="pick3-intro">Можно выбрать одно, два или три. Верхние три отмечены как подсказка: совпадение с неудовлетворенными сферами, важность и горизонт «Сейчас». Можно нажать на звезду в небе или на строку. Главное желание в эти три само не входит.</p>'+
      '<div class="plist">'+rows+'</div>'+
      '<p class="mute" id="pcnt">Выбрано: '+pick.length+' из 3</p>'+
      '<button class="go" id="goYes"'+(pick.length===3?'':' disabled')+'>Продолжить</button>'+
      '<button type="button" class="quiet" id="backCmp">К таблице</button>'+
    '</div>',
    'pick3-screen'
  );
  function sync(){
    document.querySelectorAll('.pick-row').forEach(function(b){b.classList.toggle('on',pick.indexOf(b.getAttribute('data-id'))>=0)});
    var c=document.getElementById('pcnt'); if(c)c.textContent='Выбрано: '+pick.length+' из 3';
    var y=document.getElementById('goYes'); if(y)y.disabled=pick.length!==3;
  }
  paint();
  document.querySelectorAll('.pick3-edit').forEach(function(b){
    b.onclick=function(e){e.preventDefault();e.stopPropagation();editChoiceText(b.getAttribute('data-edit'),false,function(){pick3View()})};
  });
  document.querySelectorAll('.pick-row').forEach(function(b){
    b.onclick=function(){
      var id=b.getAttribute('data-id'), i=pick.indexOf(id);
      if(i>=0)pick.splice(i,1);
      else if(pick.length<3)pick.push(id);
      P=ensure();P.wishMod.pick=pick.slice();save(P);paint();sync();
    };
  });
  document.getElementById('backCmp').onclick=function(){setScene('compare')};
  document.getElementById('goYes').onclick=function(){
    if(pick.length!==3)return;
    P=ensure();
    P.wishMod.pick=pick.slice();
    P.wishMod.confirmed=pick.slice();
    P.wishMod.confirmedAt=now();
    (P.wishMod.wishes||[]).forEach(function(w){if(pick.indexOf(w.id)>=0)w.paused=false});
    P.wishMod.paused=[];
    save(P);
    setScene('center');
  };
  window.gBack=function(){setScene('sky');return true};
}

var CHQ=[
 {k:'steps',t:'Что ты уже {сделал|сделала}, чтобы приблизиться к этому?',o:[['0','Пока только думаю и мечтаю'],['1','{Узнавал|Узнавала}, {искал|искала} информацию'],['2','{Пробовал|Пробовала} один-два раза'],['3','Делаю шаги регулярно']]},
 {k:'why',t:'Почему этого пока нет? Выбери главное',o:[['skill','Нет навыка, не знаю как'],['money','Не хватает денег'],['time','Не хватает времени и сил'],['env','Окружение не поддерживает'],['circ','Обстоятельства не позволяют'],['duty','Сдерживают обязательства'],['fear','Страшно начать'],['fail','Делаю, но пока не получается'],['start','Ничего не мешает, просто еще не {начал|начала}']]},
 {k:'give',t:'Что ты реально {готов|готова} отдать ради этого?',o:[['time','Время и силы каждый день'],['money','Деньги'],['comfort','Привычный комфорт'],['all','Все это, если понадобится'],['none','Пока ничего, хочу, чтобы сложилось само']]}
];
function starState(a){
  var st=+a.steps||0, ready=a.give&&a.give!=='none';
  if(ready&&st>=1)return {k:'burn',n:'Звезда горит',t:'Ты уже {делал|делала} шаги и {готов|готова} вкладываться. Это желание может стать целью.'};
  if(ready)return {k:'flick',n:'Звезда мерцает',t:'Готовность есть, а первых шагов еще не было. Трекер как раз для них.'};
  if(st>=1)return {k:'flick',n:'Звезда мерцает',t:'Шаги уже были, но отдавать ради этого сейчас ничего не хочется. Так тоже бывает.'};
  return {k:'far',n:'Далекая звезда',t:'Пока это мечта: шагов еще не было, и вкладываться сейчас не хочется. Пусть светит издалека.'};
}
function positiveBackgroundPosition(P){
  var B=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},G=B.groups&&B.groups.protective||{},fam=Array.isArray(G.families)?G.families:[];
  var id=(G.leaders&&G.leaders[0])||(fam.slice().sort(function(a,b){return (b.points||0)-(a.points||0)})[0]||{}).id;
  var map={NT:'Со мной все в порядке',RZ:'Доверие к жизни',ZH:'Автор своей жизни',SR:'Безопасность',ZS:'Моя ценность не зависит от заслуг',TI:'Могу договариваться'};
  return map[id]||'Есть силы и опора';
}
function checkView(){
  var P=ensure(), ids=P.wishMod.confirmed||[], C=P.wishMod.chk||(P.wishMod.chk={i:0,q:0,ans:{}});
  C.ans=C.ans||{};
  if(C.i>=ids.length){
    var tr=ids.filter(function(id){return (C.ans[id]||{}).decision==='track'});
    (P.wishMod.wishes||[]).forEach(function(w){if(ids.indexOf(w.id)>=0)w.paused=tr.indexOf(w.id)<0});
    P.wishMod.confirmed=tr; P.wishMod.pick=tr.slice(); P.wishMod.paused=ids.filter(function(id){return tr.indexOf(id)<0});
    P.wishMod.check=ids.map(function(id){var a=C.ans[id]||{},w=wishById(P,id);return {id:id,text:labelOf(w),steps:a.steps,why:a.why,give:a.give,star:starState(a).k,decision:a.decision}});
    writeDirections(P);
    /* Завершение проверки трех желаний всегда ведет в один следующий экран.
       Сбрасываем только курсор анкеты, сохраняя ответы в wishMod.check,
       чтобы старый индекс не отправлял игрока на пустой экран при повторном входе. */
    P.wishMod.chk={i:0,q:0,ans:{}};
    P.wishMod.scene='center';
    save(P);
    render();
    return;
  }
  var id=ids[C.i], w=wishById(P,id), a=C.ans[id]||(C.ans[id]={});
  drawStars({faint:true, dim:true, pick:[id]});
  var head='<p class="kicker">Проверка желания '+(C.i+1)+' из '+ids.length+'</p><p class="wish-echo">«'+esc(labelOf(w))+'»</p>';
  if(C.q<CHQ.length){
    var Q=CHQ[C.q];
    shell(head+'<div class="glass"><p class="hint">'+gx(Q.t)+'</p><div class="plist">'+Q.o.map(function(o){
      return '<button type="button" class="pick-row'+(a[Q.k]===o[0]?' on':'')+'" data-v="'+o[0]+'"><span class="tick"></span><span class="ptx"><b>'+esc(gx(o[1]))+'</b></span></button>'}).join('')+'</div></div>');
    document.querySelectorAll('.pick-row').forEach(function(b){b.onclick=function(){
      P=ensure();C=P.wishMod.chk;C.ans[id]=C.ans[id]||{};C.ans[id][Q.k]=b.getAttribute('data-v');C.q++;save(P);checkView();try{window.scrollTo(0,0)}catch(e){}
    }});
    window.gBack=function(){P=ensure();C=P.wishMod.chk;if(C.q>0)C.q--;else if(C.i>0){C.i--;C.q=CHQ.length}else{setScene('pick3');return true}save(P);checkView();return true};
    return;
  }
  var S=starState(a), ready=a.give&&a.give!=='none';
  var B=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},G=B.groups&&B.groups.protective||{},lead=(G.leaders&&G.leaders[0])||(G.families||[]).slice().sort(function(x,y){return (y.points||0)-(x.points||0)})[0];
  var position=lead?positiveBackgroundPosition(P):'';
  shell(head+'<div class="glass"><h2>'+S.n+'</h2><p class="line">'+esc(gx(S.t))+'</p>'+
    (position?'<p class="line mute">Твоя точка опоры — <b>«'+esc(position)+'»</b>. '+esc(gx(position==='Автор своей жизни'?'Ты можешь влиять на путь через собственные решения и посильные действия.':position==='Доверие к жизни'?'Можно двигаться шаг за шагом, даже если пока не виден весь маршрут.':position==='Безопасность'?'Сначала найди то, что возвращает тебе опору, и уже из нее выбирай следующий шаг.':position==='Могу договариваться'?'Твои желания могут становиться предметом ясного разговора и взаимных решений.':position==='Моя ценность не зависит от заслуг'?'Тебе не нужно заслуживать право хотеть и выбирать важное.':'Ты можешь опираться на себя и на то, что помогает тебе двигаться.'))+'</p>':'')+
    '<p class="mute">'+(ready?'Если берешь его в трекер, каждый день будет одно маленькое целевое действие.':'Можно поставить его на паузу до лучших времен и вернуться к нему, когда захочется.')+'</p>'+
    '<button class="go" id="cTr"'+(ready?'':' style="opacity:.85"')+'>Беру в трекер</button>'+
    '<button type="button" class="'+(ready?'quiet':'go')+'" id="cPa">Пусть пока постоит на паузе</button></div>','ctr');
  function dec(v){P=ensure();C=P.wishMod.chk;C.ans[id].decision=v;C.i++;C.q=0;save(P);checkView();try{window.scrollTo(0,0)}catch(e){}}
  document.getElementById('cTr').onclick=function(){dec('track')};
  document.getElementById('cPa').onclick=function(){dec('pause')};
  window.gBack=function(){P=ensure();P.wishMod.chk.q=CHQ.length-1;save(P);checkView();return true};
}

function editChoiceText(id, isBig, onSaved){
  var P=ensure(), w=isBig?P.wishMod.big:wishById(P,id);
  if(!w)return;
  var current=isBig?(w.text||w.raw||''):labelOf(w);
  var overlay=document.createElement('div');overlay.className='wpop';
  overlay.innerHTML='<div class="panel wpop-in" style="position:relative">'+
    '<button type="button" class="wpop-x" id="wishEditX" aria-label="Закрыть" style="position:absolute;top:6px;right:8px;width:36px;height:36px;border:0;background:transparent;color:#f0c870;font:600 26px/1 Manrope,sans-serif;cursor:pointer">×</button>'+
    '<p class="hint">'+(isBig?'Квантовое желание':'Целевое желание')+'</p>'+
    '<label for="wishEditInput" class="mute">Твоя формулировка</label>'+
    '<input class="field" id="wishEditInput" maxlength="240" value="'+esc(current)+'">'+
    '<button type="button" class="go" id="wishEditSave">Сохранить</button>'+
    '<button type="button" class="quiet" id="wishEditCancel">Отмена</button>'+
    '</div>';
  document.body.appendChild(overlay);
  var input=overlay.querySelector('#wishEditInput');
  function close(){overlay.remove()}
  overlay.querySelector('#wishEditCancel').onclick=close;
  overlay.querySelector('#wishEditX').onclick=close;
  overlay.addEventListener('click',function(e){if(e.target===overlay)close()});
  overlay.querySelector('#wishEditSave').onclick=function(){
    var value=(input.value||'').trim();if(!value){input.focus();return}
    P=ensure();
    if(isBig){
      P.wishMod.big=P.wishMod.big||{};
      P.wishMod.big.text=value;P.wishMod.big.raw=value;P.wishMod.big.at=now();P.wishMod.bigDraft=value;
    }else{
      var target=wishById(P,id);if(!target)return;
      target.text=value;target.raw=value;target.form=value;refreshLinks(P,target);
    }
    save(P);close();if(typeof onSaved==='function')onSaved();else centerView();
  };
  input.focus();input.select();
}
function reviewView(){
  var P=ensure(), W=P.wishMod;
  if(!(W.big&&(W.big.text||W.big.raw))){centerView();return}
  var ids=(W.confirmed&&W.confirmed.length?W.confirmed:W.pick)||[];
  var selected=ids.map(function(id){return wishById(P,id)}).filter(function(w){return w&&!w.done});
  drawStars({pick:ids,hideCaps:true});
  var rows=selected.map(function(w,i){
    return '<div class="choice-item"><span class="choice-number">'+(i+1)+'</span><span class="choice-text">'+esc(labelOf(w))+'</span><button type="button" class="choice-edit" data-edit="'+esc(w.id)+'" aria-label="Изменить целевое желание '+(i+1)+'">✎</button></div>';
  }).join('');
  var quantum=W.big.text||W.big.raw||'';
  shell('<div class="choice-review quantum-final">'+
    '<p class="kicker">Точка Б · твой выбор</p><h2>Проверь свои желания</h2>'+
    '<div class="choice-list">'+rows+
      '<div class="choice-item quantum-item quantum-hero"><span class="choice-number">✦</span><span class="choice-text"><small>Квантовое желание</small>'+esc(quantum)+'</span><button type="button" class="choice-edit" id="editQuantum" aria-label="Изменить квантовое желание">✎</button></div>'+
    '</div>'+
    '<p class="line mute">Проверь формулировки. Если захочешь что-то уточнить, нажми на карандаш.</p>'+
    '<button class="go" id="confirmAll">Подтвердить выбор</button>'+
    '</div>','choice-review');
  document.querySelectorAll('.choice-edit[data-edit]').forEach(function(b){
    b.onclick=function(){editChoiceText(b.getAttribute('data-edit'),false,function(){reviewView()})};
  });
  document.getElementById('editQuantum').onclick=function(){editChoiceText(null,true,function(){reviewView()})};
  document.getElementById('confirmAll').onclick=function(){
    P=ensure();W=P.wishMod;
    var finalIds=((W.confirmed&&W.confirmed.length?W.confirmed:W.pick)||[]).filter(function(id){var w=wishById(P,id);return w&&!w.done});
    if(!finalIds.length||!(W.big&&(W.big.text||W.big.raw)))return;
    try{
      W.confirmed=finalIds.slice(0,3);W.pick=finalIds.slice(0,3);
      writeDirections(P);writeDeclared(P);save(P);
      if(window.GRoute&&GRoute.complete){
        GRoute.complete('wish.html',P);
        GRoute.complete('after-sky.html',P);
      }
      W.scene='map';save(P);
      location.href='reactor.html';
    }catch(err){if(window.console&&console.error)console.error('Не удалось подтвердить желания',err);if(window.alert)alert('Не удалось подтвердить желания. Текст сохранен, попробуй еще раз.')}
  };
  window.gBack=function(){setScene('center');return true};
}
function centerView(){
  var P=ensure();
  var lit=!!(P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw));
  var txt=lit?(P.wishMod.big.text||P.wishMod.big.raw):'';
  drawStars({pick:((P.wishMod.confirmed&&P.wishMod.confirmed.length)?P.wishMod.confirmed:(P.wishMod.pick||[])), hideCaps:true});
  var mid=ringCenter();
  var starBtn=lit
    ?('<div class="declare-wrap dw-c" style="left:'+mid.x+'px;top:'+mid.y+'px"><button class="declare-btn" id="confirmBtn" type="button"><span class="declare-fill"></span><span class="bigstar">'+starSvg()+'</span><span class="lbl"><small>подтвердить</small></span></button></div><p class="mute hold-hint" style="margin-top:320px;text-align:center">Нажми на звезду, чтобы подтвердить желание.</p>')
    :'';
  shell('<div class="wbot">'+
    '<p class="hint">'+(lit?'Твое квантовое желание':'А теперь загадай квантовое желание')+'</p>'+
    (lit?'<p class="wish-echo">«'+esc(txt)+'»</p><button type="button" class="quiet" id="editBig">Изменить желание</button>':'<p class="line mute">'+gx('Масштабное, самое заветное — то, о чем ты {мечтал|мечтала} давно. Напиши его, и в центре неба зажжется большая звезда.')+'</p>')+
    starBtn+
    (lit?'':'<div class="composer quantum-composer" style="margin-top:80px"><label for="btx">Я хочу...</label><div class="row"><input id="btx" type="text" maxlength="240" placeholder="самое заветное желание" autocomplete="off" autocapitalize="sentences" autocorrect="on" spellcheck="true" enterkeyhint="done"><button class="send" id="ignite" type="button" aria-label="Зажечь">✦</button></div></div>')+'</div>'
  );
  if(!lit){
    var inp=document.getElementById('btx');
    if(!inp)return;
    inp.value=P.wishMod.bigDraft||'';
    inp.addEventListener('input',function(){
      P=ensure(); P.wishMod.bigDraft=inp.value;
      try{save(P)}catch(err){if(window.console&&console.warn)console.warn('Не удалось сохранить черновик квантового желания',err)}
    });
    function ignite(e){
      if(e){e.preventDefault();e.stopPropagation()}
      var t=(inp.value||'').trim();
      if(!t){inp.focus();return}
      P=ensure();
      P.wishMod.bigDraft=t;
      P.wishMod.big={id:(P.wishMod.big&&P.wishMod.big.id)||uid(),text:t,raw:t,at:now()};
      try{save(P)}catch(err){
        P.wishMod.bigDraft=t;
        if(window.console&&console.error)console.error('Не удалось сохранить квантовое желание',err);
        if(window.alert)alert('Не удалось сохранить желание. Освободи место в памяти браузера и попробуй еще раз.');
        return;
      }
      try{centerView()}catch(err){
        if(window.console&&console.error)console.error('Не удалось зажечь большую звезду',err);
        app.innerHTML='<div class="wsc"><p class="hint">Желание сохранено</p><p class="line">Текст остался в памяти. Попробуй открыть большую звезду еще раз.</p><button type="button" class="go" id="retryBig">Продолжить</button></div>';
        var retry=document.getElementById('retryBig');if(retry)retry.onclick=function(){centerView()};
      }
    }
    var igniteBtn=document.getElementById('ignite');
    if(igniteBtn)igniteBtn.addEventListener('click',ignite);
    inp.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();ignite(e)}});
    setTimeout(function(){try{inp.focus()}catch(e){}},250);
  }else{
    var confirm=document.getElementById('confirmBtn');
    if(confirm)confirm.onclick=function(){
      if(confirm.dataset.busy)return;
      confirm.dataset.busy='1';
      var fill=confirm.querySelector('.declare-fill'), t0=performance.now(), DUR=900;
      function finish(){
        P=ensure();
        var W=P.wishMod;
        try{
          /* После кружка вокруг большой звезды показываем итоговую табличку с карандашами. */
          var finalIds=(W.confirmed&&W.confirmed.length?W.confirmed:W.pick)||[];
          if(finalIds.length){W.confirmed=finalIds.slice(0,3);W.pick=finalIds.slice(0,3)}
          W.scene='review';save(P);
          render();
        }catch(err){confirm.dataset.busy='';if(window.console&&console.error)console.error('Не удалось открыть проверку желаний',err)}
      }
      function step(t){
        var k=Math.min(1,(t-t0)/DUR);
        if(fill)fill.style.setProperty('--p',(k*100).toFixed(1));
        if(k<1)requestAnimationFrame(step);else setTimeout(finish,180);
      }
      requestAnimationFrame(step);
    };
    var eb=document.getElementById('editBig');
    if(eb)eb.onclick=function(){P=ensure();P.wishMod.bigDraft=P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw)||'';delete P.wishMod.big;save(P);centerView()};
  }
  window.gBack=function(){setScene(liveWishes(P).filter(function(w){return !w.done}).length>3?'pick3':'sky');return true};
}
function acceptedView(){
  var P=ensure();
  shell('<p class="kicker">Точка Б</p><h2>Выбор сохранен</h2><button class="go" id="toTracker">Перейти в трекер</button>');
  document.getElementById('toTracker').onclick=function(){location.href='reactor.html'};
  window.gBack=function(){setScene('center');return true};
}

function mapView(){
  var P=ensure();
  var dirs=(P.tracker&&P.tracker.directions)||[];
  var big=P.wishMod.big||(P.tracker&&P.tracker.declared);
  drawStars({onStar:function(w){openWishCard(w.id)}, pick:(P.wishMod.confirmed||dirs.map(function(d){return d.id}))});
  drawConstHits(P,function(c){
    P=ensure();P.wishMod.openCid=c.id;save(P);setScene('sky');
  });
  var mid=ringCenter();
  if(big&&(big.text||big.raw)){
    var b=document.createElement('button');
    b.type='button'; b.className='star gold front'; b.id='mapBig';
    b.style.left=mid.x+'px'; b.style.top=mid.y+'px';
    b.innerHTML=starSvg()+'<span class="cap cap-center">'+esc((big.text||big.raw).slice(0,28))+'</span>';
    b.onclick=function(){setScene('center')};
    if(starsLayer)starsLayer.appendChild(b);
  }
  /* Карта звезд остается визуальным экраном. Убираем нижнюю всплывающую панель
     «Звезды пути» и ее кнопки: после подтверждения желаний игрок уже в трекере. */
  shell('', 'sky-sc');
  window.gBack=function(){return false};
}

var VIEWS={
  invite:inviteView, sky:skyView, compare:compareView, pick3:pick3View, review:reviewView, quantum:centerView,
  check:checkView, center:centerView, accepted:acceptedView, map:mapView
};

function render(){
  var P=ensure();
  document.body.setAttribute('data-ws',P.wishMod.scene||'');
  try{(VIEWS[P.wishMod.scene]||inviteView)();}
  catch(err){
    if(window.console&&console.error)console.error('Ошибка экрана «Небо желаний»',err);
    app.innerHTML='<div class="wsc wish-error"><p class="hint">Небо желаний</p><p class="line">Не удалось открыть этот экран. Твои желания сохранены.</p><button type="button" class="go" id="wishRetry">Попробовать еще раз</button><button type="button" class="quiet" id="wishBack">Вернуться к карте желаний</button></div>';
    var retry=document.getElementById('wishRetry');if(retry)retry.onclick=function(){render()};
    var back=document.getElementById('wishBack');if(back)back.onclick=function(){P=ensure();P.wishMod.scene='sky';try{save(P)}catch(e){}render()};
  }
}

var q=new URLSearchParams(location.search);
if(q.get('change')==='1'){
  try{sessionStorage.setItem('alch_v5_wishChange','1')}catch(e){}
  var P0=ensure(),oldBig=P0.wishMod.big||{};P0.wishMod.bigDraft=oldBig.text||oldBig.raw||P0.wishMod.bigDraft||'';delete P0.wishMod.big;P0.wishMod.scene='center';save(P0);
  history.replaceState(null,'','wish.html'+(q.get('u')?'?u='+encodeURIComponent(q.get('u')):''));
}
if(q.get('sky')==='1'){window.__wSky=1;var Ps=ensure();Ps.wishMod.scene='sky';save(Ps)}
/* При первом входе в Точку Б старый экран карты не должен подменять шаг выбора.
   Фиксируем вход один раз, чтобы перезагрузка не сбрасывала текущую работу. */
if(q.get('sky')!=='1'&&q.get('change')!=='1'&&q.get('pick')!=='1'&&!window.GReview&&window.GRoute){
  var PR=ensure(), completed=PR.flow&&PR.flow.completed&&PR.flow.completed['wish.html'];
  if(!completed&&GRoute.status('wish.html')==='current'&&!PR.wishMod.routeStepSeen){
    PR.wishMod.routeStepSeen=true;
    if(PR.wishMod.scene!=='invite')PR.wishMod.scene='invite';
    save(PR);
  }
}
if(q.get('pick')==='1'){
  var P1=ensure();P1.wishMod.scene='pick3';save(P1);
}

drawSky();
window.addEventListener('resize',function(){drawSky();var P=ensure();if(['sky','map','center','quantum','compare','pick3','check','accepted'].indexOf(P.wishMod.scene)>=0)render()});
render();
})();
