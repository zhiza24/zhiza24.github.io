/* Минимальный трекер 28 дней: квантовое желание, три целевых звезды, до трех привычек */
(function(){
var DAY=864e5, LEN=28;
function $(s){return document.querySelector(s)}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function fem(){try{return window.GGender&&GGender()==='f'}catch(e){return false}}
function gx(s){var f=fem();return String(s).replace(/\{([^|}]*)\|([^}]*)\}/g,function(_,m,w){return f?w:m})}
function load(){try{return window.GPro?GPro.load():JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')}catch(e){return {}}}
function save(){try{if(window.GPro)GPro.save(P);else localStorage.setItem('alch_v5_profile',JSON.stringify(P))}catch(e){}}
var P=load(); if(/[?&]new=1/.test(location.search)){P.mt={};if(P.tracker)delete P.tracker.finale;history.replaceState(null,'',location.pathname+location.search.replace(/[?&]new=1/,'').replace(/^&/,'?'))} P.mt=P.mt||{}; var M=P.mt; M.marks=M.marks||{}; M.mood=M.mood||{}; M.grat=M.grat||{}; M.final=M.final||{}; M.selfMoments=M.selfMoments||{}; M.selfPlans=M.selfPlans||{}; M.joyIdea=M.joyIdea||{}; M.attention=M.attention||{}; M.weekReviews=M.weekReviews||{}; M.goalPlan=M.goalPlan||{}; M.cycles=M.cycles||[]; M.totalPoints=Number(M.totalPoints)||M.cycles.reduce(function(n,c){return n+(Number(c.points)||0)},0);

var OLD=['Один маленький шаг на 15 минут','Узнать одну полезную вещь по теме','Написать или позвонить одному человеку','Убрать одно препятствие на пути','Подготовить что-то одно к следующему шагу','5 минут представить, что это уже есть'];
var STEPS=['Сделать один маленький шаг к желанию','Узнать одну полезную вещь по теме','Написать или позвонить нужному человеку','Убрать одно препятствие на пути','Подготовить что-то к следующему шагу','Побыть несколько минут в состоянии, будто желание уже исполнилось'];
(M.items||[]).forEach(function(it){var k=OLD.indexOf(it.step);if(k>=0)it.step=STEPS[k]});
var HAB=['Стакан воды после пробуждения','Зарядка 10 минут','Прогулка 20 минут','Первый час после пробуждения без телефона','Чтение 10 страниц','Тишина или медитация 5 минут','Три благодарности за день','Ложиться спать в одно и то же время'];
var JOY=[['Выпить любимый кофе или чай без спешки','Удовольствие'],['Выйти на воздух и немного прогуляться','Забота о себе'],['Послушать любимую музыку, ни на что не отвлекаясь','Удовольствие'],['Купить себе цветы или поставить дома что-то красивое','Красота'],['Приготовить себе что-нибудь вкусное','Забота о себе'],['Почитать несколько страниц просто для удовольствия','Интерес'],['Принять душ или ванну и не торопиться','Забота о себе'],['Надеть то, в чем себе нравишься','Самовыражение'],['Побыть немного в тишине, без телефона','Отдых'],['Позвонить человеку, с которым приятно общаться','Близость'],['Провести несколько минут на солнце или у окна','Красота'],['Сделать для себя то небольшое дело, которое давно хотелось','Свое желание'],['Разрешить себе короткий отдых без чувства вины','Отдых'],['Порадовать себя любимой небольшой мелочью','Удовольствие'],['Потанцевать под любимую музыку','Игра'],['Сделать уголок вокруг себя чуть уютнее','Пространство'],['Запланировать маленькое приятное событие','Предвкушение'],['Сказать себе что-нибудь доброе и поддерживающее','Отношение к себе']];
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
function goalPlanFor(it){return (M.goalPlan||{})[it.goalId]||null}
function weekData(it,d){var p=goalPlanFor(it),a=p&&p.weeks||[];return a[Math.min(3,Math.floor((d-1)/7))]||null}
function attentionCard(d){var a=M.attention['d'+d]||{},fields=[['actions','Действия к желаниям'],['doubts','Тревога и сомнения'],['demands','Чужие дела и требования'],['background','Привычный фон и внутренние споры'],['recovery','Восстановление и забота']];var total=fields.reduce(function(n,x){return n+(Number(a[x[0]])||0)},0);return '<div class="mt-card mt-att"><small class="mt-k">100 ЕДИНИЦ ВНИМАНИЯ</small><h2>Куда ушло твое внимание?</h2><p class="mt-mute">Распредели условные 100 единиц между тем, что занимало внимание сегодня. Это наблюдение, не точное измерение и не норматив.</p><div class="mt-att-grid">'+fields.map(function(x){return '<label><span>'+x[1]+'</span><input type="number" min="0" max="100" inputmode="numeric" data-att="'+x[0]+'" value="'+(Number(a[x[0]])||0)+'"></label>'}).join('')+'</div><b class="mt-att-total" id="mtAttTotal">Распределено '+total+' из 100'+(total===100?' · все единицы учтены':total>100?' · проверь сумму':'')+'</b></div>'}
function mk(d){return M.marks['d'+d]||(M.marks['d'+d]={})}
function doneIn(d){var m=M.marks['d'+d]||{},n=0;(M.items||[]).forEach(function(it){if(m[it.id]===1)n++});return n}
function cyclePoints(){var n=0;for(var d=1;d<=LEN;d++)n+=doneIn(d);return n}
function points(){return (Number(M.totalPoints)||0)+cyclePoints()}
function cloneData(x){try{return JSON.parse(JSON.stringify(x==null?{}:x))}catch(e){return {}}}
function joyRows(d){return M.selfMoments['d'+d]||(M.selfMoments['d'+d]=[])}
function diaryKeyForCycleDay(d){var x=new Date(M.start+(d-1)*DAY);return x.getFullYear()+'-'+('0'+(x.getMonth()+1)).slice(-2)+'-'+('0'+x.getDate()).slice(-2)}
function diaryDataForDay(d){var all=(P.gratitudeDiary&&P.gratitudeDiary.days)||{},x=all[diaryKeyForCycleDay(d)];if(!x)return null;if(!((x.likes||[]).length||(x.gratitude||[]).length||String(x.bonus||'').trim()))return null;return x}
function diaryStats(a,b){var days=0,likes=0,gratitude=0,bonus=0;for(var d=a;d<=b;d++){var x=diaryDataForDay(d);if(!x)continue;var l=(x.likes||[]).length,g=(x.gratitude||[]).length,z=String(x.bonus||'').trim();if(l||g||z)days++;likes+=l;gratitude+=g;if(z)bonus++}return {days:days,likes:likes,gratitude:gratitude,bonus:bonus}}
function diaryCard(d){var x=diaryDataForDay(d);if(!x)return '<div class="mt-card" style="border:1px solid rgba(201,164,106,.22);background:rgba(201,164,106,.035)"><small class="mt-k">ДНЕВНИК БЛАГОДАРНОСТИ И «МНЕ НРАВИТСЯ»</small><p class="mt-mute">За этот день записей пока нет. Открой дневник в разделе «Задания».</p></div>';var l=(x.likes||[]).length,g=(x.gratitude||[]).length,z=String(x.bonus||'').trim();return '<div class="mt-card" style="border:1px solid rgba(201,164,106,.38);background:rgba(201,164,106,.055)"><small class="mt-k">ДНЕВНИК БЛАГОДАРНОСТИ И «МНЕ НРАВИТСЯ»</small><div class="mt-row"><span>Мне нравится</span><b style="color:#c49a4d">'+l+'</b></div><div class="mt-row"><span>'+gx('Я {благодарен|благодарна}')+'</span><b style="color:#c49a4d">'+g+'</b></div>'+(z?'<p class="mt-mute">✦ Бонусная благодарность добавлена</p>':'')+'<p class="mt-mute">День отмечен в отчете, если заполнен хотя бы один список.</p></div>'}
function diaryCycleReport(){var s=diaryStats(1,LEN);return '<div class="mt-card" style="border:1px solid rgba(201,164,106,.38)"><small class="mt-k">ДНЕВНИК · ИТОГ ЦИКЛА</small><h2>Благодарность и «Мне нравится»</h2><div class="mt-stat"><div><b>'+s.days+'</b><small>дней с записями</small></div><div><b>'+s.likes+'</b><small>мне нравится</small></div><div><b>'+s.gratitude+'</b><small>благодарностей</small></div></div>'+(s.bonus?'<p class="mt-mute">Бонусных благодарностей: '+s.bonus+'</p>':'')+'</div>'}

function joyPlans(d){return M.selfPlans['d'+d]||(M.selfPlans['d'+d]=[])}
function joyCurrent(d){var i=M.joyIdea['d'+d];if(i==null)i=(d*3)%JOY.length;return JOY[((+i%JOY.length)+JOY.length)%JOY.length]}
function joyStats(a,b){var total=0,days=0,byWeek=[0,0,0,0],rows=[];for(var d=a;d<=b;d++){var r=M.selfMoments['d'+d]||[];if(r.length)days++;r.forEach(function(x){total++;byWeek[Math.floor((d-1)/7)]++;rows.push({day:d,text:x.text,at:x.at||0})})}return {total:total,days:days,byWeek:byWeek,rows:rows}}
function joyCard(d){var future=d>dayNow(),done=joyRows(d),plans=joyPlans(d),idea=joyCurrent(d),h='<div class="mt-card mt-joy"><div class="mt-joy-head"><div><small class="mt-k">НЕБОЛЬШОЙ БОНУС ДЛЯ ТЕБЯ</small><h2>Для себя ✨</h2></div><b class="mt-joy-count">'+done.length+' '+(done.length===1?'момент':done.length>=2&&done.length<=4?'момента':'моментов')+'</b></div><p class="mt-mute">Не за заслуги и не после всех дел. Просто потому, что ты тоже важная часть своего мира.</p><div class="mt-joy-prompt"><small>Идея на сегодня · '+esc(idea[1])+'</small><b>'+esc(idea[0])+'</b><div class="mt-joy-actions">'+(future?'<button data-joy-plan="1">Запланировать</button>':'<button data-joy-done="1">Я это сделал(а)</button>')+'<button data-joy-next="1">Другая идея</button></div></div>';
 if(plans.length)h+='<div class="mt-joy-list"><small class="mt-k">Запланировано для себя</small>'+plans.map(function(x,i){return '<div><span>'+esc(x.text)+'</span>'+(future?'<button data-joy-plan-remove="'+i+'">×</button>':'<button data-joy-plan-done="'+i+'">Сделал(а)</button>')+'</div>'}).join('')+'</div>';
 if(done.length)h+='<details class="mt-joy-history"><summary>Мои приятные моменты · '+done.length+'</summary>'+done.slice().reverse().map(function(x){return '<p>✦ '+esc(x.text)+'</p>'}).join('')+'</details>';
 h+='<details class="mt-joy-own"><summary>'+(future?'Добавить свое приятное в план':'Записать свой приятный момент')+'</summary><input id="mtJoyOwn" maxlength="180" placeholder="'+(future?'Что хотелось бы устроить для себя?':'Что ты сделал(а) приятного или что сегодня порадовало?')+'"><button data-joy-own="1">'+(future?'Добавить в план':'Сохранить момент')+'</button></details></div>';return h}
function joyCycleReport(){var st=joyStats(1,LEN),h='<div class="mt-card mt-joy-report"><small class="mt-k">ТВОЕ ХОРОШЕЕ ЗА ЦИКЛ</small><h2>Для себя</h2>';
 if(!st.total)h+='<p>В этом цикле ты пока не сохранял(а) такие моменты. Это не долг и не пропуск. В любой день можно начать замечать и создавать приятное для себя.</p>';
 else h+='<p>За цикл ты сохранил(а) <b>'+st.total+'</b> '+(st.total===1?'приятный момент':st.total>=2&&st.total<=4?'приятных момента':'приятных моментов')+' в <b>'+st.days+'</b> '+(st.days===1?'день':st.days>=2&&st.days<=4?'дня':'дней')+'. Это твоя личная коллекция хорошего — не рейтинг и не норматив.</p>';
 h+='<div class="mt-joy-weeks">'+st.byWeek.map(function(v,i){return '<span><b>'+v+'</b><small>Неделя '+(i+1)+'</small></span>'}).join('')+'</div>';
 if(st.rows.length)h+='<details class="mt-joy-history"><summary>Открыть коллекцию приятных моментов</summary>'+st.rows.map(function(x){return '<p><small>День '+x.day+'</small> · '+esc(x.text)+'</p>'}).join('')+'</details>';
 h+='<p class="mt-mute">Ты не только выполняешь дела. Ты можешь сам(а) создавать в своей жизни то, что радует.</p></div>';return h}
function level(p){var cur=LV[0],nx=null;LV.forEach(function(l,i){if(p>=l[0]){cur=l;nx=LV[i+1]||null}});return {name:cur[1],from:cur[0],to:nx?nx[0]:null,next:nx?nx[1]:null}}
function streak(upTo){var s=0;for(var d=upTo;d>=1;d--){if(doneIn(d)>0)s++;else if(d===upTo)continue;else break}return s}
function bestStreak(){var b=0,c=0;for(var d=1;d<=dayNow();d++){if(doneIn(d)>0){c++;b=Math.max(b,c)}else c=0}return b}
function toast(t,duration){var e=$('#mtToast');e.textContent=gx(t);e.className='mt-toast on';clearTimeout(toast.t);toast.t=setTimeout(function(){e.className='mt-toast'},duration||2600)}
function pick(a){return a[Math.floor(Math.random()*a.length)]}

var view='day', sel=0;
if(!M.start&&wishes().length){if(!Array.isArray(M.items)||!M.items.length)M.items=wishes().map(function(w){return {id:'w'+w.id,goalId:w.id,kind:'w',title:w.text,step:STEPS[0],hour:-1}});M.start=Date.now();save()}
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
function tabs(){var T=[['day','28 дней'],['28','Недели'],['fin','Итог']];
  return '<div class="mt-tabs">'+T.map(function(t){return '<button data-tab="'+t[0]+'" class="'+(String(view)===t[0]?'on':'')+'">'+t[1]+'</button>'}).join('')+'</div>'}
function head(){var p=points(),L=level(p),d=dayNow(),pct=L.to?Math.round((p-L.from)/(L.to-L.from)*100):100;
  var q=quantum();
  return (q?'<div class="mt-q"><small>Квантовое желание</small><p>✦ '+esc(q)+'</p></div>':'')+
  '<div class="mt-stat"><div><b>'+d+'</b><small>день из 28</small></div><div><b>'+streak(d)+'</b><small>дней подряд</small></div><div><b>'+p+'</b><small>шагов всего</small></div></div>'+
  '<div class="mt-lv"><div class="mt-lvr"><span>Ступень: <b>'+L.name+'</b></span><span>'+(L.next?'до «'+L.next+'» '+(L.to-p):'вершина пути')+'</span></div><div class="mt-bar"><i style="width:'+pct+'%"></i></div></div>'}
var COL=['#f6c768','#ff8fa3','#7fd1ff','#b48cff','#7ee0b5','#ffb36b'];
function colOf(it){var a=M.items||[];for(var i=0;i<a.length;i++)if(a[i].id===it.id)return COL[i%COL.length];return COL[0]}
function grid(cur){var today=dayNow(),h='<div class="mt-card"><div class="mt-gr">';
  for(var d=1;d<=LEN;d++){var its=its4(d),m=M.marks['d'+d]||{},fut=d>today,n=0;
    var dots=its.map(function(it){var v=m[it.id];if(v===1)n++;return '<i class="'+(v===1?'y':v===0?'n':'')+'" style="--c:'+colOf(it)+'"></i>'}).join('');
    var full=its.length&&n===its.length;
    h+='<button class="mt-sq'+(full?' full':'')+(fut?' fut':'')+(d===today?' now':'')+(d===cur?' sel':'')+'" data-day="'+d+'"><b>'+d+'</b><em>'+WD[wdOf(d)]+'</em><span>'+dots+'</span>'+(joyRows(d).length?'<i class="mt-joy-mark">♥</i>':'')+(diaryDataForDay(d)?'<i style="display:block;color:#d9ad65;font-style:normal;font-size:10px;line-height:1">✦</i>':'')+'</button>'}
  h+='</div><div class="mt-leg">'+(M.items||[]).map(function(it){return '<span><i style="--c:'+colOf(it)+'"></i>'+esc(it.title)+'</span>'}).join('')+'</div></div>';
  return h}
function dayView(d){var m=mk(d),st=M.start+(d-1)*DAY,its=its4(d),n=doneIn(d),future=d>dayNow();
  var h=head()+grid(d)+'<div class="mt-card" id="mtDay"><div class="mt-dh"><div><small>День '+d+' · неделя '+Math.ceil(d/7)+' · '+WD[wdOf(d)]+'</small><h2>'+(d===dayNow()?'Сегодня':'День '+d)+'</h2><p class="mt-mute">'+dt(st)+' — '+dt(st+DAY)+'</p></div><div class="mt-ring">'+n+'/'+its.length+'</div></div>';
  h+=its.map(function(it){var v=m[it.id];var tm=it.kind==='w'?'Шаг':hh(it.hour),note=daysName(it)!=='Каждый день'?'<span class="mt-wn">Дни: '+daysName(it)+'</span>':'';
  var wp=it.kind==='w'?weekData(it,d):null,step=wp&&wp.what?wp.what:it.step,meta=wp?'<small class="mt-plan-meta">Неделя '+Math.ceil(d/7)+(wp.when?' · '+esc(wp.when):'')+(wp.where?' · '+esc(wp.where):'')+'</small>'+(wp.form?'<small class="mt-plan-form">Форма: '+esc(wp.form)+'</small>':'')+(wp.proof?'<small class="mt-plan-form">Признак: '+esc(wp.proof)+'</small>':''):'';return '<div class="mt-it '+(v===1?'yes':v===0?'no':'')+'" style="--c:'+colOf(it)+'"><div class="mt-t">'+tm+'</div><div class="mt-x"><small>'+(it.kind==='w'?'✦ Звезда · '+esc(it.title):'◌ Привычка')+'</small><p>'+esc(it.kind==='w'?step:it.title)+'</p>'+meta+note+(future?'<p class="mt-future-note">Этот день еще впереди. Отметить выполнение можно будет в сам день.</p>':'<div class="mt-b"><button data-m="'+it.id+'" data-v="1" class="'+(v===1?'on':'')+'">Сделано</button><button data-m="'+it.id+'" data-v="0" class="'+(v===0?'on':'')+'">Не сегодня</button></div>')+'</div></div>'}).join('');
  h+='</div>'+attentionCard(d)+joyCard(d);h+=diaryCard(d);
  h+='<div class="mt-card">'+(future?'<small class="mt-k">Намерение на этот день</small><p class="mt-mute">Этот день впереди. Здесь можно заранее оставить заметку или выбрать, что хотелось бы почувствовать.</p>':'<small class="mt-k">С каким настроением ты проживаешь этот день?</small><div class="mt-chips">'+MOODS.map(function(x){return '<button data-mood="'+x+'" class="'+(M.mood['d'+d]===x?'on':'')+'">'+x+'</button>'}).join('')+'</div>');
  h+='<small class="mt-k">'+(future?'Мои планы и заметки':'Мои наблюдения и заметки')+'</small><textarea id="mtNt" rows="4" placeholder="'+(future?'Что хотелось бы предусмотреть или сделать?':'Что получилось, что заметно, какие мысли пришли')+'">'+esc((M.note||{})['d'+d]||'')+'</textarea>'+(future?'':'<small class="mt-k">За что я {благодарен|благодарна} сегодня</small><textarea id="mtGr" rows="3" placeholder="Можно пару слов">'+esc(M.grat['d'+d]||'')+'</textarea>')+'</div>';
  var nav='<div class="mt-nav">'+(d>1?'<button data-day="'+(d-1)+'">‹ День '+(d-1)+'</button>':'<span></span>')+(d<LEN?'<button data-day="'+(d+1)+'">День '+(d+1)+' ›</button>':'<span></span>')+'</div>';
  return gx(h)+'<button class="mt-go" data-save="1">'+(future?'Сохранить план и вернуться к 28 дням':'Сохранить день и вернуться к 28 дням')+'</button>'+nav+''}
function rangeView(N){var today=dayNow(),its=M.items||[],h=head(),count=Math.ceil(N/7);
  h+='<div class="mt-card"><small class="mt-k">'+(N===7?'Первые 7 дней':N+' дней')+'</small><div class="mt-cal">';
  for(var d=1;d<=N;d++){var pl=planRange(d,d),f=pl?Math.min(1,doneIn(d)/pl):0,fut=d>today;
    h+='<button class="mt-dc'+(fut?' fut':'')+(d===today?' now':'')+'" data-day="'+d+'" style="--f:'+f.toFixed(2)+'"><span>'+d+'</span><em>'+WD[wdOf(d)]+'</em></button>'}
  h+='</div><p class="mt-mute">Нажми на день, чтобы открыть его действия и наблюдения.</p></div>';
  h+='<div class="mt-card"><small class="mt-k">Недельный план и обзор</small>';
  for(var w=1;w<=count;w++){
    var a=(w-1)*7+1,b=Math.min(w*7,N),dn=0;
    for(var d2=a;d2<=b;d2++)if(d2<=today)dn+=doneIn(d2);
    var pw=planRange(a,b),pc=pw?Math.min(100,Math.round(dn/pw*100)):0,js=joyStats(a,b);
    h+='<div class="mt-wk"><span>Неделя '+w+'</span><div class="mt-bar sm"><i style="width:'+pc+'%"></i></div><b>'+dn+' из '+pw+' · '+pc+'%</b></div>';
    its.filter(function(it){return it.kind==='w'}).forEach(function(it){
      var gp=goalPlanFor(it),wp=gp&&(gp.weeks||[])[w-1];
      if(wp)h+='<div class="mt-week-plan"><b>✦ '+esc(it.title)+'</b><p>'+esc(wp.what||'')+'</p><small>'+[wp.when,wp.where,wp.form].filter(Boolean).map(esc).join(' · ')+'</small></div>';
    });
    h+='<p class="mt-joy-week">Для себя: '+js.total+' приятных моментов · '+js.days+' '+(js.days===1?'день':js.days>=2&&js.days<=4?'дня':'дней')+'</p>';var ds=diaryStats(a,b);h+='<p class="mt-joy-week" style="color:#b99754">Дневник: '+ds.days+' дней · '+ds.likes+' «мне нравится» · '+ds.gratitude+' благодарностей</p>';
    h+='<label class="mt-week-review"><small class="mt-k">Итог недели '+w+'</small><textarea rows="3" data-weekreview="'+w+'" placeholder="Что получилось? Что помешало? Что изменишь на следующей неделе?">'+esc(M.weekReviews[w]||'')+'</textarea><button data-week-save="'+w+'">Сохранить итог недели</button></label>';
  }
  h+='<p class="mt-mute">Ориентир около 85% помогает проверить, реалистичен ли план. Это не обязательная норма и не оценка тебя. Если процент ниже, можно уменьшить шаг или изменить условия.</p></div>';
  h+='<div class="mt-card"><small class="mt-k">По каждому пункту</small>'+its.map(function(it){var c=0;for(var d3=1;d3<=Math.min(N,today);d3++)if((M.marks['d'+d3]||{})[it.id]===1)c++;return '<div class="mt-row"><span>'+(it.kind==='w'?'✦ ':'◌ ')+esc(it.title)+'</span><b>'+c+' из '+planRange(1,N,it)+'</b></div>'}).join('')+'</div>';
  return h}
function finView(){var its=M.items||[],today=dayNow(),p=points(),cp=cyclePoints(),L=level(p),g=0,moods={};
  for(var d=1;d<=LEN;d++){if((M.grat['d'+d]||'').trim())g++;var mo=M.mood['d'+d];if(mo)moods[mo]=(moods[mo]||0)+1}
  var top=Object.keys(moods).sort(function(a,b){return moods[b]-moods[a]})[0],completedCycles=M.cycles.length+(today>=LEN?1:0);
  var h='<div class="mt-card mt-fin"><small class="mt-k">Итог 28 дней</small><h2>Ступень «'+L.name+'»</h2><div class="mt-stat"><div><b>'+cp+'</b><small>шагов за цикл</small></div><div><b>'+p+'</b><small>шагов всего</small></div><div><b>'+g+'</b><small>дней с благодарностью</small></div></div><p class="mt-mute">Завершенных циклов: '+completedCycles+'. История сохраняется при переходе к следующему.</p>'+(top?'<p>Чаще всего ты {отмечал|отмечала} состояние «'+esc(top)+'».</p>':'')+'</div>';
   if(M.cycles.length){h+='<details class="mt-cycle-history"><summary>История предыдущих циклов · '+M.cycles.length+'</summary>'+M.cycles.slice(-6).reverse().map(function(c,i){var dt=c.start?new Date(c.start).toLocaleDateString('ru-RU'):'';return '<div class="mt-row"><span>Цикл '+(M.cycles.length-i)+' · '+dt+'</span><b>'+(Number(c.points)||0)+' шагов</b></div>'}).join('')+'</details>'}
  h+=joyCycleReport();h+=diaryCycleReport();
  h+='<div class="mt-card"><small class="mt-k">Как сейчас твои желания?</small>'+wishes().map(function(w){var v=M.final[w.id];return '<p class="mt-fw">✦ '+esc(w.text)+'</p><div class="mt-chips">'+['Пока так же','Немного ближе','Заметно ближе','Уже сбылось'].map(function(x){return '<button data-fin="'+w.id+'" data-fv="'+x+'" class="'+(v===x?'on':'')+'">'+x+'</button>'}).join('')+'</div>'}).join('')+'</div>';
  h+=(today<LEN?'<p class="mt-mute mt-c">Сейчас день '+today+'. Итог обычно подводят на 28 день, но можно и раньше.</p>':'<button class="mt-go" id="mtNext">Начать следующий 28-дневный цикл</button>')+'<button class="mt-go" id="mtEnd">Завершить 28 дней и идти дальше</button>';
  return gx(h)}
function help(){return gx('<div class="mt-card"><small class="mt-k">Как пользоваться</small><h2>Три шага в день</h2>'+
 '<p><b>1. Открой «День».</b> Там твои шаги к трем звездам и привычки.</p>'+
 '<p><b>2. Отмечай.</b> «Сделано» или «Не сегодня». Оба ответа честные.</p>'+
 '<p><b>3. Смотри путь.</b> Во вкладках 7 дней и недели видно, как закрашиваются дни.</p>'+
 '<p class="mt-mute">День длится 24 часа от старта. Во вкладке «Недели» есть план, процент выполнения и короткий разбор. В каждом дне можно распределить 100 условных единиц внимания. Через 28 дней открой «Итог».</p></div>')}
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
  if(b.dataset.save){var savedDay=sel||dayNow(),savedMoments=M.selfMoments['d'+savedDay]||[];save();view='day';sel=0;render();if(savedDay>dayNow())toast('План сохранен. В нужный день ты сможешь вернуться к нему.',3800);else if(savedMoments.length)toast(gx('В этот день ты {сделал|сделала} для себя: ')+savedMoments.map(function(x){return x.text}).join(', ')+'. Замечай это хорошее.',5200);else toast(gx('{Ты классный|Ты классная}. Не забывай о себе — порадуй себя чем-нибудь приятным. В твоем мире есть место для тебя.'),5200);return}
  if(b.dataset.weekSave!=null){save();toast('Итог недели сохранен.');return}
  if(b.id==='mtNext'){if(window.confirm&&!window.confirm('Предыдущий цикл сохранится в истории. Начать новый цикл на 28 дней?'))return;var cp=cyclePoints();M.cycles.push({start:M.start,done:Date.now(),points:cp,items:cloneData(M.items),goalPlan:cloneData(M.goalPlan),marks:cloneData(M.marks),mood:cloneData(M.mood),grat:cloneData(M.grat),note:cloneData(M.note),attention:cloneData(M.attention),weekReviews:cloneData(M.weekReviews),final:cloneData(M.final),selfMoments:cloneData(M.selfMoments),selfPlans:cloneData(M.selfPlans),joyIdea:cloneData(M.joyIdea)});if(M.cycles.length>24)M.cycles=M.cycles.slice(-24);M.totalPoints=(Number(M.totalPoints)||0)+cp;M.start=Date.now();delete M.done;M.marks={};M.mood={};M.grat={};M.note={};M.attention={};M.weekReviews={};M.final={};M.selfMoments={};M.selfPlans={};M.joyIdea={};P.tracker=P.tracker||{};P.tracker.start=M.start;delete P.tracker.finale;P.reactor=P.reactor||{};P.reactor.day=0;if(window.GGoalPath)GGoalPath.ensureState(P.tracker);save();view='day';sel=0;render();toast('Новый цикл начался. Предыдущий сохранен в истории.');return}
  if(b.dataset.home){view='day';sel=0;render();return}
  if(b.dataset.joyNext){var jd=sel||dayNow();M.joyIdea['d'+jd]=((M.joyIdea['d'+jd]==null?((jd*3)%JOY.length):+M.joyIdea['d'+jd])+1)%JOY.length;save();render.keep=true;render();return}
  if(b.dataset.joyDone){var jd=sel||dayNow(),ji=joyCurrent(jd);joyRows(jd).push({text:ji[0],group:ji[1],at:Date.now()});M.joyIdea['d'+jd]=((M.joyIdea['d'+jd]==null?((jd*3)%JOY.length):+M.joyIdea['d'+jd])+1)%JOY.length;save();render.keep=true;render();toast('Ты выбрал(а) приятное для себя. Заметь этот момент.');return}
  if(b.dataset.joyPlan){var jd=sel||dayNow(),ji=joyCurrent(jd),pl=joyPlans(jd);if(!pl.some(function(x){return x.text===ji[0]}))pl.push({text:ji[0],group:ji[1]});M.joyIdea['d'+jd]=((M.joyIdea['d'+jd]==null?((jd*3)%JOY.length):+M.joyIdea['d'+jd])+1)%JOY.length;save();render.keep=true;render();toast('Добавлено в планы на этот день.');return}
  if(b.dataset.joyOwn){var jd=sel||dayNow(),inp=$('#mtJoyOwn'),txt=(inp&&inp.value||'').trim();if(!txt)return;if(jd>dayNow())joyPlans(jd).push({text:txt,group:'Свое'});else joyRows(jd).push({text:txt,group:'Свое',at:Date.now()});save();render.keep=true;render();toast(jd>dayNow()?'Добавлено в планы для себя.':'Приятный момент сохранен.');return}
  if(b.dataset.joyPlanDone!=null){var jd=sel||dayNow(),idx=+b.dataset.joyPlanDone,pl=joyPlans(jd),x=pl.splice(idx,1)[0];if(x)joyRows(jd).push({text:x.text,group:x.group||'Свое',at:Date.now()});save();render.keep=true;render();toast('Ты сделал(а) что-то хорошее для себя.');return}
  if(b.dataset.joyPlanRemove!=null){var jd=sel||dayNow();joyPlans(jd).splice(+b.dataset.joyPlanRemove,1);save();render.keep=true;render();return}
  if(b.dataset.menu==='game'){location.href='wish.html?sky=1';return}
  if(b.dataset.menu){view=b.dataset.menu==='main'?'day':b.dataset.menu;sel=0;render();return}
  if(b.dataset.tab){view=b.dataset.tab;sel=0;render();return}
  if(b.dataset.day){view='day';sel=+b.dataset.day;render();var dd=$('#mtDay');if(dd)dd.scrollIntoView({behavior:'smooth',block:'start'});return}
  if(b.dataset.all||b.dataset.wd!=null){var box=b.parentNode;if(b.dataset.all){box.querySelectorAll('button').forEach(function(x){x.classList.add('on')})}else{b.classList.toggle('on');if(!box.querySelector('[data-wd].on'))b.classList.add('on');box.querySelector('[data-all]').classList.toggle('on',box.querySelectorAll('[data-wd].on').length===7)}return}
  if(b.dataset.st!=null){b.parentNode.querySelectorAll('button').forEach(function(x){x.classList.remove('on')});b.classList.add('on');return}
  if(b.classList.contains('mt-hc')){if(e.target.tagName==='INPUT'&&b.parentNode.classList.contains('on'))return;var hb=b.parentNode;if(!hb.classList.contains('on')&&document.querySelectorAll('.mt-hb.on').length>=3){toast('Не больше трех привычек: так их легче удержать.');return}hb.classList.toggle('on');b.querySelector('i').textContent=hb.classList.contains('on')?'✓':'';var ip=b.querySelector('input');if(ip&&hb.classList.contains('on'))ip.focus();return}
  if(b.id==='mtStart'){M.items=collect();if(!M.start)M.start=Date.now();save();view='day';sel=0;render();toast('Сохранено.');return}
  if(b.dataset.m){var d=sel||dayNow();if(d>dayNow()){toast('Этот день еще впереди. Можно посмотреть план и добавить намерение.');return}var m=mk(d),v=+b.dataset.v;m[b.dataset.m]=(m[b.dataset.m]===v?undefined:v);save();render.keep=true;render();if(m[b.dataset.m]===1)toast(doneIn(d)>=its4(d).length?'Все шаги дня сделаны. Это настоящий день алхимика!':pick(YES));else if(m[b.dataset.m]===0)toast(pick(NO));return}
  if(b.dataset.mood){M.mood['d'+(sel||dayNow())]=b.dataset.mood;save();render.keep=true;render();return}
  if(b.dataset.fin){M.final[b.dataset.fin]=b.dataset.fv;save();render();return}
  if(b.id==='mtEnd'){M.done=Date.now();P.tracker=P.tracker||{};P.tracker.finale={done:true,at:M.done};P.reactor=P.reactor||{};P.reactor.day=Math.max(+P.reactor.day||0,dayNow());save();
    var F=window.GFLOW||[],nx='hero.html';for(var i=0;i<F.length;i++)if(F[i].u==='reactor.html'&&F[i+1]){nx=F[i+1].u;break}
    try{if(window.GRoute){GRoute.complete('reactor.html',P);GRoute.markAdvance()}}catch(_){}location.href=nx}
});
document.addEventListener('input',function(e){if(e.target.id==='mtNt'){M.note=M.note||{};M.note['d'+(sel||dayNow())]=e.target.value;save()}if(e.target.id==='mtGr'){M.grat['d'+(sel||dayNow())]=e.target.value;save()}if(e.target.dataset.att){var d=sel||dayNow(),a=M.attention['d'+d]||(M.attention['d'+d]={});a[e.target.dataset.att]=Math.max(0,Math.min(100,Number(e.target.value)||0));save();var sum=Object.keys(a).reduce(function(n,k){return n+(Number(a[k])||0)},0),el=$('#mtAttTotal');if(el)el.textContent='Распределено '+sum+' из 100'+(sum===100?' · все единицы учтены':sum>100?' · проверь сумму':'')}if(e.target.dataset.weekreview){M.weekReviews[+e.target.dataset.weekreview]=e.target.value;save()}});
render();
})();
