(function(){
'use strict';
var KEY='alch_v5_profile',app=document.getElementById('planApp');
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function save(P){try{if(window.GPro&&GPro.save)GPro.save(P);else localStorage.setItem(KEY,JSON.stringify(P));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}
function arr(x){return Array.isArray(x)?x:[]}
var P=read(),W=P.wishMod||(P.wishMod={}),F=W.fulfillment||(W.fulfillment={}),PRE=P.tracker&&P.tracker.preparation||{};
var BARRIERS=[
 {id:'skills',title:'Знания или навыки',example:'Нужно освоить конкретное умение или получить опыт.'},
 {id:'resources',title:'Деньги или другие ресурсы',example:'Нужно определить сумму, инструменты или пространство.'},
 {id:'time',title:'Время и силы',example:'Нужно найти подходящий ритм и реальное место в расписании.'},
 {id:'people',title:'Люди и поддержка',example:'Нужны контакт, договоренность, помощь или обратная связь.'},
 {id:'sequence',title:'Понятная последовательность',example:'Пока неясно, с чего начать и какие шаги идут дальше.'},
 {id:'external',title:'Внешние обстоятельства',example:'Есть условия, которые важно изменить или учесть.'},
 {id:'method',title:'Делаю, но пока не получается',example:'Нужно проверить способ, последовательность или получить обратную связь.'},
 {id:'inner',title:'Внутреннее напряжение',example:'Сомнения, привычная реакция или возможное противоречие.'},
 {id:'unknown',title:'Пока не понимаю',example:'Сначала нужно исследовать ситуацию и собрать факты.'}
];
var WEEK_DEFAULTS=[
 {title:'Прояснить',what:'Уточнить, какой первый проверяемый результат покажет движение к желанию.',form:'Короткое исследование и один конкретный шаг.'},
 {title:'Подготовить опору',what:'Подготовить одну недостающую опору: навык, ресурс, контакт или условия.',form:'Один учебный блок, расчет, разговор или подготовка.'},
 {title:'Проверить в реальности',what:'Сделать шаг в реальности и получить фактический отклик.',form:'Небольшая проба, действие или договоренность.'},
 {title:'Подвести итог',what:'Оценить, что сработало, что изменить и какой следующий шаг выбрать.',form:'Короткий разбор и решение о продолжении.'}
];
var NATURE={initiator:'Через прямое действие',observer:'Через понимание и прояснение',creator:'Через пробу и создание',architect:'Через последовательность',researcher:'Через исследование'};
var POCHERK={act:'Прямой шаг',obs:'Сначала разобраться',cre:'Свой способ',sup:'Опора на других'};
function getDirections(){
 var all=arr(W.wishes),ids=arr(W.confirmed&&W.confirmed.length?W.confirmed:W.pick);
 var list=ids.map(function(id){return all.filter(function(x){return x&&x.id===id})[0]}).filter(Boolean);
 if(!list.length)list=arr(P.tracker&&P.tracker.directions).map(function(d){if(typeof d==='string')return {id:d,text:d};return d});
 return list.slice(0,3).map(function(w){var x=Object.assign({},w);x.id=String(w.id||w.text||w.name);x.text=String(w.text||w.raw||w.name||'');x.cid=w.cid||w.sphere||null;x.horizon=w.horizon||null;return x});
}
function quantum(){var b=W.big||(P.tracker&&P.tracker.declared)||{};return b.text||b.raw||''}
function context(){
 var rows=obj(P.researchLedger&&P.researchLedger.rows),vr=obj(rows.valuesMain),br=obj(rows.benefitMain);
 var values=arr(obj(vr.result).inner).map(function(x){return x.name||x.value||''}).filter(Boolean).slice(0,3);
 var needs=arr(obj(br.result).needs).filter(Boolean).slice(0,3);
 var bg=obj(P.backgroundProfile&&P.backgroundProfile.backgroundState),fam=arr(bg.families),groups=obj(bg.groups);
 function leaders(group){return arr(obj(groups[group]).leaders).slice(0,3).map(function(id){var f=fam.filter(function(x){return x.id===id})[0];return f&&f.title||id})}
 var protective=leaders('protective'),resource=leaders('resource');
 var pk=obj(P.pocherk),nature=obj(P.nature),dialog=obj(P.dialog);
 var behavior=pk.mixed&&Array.isArray(pk.leads)&&pk.leads.length?pk.leads.map(function(k){return POCHERK[k]||''}).filter(Boolean).join(' · '):POCHERK[pk.lead]||'Пока не определен';
 var natureText=NATURE[nature.primary]||'';
 var ego=Number(dialog.ego),self=Number(dialog.self);if(!isFinite(ego))ego=arr(dialog.answers).filter(function(x){return x.state==='ego'}).length;if(!isFinite(self))self=arr(dialog.answers).filter(function(x){return x.state==='self'}).length;
 var dialogText=arr(dialog.answers).length?(ego>self?'Чаще включался Защитник':self>ego?'Чаще звучала Самость':'Защитник и Самость проявлялись одинаково')+' · '+ego+' / '+self:'';
 var vGoal=obj(vr.raw).goal||obj(vr.result).goalName||'';
 var bGoal=obj(br.raw).goal||'';
 var findings=arr(obj(P.researchLedger&&P.researchLedger.analysis).findings),vb=findings.filter(function(x){return x.id==='values-benefit'})[0];
 var tensions=arr(P.im&&P.im.tensions).map(function(x){return [x.title,x.detail||x.text].filter(Boolean).join(': ')}).filter(Boolean).slice(0,3);
 var reactions=arr(P.im&&P.im.fragments).filter(function(x){return x.domain==='Реакции'}).map(function(x){return x.title}).filter(Boolean).slice(0,3);
 var links=arr(P.im&&P.im.links).map(function(x){return [x.title,x.detail].filter(Boolean).join(': ')}).filter(Boolean).slice(0,2);
 return {behavior:behavior,nature:natureText,dialog:dialogText,reactions:reactions,links:links,background:protective,resource:resource,values:values,needs:needs,valuesGoal:vGoal,benefitGoal:bGoal,valuesBenefitText:vb&&vb.text||'',tensions:tensions,valuesStatus:vr.status||'no_data',benefitStatus:br.status||'no_data'};
}
function contextCard(title,main,sub){
 return '<div class="fp-context"><small>'+esc(title)+'</small><b>'+esc(main||'Пока нет подтвержденных данных')+'</b>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>';
}
function renderContext(){
 var c=context();
 var behavior=c.behavior+(c.nature?' · '+c.nature:'');
 var html='<section class="fp-context-wrap"><div class="fp-section-head"><small>УЖЕ СОБРАНО В ИГРЕ</small><h2>Что важно учесть</h2><p>Это не новые тесты. Мы используем твои ответы и не делаем выводов там, где данных недостаточно.</p></div>';
 html+='<div class="fp-context-grid">';
 html+=contextCard('Способ действия и реакция',behavior,c.reactions.length?'В Зазеркалье: '+c.reactions.join(' · '):'Подсказка о том, как тебе может быть удобнее начинать.');
 html+=contextCard('Кто чаще выбирает',c.dialog,'Результат диалога Защитника и Самости.');
 html+=contextCard('Ведущий фон',c.background.join(' · '),c.resource.length?'Ресурсные позиции: '+c.resource.join(' · '):'');
 html+=contextCard('Приоритетные ценности',c.values.join(' · '),'То, что важно не потерять по дороге.');
 html+=contextCard('Выявленные потребности',c.needs.join(' · '),'Вторичные выгоды рассматриваем как то, что может быть важно сохранить, а не как саботаж.');
 html+='</div>';
 if(c.valuesGoal||c.benefitGoal||c.valuesBenefitText){
  html+='<p class="fp-context-note">Цель в исследовании ценностей: <b>'+esc(c.valuesGoal||'не указана')+'</b>. Цель в исследовании вторичных выгод: <b>'+esc(c.benefitGoal||'не указана')+'</b>. '+esc(c.valuesBenefitText||'Если формулировки отличаются от выбранной звезды, учитывай эти результаты как общий контекст, а не как доказательство препятствия именно для нее.')+'</p>';
 }
 if(c.tensions.length)html+='<div class="fp-context-note"><b>Уже отмеченные напряжения</b><ul>'+c.tensions.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul></div>';
 html+='</section>';return html;
}
function savedWish(id){return obj(obj(PRE.wishes)[id])}
function priorCheck(id){return arr(W.check).filter(function(x){return x&&x.id===id})[0]||{}}
var WHY_LABELS={skill:'не хватает навыка или знаний',money:'не хватает денег',time:'не хватает времени и сил',env:'окружение не поддерживает',circ:'внешние обстоятельства',duty:'обязательства',fear:'страшно начать',fail:'действия пока не дают результата',start:'первый шаг еще не начат'};
var STEPS_LABELS={'0':'пока только думаю и мечтаю','1':'собираю информацию','2':'уже пробовал небольшие шаги','3':'действую регулярно'};
var GIVE_LABELS={time:'время и силы каждый день',money:'деньги',comfort:'привычный комфорт',all:'время, деньги и комфорт при необходимости',none:'пока не готов вкладываться'};
function priorBarriers(id){var c=priorCheck(id),m={skill:'skills',money:'resources',time:'time',env:'people',circ:'external',duty:'external',fear:'inner',fail:'method',start:'sequence'};return m[c.why]?[m[c.why]]:[]}
function priorDetails(id){var c=priorCheck(id),p=[];if(c.steps!=null)p.push('Уже пробовал: '+(STEPS_LABELS[String(c.steps)]||'шаги уточняются'));if(c.give)p.push('Готов вкладываться: '+(GIVE_LABELS[c.give]||c.give));return p.join(' · ')}
function barrierOptions(id){
 var s=savedWish(id),picked=arr(s.barriers);if(!picked.length)picked=priorBarriers(id);
 return BARRIERS.map(function(b){return '<label class="fp-check"><input type="checkbox" data-barrier="'+esc(id)+'" value="'+b.id+'"'+(picked.indexOf(b.id)>=0?' checked':'')+'><span><b>'+esc(b.title)+'</b><small>'+esc(b.example)+'</small></span></label>'}).join('');
}
function weekCard(id,w,i){
 var s=savedWish(id),old=arr(s.weeks)[i]||{},d=WEEK_DEFAULTS[i];
 var what=old.what||d.what,when=old.when||'',where=old.where||'',form=old.form||d.form,proof=old.proof||'';
 return '<details class="fp-week" '+(i===0?'open':'')+'><summary><span>Неделя '+(i+1)+'</span><b>'+esc(d.title)+'</b><i>+</i></summary><div class="fp-week-body">'+
 '<label>Что сделаешь<input data-week="'+i+'" data-id="'+esc(id)+'" data-field="what" maxlength="300" value="'+esc(what)+'"></label>'+
 '<div class="fp-fields"><label>В какое время<input data-week="'+i+'" data-id="'+esc(id)+'" data-field="when" maxlength="100" placeholder="18:00 или после завтрака" value="'+esc(when)+'"></label><label>Где<input data-week="'+i+'" data-id="'+esc(id)+'" data-field="where" maxlength="100" placeholder="Место или среда" value="'+esc(where)+'"></label></div>'+
 '<label>В какой форме<input data-week="'+i+'" data-id="'+esc(id)+'" data-field="form" maxlength="180" value="'+esc(form)+'"></label>'+
 '<label>Как поймешь, что шаг сделан?<input data-week="'+i+'" data-id="'+esc(id)+'" data-field="proof" maxlength="180" placeholder="Видимый результат или факт" value="'+esc(proof)+'"></label>'+
 '<p class="fp-example">Это пример маршрута. Измени его под свою реальную ситуацию.</p></div></details>';
}
function wishHint(w){
 var c=context(),prior=priorCheck(w.id),parts=[];
 if(c.tensions.length)parts.push(c.tensions[0]);
 else if(c.links.length)parts.push(c.links[0]);
 if(c.values.length&&c.needs.length)parts.push('Проверь, как приблизиться к желаемому, сохранив важную для тебя ценность «'+c.values[0]+'» и потребность «'+c.needs[0]+'».');
 if(prior.why==='fear')parts.push('Если появится страх, уменьши шаг до безопасной пробы.');
 if(prior.why==='fail')parts.push('Если прежние попытки не дали результата, проверь способ и запроси обратную связь.');
 if(prior.why==='start')parts.push('Начни с одного действия, которое можно выполнить за 10–20 минут.');
 if(!parts.length)parts.push('Сверь желание с тем, что для тебя важно, и с тем, что ты хочешь сохранить.');
 return '<div class="fp-wish-hint"><small>КОРОТКАЯ ПОДСКАЗКА</small><p>'+parts.slice(0,2).map(esc).join(' ')+'</p><span>Это ориентир для проверки, а не готовый вывод.</span></div>';
}
function wishCard(w,i){
 var id=w.id,s=savedWish(id),outcome=s.outcome||'За 28 дней получить первый проверяемый результат по этому желанию.',freq=s.frequency||'three';
 return '<article class="fp-wish-card" data-wish-card="'+esc(id)+'"><div class="fp-wish-top"><small>НАПРАВЛЕНИЕ '+(i+1)+'</small><span>✦</span></div>'+
 '<label class="fp-wish-label">Твое желание<input data-wish-text="'+esc(id)+'" maxlength="300" value="'+esc(w.text)+'"></label>'+wishHint(w)+
 '<label class="fp-wish-label">Какой результат будет реалистично приблизить за 28 дней?<textarea data-outcome="'+esc(id)+'" rows="2" maxlength="350">'+esc(outcome)+'</textarea></label>'+
 '<div class="fp-barriers"><b>Что из этого по-прежнему актуально?</b><p>'+esc(priorCheck(id).why?'В Небе ты уже отметил: '+(WHY_LABELS[priorCheck(id).why]||priorCheck(id).why)+'. Проверь, актуально ли это сейчас.':'Выбери, что сейчас больше всего отделяет тебя от желания.')+'</p>'+(priorDetails(id)?'<p class="fp-example">'+esc(priorDetails(id))+'</p>':'')+barrierOptions(id)+'<p class="fp-example">Если отмечаешь внутреннее напряжение, сверяй его с тем, что для тебя важно, что ты хочешь сохранить и какое фоновое состояние чаще включается. Это повод проверить связь, а не готовый вывод.</p></div>'+'<label class="fp-wish-label">Чего конкретно не хватает?<textarea data-gap="'+esc(id)+'" rows="2" maxlength="350" placeholder="Например: навык, сумма, время, нужный контакт или первый понятный шаг">'+esc(s.gap||'')+'</textarea></label>'+
 '<label class="fp-wish-label">Как часто ты готов уделять этому время?<select data-frequency="'+esc(id)+'"><option value="daily"'+(freq==='daily'?' selected':'')+'>Каждый день</option><option value="three"'+(freq==='three'?' selected':'')+' >Три раза в неделю · пн, ср, пт</option><option value="weekly"'+(freq==='weekly'?' selected':'')+' >Один раз в неделю · ср</option></select></label>'+
 '<div class="fp-weeks-head"><b>План на четыре недели</b><small>По принципу «12 недель за год»: результат → недельные действия → проверка.</small></div>'+
 WEEK_DEFAULTS.map(function(x,j){return weekCard(id,w,j)}).join('')+'</article>';
}
function renderConfirm(){
 P=read();W=P.wishMod||{};PRE=obj(P.tracker&&P.tracker.preparation);
 var dirs=getDirections(),q=quantum();
 if(!dirs.length){app.innerHTML='<div class="fh-scene active"><div class="fh-orbit"><span>✦</span><i></i><b></b></div><p class="eyebrow">ТВОЯ ЗВЕЗДА УЖЕ ЗАЖЖЕНА</p><h1>Настройка пути</h1><p class="intro">Сначала выбери хотя бы одно направление в Небе желаний.</p><a class="fh-primary" href="wish.html">Вернуться к желаниям →</a></div>';return}
 var html='<section class="fh-scene active"><div class="fh-orbit"><span>✦</span><i></i><b></b></div><p class="eyebrow">ЖЕЛАНИЯ ПРИНЯТЫ</p><h1>Настройка пути</h1><p class="intro">Проверь, с какими желаниями ты готов работать. Их можно уточнить прямо здесь или вернуться в Небо и заменить.</p>';
 if(q)html+='<div class="wish-card"><small>КВАНТОВОЕ ЖЕЛАНИЕ</small><p>'+esc(q)+'</p></div>';
 html+='<div class="fp-confirm-list">'+dirs.map(function(w,i){return '<label class="fp-confirm-wish"><small>ЗВЕЗДА '+(i+1)+'</small><input data-wish-text="'+esc(w.id)+'" maxlength="300" value="'+esc(w.text)+'"></label>'}).join('')+'</div>';
 html+='<div class="fp-actions"><button class="fh-primary" id="confirmWishes">Да, я выбираю эти желания <span>✦</span></button><a class="fh-quiet" href="wish.html">Вернуться в Небо желаний и изменить выбор</a></div></section>';
 app.innerHTML=html;
 document.getElementById('confirmWishes').onclick=function(){
  var edits={};app.querySelectorAll('[data-wish-text]').forEach(function(x){edits[x.dataset.wishText]=x.value.trim()});
  var all=arr(W.wishes);dirs.forEach(function(d){var t=edits[d.id];if(!t)return;var original=all.filter(function(x){return x.id===d.id})[0];if(original){original.text=t;original.raw=original.raw||t}d.text=t});
  P.tracker=P.tracker||{};P.tracker.directions=dirs;W.confirmed=dirs.map(function(x){return x.id});W.confirmedAt=W.confirmedAt||Date.now();save(P);renderPlan();
 };
}
function renderPlan(){
 P=read();W=P.wishMod||{};PRE=obj(P.tracker&&P.tracker.preparation);
 var dirs=getDirections(),html='<section class="fh-scene active"><p class="eyebrow">ВНУТРЕННЯЯ И ВНЕШНЯЯ СТОРОНА ПУТИ</p><h1>Что поможет приблизиться?</h1><p class="intro">Сначала увидим, что уже поддерживает тебя, чего не хватает в реальности и какие действия можно распределить на четыре недели.</p>';
 html+=renderContext();
 html+='<div class="fp-section-head"><small>ТВОИ НАПРАВЛЕНИЯ</small><h2>Собери маршрут</h2><p>Подсказки ниже — отправная точка, а не предписание. Ты можешь изменить каждый шаг.</p></div>';
 html+=dirs.map(wishCard).join('');
 html+='<div class="fp-attention-intro"><small>100 ЕДИНИЦ ВНИМАНИЯ</small><b>Замечай, куда уходит твое внимание.</b><p>В трекере можно будет отмечать условные 100 единиц: на действия, сомнения, внешние требования, привычный фон и восстановление. Это наблюдение, не норматив и не оценка.</p></div>';
 html+='<div class="fp-actions"><button class="fh-primary" id="savePlan">Сохранить маршрут и перейти к 28 дням <span>→</span></button><button class="fh-quiet" id="backConfirm">Вернуться к выбору желаний</button></div></section>';
 app.innerHTML=html;
 document.getElementById('backConfirm').onclick=renderConfirm;
 document.getElementById('savePlan').onclick=savePlan;
}
function savePlan(){
 P=read();W=P.wishMod||{};P.tracker=P.tracker||{};P.mt=P.mt||{};
 var dirs=getDirections(),prepared={},goalPlans={},items=[];
 dirs.forEach(function(w){
  var id=w.id,card=[].slice.call(app.querySelectorAll('[data-wish-card]')).filter(function(el){return el.getAttribute('data-wish-card')===id})[0];
  if(!card)return;
  var title=(card.querySelector('[data-wish-text]')||{}).value||w.text;
  title=title.trim()||w.text;
  var original=arr(W.wishes).filter(function(x){return x.id===id})[0];
  if(original){original.text=title;original.raw=original.raw||title}
  w.text=title;
  var barriers=[].slice.call(card.querySelectorAll('[data-barrier]:checked')).map(function(x){return x.value});
  var outcome=(card.querySelector('[data-outcome]')||{}).value||'';
  var gap=(card.querySelector('[data-gap]')||{}).value||'';
  var frequency=(card.querySelector('[data-frequency]')||{}).value||'three';
  var weeks=[];
  for(var i=0;i<4;i++){
   var row={week:i+1};
   ['what','when','where','form','proof'].forEach(function(field){
    var el=card.querySelector('[data-week="'+i+'"][data-field="'+field+'"]');row[field]=el?el.value.trim():'';
   });
   row.title=WEEK_DEFAULTS[i].title;weeks.push(row);
  }
  var prior=priorCheck(id);prepared[id]={id:id,text:title,cid:w.cid||null,barriers:barriers,prior:{steps:prior.steps,why:prior.why,give:prior.give,star:prior.star},gap:gap,outcome:outcome,frequency:frequency,weeks:weeks,context:{behavior:context().behavior,dialog:context().dialog,reactions:context().reactions,links:context().links,background:context().background,values:context().values,needs:context().needs,tensions:context().tensions},updatedAt:Date.now()};
  goalPlans[id]=prepared[id];
  var days=frequency==='daily'?[0,1,2,3,4,5,6]:frequency==='weekly'?[2]:[0,2,4];
  items.push({id:'w'+id,goalId:id,kind:'w',title:title,step:weeks[0].what,days:days,hour:-1});
 });
 if(!items.length){alert('Не удалось собрать направления. Вернись к Небу желаний и проверь выбор.');return}
 P.tracker.directions=dirs;
 P.tracker.preparation={version:1,confirmedAt:Date.now(),quantum:quantum(),wishes:prepared,method:'12-week-year-adapted-to-28-days',cycleDays:28,updatedAt:Date.now()};
 if(window.GGoalPath){
  var T=P.tracker,style=GGoalPath.styleFor(P);
  GGoalPath.ensureState(T);GGoalPath.registerGoals(T,dirs);
  dirs.forEach(function(d){
   var q=prepared[d.id];if(!q)return;
   var level=q.barriers.indexOf('unknown')>=0||!q.barriers.length?'foundation':q.barriers.indexOf('sequence')>=0?'time':q.barriers.some(function(x){return ['skills','resources','time','people','external','method','inner'].indexOf(x)>=0})?'gaps':'ready';
   var assessment={level:level,missing:q.barriers,note:q.gap};
   var answers={outcome:q.outcome,milestone:q.outcome,firstAction:q.weeks[0].what,minimumAction:q.weeks[0].form,obstacle:q.barriers.join(', ')+(q.gap?': '+q.gap:''),weekActions:q.weeks.map(function(x){return x.what}),weekMinimums:q.weeks.map(function(x){return x.form}),weekProofs:q.weeks.map(function(x){return x.proof})};
   var plan=GGoalPath.scaffold({id:d.id,text:q.text,cid:q.cid},assessment,style,answers);
   plan.weeks=plan.weeks.map(function(x,i){var w=q.weeks[i]||{};return Object.assign({},x,{action:w.what||x.action,minimum:w.form||x.minimum,proof:w.proof||x.proof,when:w.when||'',where:w.where||'',form:w.form||''})});
   GGoalPath.attachPlan(T,d.id,plan);
  });
 }
 P.mt.goalPlan=goalPlans;
 if(!P.mt.start||!arr(P.mt.items).length)P.mt.items=items;
 P.wishMod=P.wishMod||{};P.wishMod.fulfillment=P.wishMod.fulfillment||{};P.wishMod.fulfillment.stage='prepared';P.wishMod.fulfillment.preparedAt=Date.now();
 if(!save(P)){alert('Не удалось сохранить маршрут. Попробуй еще раз.');return}
 renderDone(prepared);
}
function renderDone(prepared){
 var rows=Object.keys(prepared).map(function(id){var p=prepared[id];return '<div class="fp-done-row"><b>'+esc(p.text)+'</b><span>'+esc(p.outcome||'Результат цикла уточняется')+'</span></div>'}).join('');
 app.innerHTML='<section class="fh-scene active"><div class="fh-orbit large"><span>✧</span><i></i><b></b></div><p class="eyebrow">МАРШРУТ СОХРАНЕН</p><h1>Путь обретает форму</h1><p class="intro">У тебя есть направления, реальные препятствия для исследования и четыре недельных этапа. В трекере ты сможешь отмечать действия и корректировать маршрут по факту.</p><div class="fp-done-list">'+rows+'</div><div class="fp-attention-intro"><b>Не требуется идеальное выполнение.</b><p>Ориентир около 85% помогает проверить реалистичность плана. Это не обязательная норма: важнее увидеть, что работает и что стоит изменить.</p></div><button class="fh-primary" id="toReactor">Перейти к 28 дням <span>→</span></button><button class="fh-quiet" id="editPlan">Изменить маршрут</button><a class="fh-quiet" href="wish.html">Вернуться к желаниям</a></section>';
 document.getElementById('editPlan').onclick=renderPlan;
 document.getElementById('toReactor').onclick=function(){
  P=read();
  try{
   if(window.GRoute){
    if(GRoute.status('wish.html',P)==='current')GRoute.complete('wish.html',P);
    if(GRoute.status('wish-fulfillment.html',P)==='current')GRoute.complete('wish-fulfillment.html',P);
    location.href=GRoute.resume()||'reactor.html';
   }else location.href='reactor.html';
  }catch(e){location.href='reactor.html'}
 };
}
if(F.stage==='prepared'&&PRE.wishes)renderDone(PRE.wishes);
else renderConfirm();
})();