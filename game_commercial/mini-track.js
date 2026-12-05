/* Минимальный трекер 28 дней: квантовое желание, три целевых звезды, до трех привычек */
(function(){
var DAY=864e5, LEN=28;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fem(){try{return window.GGender&&GGender()==='f'}catch(e){return false}}
function gx(s){var f=fem();return String(s).replace(/\{([^|}]*)\|([^}]*)\}/g,function(_,m,w){return f?w:m})}
function load(){try{return window.GPro?GPro.load():JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')}catch(e){return {}}}
function save(){try{if(window.GPro)GPro.save(P);else localStorage.setItem('alch_v5_profile',JSON.stringify(P))}catch(e){}}
var P=load(); if(/[?&]new=1/.test(location.search)){P.mt={};if(P.tracker)delete P.tracker.finale;history.replaceState(null,'',location.pathname+location.search.replace(/[?&]new=1/,'').replace(/^&/,'?'))} P.mt=P.mt||{}; var M=P.mt; M.marks=M.marks||{}; M.mood=M.mood||{}; M.grat=M.grat||{}; M.final=M.final||{};

var OLD=['Один маленький шаг на 15 минут','Узнать одну полезную вещь по теме','Написать или позвонить одному человеку','Убрать одно препятствие на пути','Подготовить что-то одно к следующему шагу','5 минут представить, что это уже есть'];
var STEPS=['Сделать один маленький шаг к желанию','Узнать одну полезную вещь по теме','Написать или позвонить нужному человеку','Убрать одно препятствие на пути','Подготовить что-то к следующему шагу','Побыть несколько минут в состоянии, будто желание уже исполнилось'];
(M.items||[]).forEach(function(it){var k=OLD.indexOf(it.step);if(k>=0)it.step=STEPS[k]});
var HAB=['Стакан воды после пробуждения','Зарядка 10 минут','Прогулка 20 минут','Первый час после пробуждения без телефона','Чтение 10 страниц','Тишина или медитация 5 минут','Три благодарности за день','Ложиться спать в одно и то же время'];
var WD=['Пн','Вт','Ср','Чт','Пт','Сб','Вс'];
function wdOf(d){return (new Date(M.start+(d-1)*DAY).getDay()+6)%7}
function on(it,d){return !it.days||!it.days.length||it.days.indexOf(wdOf(d))>=0}
function its4(d){return items().filter(function(it){return on(it,d)})}
function planRange(a,b,it){var n=0;for(var d=a;d<=b;d++)(it?[it]:(M.items||[])).forEach(function(x){if(on(x,d))n++});return n}
function wdBox(days){var all=!days||!days.length||days.length===7;return '<div class="mt-wd"><button data-all="1" class="'+(all?'on':'')+'">Каждый день</button>'+WD.map(function(x,j){return '<button data-wd="'+j+'" class="'+(all||days.indexOf(j)>=0?'on':'')+'">'+x+'</button>'}).join('')+'</div>'}
function daysName(it){return !it.days||!it.days.length||it.days.length===7?'Каждый день':it.days.map(function(x){return WD[x]}).join(', ')}
var MOODS=['Спокойно','Радостно','Вдохновенно','Устало','Тревожно','Грустно'];
var LV=[[0,'Искра'],[10,'Пламя'],[30,'Тигель'],[60,'Сплав'],[100,'Серебро'],[150,'Золото']];
var YES=['Есть! Еще один камешек в твою дорогу.','Маленький шаг, а путь уже другой.','Так и строится результат: шаг за шагом.','Ты держишь слово себе. Это сила.','Отлично. Заметь, как это было.','Огонь горит ровно. Так держать.','Шаг сделан, желание стало ближе.'];
var NO=['Ничего страшного. Завтра новый день.','Отдых тоже часть пути.','Ты просто {заметил|заметила}, и это уже честно.','Путь не ломается от одного дня.','Можно вернуться к этому завтра, без спешки.'];

function wishes(){var W=(P.wishMod||{}),all=W.wishes||[],ids=W.confirmed||W.pick||[];
  var r=ids.map(function(id){for(var i=0;i<all.length;i++)if(all[i].id===id)return all[i];return null}).filter(Boolean);
  if(!r.length)r=all.slice(0,3);return r.slice(0,3)}
function quantum(){var b=(P.wishMod||{}).big;return b&&b.text||''}
function dayNow(){if(!M.start)return 0;return Math.max(1,Math.min(LEN,Math.floor((Date.now()-M.start)/DAY)+1))}
function hh(h){return h<0||h==null?'Любое время':(h<10?'0':'')+h+':00'}
function dt(t){var d=new Date(t);return d.toLocaleDateString('ru-RU',{day:'numeric',month:'short'})+' '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}
function items(){return (M.items||[]).slice().sort(function(a,b){return (a.hour<0?99:a.hour)-(b.hour<0?99:b.hour)})}
function mk(d){return M.marks['d'+d]||(M.marks['d'+d]={})}
function doneIn(d){var m=M.marks['d'+d]||{},n=0;(M.items||[]).forEach(function(it){if(m[it.id]===1)n++});return n}
function points(){var n=0;for(var d=1;d<=LEN;d++)n+=doneIn(d);return n}
function level(p){var cur=LV[0],nx=null;LV.forEach(function(l,i){if(p>=l[0]){cur=l;nx=LV[i+1]||null}});return {name:cur[1],from:cur[0],to:nx?nx[0]:null,next:nx?nx[1]:null}}
function streak(upTo){var s=0;for(var d=upTo;d>=1;d--){if(doneIn(d)>0)s++;else if(d===upTo)continue;else break}return s}
function bestStreak(){var b=0,c=0;for(var d=1;d<=dayNow();d++){if(doneIn(d)>0){c++;b=Math.max(b,c)}else c=0}return b}
function toast(t){var e=$('#mtToast');e.textContent=gx(t);e.className='mt-toast on';clearTimeout(toast.t);toast.t=setTimeout(function(){e.className='mt-toast'},2600)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

var view='day', sel=0;
if(!M.start&&wishes().length){M.items=wishes().map(function(w){return {id:'w'+w.id,kind:'w',title:w.text,step:STEPS[0],hour:-1}});M.start=Date.now();save()}
function render(){var h='<div class="mt-top">'+(view!=='day'||sel?'<button class="mt-back" data-home="1">‹ К началу трекера</button>':'<span></span>')+'<a class="mt-back" href="wish.html?sky=1">Небо желаний ›</a></div>';
  if(!M.start||view==='setup')h+=setup();else if(view==='help')h+=help();else{
    h+=tabs();
    if(view==='day')h+=dayView(sel||dayNow());
    else if(view==='fin')h+=finView();
    else h+=rangeView(+view);
  }
  var mm=view==='setup'?'setup':view==='help'?'help':'main';
  var menu='<nav class="mt-menu">'+[['main','✦','Трекер'],['setup','⚙','Настройки'],['help','?','Как пользоваться'],['game','◈','Небо желаний']].map(function(x){return '<button data-menu="'+x[0]+'" class="'+(mm===x[0]?'on':'')+'"><i>'+x[1]+'</i>'+x[2]+'</button>'}).join('')+'</nav>';
  var y=window.scrollY,keep=render.keep;render.keep=false;$('#t28').innerHTML='<div class="mt">'+h+'</div>'+(M.start?menu:'')+'<div id="mtToast" class="mt-toast"></div>';window.scrollTo(0,keep?y:0)}
function tabs(){var T=[['day','28 дней'],['fin','Итог']];
  return '<div class="mt-tabs">'+T.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(String(view)===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div>'}
function head(){var p=points(),L=level(p),d=dayNow(),pct=L.to?Math.round((p-L.from)/(L.to-L.from)*100):100;
  var q=quantum();
  return (q?'<div class="mt-q"><small>Квантовое желание</small><p>✦ '+esc(q)+'</p></div>':'')+
  '<div class="mt-stat"><div><b>'+d+'</b><small>день из 28</small></div><div><b>'+streak(d)+'</b><small>дней подряд</small></div><div><b>'+p+'</b><small>шагов</small></div></div>'+
  '<div class="mt-lv"><div class="mt-lvr"><span>Ступень: <b>'+L.name+'</b></span><span>'+(L.next?'до «'+L.next+'» '+(L.to-p):'вершина пути')+'</span></div><div class="mt-bar"><i style="width:'+pct+'%"></i></div></div>'}
var COL=['#f6c768','#ff8fa3','#7fd1ff','#b48cff','#7ee0b5','#ffb36b'];
function colOf(it){var a=M.items||[];for(var i=0;i<a.length;i++)if(a[i].id===it.id)return COL[i%COL.length];return COL[0]}
function grid(cur){var today=dayNow(),h='<div class="mt-card"><div class="mt-gr">';
  for(var d=1;d<=LEN;d++){var its=its4(d),m=M.marks['d'+d]||{},fut=d>today,n=0;
    var dots=its.map(function(it){var v=m[it.id];if(v===1)n++;return '<i class="'+(v===1?'y':v===0?'n':'')+'" style="--c:'+colOf(it)+'"></i>'}).join('');
    var full=its.length&&n===its.length;
    h+='<button class="mt-sq'+(full?' full':'')+(fut?' fut':'')+(d===today?' now':'')+(d===cur?' sel':'')+'" '+(fut?'disabled':'data-day="'+d+'"')+'><b>'+d+'</b><em>'+WD[wdOf(d)]+'</em><span>'+dots+'</span></button>'}
  h+='</div><div class="mt-leg">'+(M.items||[]).map(function(it){return '<span><i style="--c:'+colOf(it)+'"></i>'+esc(it.title)+'</span>'}).join('')+'</div></div>';
  return h}
function dayView(d){var m=mk(d),st=M.start+(d-1)*DAY,its=its4(d),n=doneIn(d);
  var h=head()+grid(d)+'<div class="mt-card" id="mtDay"><div class="mt-dh"><div><small>День '+d+' · неделя '+Math.ceil(d/7)+' · '+WD[wdOf(d)]+'</small><h2>'+(d===dayNow()?'Сегодня':'День '+d)+'</h2><p class="mt-mute">'+dt(st)+' — '+dt(st+DAY)+'</p></div><div class="mt-ring">'+n+'/'+its.length+'</div></div>';
  h+=its.map(function(it){var v=m[it.id];var tm=it.kind==='w'?'Шаг':hh(it.hour),note=daysName(it)!=='Каждый день'?'<span class="mt-wn">Дни: '+daysName(it)+'</span>':'';
  return '<div class="mt-it '+(v===1?'yes':v===0?'no':'')+'" style="--c:'+colOf(it)+'"><div class="mt-t">'+tm+'</div><div class="mt-x"><small>'+(it.kind==='w'?'✦ Звезда · '+esc(it.title):'◌ Привычка')+'</small><p>'+esc(it.kind==='w'?it.step:it.title)+'</p>'+note+'<div class="mt-b"><button data-m="'+it.id+'" data-v="1" class="'+(v===1?'on':'')+'">Сделано</button><button data-m="'+it.id+'" data-v="0" class="'+(v===0?'on':'')+'">Не сегодня</button></div></div></div>'}).join('');
  h+='</div><div class="mt-card"><small class="mt-k">С каким настроением ты проживаешь этот день?</small><div class="mt-chips">'+MOODS.map(function(x){return '<button data-mood="'+x+'" class="'+(M.mood['d'+d]===x?'on':'')+'">'+x+'</button>'}).join('')+'</div>';
  h+='<small class="mt-k">Мои наблюдения и заметки</small><textarea id="mtNt" rows="4" placeholder="Что получилось, что заметно, какие мысли пришли">'+esc((M.note||{})['d'+d]||'')+'</textarea><small class="mt-k">За что я {благодарен|благодарна} сегодня</small><textarea id="mtGr" rows="3" placeholder="Можно пару слов">'+esc(M.grat['d'+d]||'')+'</textarea></div>';
  var nav='<div class="mt-nav">'+(d>1?'<button data-day="'+(d-1)+'">‹ День '+(d-1)+'</button>':'<span></span>')+(d<dayNow()?'<button data-day="'+(d+1)+'">День '+(d+1)+' ›</button>':'<span></span>')+'</div>';
  return gx(h)+'<button class="mt-go" data-save="1">Сохранить день и вернуться к 28 дням</button>'+nav+''}
function rangeView(N){var today=dayNow(),its=M.items||[],h=head();
  h+='<div class="mt-card"><small class="mt-k">'+(N===7?'Первые 7 дней':N+' дней')+'</small><div class="mt-cal">';
  for(var d=1;d<=N;d++){var pl=planRange(d,d),f=pl?Math.min(1,doneIn(d)/pl):0,fut=d>today;
    h+='<button class="mt-dc'+(fut?' fut':'')+(d===today?' now':'')+'" '+(fut?'disabled':'data-day="'+d+'"')+' style="--f:'+f.toFixed(2)+'"><span>'+d+'</span><em>'+WD[wdOf(d)]+'</em></button>'}
  h+='</div><p class="mt-mute">Чем ярче день, тем больше шагов в нем сделано. Нажми на прошедший день, чтобы открыть его.</p></div>';
  h+='<div class="mt-card"><small class="mt-k">Недели</small>';
  for(var w=1;w<=N/7;w++){var dn=0,all=0;for(var d2=(w-1)*7+1;d2<=w*7;d2++){if(d2<=today){dn+=doneIn(d2);all+=its.length}}
    var pw=planRange((w-1)*7+1,w*7),pc=pw?Math.min(100,Math.round(dn/pw*100)):0;h+='<div class="mt-wk"><span>Неделя '+w+'</span><div class="mt-bar sm"><i style="width:'+pc+'%"></i></div><b>'+dn+' из '+pw+'</b></div>'}
  h+='<p class="mt-mute">Как в системе «12 недель в году»: неделя — главный отрезок. Важно не идеально, а регулярно.</p></div>';
  h+='<div class="mt-card"><small class="mt-k">По каждому пункту</small>'+its.map(function(it){var c=0;for(var d3=1;d3<=Math.min(N,today);d3++)if((M.marks['d'+d3]||{})[it.id]===1)c++;return '<div class="mt-row"><span>'+(it.kind==='w'?'✦ ':'◌ ')+esc(it.kind==='w'?it.title:it.title)+'</span><b>'+c+' из '+planRange(1,N,it)+'</b></div>'}).join('')+'</div>';
  return h}
function finView(){var its=M.items||[],today=dayNow(),p=points(),L=level(p),g=0,moods={};
  for(var d=1;d<=LEN;d++){if((M.grat['d'+d]||'').trim())g++;var mo=M.mood['d'+d];if(mo)moods[mo]=(moods[mo]||0)+1}
  var top=Object.keys(moods).sort(function(a,b){return moods[b]-moods[a]})[0];
  var h='<div class="mt-card mt-fin"><small class="mt-k">Итог 28 дней</small><h2>Ступень «'+L.name+'»</h2><div class="mt-stat"><div><b>'+p+'</b><small>шагов сделано</small></div><div><b>'+bestStreak()+'</b><small>самая длинная серия</small></div><div><b>'+g+'</b><small>дней с благодарностью</small></div></div>'+(top?'<p>Чаще всего ты {отмечал|отмечала} состояние «'+esc(top)+'».</p>':'')+'</div>';
  h+='<div class="mt-card"><small class="mt-k">Как сейчас твои желания?</small>'+wishes().map(function(w){var v=M.final[w.id];return '<p class="mt-fw">✦ '+esc(w.text)+'</p><div class="mt-chips">'+['Пока так же','Немного ближе','Заметно ближе','Уже сбылось'].map(function(x){return '<button data-fin="'+w.id+'" data-fv="'+x+'" class="'+(v===x?'on':'')+'">'+x+'</button>'}).join('')+'</div>'}).join('')+'</div>';
  h+=(today<LEN?'<p class="mt-mute mt-c">Сейчас день '+today+'. Итог обычно подводят на 28 день, но можно и раньше.</p>':'')+'<button class="mt-go" id="mtEnd">Завершить 28 дней и идти дальше</button>';
  return gx(h)}
function help(){return gx('<div class="mt-card"><small class="mt-k">Как пользоваться</small><h2>Три шага в день</h2>'+
 '<p><b>1. Открой «День».</b> Там твои шаги к трем звездам и привычки.</p>'+
 '<p><b>2. Отмечай.</b> «Сделано» или «Не сегодня». Оба ответа честные.</p>'+
 '<p><b>3. Смотри путь.</b> Во вкладках 7 дней и недели видно, как закрашиваются дни.</p>'+
 '<p class="mt-mute">День длится 24 часа от старта. Через 28 дней открой «Итог». Шаги, время и привычки меняются в «Настройках».</p></div>')}
function setup(){var W=wishes(),q=quantum(),old={};(M.items||[]).forEach(function(i){old[i.id]=i});
  if(!W.length)return '<div class="mt-card"><h2>Сначала загадай желания</h2><p>Трекер строится из звезд твоего Неба желаний.</p><a class="mt-go" href="wish.html">Открыть Небо желаний</a></div>';
  var opt=function(cur){var s='<option value="-1">Любое время</option>';for(var i=0;i<24;i++)s+='<option value="'+i+'"'+(cur===i?' selected':'')+'>'+hh(i)+'</option>';return s};
  var h='<div class="mt-card"><small class="mt-k">Трекер 28 дней</small><h2>Настройки</h2><p>Выбери шаг к каждой звезде и отметь дни, когда будешь им заниматься. По желанию добавь до трех привычек со временем.</p></div>';
  if(q)h+='<div class="mt-q"><small>Квантовое желание</small><p>✦ '+esc(q)+'</p><span>Оно светит над всем путем. Шаги ведут к трем звездам ниже.</span></div>';
  W.forEach(function(w,i){var o=old['w'+w.id]||{};h+='<div class="mt-card" data-w="'+w.id+'"><small class="mt-k">Звезда '+(i+1)+'</small><p class="mt-fw">✦ '+esc(w.text)+'</p><small class="mt-k">Мой ежедневный шаг</small><div class="mt-chips one">'+STEPS.map(function(s,j){return '<button data-st="'+j+'" class="'+((o.step||STEPS[0])===s?'on':'')+'">'+s+'</button>'}).join('')+'</div><small class="mt-k">В какие дни</small><div class="mt-wd"><button data-all="1" class="'+(!o.days||o.days.length===7||!o.days.length?'on':'')+'">Каждый день</button>'+WD.map(function(x,j){return '<button data-wd="'+j+'" class="'+(!o.days||!o.days.length||o.days.indexOf(j)>=0?'on':'')+'">'+x+'</button>'}).join('')+'</div></div>'});
  var hrow=function(id,title,own){var o=old[id];return '<div class="mt-hb'+(o?' on':'')+'" data-h="'+id+'"><button class="mt-hc"><i>'+(o?'✓':'')+'</i>'+(own?'<input class="mt-own" maxlength="60" placeholder="Своя привычка" value="'+esc(o?o.title:'')+'">':'<span>'+esc(title)+'</span>')+'</button><div class="mt-hx"><small class="mt-k">В какие дни</small>'+wdBox(o&&o.days)+'<label class="mt-h">Время <select>'+opt(o?o.hour:-1)+'</select></label></div></div>'};
  h+='<div class="mt-card"><small class="mt-k">Привычки · по желанию, до трех</small><p class="mt-mute">Отметь галочкой, чтобы включить.</p><div class="mt-hab">'+HAB.map(function(x,j){return hrow('h'+j,x)}).join('')+hrow('own1','',1)+hrow('own2','',1)+'</div></div>';
  h+='<button class="mt-go" id="mtStart">'+'Сохранить'+'</button>';
  return h}
function collect(){var its=[],W=wishes();
  W.forEach(function(w){var c=document.querySelector('[data-w="'+w.id+'"]');var b=c.querySelector('[data-st].on');its.push({id:'w'+w.id,kind:'w',title:w.text,step:STEPS[b?+b.dataset.st:0],days:[].map.call(c.querySelectorAll('[data-wd].on'),function(x){return +x.dataset.wd}),hour:-1})});
  document.querySelectorAll('.mt-hb.on').forEach(function(e){var id=e.dataset.h,inp=e.querySelector('.mt-own'),t=inp?inp.value.trim():HAB[+id.slice(1)];if(!t)return;its.push({id:id,kind:'h',title:t,days:[].map.call(e.querySelectorAll('[data-wd].on'),function(x){return +x.dataset.wd}),hour:+e.querySelector('select').value})});
  return its}
document.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.save){save();view='day';sel=0;render();toast('День сохранен. Вот весь твой путь.');return}
  if(b.dataset.home){view='day';sel=0;render();return}
  if(b.dataset.menu==='game'){location.href='wish.html?sky=1';return}
  if(b.dataset.menu){view=b.dataset.menu==='main'?'day':b.dataset.menu;sel=0;render();return}
  if(b.dataset.tab){view=b.dataset.tab;sel=0;render();return}
  if(b.dataset.day){view='day';sel=+b.dataset.day;render();var dd=$('#mtDay');if(dd)dd.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(b.dataset.all||b.dataset.wd!=null){var box=b.parentNode;if(b.dataset.all){box.querySelectorAll('button').forEach(function(x){x.classList.add('on')})}else{b.classList.toggle('on');if(!box.querySelector('[data-wd].on'))b.classList.add('on');box.querySelector('[data-all]').classList.toggle('on',box.querySelectorAll('[data-wd].on').length===7)}return}
  if(b.dataset.st!=null){b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');return}
  if(b.classList.contains('mt-hc')){if(e.target.tagName==='INPUT'&&b.parentNode.classList.contains('on'))return;var hb=b.parentNode;if(!hb.classList.contains('on')&&document.querySelectorAll('.mt-hb.on').length>=3){toast('Не больше трех привычек: так их легче удержать.');return}hb.classList.toggle('on');b.querySelector('i').textContent=hb.classList.contains('on')?'✓':'';var ip=b.querySelector('input');if(ip&&hb.classList.contains('on'))ip.focus();return}
  if(b.id==='mtStart'){M.items=collect();if(!M.start)M.start=Date.now();save();view='day';sel=0;render();toast('Сохранено.');return}
  if(b.dataset.m){var d=sel||dayNow(),m=mk(d),v=+b.dataset.v;m[b.dataset.m]=(m[b.dataset.m]===v?undefined:v);save();render.keep=true;render();if(m[b.dataset.m]===1)toast(doneIn(d)>=its4(d).length?'Все шаги дня сделаны. Это настоящий день алхимика!':pick(YES));else if(m[b.dataset.m]===0)toast(pick(NO));return}
  if(b.dataset.mood){M.mood['d'+(sel||dayNow())]=b.dataset.mood;save();render.keep=true;render();return}
  if(b.dataset.fin){M.final[b.dataset.fin]=b.dataset.fv;save();render();return}
  if(b.id==='mtEnd'){M.done=Date.now();P.tracker=P.tracker||{};P.tracker.finale={done:true,at:M.done};P.reactor=P.reactor||{};P.reactor.day=Math.max(+P.reactor.day||0,dayNow());save();
    var F=window.GFLOW||[],nx='hero.html';for(var i=0;i<F.length;i++)if(F[i].u==='reactor.html'&&F[i+1]){nx=F[i+1].u;break}
    try{if(window.GRoute){GRoute.complete('reactor.html',P);GRoute.markAdvance()}}catch(_){}location.href=nx}
});
document.addEventListener('input',function(e){if(e.target.id==='mtNt'){M.note=M.note||{};M.note['d'+(sel||dayNow())]=e.target.value;save()}if(e.target.id==='mtGr'){M.grat['d'+(sel||dayNow())]=e.target.value;save()}});
render();
})();
