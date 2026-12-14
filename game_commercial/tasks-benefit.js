/* Read-only list and review: this page never initializes or saves profile data. */
(function(){
'use strict';
const p=GRoute.load(),state=GRoute.state(p),host=document.getElementById('tasks'),q=new URLSearchParams(location.search);
function el(tag,text,cls){const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(cls)e.className=cls;return e;}
function para(parent,text,cls){parent.append(el('p',text,cls));}
function link(parent,text,url,primary=false){const a=el('a',text,primary?'primary':'');a.href=url;parent.append(a);return a;}
function date(t){return new Date(t).toLocaleString('ru-RU',{timeZone:'Europe/Moscow',dateStyle:'short',timeStyle:'short'})+' (МСК)';}
function title(step){return step.t.replace(/ё/g,'е');}
function review(u){
 const step=GFLOW.find(x=>x.u===u);if(!step||GRoute.status(u,p)!=='done'){para(host,'Этот шаг пока закрыт. Сначала заверши актуальное задание.','task-notice');return false;}
 if(GRoute.visualReview(u)){location.replace(GRoute.reviewUrl(u));return true;}
 host.append(el('h1',title(step)));para(host,'Просмотр пройденного этапа. Ответы, даты и продвижение не меняются.','task-notice');
 const at=(p.flow||{}).completed?.[u];if(at)para(host,'Завершено '+date(at),'muted');
 const box=el('section',undefined,'task-review'),saved=p.flow?.results?.[u];
 const screenIds={'slot.html?id=source':'SOURCE','slot.html?id=pa_end':'POINT_A_RESULT','slot.html?id=pb_intro':'POINT_B_INTRO','slot.html?id=mirage':'DESERT_OF_MIRAGES','slot.html?id=pc_intro':'POINT_C_INTRO'};
 const screen=screenIds[u]&&GScr(screenIds[u]);if(screen)(screen.paragraphs||[]).forEach(t=>para(box,String(GT(t)).replace(/ё/g,'е')));
 const snap=saved||GRoute.snapshot(u,p);renderData(box,snap.data);
 if(saved&&saved.logs?.length){const logs=el('details');logs.append(el('summary','Записи на момент прохождения'));saved.logs.forEach(l=>para(logs,l.x||l.r||''));box.append(logs);}
 if(!box.childNodes.length)para(box,'Отдельные ответы для этой сцены не сохранялись. Отметка о прохождении сохранена; заново запускать сцену для просмотра не нужно.');
 if(!saved&&Object.keys(snap.data).length)para(box,'Показаны доступные сохраненные данные. В старой версии отдельный снимок этого этапа мог не сохраняться.','muted');
 host.append(box);
 if(window.GHM)GHM.ready(function(){const it=GHM.done(p).filter(x=>x.u===u);if(!it.length)return;GHM.css();box.id='hmBox';box.innerHTML=it.map(x=>'<div class="hm-it"><div class="hm-n">'+x.name+'</div>'+x.html+'</div>').join('');});
 if(u==='slot.html?id=mirrors'&&p.mirrors?.history?.length){const r=p.mirrors.history[p.mirrors.history.length-1];link(host,'Посмотреть оба зеркала','slot.html?id=mirrors&review='+encodeURIComponent(r.id));}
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
{const rf=el('section',undefined,'task-block task-reflection');rf.id='reflection';rf.append(el('h2','БИБЛИОТЕКА СОВРЕМЕННОГО АЛХИМИКА'));para(rf,'Возвращайся сюда, когда захочешь спокойно рассмотреть свои привычные реакции, увидеть, что удерживает тебя на месте, и потренировать новый способ выбора.','muted');const c2=el('article',undefined,'task-card');c2.append(el('span','◇ Практика для возвращения к себе','task-status'),el('h3','Самость: знакомство с собой'));para(c2,'Небольшая практика, чтобы замечать привычную реакцию, слышать собственные желания и выбирать следующий шаг.','muted');link(c2,'Открыть практику','samost.html');c2.querySelector('a').setAttribute('data-samost-modal','1');rf.append(c2);const c3=el('article',undefined,'task-card current');c3.append(el('span',p.backgroundProfile&&p.backgroundProfile.backgroundState?'◇ По твоей карте состояний':'◇ Можно открыть для знакомства','task-status'),el('h3','Ведущее фоновое состояние'));para(c3,'Здесь твои шесть основных состояний из теста, промежуточные проявления, ресурсные направления, бегунки движения и история действий. Результаты и отметки совпадают с проработкой в трекере.','muted');link(c3,'Открыть карту действий','#background-practice');rf.append(c3);const c4=el('article',undefined,'task-card current');c4.append(el('span','◇ Конструктор · доступно в любой момент','task-status'),el('h3','Расклей установку'));para(c4,'Выбери сферу и установку. Для каждой фразы подготовлена своя цепочка: на каждом экране один вопрос и два варианта ответа. Логика вопросов помогает проверить основания установки и увидеть более точную формулировку.','muted');link(c4,'Открыть конструктор','belief-lab.html',true);rf.append(c4);const c5=el('article',undefined,'task-card current');c5.append(el('span','◇ Новый исследовательский конструктор','task-status'),el('h3','Моя система ценностей'));para(c5,'Исследуй свои приоритеты в разных сферах жизни, выборы, реальные поступки, желания, страхи потери и привычные стратегии.','muted');link(c5,'Исследовать ценности','values-lab.html',true);rf.append(c5);const c6=el('article',undefined,'task-card current');c6.append(el('span','◇ Новый исследовательский конструктор','task-status'),el('h3','Определить вторичные выгоды'));para(c6,'Выясни, что ты хочешь получить через желаемый результат, что может удерживать от перемен и какие скрытые противоречия влияют на движение к цели.','muted');link(c6,'Определить вторичные выгоды','benefit-lab.html',true);rf.append(c6);host.append(rf);}
/* Полный список шагов живет на Карте пути и в меню; здесь только текущее задание и дополнительные. */

// «Самость» открывается поверх текущей страницы и закрывается без потери позиции.
document.addEventListener('click',function(e){
 var a=e.target.closest('a[data-samost-modal]');
 if(!a)return;
 e.preventDefault();
 if(document.getElementById('samostModalLayer'))return;
 var layer=document.createElement('div');layer.id='samostModalLayer';
 layer.style.cssText='position:fixed;inset:0;z-index:99999;box-sizing:border-box;width:100%;background:rgba(24,20,15,.58);backdrop-filter:blur(5px);-webkit-backdrop-filter:blur(5px);display:flex;align-items:center;justify-content:center;padding:18px';
 var frame=document.createElement('iframe');frame.title='Самость: знакомство с собой';var returnX=window.scrollX,returnY=window.scrollY;
 frame.src='samost.html?modal=1&v=20261214-2';frame.style.cssText='display:block;box-sizing:border-box;flex:0 0 auto;width:min(1080px,calc(100vw - 36px));min-width:0;max-width:100%;height:min(92dvh,900px);max-height:100dvh;border:0;border-radius:22px;background:#eee6d9;box-shadow:0 18px 70px #0005';
 layer.dataset.returnX=String(returnX);layer.dataset.returnY=String(returnY);
 layer.appendChild(frame);document.body.appendChild(layer);
 layer.addEventListener('click',function(ev){if(ev.target===layer)closeSamostLayer();});
});
function closeSamostLayer(){
 var layer=document.getElementById('samostModalLayer');if(!layer)return;
 var x=Number(layer.dataset.returnX)||0,y=Number(layer.dataset.returnY)||0;
 layer.remove();requestAnimationFrame(function(){window.scrollTo(x,y);});
}
window.addEventListener('message',function(e){
 if(e.origin!==location.origin||!e.data||e.data.type!=='alch-samost-close')return;
 closeSamostLayer();
});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeSamostLayer();});
})();
