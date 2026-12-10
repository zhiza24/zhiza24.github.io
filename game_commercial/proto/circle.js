(function(){'use strict';
var KEY='proto_circle_v3';
var ICONS=[
 {id:'wake',t:'Подъем',k:'self',sp:'health'},{id:'care',t:'Уход за собой',k:'self',sp:'health'},{id:'food',t:'Еда',k:'need',sp:'health'},{id:'sleep',t:'Сон',k:'need',sp:'health'},
 {id:'self_m',t:'Утро для себя',k:'self',sp:'health'},{id:'self_e',t:'Вечер для себя',k:'self',sp:'health'},{id:'work',t:'Работа',k:'need',sp:'work'},{id:'home',t:'Дела',k:'need'},
 {id:'road',t:'Дорога',k:'need'},{id:'money',t:'Финансы',k:'need',sp:'money'},{id:'talk',t:'Друзья',k:'want',sp:'friends'},{id:'love',t:'Романтика',k:'want',sp:'relationships'},
 {id:'family',t:'Семья и дети',k:'want',sp:'family'},{id:'rest',t:'Отдых',k:'want',sp:'rest'},{id:'hobby',t:'Хобби',k:'want',sp:'rest'},{id:'move',t:'Движение',k:'want',sp:'health'},
 {id:'learn',t:'Учеба',k:'want',sp:'growth'}];
var IP={wake:'<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 6v3M5.5 10.5l1.8 1.4M18.5 10.5l-1.8 1.4M9 21h6"/>',
care:'<path d="M12 3.5s5.5 6 5.5 10.2a5.5 5.5 0 0 1-11 0C6.5 9.5 12 3.5 12 3.5z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.4"/>',
food:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M9 8.5c0-1.8 1.6-1.8 1.6-3.8M13.4 8.5c0-1.8 1.6-1.8 1.6-3.8"/>',
sleep:'<path d="M19.5 14.5A7.8 7.8 0 1 1 9.5 4.5a6.2 6.2 0 0 0 10 10z"/>',
self_m:'<circle cx="12" cy="12" r="3.8"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
self_e:'<path d="M9 21h6M10 21v-8h4v8"/><path d="M12 10.5c-1.6-1.2-1.4-3.2 0-5.5 1.4 2.3 1.6 4.3 0 5.5z"/>',
work:'<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V5.5h6v2M3.5 12.5h17"/>',
home:'<path d="M4 11l8-6.5 8 6.5"/><path d="M6.5 9.5V20h11V9.5"/><path d="M10.5 20v-5h3v5"/>',
road:'<path d="M12 3.5l6.5 16-6.5-3.8-6.5 3.8z"/>',
money:'<circle cx="12" cy="12" r="8.5"/><path d="M10 7.5h3a2.3 2.3 0 0 1 0 4.6h-3zM10 7.5v9M8.5 14.3h5"/>',
talk:'<circle cx="9" cy="8.5" r="3"/><circle cx="16.5" cy="9.5" r="2.4"/><path d="M3.5 19.5c0-3 2.5-5 5.5-5s5.5 2 5.5 5M15.5 14.6c2.8 0 5 1.6 5 4.4"/>',
love:'<path d="M12 19.5s-7.5-4.6-7.5-10.1A4.1 4.1 0 0 1 12 7a4.1 4.1 0 0 1 7.5 2.4c0 5.5-7.5 10.1-7.5 10.1z"/>',
family:'<circle cx="8" cy="6.5" r="2.5"/><circle cx="16.5" cy="10" r="2"/><path d="M4 20v-3.5a4 4 0 0 1 8 0V20M13.5 20v-1.8a3 3 0 0 1 6 0V20"/>',
rest:'<path d="M4.5 10h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z"/><path d="M15.5 11.5h1.8a2.2 2.2 0 0 1 0 4.4h-1.8M8.5 3.5v3M12 3.5v3"/>',
hobby:'<path d="M9 18V5.5l11-2V16"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
move:'<circle cx="14" cy="4.8" r="2"/><path d="M8.5 21l3-6.2 3 2.4V21M6 12.5l3.2-3.3h4.3l3 3.3M11.4 9.3l-1 5.5"/>',
learn:'<path d="M3.5 5.5h5.5a3 3 0 0 1 3 3V20a2.2 2.2 0 0 0-2.2-2H3.5zM20.5 5.5H15a3 3 0 0 0-3 3V20a2.2 2.2 0 0 1 2.2-2h6.3z"/>',
own:'<circle cx="12" cy="12" r="8.5"/><path d="M12 8v8M8 12h8"/>',
grat:'<path d="M6 3.5h10.5a2 2 0 0 1 2 2v15H8a2 2 0 0 1-2-2z"/><path d="M6 18.5a2 2 0 0 1 2-2h10.5M12.5 7.5s-2.6 1.6-2.6 3.3a1.3 1.3 0 0 0 2.6.2 1.3 1.3 0 0 0 2.6-.2c0-1.7-2.6-3.3-2.6-3.3z"/>',
med:'<circle cx="12" cy="5.5" r="2"/><path d="M12 9v4M7 11.5l5 1.5 5-1.5M5 19.5c2-2.2 4.4-3 7-3s5 .8 7 3M8.5 16.8L7 19.5M15.5 16.8l1.5 2.7"/>',
vis:'<path d="M2.5 12s3.6-6.5 9.5-6.5S21.5 12 21.5 12s-3.6 6.5-9.5 6.5S2.5 12 2.5 12z"/><path d="M12 9.2l.9 1.9 2 .2-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.2z"/>',
aff:'<path d="M4.5 5.5h15v10h-8l-4.5 3.5v-3.5H4.5z"/><path d="M12 8.2l.8 1.6 1.7.2-1.3 1.2.3 1.7-1.5-.8-1.5.8.3-1.7-1.3-1.2 1.7-.2z"/>',
breath:'<path d="M3 9h11a3 3 0 1 0-3-3M3 13.5h15a3 3 0 1 1-3 3M3 18h6"/>',
heart:'<path d="M12 19.5s-7.5-4.6-7.5-10.1A4.1 4.1 0 0 1 12 7a4.1 4.1 0 0 1 7.5 2.4c0 5.5-7.5 10.1-7.5 10.1z"/>'};
function ico(id,sz,col,sw){if(/^c\d$/.test(id))return '<svg class="ico" viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'"><circle cx="12" cy="12" r="7" fill="'+(col&&col!=='currentColor'?col:CUC[+id[1]])+'" stroke="rgba(0,0,0,.25)"/></svg>';return '<svg class="ico" viewBox="0 0 24 24" width="'+sz+'" height="'+sz+'" fill="none" stroke="'+(col||'currentColor')+'" stroke-width="'+(sw||1.7)+'" stroke-linecap="round" stroke-linejoin="round">'+(IP[id]||IP.own)+'</svg>'}
var SPH=[['health','Здоровье и энергия'],['money','Финансы'],['work','Карьера и работа'],['relationships','Отношения и любовь'],['family','Семья'],['friends','Друзья и общение'],['growth','Развитие'],['rest','Отдых и хобби']];
var QIC=[{id:'like',t:'Мне нравится',k:'self'},{id:'grat',t:'Благодарность',k:'self'},{id:'med',t:'Медитация',k:'self'},{id:'vis',t:'Визуализация желания',k:'self'},{id:'aff',t:'Аффирмации',k:'self'},{id:'breath',t:'Дыхание',k:'self'}];IP.like=IP.heart;
var COL={want:'#6EAE82',need:'#D9AD63',self:'#F3DFA8'};var CUC=['#E07A8A','#8FC3D9','#B7A2E0','#F0A35E','#5FC2B0','#E8D06A'];CUC.forEach(function(c,i){COL['cu'+i]=c});
var TRACKS=[{id:'habit',t:'Привычки',c:'#E6A26B'},{id:'goal',t:'Шаги к целям',c:'#8FC3D9'},{id:'grat',t:'Благодарность',c:'#E39AA8'},{id:'pract',t:'Практики',c:'#B7A2E0'}];
var STATES=[['e','Энергия','нет сил','полно сил'],['m','Настроение','плохое','отличное'],['f','Эмоция','отчаяние','любовь'],['z','Самочувствие','плохо','отлично']];
var EMO=['','Отчаяние','Страх','Злость','Раздражение','Скука','Спокойствие','Надежда','Радость','Вдохновение','Любовь'];
function eq(){var D=day(cur),hs=Object.keys(D.st).map(Number).sort(function(a,b){return a-b}),h=cur===TODAY?nowH():(hs.length?hs[hs.length-1]:12),s=D.st[h]||(hs.length?D.st[hs[hs.length-1]]:null)||{e:5,m:5,f:5,z:5},has=!!D.st[h];
 var op=!!S.eqo,o='<div class="eq'+(op?' op':'')+'" data-eqh="'+h+'"><button class="eqh" data-eqt="1"><span>Мое состояние</span><small>'+(has?'отмечено в '+hh(h):op?'подвинь столбики':STATES.map(function(x){return x[0]==='f'?EMO[s.f]:s[x[0]]}).join(' · '))+'</small><i>'+(op?'▴':'▾')+'</i></button>';if(!op)return o+'</div>';o+='<div class="eqr">';
 STATES.forEach(function(x){var v=s[x[0]],pc=(v-1)/9*100;o+='<div class="vs" style="--c:'+SCOL[x[0]]+'"><em>'+(x[0]==='f'?'<small>'+EMO[v]+'</small>':v)+'</em><div class="vt" data-vk="'+x[0]+'" data-v="'+v+'"><i style="height:'+pc+'%"></i><b style="bottom:'+pc+'%"></b></div><span>'+(x[0]==='z'?'Самочув.':x[1])+'</span></div>'});
 var w=D.w||lastW(cur);o+='<button class="vs vw" data-wsh="1"><em>'+(w?fw(w):'—')+'</em><div class="vt wt"><b>кг</b></div><span>Вес</span></button>';
 return o+'</div></div>'}
var SCOL={e:'#F6C768',m:'#E39AA8',f:'#8FC3D9',z:'#9FD3A9'};
var SPC={health:'#9FD3A9',money:'#F6C768',work:'#D9AD63',relationships:'#E39AA8',family:'#F0B98A',friends:'#8FC3D9',growth:'#B7A2E0',rest:'#6EAE82'};
var PRAISE=['Я умница','Я справляюсь','Я бережно отношусь к себе','Мне есть за что себя уважать','Я держу слово себе','У меня доброе сердце','Я умею радоваться','Я расту каждый день','Я красиво прожил{а} этот день','Я заслуживаю отдыха','Я верю в себя','Со мной хорошо людям','Я смелее, чем кажется','Я выбираю себя','Я — свет для близких','У меня все получится'].filter(function(x){return x.indexOf('{')<0});
var QT=[{t:'Момент, когда это свершилось',i:'Я помню день, когда это свершилось.',q:[['Я помню, что вокруг…',['Свет из окна','Море','Лица близких','Ключи в руках','Сообщение на экране','Свое отражение']],['Я помню звуки…',['Тишину','Смех','Шум волн','Поздравления','Музыку','Свое дыхание']],['Я помню, как в теле…',['Тепло в груди','Легкость','Мурашки','Слезы радости','Расправленные плечи','Глубокий вдох']]]},
 {t:'Это мое уже несколько месяцев',i:'Я помню, как это стало обычной частью моей жизни.',q:[['Я помню, мое утро теперь…',['Неспешное','Светлое','Тихое','Радостное','Свободное','Мое']],['Я помню запах этой жизни…',['Кофе','Море','Свежесть','Дом','Цветы','Выпечка']],['Я помню, что теперь просто так…',['Гуляю','Отдыхаю без вины','Дарю подарки','Путешествую','Творю','Сплю сколько хочется']]]},
 {t:'Как узнали близкие',i:'Я помню, как об этом узнали близкие.',q:[['Я помню, первыми узнали…',['Семья','Дети','Любимый человек','Подруга','Друг','Мама']],['Я помню их слова…',['Поздравляю!','Как здорово!','Я всегда в тебя верила','Расскажи, как это было','Ты меня вдохновляешь','Молча обнимают']],['Я помню, что я тогда чувствую…',['Благодарность','Спокойную гордость','Тепло','Радость делиться','Легкость','Любовь']]]},
 {t:'Вкус и мелочи этой жизни',i:'Я помню простые детали, которые теперь со мной каждый день.',q:[['Я помню вкус этого дня…',['Сладкий','Свежий','Праздничный','Как в детстве','Как дома','Солоноватый, морской']],['Я помню, в руках у меня…',['Ключи','Чашка','Рука близкого','Подарок','Цветы','Билеты']],['Я помню свое лицо…',['С улыбкой','Спокойное','Сияющее','Мягкое','Расслабленное','Светлое']]]}];
var SLEEPQ=['Плохо','Так себе','Нормально','Хорошо','Отлично'];
function dk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function shift(k,n){var a=k.split('-').map(Number),d=new Date(a[0],a[1]-1,a[2]+n,12);return dk(d)}
function diff(a,b){var x=a.split('-').map(Number),y=b.split('-').map(Number);return Math.round((new Date(y[0],y[1]-1,y[2],12)-new Date(x[0],x[1]-1,x[2],12))/864e5)}
function wkend(k){var a=k.split('-').map(Number),g=new Date(a[0],a[1]-1,a[2]).getDay();return g===0||g===6}
function icon(id){if(/^c\d$/.test(id)){var n=+id[1];return {id:id,t:(S.custom&&S.custom[n])||'Свое',k:'cu'+n}}return ICONS.find(function(x){return x.id===id})||QIC.find(function(x){return x.id===id})||{id:'own',t:'Свое',k:'want'}}
function cgrid(){S.custom=S.custom||['','','','','',''];return '<div class="lbl">Свое · подпиши, что значит цвет</div><div class="cgrid">'+S.custom.map(function(t,i){return '<button class="cu" data-pi="c'+i+'"><i style="background:'+CUC[i]+'"></i>'+(t?esc(t):'<em>подписать</em>')+'</button>'}).join('')+'</div>'}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var TODAY=dk(),YEST=shift(TODAY,-1);
function demo(){var tpl={};[0,1,2,3,4,5,6,23].forEach(function(h){tpl[h]='sleep'});tpl[7]='self_m';tpl[8]='road';[9,10,11,12,14,15,16,17].forEach(function(h){tpl[h]='work'});tpl[13]='food';tpl[18]='road';tpl[22]='self_e';
 var tw={};[0,1,2,3,4,5,6,7,8].forEach(function(h){tw[h]='sleep'});tw[9]='self_m';tw[10]='food';tw[11]='family';tw[12]='family';tw[14]='rest';tw[15]='hobby';tw[19]='food';tw[22]='self_e';tw[23]='sleep';
 var D={};
 for(var j=-6;j<0;j++){var k=shift(TODAY,j),t=wkend(k)?tw:tpl,y={h:{},own:{},auto:[],like:[],st:{}};Object.keys(t).forEach(function(h){y.h[h]=t[h]});
  var r=(j+7);y.h[19]=['move','talk','rest','learn','love','hobby'][r%6];y.h[20]=['talk','family','rest','hobby','love','rest'][r%6];y.like=r%2?[19]:[20];
  y.auto=[{tr:'habit',h:7},{tr:'goal',h:wkend(k)?15:16},{tr:'grat',h:22}];if(r%2)y.auto.push({tr:'pract',h:21});
  y.st={8:{e:5+r%3,m:6,f:6,z:7},13:{e:5,m:6,f:5,z:6},17:{e:3+r%2,m:5,f:4,z:5},19:{e:7,m:8,f:7,z:7},22:{e:5,m:8,f:8,z:7}};D[k]=y}
 var sq={};for(j=-6;j<0;j++)sq[shift(TODAY,j)]=2+(j+9)%3;
 return {base:{wd:{wake:7,sleep:23},we:{wake:9,sleep:0},food:[8,13,19],care:[7,22]},tpl:tpl,tplW:tw,useTpl:true,days:D,sleepQ:sq,tab:'day',start:shift(TODAY,-9),
  habits:[{t:'Стакан воды после пробуждения',on:{}},{t:'Зарядка 10 минут',on:{}}],
  quantum:'Жить в своем ритме, в любви и достатке',firstWords:'Хочу перестать жить на бегу и снова чувствовать радость от своего дня',
  wishes:[{t:'Свой дом у моря',id:'Я человек, который спокойно копит на свою мечту',g:'Собрать первый взнос и выбрать город',done:{},steps:['Посчитать нужную сумму','Открыть отдельный счет','Отложить первые 10 000 ₽','Изучить 3 города','Сравнить цены на жилье','Отложить еще 10 000 ₽','Поговорить с семьей','Выбрать 2 района','Посмотреть варианты онлайн','Отложить еще 10 000 ₽','Съездить в выбранный город','Решить, где искать дом']},
   {t:'Легкое и сильное тело',id:'Я человек, который каждый день двигается',g:'Двигаться 4 раза в неделю',done:{},steps:['Выбрать вид движения','3 прогулки по 30 минут','Первое занятие','2 занятия за неделю','3 занятия за неделю','Добавить растяжку','4 занятия за неделю','Новый маршрут прогулки','4 занятия за неделю','Попробовать новое','4 занятия за неделю','Отметить, что изменилось']},
   {t:'Свое дело, которое радует',id:'Я человек, которому платят за любимое дело',g:'Первые 3 оплаты от клиентов',done:{},steps:['Описать, что предлагаю','Назвать цену','Рассказать трем знакомым','Сделать страницу','Первый пост','Найти первого клиента','Собрать отзыв','Второй клиент','Поднять цену','Третий клиент','Второй отзыв','Посчитать доход']}],
  wheel0:{health:4,money:3,work:5,relationships:4,family:7,friends:5,growth:6,rest:3},wheel1:{health:6,money:4,work:5,relationships:5,family:7,friends:6,growth:7,rest:5}}}
var S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||!S.days||!S.wishes||!S.base)S=demo();
function seed(){S.habits.forEach(function(hb,i){if(!Object.keys(hb.on).length){for(var j=-9;j<0;j++)if((j+i)%3)hb.on[shift(TODAY,j)]=1}});S.wishes[0].done[1]=1;S.wishes[1].done[1]=1;S.wishes[2].done[1]=1;S.wishes[0].done[2]=1}
if(!S.seeded){seed();S.seeded=1}
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
function day(k){return S.days[k]||(S.days[k]={h:{},own:{},auto:[],like:[],st:{}})}
var cur=TODAY;var $=function(s){return document.querySelector(s)};
function wdOf(k){var a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]).getDay()}
function qOf(k,nl){var D=S.days[k]||{},m={};function a(h,id,pl){(m[h]=m[h]||[]);if(!m[h].some(function(x){return x.id===id}))m[h].push({id:id,pl:pl})}if(!nl)(D.like||[]).forEach(function(h){a(h,'like',0)});Object.keys(D.qa||{}).forEach(function(h){D.qa[h].forEach(function(id){a(+h,id,0)})});(S.qreps||[]).forEach(function(r,i){if(k>=r.from&&(!r.until||k<=r.until)&&r.days.indexOf(wdOf(k))>=0)a(r.h,r.id,1)});return m}
function planOf(k){var D=S.days[k]||{},m={};(S.reps||[]).forEach(function(r,i){if(k>=r.from&&(!r.until||k<=r.until)&&r.days.indexOf(wdOf(k))>=0&&!(D.skip&&D.skip[r.h]))m[r.h]={id:r.id,rep:i}});Object.keys(D.plan||{}).forEach(function(h){m[h]=D.plan[h]});return m}
function nowH(){return new Date().getHours()}
function tplOf(k){var t=Object.assign({},wkend(k)?(S.tplW||S.tpl):S.tpl),B=S.base;if(!B)return t;var b=wkend(k)?B.we:B.wd;for(var h=b.sleep;h!==b.wake;h=(h+1)%24)t[h]='sleep';B.care.forEach(function(h){t[h]='care'});B.food.forEach(function(h){t[h]='food'});t[b.wake]='wake';return t}
function cellIcon(D,h,k){k=k||cur;if(Object.prototype.hasOwnProperty.call(D.h,h))return D.h[h]?{id:D.h[h],tpl:false}:null;var PL=planOf(k);if(PL[h])return {id:PL[h].id,tpl:true,plan:true};var t=tplOf(k);if(S.useTpl&&t[h]&&(k<TODAY||(k===TODAY&&h<=nowH())))return {id:t[h],tpl:true};return null}
function weekNo(){return Math.max(1,Math.min(12,Math.floor(diff(S.start,TODAY)/7)+1))}
function P(r,deg,c){c=c||170;var a=(deg-90)*Math.PI/180;return [c+r*Math.cos(a),c+r*Math.sin(a)]}
function arc(r,h0,h1,gap,c){var a=h0*15+(gap||0),b=h1*15-(gap||0),s=P(r,a,c),e=P(r,b,c);return 'M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+' A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+e[0].toFixed(1)+' '+e[1].toFixed(1)}
function wedge(r0,r1,h){var a=h*15,b=a+15,p1=P(r1,a),p2=P(r1,b),p3=P(r0,b),p4=P(r0,a);return 'M'+p1+' A'+r1+' '+r1+' 0 0 1 '+p2+' L'+p3+' A'+r0+' '+r0+' 0 0 0 '+p4+'Z'}
function ring(){var D=day(cur),o='<svg class="ring" viewBox="-16 -16 372 372">';
 o+='<defs><radialGradient id="gl"><stop offset="0" stop-color="#3a2a14"/><stop offset="1" stop-color="#17110b"/></radialGradient><filter id="qg" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="gq"><stop offset="0" stop-color="#5a4218"/><stop offset=".7" stop-color="#2a1f10"/><stop offset="1" stop-color="#17110b"/></radialGradient><radialGradient id="gp"><stop offset="0" stop-color="#ffe7a6"/><stop offset="1" stop-color="#d98a2b"/></radialGradient></defs>';
 [[0,6,'#0c0906'],[6,12,'#2a2012'],[12,18,'#33270f'],[18,22,'#241a10'],[22,24,'#0c0906']].forEach(function(z){o+='<path d="'+arc(110,z[0],z[1])+'" fill="none" stroke="'+z[2]+'" stroke-width="82" opacity=".9"/>'});
 for(var h=0;h<24;h++){o+='<path d="'+arc(132,h,h+1,.8)+'" fill="none" stroke="#3a2d1c" stroke-width="26"/>'}
 TRACKS.forEach(function(t,i){o+='<circle cx="170" cy="170" r="'+(106-i*10)+'" fill="none" stroke="#2c2216" stroke-width="7"/>'});
 for(h=0;h<24;h++){var c=cellIcon(D,h);if(c){var ic=icon(c.id);o+='<path d="'+arc(132,h,h+1,.8)+'" fill="none" stroke="'+COL[ic.k]+'" stroke-width="26" opacity="'+(c.tpl?.28:1)+'"/>';var q=P(132,h*15+7.5);o+='<g transform="translate('+(q[0]-8.5)+' '+(q[1]-8.5)+')" opacity="'+(c.tpl?.7:1)+'">'+ico(ic.id,17,c.tpl?'#e6d3ad':'#2a1a08',2.2)+'</g>'}}
 Object.keys(planOf(cur)).forEach(function(h){h=+h;if(Object.prototype.hasOwnProperty.call(D.h,h))return;o+='<path d="'+arc(146,h,h+1,1.2)+'" fill="none" stroke="#f6c768" stroke-width="2.2" stroke-linecap="round"/><path d="'+arc(118,h,h+1,1.2)+'" fill="none" stroke="#f6c768" stroke-width="1.4" stroke-dasharray="3 3"/>'});
 D.auto.forEach(function(a){var i=TRACKS.findIndex(function(t){return t.id===a.tr});if(i<0)return;o+='<path d="'+arc(106-i*10,a.h,a.h+1,1.2)+'" fill="none" stroke="'+TRACKS[i].c+'" stroke-width="7" stroke-linecap="round"/>'});
 D.like.forEach(function(h){o+='<path d="'+wedge(70,147,h)+'" fill="#F6C768" opacity=".30"/><path d="'+arc(151,h,h+1,.4)+'" fill="none" stroke="#FFD97A" stroke-width="4"/><path d="'+arc(70,h,h+1,.4)+'" fill="none" stroke="#FFD97A" stroke-width="2"/>'});
 var QM=qOf(cur,1),NH=cur===TODAY?nowH():(cur<TODAY?24:-1);Object.keys(QM).forEach(function(h){h=+h;var L=QM[h],fut=h>NH,q=P(88,h*15+7.5);o+='<g opacity="'+(fut?.6:1)+'"><circle cx="'+q[0]+'" cy="'+q[1]+'" r="10" fill="'+(fut?'#1b150d':'url(#gp)')+'" stroke="#f6c768" stroke-width="1.4"'+(fut?' stroke-dasharray="2.5 2"':'')+'/><g transform="translate('+(q[0]-6.5)+' '+(q[1]-6.5)+')">'+ico(L[0].id,13,fut?'#f6c768':'#2a1a08',2.2)+'</g>'+(L.length>1?'<text x="'+(q[0]+9)+'" y="'+(q[1]-6)+'" font-size="9" font-weight="800" fill="#FFE7A6">'+L.length+'</text>':'')+'</g>'});
 Object.keys(D.st).forEach(function(h){var s=D.st[h],v=(s.e+s.m+s.f+s.z)/4,q=P(159,h*15+7.5);o+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(2.5+v/2.2)+'" fill="'+(v>=7?'#9FD3A9':v>=4.5?'#F6C768':'#E39AA8')+'" stroke="#120d08" stroke-width="1.5"/>'});
 (D.q||[]).filter(function(h,i,a){return a.indexOf(h)===i}).forEach(function(h){o+='<path d="'+arc(152,h,h+1,.3)+'" fill="none" stroke="#FFF3C9" stroke-width="6" stroke-linecap="round" opacity=".95" filter="url(#qg)"/>'});
 (D.prh||[]).forEach(function(h){var q=P(166,h*15+7.5);o+='<text x="'+q[0]+'" y="'+(q[1]+5)+'" text-anchor="middle" font-size="13" fill="#FFE7A6">✦</text>'});
 for(h=0;h<24;h+=3){var t=P(176,h*15);o+='<text x="'+t[0]+'" y="'+(t[1]+4)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#d8c39c">'+h+'</text>'}
 if(cur===TODAY){var n=new Date(),deg=(n.getHours()*60+n.getMinutes())/4,a1=P(66,deg),a2=P(150,deg);o+='<line x1="'+a1[0]+'" y1="'+a1[1]+'" x2="'+a2[0]+'" y2="'+a2[1]+'" stroke="#fff1cc" stroke-width="2" stroke-linecap="round"/>'}
 for(h=0;h<24;h++)o+='<path class="hour" data-h="'+h+'" d="'+wedge(68,150,h)+'" fill="transparent"/>';
 var qn=(day(TODAY).q||[]).length;o+='<g class="hour" data-qw="1"><circle cx="170" cy="170" r="62" fill="url(#gq)" stroke="#c9a65a" stroke-width="1.5"/><circle cx="170" cy="170" r="54" fill="none" stroke="#f6c768" stroke-opacity=".35"/><text x="170" y="172" text-anchor="middle" font-size="40" fill="#FFF3C9" filter="url(#qg)">✦</text><text x="170" y="198" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="1" fill="#e6c98f">КВАНТОВОЕ</text><text x="170" y="210" text-anchor="middle" font-size="9.5" font-weight="800" letter-spacing="1" fill="#e6c98f">ЖЕЛАНИЕ</text>'+(qn?'<text x="170" y="141" text-anchor="middle" font-size="10" font-weight="800" fill="#f6c768">'+qn+' ✦</text>':'')+'</g>';
 return o+'</svg>'}
function mini(k){var D=S.days[k]||{h:{},like:[]},o='<svg viewBox="0 0 60 60" width="100%">';for(var h=0;h<24;h++){var c=cellIcon(D,h,k);o+='<path d="'+arc(24,h,h+1,1.5,30)+'" fill="none" stroke="'+(c?COL[icon(c.id).k]:'#33271a')+'" stroke-width="8" opacity="'+(c&&c.tpl?.35:1)+'"/>'}(D.like||[]).forEach(function(h){o+='<path d="'+arc(30,h,h+1,1,30)+'" fill="none" stroke="#FFD97A" stroke-width="3"/>'});return o+'</svg>'}
function strip(){var o='<div class="strip">';for(var j=-6;j<=0;j++){var k=shift(TODAY,j),a=k.split('-').map(Number),d=new Date(a[0],a[1]-1,a[2]);o+='<button class="sd'+(k===cur?' on':'')+'" data-go="'+k+'"><small>'+d.toLocaleDateString('ru-RU',{weekday:'short'})+'</small>'+mini(k)+'<b>'+a[2]+'</b></button>'}return o+'</div>'}
function favs(){var n={};Object.keys(S.days).forEach(function(k){var D=S.days[k];Object.keys(D.h).forEach(function(h){var id=D.h[h];if(id&&['sleep','work','wake'].indexOf(id)<0)n[id]=(n[id]||0)+1})});var f=Object.keys(n).sort(function(a,b){return n[b]-n[a]}).slice(0,4);['food','care','rest','move'].forEach(function(x){if(f.length<4&&f.indexOf(x)<0)f.push(x)});return f}
function legend(){return '<div class="legend"><span><i style="background:'+COL.want+'"></i>ХОЧУ</span><span><i style="background:'+COL.need+'"></i>НАДО</span><span><i style="background:'+COL.self+'"></i>Для себя</span><span><i style="background:#F6C768;box-shadow:0 0 0 2px #FFD97A"></i>То, что нравится</span>'+TRACKS.map(function(t){return '<span><i style="background:'+t.c+'"></i>'+t.t+'</span>'}).join('')+'</div>'}
function dayLabel(k){var a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]).toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'})}
function quick(){var D=day(cur),like=D.like.length>0;if(cur!==TODAY)return '<p class="mute" style="text-align:center;margin-top:8px">Тапни на час, чтобы отметить, что было</p>';
 return '<div class="quick">'+favs().map(function(id){var ic=icon(id);return '<button class="qb '+ic.k+'" data-ic="'+id+'"><b>'+ico(ic.id,26)+'</b>'+ic.t+'</button>'}).join('')+'<button class="qb more" data-center="1"><b>'+ico('own',26)+'</b>Еще</button></div><div style="margin-top:8px"><button class="capsule" style="margin:0" data-like="1">'+ico('heart',18,'#2a1a08',2)+' '+(like?'Для себя есть':'То, что нравится')+'</button>'+'</div>'}
function qbtn(){var n=(day(TODAY).q||[]).length;return '<button class="qbtn" data-qw="1"><span>✦</span><div><b>Мое квантовое желание</b><small>'+(n?'Возвращений в это состояние сегодня: '+n:'Я помню, как это свершилось')+'</small></div></button>'}
function qSheet(){var D=day(TODAY),th=QT[((diff(S.start,TODAY)%QT.length)+QT.length)%QT.length],step=-1,ans=[];
 var bg=sheet('<div id="qs"></div>');bg.classList.add('top');bg.querySelector('.sheet').classList.add('qsheet');
 function draw(){var o;if(step<0)o='<div class="qstar">✦</div><small class="kick" style="text-align:center">СЕГОДНЯ · '+th.t.toUpperCase()+'</small><h3 class="qh">'+esc(S.quantum)+'</h3><p class="qi">'+th.i+'</p><button class="capsule" data-qn="1">Я помню</button>';
  else if(step<th.q.length){var q=th.q[step];o='<div class="qdots">'+th.q.map(function(_,i){return '<i class="'+(i<=step?'on':'')+'"></i>'}).join('')+'</div><h3 class="qh">'+q[0]+'</h3><p class="qi" style="font-size:12.5px;color:#a8957a">Выбери, что откликается. Можно несколько.</p><div class="pchips" style="justify-content:center">'+q[1].map(function(x,i){return '<button class="pc" data-qa="'+i+'">'+x+'</button>'}).join('')+'</div><button class="capsule" data-qn="1">Дальше</button>'}
  else o='<div class="qstar">✦</div><h3 class="qh">Я помню это. Это мое.</h3><p class="qi">'+(ans.length?esc(ans.slice(0,5).join(' · ')):'')+'</p><button class="capsule" data-qok="1">Сохранить это чувство</button>';
  bg.querySelector('#qs').innerHTML=o}
 draw();bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.qa!=null){b.classList.toggle('on');var x=b.textContent,i=ans.indexOf(x);if(i>=0)ans.splice(i,1);else ans.push(x);return}
  if(b.dataset.qn){step++;draw();return}
  if(b.dataset.qok){D.q=D.q||[];D.q.push(nowH());save();bg.remove();cur=TODAY;render();toast('Отмечено светом на круге')}})}
function sleepCard(){if(cur!==TODAY)return '';var v=S.sleepQ[TODAY];return '<div class="card slim"><h2>'+(v?'Спалось: '+SLEEPQ[v-1].toLowerCase():'Как спалось?')+'</h2><div class="chips">'+SLEEPQ.map(function(t,i){return '<button class="chip'+(v===i+1?' on':'')+'" data-sq="'+(i+1)+'">'+t+'</button>'}).join('')+'</div>'+sleepBars()+'</div>'}
function sleepBars(){var o='<div class="bars">';for(var j=-6;j<=0;j++){var k=shift(TODAY,j),v=S.sleepQ[k]||0;o+='<div><i style="height:'+(v*9+3)+'px;opacity:'+(v?1:.25)+'"></i><small>'+new Date(Date.parse(k+'T12:00')).toLocaleDateString('ru-RU',{weekday:'short'})+'</small></div>'}return o+'</div>'}
function weekSteps(){var w=weekNo();return '<div class="card"><h2>Неделя '+w+' из 12</h2><p class="mute">Шаги взяты из разбора желаний. Отметка «сделано» сама ляжет на круг дорожкой цели.</p>'+S.wishes.map(function(x,i){var d=!!x.done[w];return '<div class="step'+(d?' ok':'')+'"><div><small>'+esc(x.t)+'</small><em class="who">'+esc(x.id||'')+'</em><b>'+esc(x.steps[w-1]||'')+'</b></div><button data-ws="'+i+'">'+(d?'✓':'Сделано')+'</button></div>'}).join('')+'<button class="ghost" data-tab="path">Смотреть весь путь</button></div>'}
function donut(){var n={},tot=0;for(var j=-6;j<=0;j++){var k=shift(cur,j),D=S.days[k];if(!D)continue;for(var h=0;h<24;h++){var c=cellIcon(D,h,k);if(c&&!c.tpl){var sp=icon(c.id).sp;if(sp&&c.id!=='sleep'){n[sp]=(n[sp]||0)+1;tot++}}}}
 var o='<div class="card"><h2>Время по сферам за неделю</h2><p class="mute">Так распределилось время за 7 дней, сон не считается. Потом это можно сравнить с колесом баланса.</p>';if(!tot)return o+'<p class="mute">Пока нет отметок.</p></div>';
 var a=0,svg='<svg viewBox="0 0 120 120" class="dn">';SPH.forEach(function(x){var v=n[x[0]]||0;if(!v)return;var b=a+v/tot*360,s=P(46,a,60),e=P(46,b-.01,60);svg+='<path d="M'+s+' A46 46 0 '+(b-a>180?1:0)+' 1 '+e+'" fill="none" stroke="'+SPC[x[0]]+'" stroke-width="18"/>';a=b});svg+='<text x="60" y="58" text-anchor="middle" font-size="16" font-weight="800" fill="#f6c768">'+tot+' ч</text><text x="60" y="72" text-anchor="middle" font-size="8" fill="#bda985">за неделю</text></svg>';
 return o+'<div class="dnw">'+svg+'<div class="dnl">'+SPH.map(function(x){return '<span><i style="background:'+SPC[x[0]]+'"></i>'+x[1]+'<em>'+(n[x[0]]||0)+' ч</em></span>'}).join('')+'</div></div></div>'}
function streak(hb){var k=hb.on[TODAY]?TODAY:YEST,n=0;while(hb.on[k]){n++;k=shift(k,-1)}var any=Object.keys(hb.on).length;return n>=2?n+' дней подряд':n===1&&any>1?'снова в ритме':''}
function habits(){var o='<div class="card"><h2>Привычки</h2><p class="mute">Один кубик на день: привычка сделана, кубик закрашен. Отметка сама ляжет на круг в этот час.</p>';
 S.habits.forEach(function(hb,i){var n=0,cubes='';for(var d=0;d<28;d++){var k=shift(S.start,d),on=!!hb.on[k];if(on)n++;cubes+='<button class="cube'+(on?' on':'')+(k===TODAY?' today':'')+(k>TODAY?' fut':'')+'" data-hb="'+i+'" data-k="'+k+'">'+(d+1)+'</button>'}
  var st=streak(hb);o+='<div class="habit"><div class="habit-top"><b>'+esc(hb.t)+'</b><span>'+(st?st+' · ':'')+n+' из 28</span></div><div class="cubes">'+cubes+'</div></div>'});return o+'</div>'}
function graph(){var D=day(cur),hs=Object.keys(D.st).map(Number).sort(function(a,b){return a-b}),W=340,H=150,sl=[],wk=0,fill=0;for(var x=0;x<24;x++){var c=cellIcon(D,x);if(c&&!c.tpl){fill++;if(c.id==='sleep')sl.push(x);if(c.id==='work')wk++}}
 var q=S.sleepQ[cur],o='<div class="card"><h2>Состояние за день</h2><div class="row2" style="grid-template-columns:repeat(3,1fr);margin:6px 0 10px">'+[['Сон',sl.length],['Работа',wk],['Бодрствование',fill?fill-sl.length:0]].map(function(x){return '<div style="text-align:center;padding:9px 4px;border:1px solid #5d4a2d;border-radius:12px;background:#1b150d"><b style="display:block;color:#f6c768;font:700 20px Manrope">'+x[1]+' ч</b><small style="color:#bda985;font-size:11px">'+x[0]+'</small></div>'}).join('')+'</div>';
 if(!hs.length)return o+'<p class="mute">Нажми «Как я сейчас» и сдвинь бегунки. Здесь появится график.</p></div>';
 o+='<svg viewBox="0 0 '+W+' '+(H+22)+'" style="width:100%;display:block">';sl.forEach(function(x){o+='<rect x="'+(x/24*W)+'" y="0" width="'+(W/24+.5)+'" height="'+H+'" fill="#3b3550" opacity=".45"/>'});for(var y=1;y<=10;y+=3){var yy=H-(y-1)/9*(H-12)-6;o+='<line x1="0" x2="'+W+'" y1="'+yy+'" y2="'+yy+'" stroke="#3a2d1c"/>'}
 for(var h=0;h<=24;h+=6)o+='<text x="'+(h/24*W)+'" y="'+(H+16)+'" font-size="10" fill="#9f8c6b" text-anchor="'+(h===0?'start':h===24?'end':'middle')+'">'+h+':00</text>';
 STATES.forEach(function(s){var pts=hs.map(function(h){return [((h+.5)/24*W).toFixed(1),(H-(D.st[h][s[0]]-1)/9*(H-12)-6).toFixed(1)]});o+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="'+SCOL[s[0]]+'" stroke-width="2.5" stroke-linejoin="round"/>'+pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="'+SCOL[s[0]]+'"/>'}).join('')});
 return o+'</svg><div class="legend">'+STATES.map(function(s){return '<span><i style="background:'+SCOL[s[0]]+'"></i>'+s[1]+'</span>'}).join('')+'<span><i style="background:#3b3550"></i>Сон</span></div></div>'}
function tabs(){return '<div class="tabs">'+[['day','День'],['path','Путь 12 недель'],['set','Настройка']].map(function(t){return '<button class="'+(S.tab===t[0]?'on':'')+'" data-tab="'+t[0]+'">'+t[1]+'</button>'}).join('')+'</div>'}
function todayCard(){if(cur!==TODAY)return '';var v=S.sleepQ[TODAY],w=weekNo(),o='<div class="card"><h2>Сегодня</h2>';
 var hs=Object.keys(day(TODAY).st).map(Number).sort(function(a,b){return a-b}),lh=hs[hs.length-1],ls=lh!=null?day(TODAY).st[lh]:null;
 o+='<div class="lbl">Мое состояние'+(ls?' · отмечено в '+hh(lh):'')+'</div>'+(ls?'<div class="stv">'+STATES.map(function(x){return '<div><b style="color:'+SCOL[x[0]]+'">'+ls[x[0]]+'</b><small>'+x[1]+'</small></div>'}).join('')+'</div>':'')+'<button class="ghost" style="margin-top:8px" data-now="1">'+(ls?'Отметить, как я сейчас':'Как я сейчас')+'</button>';
 o+='<div class="lbl">Шаги недели '+w+' из 12</div>'+S.wishes.map(function(x,i){var d=!!x.done[w];return '<button class="tick'+(d?' on':'')+'" data-ws="'+i+'"><i></i><span><em class="who">'+esc(x.id||x.t)+'</em>'+esc(x.steps[w-1]||'')+'</span></button>'}).join('');
 var pr=day(TODAY).pr||[];o+='<div class="lbl">Похвала себе</div>'+(pr.length?'<div class="praise">'+pr.map(function(x){return '<span>'+ico('heart',13,'#f6c768',2)+esc(x)+'</span>'}).join('')+'</div>':'')+'<button class="capsule" style="margin-top:8px" data-praise="1">'+(pr.length?'Добавить похвалу':'Похвалить себя')+'</button>';
 o+='<div class="lbl">Привычки</div>'+S.habits.map(function(h,i){var d=!!h.on[TODAY],st=streak(h);return '<button class="tick'+(d?' on':'')+'" data-hb="'+i+'" data-k="'+TODAY+'"><i></i><span>'+esc(h.t)+(st?'<small>'+st+'</small>':'')+'</span></button>'}).join('');
 return o+'</div>'}
function dayTab(){var D=day(cur),w=weekNo(),hs=Object.keys(day(TODAY).st).map(Number).sort(function(a,b){return a-b}),ls=hs.length?day(TODAY).st[hs[hs.length-1]]:null,pr=(day(TODAY).pr||[]).length,sd=S.wishes.filter(function(x){return x.done[w]}).length;
 var o='<div class="card big"><div class="daynav"><button data-nav="-1">‹</button><div>'+dayLabel(cur)+'<small>'+(cur===TODAY?'СЕГОДНЯ':'')+'</small></div><button data-nav="1"'+(cur>=TODAY?' disabled style="opacity:.3"':'')+'>›</button></div>'+ring();
 o+='<button class="capsule main" data-center="1">'+(cur===TODAY?'✦ УПРАВЛЕНИЕ РЕАЛЬНОСТЬЮ':'Отметить, что было')+'</button>'+(cur===TODAY?'<button class="capsule q2" data-qs="1">'+ico('heart',18,'currentColor',2.2)+' ДЕЛАЮ ТО, ЧТО НРАВИТСЯ</button>':'')+'<p class="hint">Первая кнопка — обычные дела дня. Вторая — то, что наполняет: радость, благодарность, практики</p>'+eq()+'</div>';
 if(cur===TODAY){o+='<div class="rounds"><button class="rb'+(pr?' on':'')+'" data-praise="1"><b><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg></b><span>Похвала себе</span><small>'+(pr?pr+' сегодня':'выбрать')+'</small></button><button class="rb'+(S.open==='steps'?' act':'')+(sd?' on':'')+'" data-open="steps"><b>'+ico('move',30)+'</b><span>Шаги недели</span><small>'+sd+' из '+S.wishes.length+'</small></button></div>';
  if(S.open==='steps')o+='<div class="card"><h2>Неделя '+w+' из 12</h2>'+S.wishes.map(function(x,i){var d=!!x.done[w];return '<button class="tick'+(d?' on':'')+'" data-ws="'+i+'"><i></i><span><em class="who">'+esc(x.id||x.t)+'</em>'+esc(x.steps[w-1]||'')+'</span></button>'}).join('')+'<div class="lbl">Привычки</div>'+S.habits.map(function(h,i){var d=!!h.on[TODAY],st=streak(h);return '<button class="tick'+(d?' on':'')+'" data-hb="'+i+'" data-k="'+TODAY+'"><i></i><span>'+esc(h.t)+(st?'<small>'+st+'</small>':'')+'</span></button>'}).join('')+'</div>'}
 o+='<button class="ghost more" data-more="1">'+(S.more?'Свернуть':'Подробнее о дне и неделе')+'</button>';
 if(S.more){o+='<div class="card">'+strip()+'<details class="lg" open><summary>Что означают цвета</summary>'+legend()+'</details></div>'+graph()+wgraph()+donut()+habits();
  o+='<div class="card"><h2>Само отметится на круге</h2><p class="mute">В игре это будет происходить без нажатий. Здесь кнопки, чтобы посмотреть, как это выглядит.</p><div class="row2"><button class="ghost" data-auto="grat">Благодарность</button><button class="ghost" data-auto="pract">Практика</button><button class="ghost" data-auto="goal">Шаг к цели</button><button class="ghost" data-auto="habit">Привычка</button></div></div>'}
 return o}
function hypo(){var days=[],withL=[],noL=[];for(var j=-6;j<=0;j++){var k=shift(TODAY,j),D=S.days[k];var l=!!(D&&D.like&&D.like.length);days.push([k,l]);if(D&&D.st){var ev=[];Object.keys(D.st).forEach(function(h){if(+h>=18)ev.push(D.st[h].e)});if(ev.length){var m=ev.reduce(function(a,b){return a+b},0)/ev.length;(l?withL:noL).push(m)}}}
 var n=days.filter(function(d){return d[1]}).length,av=function(L){return L.length?(L.reduce(function(a,b){return a+b},0)/L.length).toFixed(1).replace('.',','):'—'};
 var o='<div class="card"><small class="kick">ПРИМЕР · КАК КАРТА РАБОТАЕТ С ТРЕКЕРОМ</small><h2>Гипотеза недели</h2><div class="chain">'+['Тесты','Гипотеза','7 дней','Итог'].map(function(t,i){return '<span class="'+(i<3?'on':'')+(i===2?' cur':'')+'">'+t+'</span>'}).join('<b>›</b>')+'</div>';
 o+='<div class="hy"><div class="lbl">Что заметно в ответах</div><p>В трех ответах из двух тестов свое «хочу» встает после чужих дел.</p></div>';
 o+='<div class="hy"><div class="lbl">Гипотеза</div><p>Когда в дне есть час того, что нравится, к вечеру сил больше.</p></div>';
 o+='<div class="hy"><div class="lbl">Действие на 7 дней</div><p>Каждый день один час «то, что нравится». Он сам отмечается золотом на круге.</p><div class="d7">'+days.map(function(d){var a=d[0].split('-');return '<i class="'+(d[1]?'on':'')+(d[0]===TODAY?' cur':'')+'">'+ico('heart',14,d[1]?'#2a1a08':'#7d6b52',2)+'<small>'+(+a[2])+'</small></i>'}).join('')+'</div></div>';
 o+='<div class="hy res"><div class="lbl">Что показали твои дни</div><p>Час для себя был в '+n+' днях из 7. Энергия вечером в эти дни: '+av(withL)+(noL.length?', в остальные: '+av(noL):', а дней без него для сравнения пока нет')+'.</p><p class="mute" style="margin:6px 0 0">После 7 дней карта сама уточнится, а в разборе недели появится вопрос: «Что изменилось в дни, когда был час для себя?»</p></div></div>';
 return o}
function mountain(){var w=weekNo(),W=340,H=330,pts=[];for(var i=0;i<12;i++){var t=i/11;pts.push([W/2+Math.sin(i*1.25)*(118-t*90),H-28-t*(H-96)])}
 var o='<svg viewBox="0 0 '+W+' '+H+'" class="mt"><defs><linearGradient id="mg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#1b140c"/><stop offset="1" stop-color="#4a3618"/></linearGradient><radialGradient id="sg"><stop offset="0" stop-color="#fff3c9"/><stop offset=".5" stop-color="#f6c768" stop-opacity=".5"/><stop offset="1" stop-color="#f6c768" stop-opacity="0"/></radialGradient></defs>';
 o+='<path d="M0 '+H+' L60 150 L110 190 L170 40 L230 170 L280 130 L340 '+H+'Z" fill="url(#mg)" stroke="#6f5734"/><circle cx="170" cy="40" r="44" fill="url(#sg)"/><text x="170" y="47" text-anchor="middle" font-size="22" fill="#2a1a08">✦</text>';
 o+='<polyline points="'+pts.map(function(p){return p[0].toFixed(1)+','+p[1].toFixed(1)}).join(' ')+' 170,62" fill="none" stroke="#8c6d3a" stroke-width="2" stroke-dasharray="4 5"/>';
 pts.forEach(function(p,i){var n=i+1,all=S.wishes.every(function(x){return x.done[n]}),some=S.wishes.some(function(x){return x.done[n]}),c=n===w;o+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(c?13:10)+'" fill="'+(all?'#f6c768':some?'#8a6a34':'#241a10')+'" stroke="'+(c?'#fff1cc':'#8c6d3a')+'" stroke-width="'+(c?3:1.5)+'"/><text x="'+p[0]+'" y="'+(p[1]+4)+'" text-anchor="middle" font-size="10.5" font-weight="800" fill="'+(all?'#2a1a08':'#e6c98f')+'">'+n+'</text>'});
 return o+'</svg>'}
function wheel(v,c){var o='<svg viewBox="0 0 120 120" class="wh">';SPH.forEach(function(x,i){var a=i*45,b=a+45;for(var l=0;l<10;l++){var r0=14+l*4.4,on=l<v[x[0]];var s1=P(r0+3.6,a+2,60),s2=P(r0+3.6,b-2,60),s3=P(r0,b-2,60),s4=P(r0,a+2,60);o+='<path d="M'+s1+' A'+(r0+3.6)+' '+(r0+3.6)+' 0 0 1 '+s2+' L'+s3+' A'+r0+' '+r0+' 0 0 0 '+s4+'Z" fill="'+(on?SPC[x[0]]:'#2c2216')+'" opacity="'+(on?c:1)+'"/>'}});return o+'</svg>'}
function pathTab(){var w=weekNo(),o='<div class="card"><h2>Путь 12 недель</h2><p class="mute">12 недель — это три круга по 28 дней. Каждая точка — неделя. Золотая: шаги всех трех желаний сделаны.</p>'+mountain()+'<div class="qw"><small>КВАНТОВОЕ ЖЕЛАНИЕ НА ВЕРШИНЕ</small><b>'+esc(S.quantum)+'</b></div></div>';
 o+=S.wishes.map(function(x,i){var c='';for(var n=1;n<=12;n++)c+='<i class="'+(x.done[n]?'on':'')+(n===w?' cur':'')+'">'+n+'</i>';return '<div class="card"><small class="kick">ЖЕЛАНИЕ '+(i+1)+'</small><h2>'+esc(x.t)+'</h2><em class="who">'+esc(x.id||'')+'</em><p class="mute">Цель на 12 недель: '+esc(x.g)+'</p><div class="weeks">'+c+'</div><p class="mute" style="margin-top:8px">Шаг этой недели: <b style="color:#f0dcb4">'+esc(x.steps[w-1])+'</b></p></div>'}).join('');
 o+='<div class="card"><h2>Было и стало</h2><p class="mute">Колесо баланса в начале пути и сейчас. Каждое кольцо — один балл.</p><div class="row2"><div style="text-align:center">'+wheel(S.wheel0,.55)+'<small class="kick">В НАЧАЛЕ</small></div><div style="text-align:center">'+wheel(S.wheel1,1)+'<small class="kick">СЕЙЧАС</small></div></div><div class="dnl" style="margin-top:8px">'+SPH.map(function(x){var d=S.wheel1[x[0]]-S.wheel0[x[0]];return '<span><i style="background:'+SPC[x[0]]+'"></i>'+x[1]+'<em>'+S.wheel0[x[0]]+' → '+S.wheel1[x[0]]+'</em></span>'}).join('')+'</div><div class="quote"><small>ТВОИ СЛОВА В НАЧАЛЕ ПУТИ</small>«'+esc(S.firstWords)+'»</div></div>';
 return o+hypo()}
function setTab(){var o='<div class="note" style="margin-top:4px">В игре эти настройки заполнятся сами из разбора желаний и первых заданий. Здесь их можно поправить.</div>';
 o+=baseCard();o+='<div class="card"><h2>Желания и путь</h2><label class="fl">Квантовое желание<input data-f="quantum" value="'+esc(S.quantum)+'"></label>'+S.wishes.map(function(x,i){return '<div class="wbox"><small class="kick">ЖЕЛАНИЕ '+(i+1)+'</small><label class="fl">Желание<input data-w="'+i+'" data-f="t" value="'+esc(x.t)+'"></label><label class="fl">Кем я становлюсь<input data-w="'+i+'" data-f="id" value="'+esc(x.id||'')+'"></label><label class="fl">Цель на 12 недель<input data-w="'+i+'" data-f="g" value="'+esc(x.g)+'"></label><details><summary>Шаги по неделям</summary>'+x.steps.map(function(s,j){return '<label class="fl sm">Неделя '+(j+1)+'<input data-w="'+i+'" data-f="s" data-j="'+j+'" value="'+esc(s)+'"></label>'}).join('')+'</details></div>'}).join('')+'</div>';
 o+='<div class="card"><h2>Привычки</h2>'+S.habits.map(function(h,i){return '<div class="hrow"><input data-hbt="'+i+'" value="'+esc(h.t)+'"><button data-hbdel="'+i+'">✕</button></div>'}).join('')+(S.habits.length<3?'<button class="ghost" data-hbadd="1">＋ Добавить привычку</button>':'')+'<p class="mute" style="margin-top:6px">До трех привычек на круг.</p></div>';
 o+='<div class="card"><h2>Мой обычный день</h2><p class="mute">Распорядок задается один раз, отдельно для будней и выходных. Каждый день круг бледно заполнен им, остается поправить то, что было иначе.</p><div class="row2"><div style="text-align:center">'+tplMini(tplOf(wkend(TODAY)?shift(TODAY,wkend(shift(TODAY,2))?3:2):TODAY))+'<small class="kick">БУДНИ</small></div><div style="text-align:center">'+tplMini(tplOf(shift(TODAY,(6-new Date().getDay())||7)))+'<small class="kick">ВЫХОДНЫЕ</small></div></div><button class="capsule" data-tpl="today">Сегодня все как обычно</button><button class="ghost" data-tpl="make">Сделать выбранный день '+(wkend(cur)?'выходным':'будним')+' шаблоном</button><button class="ghost" data-tpl="toggle">'+(S.useTpl?'Не показывать шаблон':'Показывать шаблон')+'</button><button class="ghost danger" data-reset="1">Вернуть пример как было</button></div>';return o}
function hsel(attr,v){var o='<select '+attr+'>';for(var h=0;h<24;h++)o+='<option value="'+h+'"'+(h===v?' selected':'')+'>'+hh(h)+'</option>';return o+'</select>'}
function baseCard(){var B=S.base,o='<div class="card"><h2>Мой распорядок</h2><p class="mute">Базовые точки дня. Ставятся один раз и каждый день сами стоят на круге бледно. Сон между отбоем и подъемом закрашивается сам.</p>';
 o+='<div class="brow"><span class="bi">'+ico('wake',22)+'</span><b>Подъем</b><label>будни'+hsel('data-bs="wd.wake"',B.wd.wake)+'</label><label>выходные'+hsel('data-bs="we.wake"',B.we.wake)+'</label></div>';
 o+='<div class="brow"><span class="bi">'+ico('sleep',22)+'</span><b>Отбой</b><label>будни'+hsel('data-bs="wd.sleep"',B.wd.sleep)+'</label><label>выходные'+hsel('data-bs="we.sleep"',B.we.sleep)+'</label></div>';
 [['food','Еда'],['care','Уход за собой']].forEach(function(x){o+='<div class="brow multi"><span class="bi">'+ico(x[0],22)+'</span><b>'+x[1]+'</b><div class="hchips">'+B[x[0]].slice().sort(function(a,b){return a-b}).map(function(h){return '<button class="hc" data-bdel="'+x[0]+':'+h+'">'+hh(h)+' ✕</button>'}).join('')+'<label class="hadd">＋ время'+hsel('data-badd="'+x[0]+'"',-1).replace('<select ','<select class="hs" ').replace('>','><option value="" selected>выбрать</option>')+'</label></div></div>'});
 return o+'<p class="mute" style="margin-top:8px">Еду и уход можно ставить сколько угодно раз в день. А если еда была не по расписанию, днем просто тапнуть значок.</p></div>'}
function tplMini(t){var o='<svg viewBox="0 0 60 60" width="110">';for(var h=0;h<24;h++)o+='<path d="'+arc(22,h,h+1,1.5,30)+'" fill="none" stroke="'+(t[h]?COL[icon(t[h]).k]:'#33271a')+'" stroke-width="10"/>';return o+'</svg>'}
function render(){var o='<h1>Мой день</h1><p class="sub">Прототип круга. Данные примерные, можно смело нажимать</p>'+tabs();o+=S.tab==='path'?pathTab():S.tab==='set'?setTab():dayTab();$('#app').innerHTML=o}
function toast(t){var n=$('#toast');n.textContent=t;n.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){n.classList.remove('show')},2300)}
function sheet(html){var bg=document.createElement('div');bg.className='sheet-bg';bg.innerHTML='<div class="sheet"><button class="pxx sx" aria-label="Закрыть">✕</button>'+html+'</div>';bg.addEventListener('click',function(e){if(e.target===bg||e.target.closest('.sx'))bg.remove()});document.body.appendChild(bg);return bg}
function hh(h){return String(h).padStart(2,'0')+':00'}
function icsRem(hs,id){if(!Array.isArray(hs))hs=[hs];var a=TODAY.split('-').join(''),t=id==='q'?'Время для души':icon(id).t,txt='BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Alchemist//RU\r\n';hs.forEach(function(h){var d=a+'T'+String(h).padStart(2,'0')+'0000',e=h===23?a+'T235900':a+'T'+String(h+1).padStart(2,'0')+'0000';txt+='BEGIN:VEVENT\r\nUID:'+Date.now()+'-'+h+'@alch\r\nDTSTAMP:'+d+'\r\nDTSTART:'+d+'\r\nDTEND:'+e+'\r\nSUMMARY:'+t+'\r\nBEGIN:VALARM\r\nACTION:DISPLAY\r\nDESCRIPTION:'+t+'\r\nTRIGGER:-PT5M\r\nEND:VALARM\r\nEND:VEVENT\r\n'});txt+='END:VCALENDAR\r\n';var u=URL.createObjectURL(new Blob([txt],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download=t+'.ics';document.body.appendChild(l);l.click();l.remove()}
function planSheet(){var D=day(TODAY),N=nowH(),pk=null,t=Math.min(N+2,23),P0={},dur=28,own=[];D.plan=D.plan||{};S.custom=S.custom||['','','','','',''];
 var bg=sheet('<div id="ps"></div>');bg.querySelector('.sheet').classList.add('psheet');
 function lab(h){var d=h-N;return d===1?'через час':d<5?'через '+d+' часа':'через '+d+' часов'}
 function times(id){var r=[];if(D.h[N]===id)r.push(N);Object.keys(P0).map(Number).filter(function(h){return h>N&&P0[h].id===id}).sort(function(a,b){return a-b}).forEach(function(h){r.push(h)});return r}
 function btn(x){var tm=times(x.id),cls='ic '+x.k+(pk===x.id?' sel':'')+(tm.length?' used':'');return '<button class="'+cls+'" data-pi="'+x.id+'"><b>'+ico(x.id,30)+'</b>'+x.t+(tm.length?'<small class="tms">'+tm.map(function(h){return h===N?'сейчас':hh(h)}).join(' · ')+'</small>':'')+'</button>'}
 function rf(h){var k=own.slice().sort().join();return (S.reps||[]).findIndex(function(r){return r.id===pk&&r.h===h&&r.days.join()===k})}
 function draw(){P0=planOf(TODAY);var DN=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],cu=pk&&/^c\d$/.test(pk);
  var o='<div class="ptop"><h3 class="nowh">УПРАВЛЕНИЕ РЕАЛЬНОСТЬЮ</h3><p class="mute" style="text-align:center;margin:0 0 8px;font-size:13px">'+(pk?'<b style="color:#f6c768">'+esc(icon(pk).t)+'</b> · отметь часы. Дни — если нужен повтор':'Нажми значок, потом отметь часы')+'</p>';
  o+='<div class="rchips wd">'+[1,2,3,4,5,6,0].map(function(d){return '<button class="rc'+(own.indexOf(d)>=0?' on':'')+(d===wdOf(TODAY)?' td':'')+'" data-wd="'+d+'">'+DN[d]+'</button>'}).join('')+'</div>';
  o+='<div class="hscroll'+(pk?'':' dim')+'">'+(own.length?'':'<button class="hch'+(pk&&D.h[N]===pk?' on':'')+'" data-tg="'+N+'">Сейчас</button>');
  for(var h=own.length?0:N+1;h<24;h++){var pl=P0[h],on=pk&&(own.length?rf(h)>=0:!!(pl&&pl.id===pk)),busy=!own.length&&pl&&!on;o+='<button class="hch'+(on?' on':'')+(busy?' has':'')+'" data-tg="'+h+'">'+hh(h)+(on&&(own.length||pl.rep!=null)?'<i class="rp">↻</i>':'')+(busy?'<i>'+ico(pl.id,13)+'</i>':'')+'</button>'}o+='</div>';
  if(cu)o+='<button class="ren" data-ren="1">✎ Переименовать «'+esc(S.custom[+pk[1]])+'»</button>';
  if(pk){var reps=(S.reps||[]).map(function(r,i){return Object.assign({_i:i},r)}).filter(function(r){return r.id===pk});if(reps.length)o+='<div class="tset">'+reps.map(function(r){return '<span>↻ '+hh(r.h)+' · '+(r.days.length===7?'каждый день':r.days.join()==='1,2,3,4,5'?'по будням':r.days.map(function(d){return DN[d]}).join(' '))+'<button class="x" data-rdel="'+r._i+'">✕</button></span>'}).join('')+'</div>';
   var fut=times(pk).filter(function(h){return h>N});if(fut.length)o+='<button class="bellall" data-rem="1">Напомнить сигналом в календаре</button>'}
  var lk=D.like.indexOf(N)>=0,main=ICONS.map(btn),cus=S.custom.map(function(tx,i){var id='c'+i,tm=times(id);return '<button class="ic cu4'+(tx?' nm':'')+(pk===id?' sel':'')+(tm.length?' used':'')+'" data-pi="'+id+'" style="--cc:'+CUC[i]+'"><b><i></i></b>'+(tx?esc(tx):'<em>свое</em>')+(tm.length?'<small class="tms">'+tm.map(function(h){return h===N?'сейчас':hh(h)}).join(' · ')+'</small>':'')+'</button>'}),g='';
  for(var r=0;r*3<main.length||r<cus.length;r++){g+=(main[r*3]||'<span></span>')+(main[r*3+1]||'<span></span>')+(main[r*3+2]||'<span></span>')+(cus[r]||'<span></span>')}
  o+='</div><div class="icons4">'+g+'</div>';
  o+='<button class="ghost" style="margin-top:14px" data-pst="1">Мое состояние сейчас</button>';
  bg.querySelector('#ps').innerHTML=o}
 draw();
 bg.addEventListener('input',function(e){if(e.target.dataset.cn){S.custom[+pk[1]]=e.target.value.trim();save();return}if(e.target.dataset.tr){t=+e.target.value;bg.querySelector('[data-pset]').textContent='На '+hh(t);bg.querySelector('.tl').textContent=lab(t)}});
 bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.ren){nameSheet(+pk[1],function(){if(!S.custom[+pk[1]])pk=null;draw()});return}
  if(d.pi){if(/^c\d$/.test(d.pi)&&!S.custom[+d.pi[1]]){var ci=+d.pi[1];nameSheet(ci,function(){pk=S.custom[ci]?d.pi:null;draw()});return}pk=pk===d.pi?null:d.pi;draw();return}
  if(d.pxx){bg.remove();return}
  if(d.pclose){pk=null;draw();return}

  if(d.tg!=null){var h=+d.tg;if(!pk){toast('Сначала выбери значок');return}if(h===N&&!own.length){if(D.h[N]===pk)delete D.h[N];else D.h[N]=pk}else if(own.length){var ri=rf(h);if(ri>=0){S.reps.splice(ri,1);toast('Повтор снят')}else{S.reps=S.reps||[];S.reps.push({id:pk,h:h,days:own.slice().sort(),from:TODAY,until:shift(TODAY,27)});toast(hh(h)+' · повторяется')}}else{var cp=P0[h];if(cp&&cp.id===pk){if(cp.rep!=null){S.reps.splice(cp.rep,1);toast('Повтор снят')}else delete D.plan[h]}else if(!own.length)D.plan[h]={id:pk};else{S.reps=S.reps||[];delete D.plan[h];S.reps.push({id:pk,h:h,days:own.slice().sort(),from:TODAY,until:dur?shift(TODAY,dur-1):''});toast(hh(h)+' · повторяется')}}save();render();var sc=bg.querySelector('.hscroll').scrollLeft;draw();bg.querySelector('.hscroll').scrollLeft=sc;return}
  if(d.wd!=null){var w=+d.wd,ii=own.indexOf(w);if(ii>=0)own.splice(ii,1);else own.push(w);var sc=bg.querySelector('.hscroll').scrollLeft;draw();if(own.length)bg.querySelector('.hscroll').scrollLeft=Math.max(0,N*70-120);return}
  if(d.rdel!=null){S.reps.splice(+d.rdel,1);save();render();draw();return}
  if(d.rem){var hs=times(pk).filter(function(h){return h>N});icsRem(hs,pk);hs.forEach(function(h){if(D.plan[h])D.plan[h].rem=1});save();toast('Открываю календарь телефона');return}
  if(d.pnow){D.h[N]=pk;save();render();toast('Сейчас · '+icon(pk).t);draw();return}
  if(d.pset){D.plan[t]={id:pk};save();render();toast(hh(t)+' · '+icon(pk).t+' на круге');draw();return}
  if(d.px!=null){var h=+d.px;if(h===N)delete D.h[N];else delete D.plan[h];save();render();draw();return}
  if(d.pr!=null){var p=D.plan[+d.pr];if(!p.rem){icsRem(+d.pr,p.id);p.rem=1}else p.rem=0;save();draw();return}
  if(d.plike){var i=D.like.indexOf(N);if(i>=0)D.like.splice(i,1);else D.like.push(N);save();render();draw();return}
  if(d.pst){bg.remove();stateSheet(N);return}})}
function likeSheet(){var D=day(TODAY),N=nowH(),pk=null,own=[];D.qa=D.qa||{};S.qreps=S.qreps||[];
 var bg=sheet('<div id="qs"></div>');bg.querySelector('.sheet').classList.add('psheet');
 var DN=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
 function hsOf(id){var m=qOf(TODAY),r=[];Object.keys(m).map(Number).sort(function(a,b){return a-b}).forEach(function(h){if((h>=N)&&m[h].some(function(x){return x.id===id}))r.push(h)});return r}
 function rf(h){var k=own.slice().sort().join();return S.qreps.findIndex(function(r){return r.id===pk&&r.h===h&&r.days.join()===k})}
 function has(h){var m=qOf(TODAY)[h];return !!(m&&m.some(function(x){return x.id===pk}))}
 function draw(){var o='<div class="ptop"><h3 class="nowh">ДЕЛАЮ ТО, ЧТО НРАВИТСЯ</h3><p class="mute" style="text-align:center;margin:0 0 8px;font-size:13px">'+(pk?'<b style="color:#f6c768">'+icon(pk).t+'</b> · «Сейчас» или часы. Дни — если нужен повтор':'Выбери, что наполняет, потом отметь время')+'</p>';
  o+='<div class="rchips wd">'+[1,2,3,4,5,6,0].map(function(d){return '<button class="rc'+(own.indexOf(d)>=0?' on':'')+(d===wdOf(TODAY)?' td':'')+'" data-wd="'+d+'">'+DN[d]+'</button>'}).join('')+'</div>';
  o+='<div class="hscroll'+(pk?'':' dim')+'">';
  if(!own.length)o+='<button class="hch'+(pk&&has(N)?' on':'')+'" data-tg="'+N+'">Сейчас</button>';
  for(var h=own.length?0:N+1;h<24;h++){var on=pk&&(own.length?rf(h)>=0:has(h));o+='<button class="hch'+(on?' on':'')+'" data-tg="'+h+'">'+hh(h)+(on&&own.length?'<i class="rp">↻</i>':'')+'</button>'}o+='</div>';
  if(pk){var reps=S.qreps.map(function(r,i){return Object.assign({_i:i},r)}).filter(function(r){return r.id===pk});if(reps.length)o+='<div class="tset">'+reps.map(function(r){return '<span>↻ '+hh(r.h)+' · '+(r.days.length===7?'каждый день':r.days.join()==='1,2,3,4,5'?'по будням':r.days.map(function(d){return DN[d]}).join(' '))+'<button class="x" data-rdel="'+r._i+'">✕</button></span>'}).join('')+'</div>';
   if(hsOf(pk).filter(function(h){return h>N}).length)o+='<button class="bellall" data-rem="1">Напомнить сигналом в календаре</button>'}
  o+='</div><div class="icons4">'+QIC.map(function(x){var tm=hsOf(x.id);return '<button class="ic qi'+(pk===x.id?' sel':'')+(tm.length?' used':'')+'" data-pi="'+x.id+'"><b>'+ico(x.id,28)+'</b>'+x.t+(tm.length?'<small class="tms">'+tm.map(function(h){return h===N?'сейчас':hh(h)}).join(' · ')+'</small>':'')+'</button>'}).join('')+'<button class="ic qi'+((D.pr||[]).length?' used':'')+'" data-qpr="1"><b><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg></b>Похвала себе'+((D.pr||[]).length?'<small class="tms">'+D.pr.length+' сегодня</small>':'')+'</button><button class="ic qi" data-qwo="1"><b><span style="font-size:26px;color:#FFF3C9">✦</span></b>Квантовое желание</button></div>';
  bg.querySelector('#qs').innerHTML=o}
 draw();
 bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var d=b.dataset;
  if(d.pxx){bg.remove();return}
  if(d.qpr){bg.remove();praiseSheet();return}
  if(d.qwo){bg.remove();var c=document.querySelector('[data-qw]');if(c)c.dispatchEvent(new MouseEvent('click',{bubbles:true}));return}
  if(d.pi){pk=pk===d.pi?null:d.pi;draw();return}
  if(d.wd!=null){var w=+d.wd,ii=own.indexOf(w);if(ii>=0)own.splice(ii,1);else own.push(w);draw();if(own.length)bg.querySelector('.hscroll').scrollLeft=Math.max(0,N*62-120);return}
  if(d.tg!=null){var h=+d.tg;if(!pk){toast('Сначала выбери, что будешь делать');return}
   if(own.length){var ri=rf(h);if(ri>=0){S.qreps.splice(ri,1);toast('Повтор снят')}else{S.qreps.push({id:pk,h:h,days:own.slice().sort(),from:TODAY,until:shift(TODAY,27)});toast(hh(h)+' · повторяется')}}
   else if(pk==='like'&&h===N){var li=D.like.indexOf(N);if(li>=0)D.like.splice(li,1);else{D.like.push(N);toast('Час для души отмечен')}}
   else{var L=D.qa[h]||[],qi=L.indexOf(pk);if(qi>=0){L.splice(qi,1);if(!L.length)delete D.qa[h]}else if(has(h)){var wd=wdOf(TODAY),k=S.qreps.findIndex(function(r){return r.id===pk&&r.h===h&&r.days.indexOf(wd)>=0});if(k>=0){S.qreps.splice(k,1);toast('Повтор снят')}}else{L.push(pk);D.qa[h]=L;toast((h===N?'Сейчас':hh(h))+' · '+icon(pk).t)}}
   save();render();var sc=bg.querySelector('.hscroll').scrollLeft;draw();bg.querySelector('.hscroll').scrollLeft=sc;return}
  if(d.rdel!=null){S.qreps.splice(+d.rdel,1);save();render();draw();return}
  if(d.rem){icsRem(hsOf(pk).filter(function(h){return h>N}),'q');toast('Открываю календарь телефона');return}})}
function hourSheet(h,now){var D=day(cur),c=cellIcon(D,h),ic=c&&icon(c.id),auto=D.auto.filter(function(a){return a.h===h}),liked=D.like.indexOf(h)>=0;
 var o='<h3>'+hh(h)+' – '+hh(h+1)+'</h3><p class="mute">'+(c?(c.tpl?(cur===TODAY&&h>nowH()?'Запланировано: «'+ic.t+'»':(c.plan?'По плану здесь «':'По обычному распорядку здесь «')+ic.t+'». Было так?'):'Отмечено: '+esc(D.own[h]||ic.t)):'Пока пусто. Что было в этот час?')+(auto.length?'<br>Само отметилось: '+auto.map(function(a){return TRACKS.find(function(t){return t.id===a.tr}).t}).join(', '):'')+'</p>';
 if(now)o='<h3 class="nowh">Что я сейчас делаю?</h3><p class="mute" style="text-align:center">'+hh(h)+' – '+hh(h+1)+'</p>';
 else if(c&&c.tpl&&!(cur===TODAY&&h>nowH()))o+='<button class="capsule" data-yes="1">Да, было так</button>';
 if(c&&c.plan){var PP=planOf(cur)[h];var many=(S.reps||[]).some(function(r){return r.id===c.id})||Object.keys(planOf(cur)).filter(function(x){return planOf(cur)[x].id===c.id}).length>1;o+=many?'<div class="row2"><button class="ghost danger" data-unp="day">Убрать только здесь</button><button class="ghost danger" data-unp="all">Убрать везде</button></div>':'<button class="ghost danger" data-unp="day">Убрать с круга</button>'}
 o+='<div class="icons" style="margin-top:12px">'+ICONS.map(function(x){return '<button class="ic '+x.k+'" data-set="'+x.id+'"'+(c&&!c.tpl&&c.id===x.id?' style="box-shadow:0 0 0 2px #f6c768"':'')+'><b>'+ico(x.id,30)+'</b>'+x.t+'</button>'}).join('')+'</div>'+cgrid().replace(/data-pi=/g,'data-set=');
 o+='<button class="capsule" style="margin-top:10px" data-likeh="1">'+ico('heart',18,'#2a1a08',2)+' '+(liked?'Убрать «то, что нравится»':'Это было то, что мне нравится')+'</button>';
 o+='<button class="ghost" data-st="1">Мое состояние в этот час</button>'+(c&&!c.tpl?'<button class="ghost danger" data-clear="1">Очистить час</button>':'');
 var bg=sheet(o);
 bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.unp){var PP=planOf(cur)[h];if(b.dataset.unp==='all'){S.reps=(S.reps||[]).filter(function(r){return r.id!==PP.id});Object.keys(D.plan||{}).forEach(function(x){if(D.plan[x].id===PP.id)delete D.plan[x]})}else if(PP.rep!=null){D.skip=D.skip||{};D.skip[h]=1}else delete D.plan[h];save();bg.remove();render();toast('Убрано с круга');return}
  if(b.dataset.yes){D.h[h]=c.id}
  else if(b.dataset.set){if(/^c\d$/.test(b.dataset.set)&&!S.custom[+b.dataset.set[1]]){var nm=prompt('Что значит этот цвет?','');if(!nm)return;S.custom[+b.dataset.set[1]]=nm.trim()}if(b.dataset.set==='own'){var w=prompt('Свое слово (необязательно)','');D.own[h]=w||'Свое'}else delete D.own[h];D.h[h]=b.dataset.set}
  else if(b.dataset.likeh){var i=D.like.indexOf(h);if(i>=0)D.like.splice(i,1);else D.like.push(h)}
  else if(b.dataset.clear){delete D.h[h];delete D.own[h];if(tplOf(cur)[h])D.h[h]=null}
  else if(b.dataset.st){bg.remove();stateSheet(h);return}
  else return;
  save();bg.remove();render()})}
function praiseSheet(){var D=day(TODAY),sel=(D.pr||[]).slice();
 var o='<h3>Похвалить себя</h3><p class="mute">Выбери все, что сегодня про тебя правда. Можно много.</p><div class="pchips">'+PRAISE.map(function(x,i){return '<button class="pc'+(sel.indexOf(x)>=0?' on':'')+'" data-p="'+i+'">'+esc(x)+'</button>'}).join('')+'</div><button class="capsule" data-pok="1">Готово</button>';
 var bg=sheet(o);bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.p!=null){var x=PRAISE[+b.dataset.p],i=sel.indexOf(x);if(i>=0)sel.splice(i,1);else sel.push(x);b.classList.toggle('on');return}
  if(b.dataset.pok){var add=sel.length>(D.pr||[]).length;D.pr=sel;D.prh=D.prh||[];if(sel.length&&D.prh.indexOf(nowH())<0)D.prh.push(nowH());if(!sel.length)D.prh=[];save();bg.remove();cur=TODAY;render();if(sel.length)toast(add?'Это правда про тебя. Звездочка на круге':'Сохранено')}})}
function lastW(k){for(var j=1;j<120;j++){var d=S.days[shift(k,-j)];if(d&&d.w)return d.w}return null}
function fw(v){return v.toFixed(1).replace('.',',')}
function wdiff(k,v){var p=lastW(k);if(p==null)return 'Первый замер';var d=Math.round((v-p)*10)/10;return d===0?'Как в прошлый раз':(d>0?'+':'−')+fw(Math.abs(d))+' кг к прошлому замеру'}
function wgraph(){var pts=[];for(var j=-27;j<=0;j++){var d=S.days[shift(cur,j)];if(d&&d.w)pts.push([j+27,d.w])}if(!pts.length)return '';var mn=Math.min.apply(0,pts.map(function(p){return p[1]}))-.5,mx=Math.max.apply(0,pts.map(function(p){return p[1]}))+.5,W=340,H=110,xy=pts.map(function(p){return [(p[0]/27*(W-20)+10).toFixed(1),(H-10-(p[1]-mn)/(mx-mn)*(H-24)).toFixed(1)]});var L=pts[pts.length-1][1];
 return '<div class="card"><div class="lbl" style="margin-top:0">Вес за круг · 28 дней</div><div class="wnow"><b>'+fw(L)+' кг</b><small>'+(pts.length>1?((L-pts[0][1])>=0?'+':'−')+fw(Math.abs(L-pts[0][1]))+' кг с начала круга':'Первый замер')+'</small></div><svg viewBox="0 0 '+W+' '+H+'" style="width:100%"><polyline points="'+xy.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="#f6c768" stroke-width="2.5" stroke-linejoin="round"/>'+xy.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="#f6c768"/>'}).join('')+'</svg></div>'}
function nameSheet(i,cb){var bg=sheet('<h3>Свое дело</h3><p class="mute">Напиши, что значит этот цвет. Если стереть, плитка снова станет пустой.</p><div class="nmrow"><i style="background:'+CUC[i]+'"></i><input class="cname" maxlength="22" placeholder="Например, бассейн" value="'+esc(S.custom[i]||'')+'"></div><button class="capsule" data-nok="1">Сохранить</button>'+(S.custom[i]?'<button class="ghost" style="margin-top:10px" data-ndel="1">Стереть</button>':''));bg.classList.add('top');var inp=bg.querySelector('.cname');setTimeout(function(){inp.focus()},60);
 function done(v){S.custom[i]=v;save();bg.remove();render();cb&&cb()}
 inp.addEventListener('keydown',function(e){if(e.key==='Enter')done(inp.value.trim())});
 bg.addEventListener('click',function(e){if(e.target.closest('[data-nok]'))done(inp.value.trim());else if(e.target.closest('[data-ndel]'))done('')})}
function weightSheet(){var D=day(cur),v=D.w||lastW(cur)||65;
 var bg=sheet('<h3>Мой вес</h3><p class="mute" style="text-align:center">'+(cur===TODAY?'Сегодня':dayLabel(cur))+'</p><div class="wbig"><b id="wv"></b><span>кг</span></div><small class="wdf" id="wd"></small><div class="wst"><button data-wa="-1">−1</button><button data-wa="-0.1">−0,1</button><button data-wa="0.1">+0,1</button><button data-wa="1">+1</button></div><button class="capsule" data-wok="1">Сохранить</button>'+(D.w?'<button class="ghost" style="margin-top:10px" data-wdel="1">Убрать отметку</button>':''));bg.classList.add('top');
 function up(){bg.querySelector('#wv').textContent=fw(v);bg.querySelector('#wd').textContent=wdiff(cur,v)||'Первая отметка'}up();
 bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.wa){v=Math.max(30,Math.min(200,Math.round((v+ +b.dataset.wa)*10)/10));up();return}if(b.dataset.wok){D.w=v;save();bg.remove();render();toast('Вес отмечен')}if(b.dataset.wdel){delete D.w;save();bg.remove();render()}})}
function stateSheet(h){var D=day(cur),s=D.st[h]||{e:5,m:5,f:5,z:5},w0=D.w||lastW(cur)||65,wk=Math.floor(w0+1e-6),wg=Math.round((w0-wk)*10),wt=false;
 var o='<h3>Как я в '+hh(h)+'</h3><p class="mute">Сдвинь бегунки. Можно отмечать когда захочется, хоть раз в день.</p>'+STATES.map(function(x){return '<div class="sl"><div class="sl-top">'+x[1]+'<em id="v'+x[0]+'">'+s[x[0]]+'</em></div><input type="range" min="1" max="10" value="'+s[x[0]]+'" data-k="'+x[0]+'"><div class="sl-words"><span>'+x[2]+'</span><span>'+x[3]+'</span></div></div>'}).join('')+'<button class="capsule" data-ok="1">Сохранить</button>';
 var bg=sheet(o);bg.addEventListener('input',function(e){var k=e.target.dataset.k;if(k){s[k]=+e.target.value;bg.querySelector('#v'+k).textContent=s[k];return}if(e.target.dataset.wk||e.target.dataset.wg){if(e.target.dataset.wk)wk=+e.target.value;else wg=+e.target.value;wt=true;var v=wk+wg/10;bg.querySelector('#wv').textContent=fw(v)+' кг';bg.querySelector('#wd').textContent=wdiff(cur,v)}});
 bg.addEventListener('click',function(e){if(e.target.dataset.ok){D.st[h]=s;save();bg.remove();render();toast('Отмечено на круге и в графике')}})}
document.addEventListener('change',function(e){var t=e.target;if(t.closest('.sheet-bg'))return;var v=t.value.trim();
 if(t.dataset.bs){var a=t.dataset.bs.split('.');S.base[a[0]][a[1]]=+v;save();render();toast('Распорядок обновлен');return}
 if(t.dataset.badd){if(v==='')return;var L=S.base[t.dataset.badd];if(L.indexOf(+v)<0)L.push(+v);save();render();toast('Время добавлено');return}
 if(t.dataset.f==='quantum')S.quantum=v;else if(t.dataset.w!=null){var x=S.wishes[+t.dataset.w];if(t.dataset.f==='s')x.steps[+t.dataset.j]=v;else x[t.dataset.f]=v}else if(t.dataset.hbt!=null)S.habits[+t.dataset.hbt].t=v||'Привычка';else return;save();toast('Сохранено')});
(function(){var act=null;function upd(e){var t=act.t,r=t.getBoundingClientRect(),v=Math.max(1,Math.min(10,Math.round(1+9*(r.bottom-e.clientY)/r.height)));if(v===act.v)return;act.v=v;var pc=(v-1)/9*100;t.querySelector('i').style.height=pc+'%';t.querySelector('b').style.bottom=pc+'%';t.parentNode.querySelector('em').innerHTML=act.k==='f'?'<small>'+EMO[v]+'</small>':v}
 document.addEventListener('pointerdown',function(e){var t=e.target.closest('.vt[data-vk]');if(!t)return;e.preventDefault();act={t:t,k:t.dataset.vk,v:+t.dataset.v};try{t.setPointerCapture(e.pointerId)}catch(_){}upd(e)});
 document.addEventListener('pointermove',function(e){if(act)upd(e)});
 document.addEventListener('pointerup',function(e){if(!act)return;var a=act;act=null;var q=a.t.closest('.eq'),h=+q.dataset.eqh,D=day(cur),hs=Object.keys(D.st).map(Number).sort(function(x,y){return x-y}),b=D.st[h]||(hs.length?Object.assign({},D.st[hs[hs.length-1]]):{e:5,m:5,f:5,z:5});b[a.k]=a.v;D.st[h]=b;save();render()});})();
document.addEventListener('click',function(e){if(e.target.closest('.sheet-bg'))return;var t=e.target.closest('button,[data-h],[data-center],[data-qw]');if(!t)return;var D=day(cur),ds=t.dataset;
 if(ds.tab){S.tab=ds.tab;save();render();scrollTo(0,0);return}
 if(ds.go){cur=ds.go;render();return}
 if(ds.qs){likeSheet();return}
 if(ds.center){if(cur===TODAY)planSheet();else hourSheet(12);return}
 if(ds.h!=null){hourSheet(+ds.h);return}
 if(ds.nav){var n=shift(cur,+ds.nav);if(n<=TODAY){cur=n;render()}return}
 if(ds.now){stateSheet(nowH());return}if(ds.eqt){S.eqo=!S.eqo;save();render();return}if(ds.wsh){weightSheet();return}
 if(ds.qw){qSheet();return}
 if(ds.praise){praiseSheet();return}
 if(ds.more){S.more=!S.more;save();render();return}
 if(ds.open){S.open=S.open===ds.open?'':ds.open;save();render();return}
 if(ds.sq){S.sleepQ[TODAY]=+ds.sq;save();render();return}
 if(ds.ws!=null){var w=weekNo(),x=S.wishes[+ds.ws];if(x.done[w])delete x.done[w];else{x.done[w]=1;day(TODAY).auto.push({tr:'goal',h:nowH()});toast('Это голос за того, кем ты становишься. Шаг отмечен на круге')}save();render();return}
 if(ds.ic||ds.like||ds.auto){if(cur!==TODAY){cur=TODAY;D=day(cur)}var h=nowH();
  if(ds.ic){D.h[h]=ds.ic;toast(hh(h)+' — '+icon(ds.ic).t+(D.h[h]&&0?'':''))}
  else if(ds.like){var li=D.like.indexOf(h);if(li<0){D.like.push(h);toast('Час для души отмечен сердечком')}else{D.like.splice(li,1);toast('Отметка снята')}}
  else{D.auto.push({tr:ds.auto,h:h});toast('Отметилось в '+hh(h))}
  save();render();return}
 if(ds.hb){var hb=S.habits[+ds.hb],k=ds.k;if(k>TODAY)return;if(hb.on[k])delete hb.on[k];else{hb.on[k]=1;if(k===TODAY){day(TODAY).auto.push({tr:'habit',h:nowH()});toast('Еще один кубик в твою копилку')}}save();render();return}
 if(ds.bdel){var a=ds.bdel.split(':'),L=S.base[a[0]];L.splice(L.indexOf(+a[1]),1);save();render();return}
 if(ds.hbdel!=null){S.habits.splice(+ds.hbdel,1);save();render();return}
 if(ds.hbadd){S.habits.push({t:'Новая привычка',on:{}});save();render();return}
 if(ds.tpl){var we=wkend(cur),T0=tplOf(cur);if(ds.tpl==='today'){var T=day(TODAY),tt=tplOf(TODAY);for(var i=0;i<=nowH();i++)if(tt[i]&&T.h[i]===undefined)T.h[i]=tt[i];cur=TODAY;toast('Сегодняшние часы заполнены по обычному дню')}
  else if(ds.tpl==='make'){var nt={};for(var q=0;q<24;q++){var cx=cellIcon(D,q);if(cx)nt[q]=cx.id}if(we)S.tplW=nt;else S.tpl=nt;toast(we?'Это теперь твой обычный выходной':'Это теперь твой обычный будний день')}
  else{S.useTpl=!S.useTpl}save();render();return}
 if(ds.reset){S=demo();seed();S.seeded=1;S.tab='set';save();cur=TODAY;render()}});
render();setInterval(function(){if(!document.querySelector('.sheet-bg')&&!document.activeElement.matches('input'))render()},60000);
})();
