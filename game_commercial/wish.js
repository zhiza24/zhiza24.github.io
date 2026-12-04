/* Небо моих желаний: звездное небо, 8 созвездий, три подтвержденные звезды, затем заветное желание в центре.
   Слои: wishes (исходные), links (связи), insights (наблюдения). В трекер три звезды — только после подтверждения. */
(function(){
'use strict';
var KEY='alch_v5_profile';
var HOLD_MS=2500;
var CONS=[
  {id:'health', wheel:'Здоровье и Энергия', name:'Здоровье и Энергия', short:'Здоровье', color:'#78b995',
    q:'Как ты хочешь себя чувствовать? Что хотелось бы изменить в теле, самочувствии или облике?',
    chips:['Больше энергии','Высыпаться','Легкость в теле','Регулярное движение','Спокойный ритм']},
  {id:'money', wheel:'Финансы', name:'Финансы', short:'Финансы', color:'#d8b657',
    q:'Какой уровень материальной свободы ты хочешь создать? Что приобрести или выстроить?',
    chips:['Свой устойчивый доход','Подушка безопасности','Свобода выбирать работу','Крупная покупка']},
  {id:'career', wheel:'Карьера/Работа/Бизнес', name:'Карьера/Работа/Бизнес', short:'Карьера', color:'#77a9d3',
    q:'Какое дело ты хочешь создать или развивать? Чем хочешь заниматься?',
    chips:['Свой проект','Новая роль','Дело по душе','Профессиональный шаг']},
  {id:'love', wheel:'Отношения/Любовь', name:'Отношения/Любовь', short:'Отношения', color:'#d48eaa',
    q:'Какие отношения и какую близость ты хочешь переживать?',
    chips:['Теплое партнерство','Честный разговор','Взаимность','Новая встреча']},
  {id:'family', wheel:'Семья', name:'Семья', short:'Семья', color:'#b69bd6',
    q:'Как ты хочешь проводить время с близкими? Какие семейные события хотелось бы пережить?',
    chips:['Больше времени вместе','Общее дело','Семейный праздник','Теплый дом']},
  {id:'friends', wheel:'Друзья/Социальная жизнь', name:'Друзья/Социальная жизнь', short:'Друзья', color:'#dfab77',
    q:'Какое окружение ты хочешь создать вокруг себя?',
    chips:['Живое общение','Новые знакомства','Свои люди рядом','Круг по интересам']},
  {id:'growth', wheel:'Личностный рост/Развитие', name:'Личностный рост/Развитие', short:'Рост', color:'#79c1bf',
    q:'Чему ты хочешь научиться? Что изучить или развить в себе?',
    chips:['Новый язык','Навык, который зовет','Учеба','Внутренняя ясность']},
  {id:'rest', wheel:'Отдых и Хобби', name:'Отдых и Хобби', short:'Отдых', color:'#a8bb75',
    q:'Какие впечатления, путешествия или отдых ты хочешь себе подарить?',
    chips:['Путешествие','Тихий отдых','Творчество для себя','Праздник, который ждешь']}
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
  var ok=['invite','sky','compare','pick3','check','center','accepted','map'];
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
  var top=Math.max(150,Math.min(innerHeight*0.2,190));
  var bot=Math.max(top+160,innerHeight-480);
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
function placeAt(w, idx){
  var bx=skyBox();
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
  var K={"health": ["Общее физическое состояние (энергичность, отсутствие хронических заболеваний)", "Питание (сбалансированность, регулярность)", "Физическая активность (регулярность тренировок, активность в течение дня)", "Сон (качество и продолжительность)", "Уровень стресса и умение справляться с ним"], "money": ["Уровень дохода", "Финансовая стабильность (наличие сбережений, подушки безопасности)", "Управление долгами (кредиты, ипотека)", "Инвестиции и финансовое планирование", "Удовлетворенность своим финансовым положением"], "career": ["Удовлетворенность работой/бизнесом", "Профессиональный рост и развитие", "Отношения с коллегами/партнерами", "Баланс между работой и личной жизнью", "Соответствие работы твоим ценностям и интересам"], "love": ["Наличие романтических отношений", "Глубина и качество отношений (доверие, поддержка, взаимопонимание)", "Удовлетворенность интимной жизнью", "Эмоциональная близость", "Общие цели и интересы с партнером"], "family": ["Качество отношений с членами семьи (родители, дети, супруг/а)", "Поддержка и взаимопонимание в семье", "Время, проводимое с семьей", "Решение конфликтов и проблем в семье", "Удовлетворенность семейной жизнью"], "friends": ["Наличие близких друзей", "Качество социальных связей", "Поддержка и общение с друзьями", "Активность в социальных группах/клубах/сообществах", "Удовлетворенность своей социальной жизнью"], "growth": ["Обучение и получение новых знаний", "Развитие навыков и компетенций", "Работа над собой (психологическое развитие, духовные практики)", "Чтение книг, посещение тренингов, семинаров", "Реализация своего потенциала"], "rest": ["Наличие времени для отдыха и расслабления", "Наличие хобби и увлечений", "Регулярность отпусков и поездок", "Умение отключаться от работы и повседневных забот", "Удовлетворенность своим досугом"]};
  WT.spheres.forEach(function(s,i){
    if(s.attitude!=='improve'||s.term!=='month')return;
    var c=CONS.filter(function(x){return x.id===s.id})[0]||CONS[i]; if(!c)return;
    var ks=(K[c.id]||[]), r=(s.ratings||[]).map(function(v,j){return {j:j,v:+v}});
    r=r.filter(function(x){return ks[x.j]}).sort(function(a,b){return a.v-b.v}).slice(0,2);
    var crit=r.map(function(x){return ks[x.j].replace(/\s*\(.*\)$/,'')});
    out.push({cid:c.id, short:c.short, color:c.color, crit:crit});
  });
  return out;
}
function inviteView(){
  clearStars();
  var P=ensure(), items=nightItems(P), sel=[];
  var list='';
  if(items.length){
    list='<p class="line">'+gx('На колесе баланса ты {отметил|отметила}, что в течение месяца хочешь улучшить:')+'</p>'+
      '<div class="night-list">'+items.map(function(it){
        return '<div class="nl-s" style="--cc:'+it.color+'"><b>'+esc(it.short)+'</b><div class="nl-o">'+
          (it.crit.length?it.crit:[it.short]).map(function(t){return '<button type="button" class="chip nl" data-c="'+it.cid+'" data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+
        '</div></div>'}).join('')+'</div>'+
      '<p class="line mute">Если что-то здесь актуально, выбери до трех и зажги их звездами. Или загадай свои желания.</p>'+
      '<button class="go" id="goLight" disabled>✦ Зажечь звезды</button>'+
      '<button type="button" class="quiet" id="goSky">Загадаю другие желания</button>';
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
      else{ if(sel.length>=3){sel[0].classList.remove('on');sel.shift()} sel.push(b);b.classList.add('on') }
      gl.disabled=!sel.length;
      gl.textContent='✦ Зажечь '+(sel.length===1?'звезду':'звезды')+(sel.length?' ('+sel.length+')':'');
    };
  });
  if(gl)gl.onclick=function(){
    if(!sel.length)return;
    P=ensure(); var born=[];
    sel.forEach(function(b){
      var t=b.getAttribute('data-t'), cid=b.getAttribute('data-c');
      var w={id:uid(), text:t, raw:t, cid:cid, horizon:'now', important:false, done:false, at:now(), from:'wheel'};
      P.wishMod.wishes.push(w); refreshLinks(P,w); born.push(w.id);
      P.wishMod.openCid=cid;
    });
    P.wishMod.lastBorn=born; save(P); setScene('sky');
  };
  document.getElementById('goSky').onclick=function(){setScene('sky')};
}

function skyView(){
  var P=ensure();
  var n=liveWishes(P).filter(function(w){return w.cid&&w.cid!=='legacy'&&!w.done}).length;
  var open=consOf(P.wishMod.openCid);
  drawStars({onStar:function(w){openWishCard(w.id)}});
  if(!open){open=CONS[0];P.wishMod.openCid=open.id;save(P)}
  var cnt={};liveWishes(P).forEach(function(w){if(!w.done)cnt[w.cid]=(cnt[w.cid]||0)+1});
  var spheres='<div class="slist" id="slist">'+CONS.map(function(c){return '<button type="button" class="sph'+(c.id===open.id?' on':'')+(cnt[c.id]?' has':'')+'" data-c="'+c.id+'" style="--cc:'+c.color+'">'+esc(c.short)+(cnt[c.id]?'<b>'+cnt[c.id]+'</b>':'')+'</button>'}).join('')+'</div>';
  var hint=open.q;
  var chips=open?('<div class="chips sky-chips" id="chips">'+open.chips.map(function(t){return '<button type="button" class="chip" data-t="'+esc(t)+'">'+esc(t)+'</button>'}).join('')+'</div>'):'';
  shell(
    (n?'<div class="counter">'+n+'</div>':'')+
    '<p class="hint'+(open?' sm':'')+'">'+esc(hint)+'</p>'+
    '<div class="dock">'+
      spheres+chips+
      '<div class="composer">'+
        '<label for="wishIn">Я хочу...</label><div class="row"><input id="wishIn" maxlength="160" placeholder="'+(open?'напиши желание':'сначала нажми созвездие')+'" autocomplete="off"'+(open?'':' disabled')+'><button class="send" id="addWish" aria-label="Добавить">✦</button></div>'+
      '</div>'+
      (n>=1?'<button class="go" id="goNext">'+(n>=3?'Дальше':'Этого пока достаточно')+'</button>':'')+
    '</div>',
    'sky-sc'
  );
  /* тап по пустому небу закрывает панель созвездия */
  document.querySelectorAll('#slist .sph').forEach(function(b){
    b.onclick=function(){P=ensure();P.wishMod.openCid=b.getAttribute('data-c');save(P);skyView()};
  });
  if(open){
    var inp=document.getElementById('wishIn');
    function add(){
      var t=(inp.value||'').trim(); if(!t)return;
      P=ensure();
      var w={id:uid(), text:t, raw:t, cid:open.id, horizon:'now', important:false, done:false, at:now()};
      P.wishMod.wishes.push(w);
      P.wishMod.lastBorn=w.id;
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
    setTimeout(function(){try{inp.focus()}catch(e){}},200);
  }
  var nx=document.getElementById('goNext');
  if(nx)nx.onclick=function(){setScene('compare')};
  window.gBack=function(){return false};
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
  window.gBack=function(){setScene('sky');return true};
}

function pick3View(){
  var P=ensure();
  var list=ranked(P);
  if(list.length<1){
    drawStars({onStar:function(w){openWishCard(w.id)}});
    shell(
      '<p class="hint">Чтобы выбрать желания на 28 дней, зажги хотя бы одну звезду.</p>'+
      '<button class="go" id="goSky">К небу</button>'
    );
    document.getElementById('goSky').onclick=function(){setScene('sky')};
    window.gBack=function(){setScene('compare');return true};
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
    return '<button type="button" class="pick-row'+(on?' on':'')+'" data-id="'+w.id+'">'+
      '<span class="tick"></span><span class="ptx"><b>'+esc(labelOf(w))+'</b>'+
      '<small>'+esc((consOf(w.cid)||{}).short||'')+(hint.length?' · '+hint.join(' · '):'')+'</small></span></button>';
  }).join('');
  shell(
    '<p class="kicker">Звезды моего ближайшего пути</p>'+
    '<p class="hint">Выбери до трех желаний на 28 дней</p>'+
    '<div class="glass">'+
      '<p class="mute">Можно выбрать одно, два или три. Верхние три отмечены как подсказка: совпадение с неудовлетворенными сферами, важность и горизонт «Сейчас». Можно нажать на звезду в небе или на строку. Главное желание в эти три само не входит.</p>'+
      '<div class="plist">'+rows+'</div>'+
      '<p class="mute" id="pcnt">Выбрано: '+pick.length+' из 3</p>'+
      '<button class="go" id="goYes"'+(pick.length>=1?'':' disabled')+'>Да, работаю над этим</button>'+
      '<button type="button" class="quiet" id="backCmp">К таблице</button>'+
    '</div>'
  );
  function sync(){
    document.querySelectorAll('.pick-row').forEach(function(b){b.classList.toggle('on',pick.indexOf(b.getAttribute('data-id'))>=0)});
    var c=document.getElementById('pcnt'); if(c)c.textContent='Выбрано: '+pick.length+' из 3';
    var y=document.getElementById('goYes'); if(y)y.disabled=pick.length<1;
  }
  paint();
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
    if(pick.length<1||pick.length>3)return;
    P=ensure();
    P.wishMod.pick=pick.slice();
    P.wishMod.confirmed=pick.slice();
    P.wishMod.confirmedAt=now();
    P.wishMod.chk={i:0,q:0,ans:(P.wishMod.chk&&P.wishMod.chk.ans)||{}};
    save(P);
    setScene('check');
  };
  window.gBack=function(){setScene('compare');return true};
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
function isVictim(P){
  try{var g=P.backgroundProfile.backgroundState.groups.protective;return (g.leaders||[]).indexOf('ZH')>=0}catch(e){return false}
}
function checkView(){
  var P=ensure(), ids=P.wishMod.confirmed||[], C=P.wishMod.chk||(P.wishMod.chk={i:0,q:0,ans:{}});
  C.ans=C.ans||{};
  if(C.i>=ids.length){
    var tr=ids.filter(function(id){return (C.ans[id]||{}).decision==='track'});
    (P.wishMod.wishes||[]).forEach(function(w){if(ids.indexOf(w.id)>=0)w.paused=tr.indexOf(w.id)<0});
    P.wishMod.confirmed=tr; P.wishMod.pick=tr.slice(); P.wishMod.paused=ids.filter(function(id){return tr.indexOf(id)<0});
    P.wishMod.check=ids.map(function(id){var a=C.ans[id]||{},w=wishById(P,id);return {id:id,text:labelOf(w),steps:a.steps,why:a.why,give:a.give,star:starState(a).k,decision:a.decision}});
    writeDirections(P); setScene('center'); return;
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
  var vict=a.why==='fail'&&isVictim(P);
  shell(head+'<div class="glass"><h2>'+S.n+'</h2><p class="line">'+esc(gx(S.t))+'</p>'+
    (vict?'<p class="line mute">'+esc(gx('Ты уже {делал|делала} шаги, а результата пока нет. В тесте фонового состояния у тебя ведущим вышел режим «Жертва». Возможно, мешает не само желание, а привычное состояние. Это разберем в Лабиринте желаний.'))+'</p>':'')+
    '<p class="mute">'+(ready?'Если берешь его в трекер, каждый день будет одно маленькое целевое действие.':'Можно поставить его на паузу до лучших времен и вернуться к нему, когда захочется.')+'</p>'+
    '<button class="go" id="cTr"'+(ready?'':' style="opacity:.85"')+'>Беру в трекер</button>'+
    '<button type="button" class="'+(ready?'quiet':'go')+'" id="cPa">Пусть пока постоит на паузе</button></div>','ctr');
  function dec(v){P=ensure();C=P.wishMod.chk;C.ans[id].decision=v;C.i++;C.q=0;save(P);checkView();try{window.scrollTo(0,0)}catch(e){}}
  document.getElementById('cTr').onclick=function(){dec('track')};
  document.getElementById('cPa').onclick=function(){dec('pause')};
  window.gBack=function(){P=ensure();P.wishMod.chk.q=CHQ.length-1;save(P);checkView();return true};
}

function centerView(){
  var P=ensure();
  var lit=!!(P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw));
  var txt=lit?(P.wishMod.big.text||P.wishMod.big.raw):'';
  if(lit)clearStars(); else drawStars({faint:true, hideCaps:true, dim:true, pick:(P.wishMod.confirmed||[])});
  var starBtn=lit
    ?('<p class="mute">Удерживай звезду в центре, пока круг не заполнится. Это заявка.</p><div class="declare-wrap"><button class="declare-btn" id="holdBtn" type="button"><span class="declare-fill"></span><span class="lbl">Заветное<small>удерживай</small></span></button></div>')
    :'';
  shell(
    '<p class="hint">А теперь загадай самое заветное желание</p>'+
    (lit?'<p class="wish-echo">«'+esc(txt)+'»</p>':'<p class="line mute">Напиши его внизу — и в центре неба зажжется большая звезда.</p>')+
    starBtn+
    (lit?'':'<div class="composer"><label for="btx">Я хочу...</label><div class="row"><input id="btx" maxlength="240" placeholder="самое заветное желание" autocomplete="off"><button class="send" id="ignite" aria-label="Зажечь">✦</button></div></div>')
  );
  if(!lit){
    var inp=document.getElementById('btx');inp.value=P.wishMod.bigDraft||'';
    inp.oninput=function(){P=ensure();P.wishMod.bigDraft=inp.value;save(P)};
    function ignite(){
      var t=(inp.value||'').trim(); if(!t){inp.focus();return}
      P=ensure();
      P.wishMod.big={id:P.wishMod.big&&P.wishMod.big.id||uid(), text:t, raw:(P.wishMod.big&&P.wishMod.big.raw)||t, at:now()};delete P.wishMod.bigDraft;
      save(P); centerView();
    }
    document.getElementById('ignite').onclick=ignite;
    inp.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();ignite()}};
    setTimeout(function(){try{inp.focus()}catch(e){}},200);
  }else{
    var hold=document.getElementById('holdBtn');
    bindHold(hold,function(){
      P=ensure();
      writeDeclared(P);
      var chg=false;try{chg=sessionStorage.getItem('alch_v5_wishChange')==='1';sessionStorage.removeItem('alch_v5_wishChange')}catch(e){}
      if(chg){save(P);location.href='slot.html?id=wish_back';return}
      setScene('accepted');
    });
  }
  window.gBack=function(){setScene('pick3');return true};
}

function acceptedView(){
  var P=ensure(), t=(P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw))||'';
  drawStars({faint:true, dim:true, pick:(P.wishMod.confirmed||[])});
  shell(
    '<p class="kicker">Принято</p>'+
    '<h2>Твое желание принято</h2>'+
    '<p class="line">Твой запрос принят.</p>'+
    '<p class="line mute">Следуй импульсам души и наблюдай, как желание проявляется.</p>'+
    (t?'<div class="track-note">Заветное желание записано отдельной строкой:<br><b>'+esc(t)+'</b></div>':'')+
    '<button class="go" id="nx">Дальше</button>'+
    '<button type="button" class="quiet" id="stay">Остаться в небе</button>',
    'ctr'
  );
  var nx=document.getElementById('nx');
  if(window.GQuote)try{GQuote.add(app.querySelector('.wsc')||app,'wish.html',nx)}catch(e){}
  if(window.GSupport)try{GSupport.after(app.querySelector('.wsc')||app,'step',nx)}catch(e){}
  nx.onclick=function(){
    P=ensure();P.wishMod.scene='map';save(P);
    if(window.GReview){location.href='tasks.html';return}
    if(window.GRoute){
      location.href=GRoute.advance();
      return;
    }
    location.href='reactor.html';
  };
  document.getElementById('stay').onclick=function(){var P2=ensure();P2.wishMod.scene='map';save(P2);setScene('map')};
  window.gBack=function(){return false};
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
  shell(
    (big&&(big.text||big.raw)?'<p class="wish-echo">«'+esc(big.text||big.raw)+'»</p>':'')+
    '<div class="composer">'+
      (dirs.length?'<p class="mute">Звезды пути: '+dirs.map(function(d){return esc(d.text||d)}).join(' · ')+'</p>':'')+
      '<button class="go" id="go3">Выбрать следующие три</button>'+
      '<button type="button" class="quiet" id="goMore">Зажечь еще звезду</button>'+
      '<button type="button" class="quiet" id="goC">Заветное желание</button>'+
    '</div>',
    'sky-sc'
  );
  document.getElementById('go3').onclick=function(){setScene('pick3')};
  document.getElementById('goC').onclick=function(){setScene('center')};
  var gm=document.getElementById('goMore');if(gm)gm.onclick=function(){setScene('sky')};
  window.gBack=function(){return false};
}

var VIEWS={
  invite:inviteView, sky:skyView, compare:compareView, pick3:pick3View,
  check:checkView, center:centerView, accepted:acceptedView, map:mapView
};

function render(){
  var P=ensure();
  (VIEWS[P.wishMod.scene]||inviteView)();
}

var q=new URLSearchParams(location.search);
if(q.get('change')==='1'){
  try{sessionStorage.setItem('alch_v5_wishChange','1')}catch(e){}
  var P0=ensure(),oldBig=P0.wishMod.big||{};P0.wishMod.bigDraft=oldBig.text||oldBig.raw||P0.wishMod.bigDraft||'';delete P0.wishMod.big;P0.wishMod.scene='center';save(P0);
  history.replaceState(null,'','wish.html'+(q.get('u')?'?u='+encodeURIComponent(q.get('u')):''));
}
if(q.get('pick')==='1'){
  var P1=ensure();P1.wishMod.scene='pick3';save(P1);
}

drawSky();
window.addEventListener('resize',function(){drawSky();var P=ensure();if(['sky','map','center','compare','pick3','check','accepted'].indexOf(P.wishMod.scene)>=0)render()});
render();
})();
