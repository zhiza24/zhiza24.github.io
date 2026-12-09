/* Read-only list and review: this page never initializes or saves profile data. */
(function(){
'use strict';
const p=GRoute.load(),state=GRoute.state(p),host=document.getElementById('tasks'),q=new URLSearchParams(location.search);
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function para(parent,text,cls){parent.append(el('p',text,cls));}
function link(parent,text,url,primary=false){const a=el('a',text,primary?'primary':'');a.href=url;parent.append(a);return a;}
function date(t){return new Date(t).toLocaleString('ru-RU',{timeZone:'Europe/Moscow',dateStyle:'short',timeStyle:'short'})+' (МСК)';}
function title(step){return step.t.replace(/ё/g,'е');}

const RETAKE=['slot.html?id=km','slot.html?id=bg16','betray.html','slot.html?id=im','values-main.html','benefit-main.html'];
function escH(t){return String(t==null?'':t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function prettyReview(u,box){
 if(u==='slot.html?id=three_mirrors'){
  const d=p.threeMirrors;if(!d||!d.byState)return false;
  const draw=function(){let titles={};try{if(window.GThreeMirrors)GThreeMirrors.getStates(p).forEach(s=>{titles[s.id]=String(s.title||'').replace(/\{([^|}]*)\|([^}]*)\}/g,(_,m,f)=>p.gender==='f'?f:m)})}catch(e){}
   let h='',i=0;const F=[['Пример','example'],['Привычное правило','rule'],['Что говорит в его пользу','evidence'],['Что не вписывается','exception'],['Более точный взгляд','alternative']];
   Object.keys(d.byState).forEach(id=>{const a=d.byState[id]||{};i++;h+='<div class="hm-it"><div class="hm-n">'+i+'. '+escH(titles[id]||'Зеркало '+i)+'</div>'+F.filter(x=>a[x[1]]).map(x=>'<p><b>'+x[0]+':</b> '+escH(a[x[1]])+'</p>').join('')+'</div>'});
   const sy=d.synthesis||{};if(sy.commonThread||sy.nextChoice)h+='<div class="hm-it"><div class="hm-n">Нить между зеркалами</div>'+(sy.commonThread?'<p><b>Что объединяет:</b> '+escH(sy.commonThread)+'</p>':'')+(sy.nextChoice?'<p><b>Что хочется попробовать иначе:</b> '+escH(sy.nextChoice)+'</p>':'')+'</div>';
   if(d.noData&&!h)h='<p>Для этого задания не хватило данных, поэтому зеркала не строились.</p>';
   box.id='hmBox';box.innerHTML=h.replace(/ё/g,'е');if(window.GHM)GHM.css();};
  if(window.GThreeMirrors)draw();else{const a=document.createElement('script');a.src='background-state-16-data.js?v=m28';a.onload=function(){const b=document.createElement('script');b.src='three-mirrors.js?v=tm2';b.onload=b.onerror=draw;document.body.append(b)};a.onerror=draw;document.body.append(a);}
  return true;
 }
 if(u==='values-main.html'||u==='benefit-main.html'){
  const r=(p.researchLedger&&p.researchLedger.rows||{})[u==='values-main.html'?'valuesMain':'benefitMain'];if(!r)return false;
  const raw=r.raw||{},res=r.result||{};let h='';
  if(u==='values-main.html'){if(res.goalName||raw.goal)h+='<p><b>Цель:</b> '+escH(res.goalName||raw.goal)+'</p>';const inn=(res.innerNames&&res.innerNames.length?res.innerNames:(res.inner||[]).map(x=>x.name));if(inn.length)h+='<p><b>Что проявилось в выборах:</b> '+escH(inn.join(', '))+'</p>';if(res.conflict)h+='<p><b>Противоречие:</b> '+escH(typeof res.conflict==='string'?res.conflict:(res.conflict.text||res.conflict.title||''))+'</p>';}
  else{if(raw.sphereName)h+='<p><b>Сфера:</b> '+escH(raw.sphereName)+'</p>';if(raw.goal)h+='<p><b>Цель:</b> '+escH(raw.goal)+'</p>';if(res.needs&&res.needs.length)h+='<p><b>Значимые потребности:</b> '+escH([].concat(res.needs).join(', '))+'</p>';if(res.answersCount)h+='<p>Ответов в исследовании: '+res.answersCount+'</p>';}
  if(!h)return false;box.id='hmBox';box.innerHTML='<div class="hm-it">'+h.replace(/ё/g,'е')+'</div>';if(window.GHM)GHM.ready(function(){GHM.css()});return true;
 }
 return false;
}
function review(u){
 const step=GFLOW.find(x=>x.u===u);if(!step||GRoute.status(u,p)!=='done'){para(host,'Этот шаг пока закрыт. Сначала заверши актуальное задание.','task-notice');return false;}
 if(GRoute.visualReview(u)){location.replace(GRoute.reviewUrl(u));return true;}
 if(u==='wish.html'){location.replace('wish.html?sky=1');return true;}
 if(u==='reactor.html'){location.replace('reactor.html');return true;}
 host.append(el('h1',title(step)));para(host,'Твои ответы сохранены. Здесь их можно спокойно перечитать, они не изменятся.','task-notice');
 const at=(p.flow||{}).completed?.[u];if(at)para(host,'Пройдено '+date(at),'muted');
 const box=el('section',undefined,'task-review'),saved=p.flow?.results?.[u];
 const pretty=prettyReview(u,box);
 if(!pretty){
 const screenIds={'slot.html?id=source':'SOURCE','slot.html?id=pa_end':'POINT_A_RESULT','slot.html?id=pb_intro':'POINT_B_INTRO','slot.html?id=mirage':'DESERT_OF_MIRAGES','slot.html?id=pc_intro':'POINT_C_INTRO'};
 const screen=screenIds[u]&&GScr(screenIds[u]);if(screen)(screen.paragraphs||[]).forEach(t=>para(box,String(GT(t)).replace(/ё/g,'е')));
 const snap=GRoute.snapshot(u,p);renderData(box,(snap&&Object.keys(snap.data).length?snap:saved||snap).data);
 if(!box.childNodes.length)para(box,'Этот этап пройден. Отдельных ответов в нем не было.');
 }
 host.append(box);
 if(!pretty&&window.GHM)GHM.ready(function(){const it=GHM.done(p).filter(x=>x.u===u);if(!it.length)return;GHM.css();box.id='hmBox';box.innerHTML=it.map(x=>'<div class="hm-it"><div class="hm-n">'+x.name+'</div>'+x.html+'</div>').join('');});
 if(u==='slot.html?id=mirrors'&&p.mirrors?.history?.length){const r=p.mirrors.history[p.mirrors.history.length-1];link(host,'Посмотреть оба зеркала','slot.html?id=mirrors&review='+encodeURIComponent(r.id));}
 const labKey={'values-main.html':['alch_commercial_values_main_route_v1','step','Открыть мою карту ценностей'],'benefit-main.html':['alch_commercial_benefit_main_route_v1','stage','Открыть мою карту выгод']}[u];
 if(labKey){let ls=null;try{ls=JSON.parse(localStorage.getItem(labKey[0])||'null')}catch(e){}if(ls&&ls[labKey[1]]==='result')link(host,labKey[2],u+'?review=1',true);}
 if(u.indexOf('breath.html')===0)link(host,'Подышать еще раз',u+'&preview=1',true);
 if(RETAKE.indexOf(u)>=0){const a=link(host,'Пройти заново',u+(u.includes('?')?'&':'?')+'retake=1');a.className='task-retake';a.onclick=function(e){if(!confirm('Пройти заново? Новые ответы заменят прежние результаты этого задания.'))e.preventDefault();};}
 link(host,'К списку заданий','tasks.html');if(!state.finished)link(host,'Продолжить актуальный шаг',state.url,true);return true;
}
const labels={archResult:'Итог',archMap:'Моя карта',name:'Имя',birth:'Дата рождения',gender:'Обращение',arts:'Артефакты',mapStyle:'Выбранная дорога',hand:'Ответы на мосту',handTop:'Наблюдение',ego:'Фоновое состояние',dq:'Открытия',res:'Ресурсы',body:'Тело',wheel:'Первый взгляд на сферы',wheelTest:'Подробное исследование сфер',spheres:'Сферы',ratings:'Оценки',answers:'Ответы',improvements:'Желаемые изменения',average:'Средняя оценка',change:'Хочется изменить',strength:'Сила желания',urgency:'Когда',values:'Ценности',order:'Твой порядок',focuses:'Направления',mirror_exercise:'Два зеркала',self_image:'Представление о себе',actual_actions:'Действия',main_observation:'Наблюдение',personal_note:'Личная запись',selected_text:'Выбранный ответ',custom_answer:'Свой ответ',example:'Пример',clarification:'Возможные причины',cause_note:'Своя причина',dialog:'Диалог',fractal:'Наблюдения и связи',evidence:'Примеры',situation:'Ситуация',player_comment:'Уточнение',rule:'Правило',threat:'Опасение',benefit:'Что помогает',cost:'Цена',reaction:'Реакция',lever:'Точка влияния',action:'Действие',title:'Название',lab:'Сохраненный итог',guard:'Встреча со Стражем',reactor:'Практика в жизни',day:'Засчитано дней',days:'Задания по дням',notes:'Записи',done:'Практик выполнено',full:'Полных дней',retest:'Повторный замер',beh:'Ответы об изменениях',f:'Прогноз',a:'Действие',r:'Итог',v:'Вывод',s:'Ситуация',b:'Раньше',n:'Теперь',period_start:'Начало периода',period_end:'Конец периода',start:'Начало дела',obstacle:'Препятствия',desire:'Желания',boundary:'Границы',decision:'Решения',promise:'Обещания себе'};
const skip=new Set(['version','id','option_id','question_id','saved_at','started_at','completed_at','updatedAt','cursor','history','comparison','key','score','sources','queue','lead','foundScore','ver','prioritiesChosen','priorities','averages','completed','pair_notes','passportPractices']);
function renderData(parent,data,depth=0){
 if(data===null||data===undefined||data==='')return;
 if(typeof data!=='object'){para(parent,typeof data==='boolean'?(data?'Да':'Нет'):String(data));return;}
 Object.entries(data).forEach(([key,value])=>{
  if(skip.has(key)||value===null||value===undefined||value==='')return;
  if(depth>7)return;
  const section=el('details');section.append(el('summary',labels[key]||(/^\d+$/.test(key)?'Запись '+(Number(key)+1):'Ответ')));
  if(key==='gender')para(section,value==='f'?'Женское':'Мужское');else renderData(section,value,depth+1);
  if(section.childNodes.length>1)parent.append(section);
 });
}
if(q.has('review')&&review(q.get('review')))return;
host.append(el('h1','Задания'));
if(q.has('locked'))para(host,'Этот этап еще закрыт. Он откроется после предыдущих шагов.','task-notice');
const current=GFLOW[state.index],hero=el('section',undefined,'task-hero');
hero.append(el('h2',state.finished?'Путь завершен':'Сейчас: '+title(current)));
para(hero,state.finished?'Пройденные этапы можно посмотреть на Карте пути.':'Здесь ты остановилась в прошлый раз. Нажми, чтобы продолжить путь с этого места.'.replace('остановилась',window.GG?GG('остановился','остановилась'):'остановился'));
if(!state.finished)link(hero,'Продолжить путь',state.url,true);
if(state.url==='reactor.html'&&!state.finished){const td=window.GTrackDay?GTrackDay(p):{day:0};para(hero,td.day?'Трекер: день '+td.day+' из 28.':'28-дневный цикл еще не начат.');}
host.append(hero);
const SKF={'slot.html?id=arch_b':'archB','slot.html?id=arch_v':'archV','slot.html?id=arch_p':'archP','slot.html?id=arch_d':'archD','slot.html?id=km':'kmTest','slot.html?id=fs':'firstSet','slot.html?id=lab_d':'desireLab','slot.html?id=pi':'interact','slot.html?id=rs':'respTest','slot.html?id=ct':'ctTest','slot.html?id=sv':'selfWorth','slot.html?id=vsort':'valuesCore'};
const SK=GFLOW.map(x=>x.u).filter(u=>((p.flow||{}).archSkipped||{})[u]&&SKF[u]&&!(p[SKF[u]]&&p[SKF[u]].v));
if(SK.length){const sk=el('section',undefined,'task-block task-skipped');sk.id='skipped';sk.append(el('h2','Пропущенные тесты'));para(sk,'Эти испытания появились в игре позже, и ты '+(window.GG?GG('прошел','прошла'):'прошел')+' дальше без них. Их можно пройти сейчас: прогресс не сбросится, а результаты добавятся в Карту героя и Дневник.','muted');SK.forEach(u=>{const st=GFLOW.find(x=>x.u===u),card=el('article',undefined,'task-card skipped');card.dataset.step=u;card.append(el('span','○ Пропущено','task-status'),el('h3',title(st)));link(card,'Пройти',u+(u.includes('?')?'&':'?')+'retake=1');sk.append(card)});host.append(sk);}
{const gm=el('section',undefined,'task-block task-games');gm.id='games';gm.append(el('h2','Игровые разборы'));para(gm,'Короткие игры, которые помогают замечать, как устроены твои мысли. Их можно проходить в любой момент и сколько угодно раз.','muted');const c=el('article',undefined,'task-card '+(p.dq?'done':'current'));c.append(el('span',p.dq?'✓ Уже '+(window.GG?GG('играл','играла'):'играл')+', можно еще':'◇ Новая игра','task-status'),el('h3','Факт и интерпретация: свайп хорошего'));para(c,'Отличаешь, что действительно произошло, а что ты об этом думаешь, и учишься принимать хорошее.','muted');link(c,p.dq?'Сыграть еще раз':'Играть','swipe.html',!p.dq);gm.append(c);const c2=el('article',undefined,'task-card current');c2.append(el('span','◇ Открыто всегда','task-status'),el('h3','Расчисти путь'));para(c2,'Игра о том, что мешает двигаться к желанию: убираешь лишнее с дороги и видишь, что остается.','muted');link(c2,'Открыть','clearpath.html',true);gm.append(c2);host.append(gm);}
{const rf=el('section',undefined,'task-block task-reflection');rf.id='reflection';rf.append(el('h2','Личная рефлексия'));para(rf,'Возвращайся сюда, когда захочешь спокойно рассмотреть свои привычные реакции, увидеть, что удерживает тебя на месте, и потренировать новый способ выбора.','muted');const c=el('article',undefined,'task-card current');c.append(el('span','◇ Доступно в любой момент','task-status'),el('h3','Карта препятствий'));para(c,'Собранные по твоим ответам состояния, реакции, повторяющиеся маршруты и возможные точки переключения.','muted');link(c,'Открыть карту','after-sky.html?reflection=1',true);rf.append(c);const c2=el('article',undefined,'task-card');c2.append(el('span','◇ Практика для возвращения к себе','task-status'),el('h3','Самость: знакомство с собой'));para(c2,'Небольшая практика, чтобы замечать привычную реакцию, слышать собственные желания и выбирать следующий шаг.','muted');link(c2,'Открыть практику','samost.html');rf.append(c2);const c3=el('article',undefined,'task-card current');c3.append(el('span',p.backgroundProfile&&p.backgroundProfile.backgroundState?'◇ По твоей карте состояний':'◇ Можно открыть для знакомства','task-status'),el('h3','Работа с фоновым состоянием'));para(c3,'Шесть отдельных разборов: что запускает привычную реакцию, что она пытается защитить и из какой ресурсной позиции можно выбрать следующий шаг.','muted');link(c3,'Открыть проработку','state-reflection.html');rf.append(c3);const c4=el('article',undefined,'task-card current');c4.append(el('span','◇ Конструктор · доступно в любой момент','task-status'),el('h3','Расклей установку'));para(c4,'Выбери сферу и установку. Для каждой фразы подготовлена своя цепочка: на каждом экране один вопрос и два варианта ответа. Логика вопросов помогает проверить основания установки и увидеть более точную формулировку.','muted');link(c4,'Открыть конструктор','belief-lab.html',true);rf.append(c4);const c5=el('article',undefined,'task-card current');c5.append(el('span','◇ Новый исследовательский конструктор','task-status'),el('h3','Моя система ценностей'));para(c5,'Исследуй свои приоритеты в разных сферах жизни, выборы, реальные поступки, желания, страхи потери и привычные стратегии.','muted');link(c5,'Исследовать ценности','values-lab.html',true);rf.append(c5);const c6=el('article',undefined,'task-card current');c6.append(el('span','◇ Новый исследовательский конструктор','task-status'),el('h3','Определить вторичные выгоды'));para(c6,'Выясни, что ты хочешь получить через желаемый результат, что может удерживать от перемен и какие скрытые противоречия влияют на движение к цели.','muted');link(c6,'Определить вторичные выгоды','benefit-lab.html',true);rf.append(c6);host.append(rf);}
/* Полный список шагов живет на Карте пути и в меню; здесь только текущее задание и дополнительные. */
})();
