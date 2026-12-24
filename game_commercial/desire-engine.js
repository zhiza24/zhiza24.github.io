(function(){
'use strict';
var KEY='alch_commercial_profile',DATA_KEY='desireEngine';
function load(){try{var p=window.GProfile&&GProfile.load?GProfile.load():JSON.parse(localStorage.getItem(KEY)||'{}');p=p||{};if(!p[DATA_KEY])p[DATA_KEY]={version:4,wish:'',why:[],whyStarted:false,activities:[],peaks:[],attractions:[]};var d=p[DATA_KEY];d.activities=Array.isArray(d.activities)?d.activities:[];d.peaks=Array.isArray(d.peaks)?d.peaks:[];d.why=Array.isArray(d.why)?d.why:[];d.attractions=Array.isArray(d.attractions)?d.attractions:[];if(!d.engineState&&d.why[4])d.engineState=d.why[4];if(d.why.length>4)d.why=d.why.slice(0,4);d.version=4;return {p:p,d:d}}catch(e){return {p:{},d:{version:4,wish:'',why:[],whyStarted:false,activities:[],peaks:[],attractions:[]}}}}
var state=load(),p=state.p,d=state.d;
function save(){try{if(window.GProfile&&GProfile.save)GProfile.save(p);else localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){alert('Не удалось сохранить запись. Проверь свободное место в памяти браузера.');return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(id){return document.getElementById(id)}
function plural(n,a,b,c){var x=n%10,y=n%100;if(y>=11&&y<=14)return c;if(x===1)return a;if(x>=2&&x<=4)return b;return c}
function renderNextNote(){var n=$('engineNextNote');if(!n)return;if(d.engineState){n.hidden=false;n.textContent='Твое желание: «'+(d.wish||'')+'». Главное состояние, которое ты выбрал(а): '+d.engineState+'. Теперь понаблюдай, какие реальные действия приближают тебя к этому состоянию, а какие отдаляют.'}else n.hidden=true}
var stageNames=['Желание и смысл','Энергия','Пиковый опыт','Что меня притягивает','Карта желания'];
if(typeof d.engineStage!=='number'||d.engineStage<0||d.engineStage>4)d.engineStage=0;
function updateProgress(){var n=$('deProgress');if(n)n.textContent='Этап '+(Math.min(d.engineStage+1,5))+' из 5 · '+stageNames[Math.min(d.engineStage,4)]}
function activate(tab){
 var idx=['goal','energy','peaks','attraction','result'].indexOf(tab);if(idx<0)return;
 if(idx>d.engineStage){alert('Сначала заверши предыдущий этап исследования.');return}
 document.querySelectorAll('.de-panel').forEach(function(s){s.hidden=s.id!=='panel-'+tab});
 if(tab==='energy')renderNextNote();if(tab==='result')renderResult();updateProgress();
}
function advanceTo(tab,stage){d.engineStage=Math.max(d.engineStage,stage);if(!save())return;activate(tab);var panel=$('panel-'+tab);if(panel)panel.scrollIntoView({behavior:'smooth',block:'start'})}
document.querySelectorAll('.de-tabs button').forEach(function(b){b.addEventListener('click',function(){activate(b.dataset.tab)} )});
$('deWish').value=d.wish||'';
$('deWish').addEventListener('change',function(){d.wish=this.value.trim();save()});
$('deWish').addEventListener('blur',function(){d.wish=this.value.trim();save()});
function whyRender(){
var host=$('whyFlow');host.replaceChildren();
if(!d.whyStarted){$('whySummary').textContent=d.why.length?'Сохранено ответов: '+d.why.length+'. Продолжи исследование, когда захочешь.':'';return}
var prompts=['Зачем тебе это желание? Что оно должно изменить?','Если это произойдет, что станет возможным или станет иначе?','Почему это важно для тебя? Что ты получишь на более глубоком уровне?','Как это изменит твою обычную жизнь? Что станет иначе в повседневных ситуациях?'];
var whyOptions=[
 ['Собственное пространство','Независимость от чужих решений','Больше возможностей','Признание результата','Близость и поддержка','Любимое дело','Новизна и впечатления','Уверенность в будущем'],
 ['Свобода','Безопасность','Покой','Значимость','Близость','Творчество','Рост','Самостоятельность','Признание','Радость'],
 ['Самостоятельность','Устойчивость','Возможность выбирать','Ощущение собственной ценности','Связь с близкими','Самовыражение','Развитие','Внутренняя опора','Влияние','Удовлетворение'],
 ['Больше спокойствия','Больше уверенности','Больше свободы','Больше близости','Больше интереса к жизни','Больше возможностей создавать','Больше признания','Больше самостоятельности']
];
prompts.forEach(function(q,i){
 var box=document.createElement('div');box.className='de-why-step';
 var label=document.createElement('b');label.textContent=(i+1)+'. '+q;box.append(label);
 var grid=document.createElement('div');grid.className='de-choice-grid';
 whyOptions[i].forEach(function(v){var b=document.createElement('button');b.type='button';b.textContent=v;b.classList.toggle('selected',d.why[i]===v);b.addEventListener('click',function(){d.why[i]=d.why[i]===v?'':v;grid.querySelectorAll('button').forEach(function(x){x.classList.toggle('selected',x.textContent===d.why[i])});save();whySummary()});grid.append(b)});
 box.append(grid);host.append(box)
});
var stateBox=document.createElement('div');stateBox.className='de-core-state';var stateTitle=document.createElement('b');stateTitle.textContent='Итог: выбери одно главное состояние, ради которого тебе нужна эта перемена.';stateBox.append(stateTitle);var stateGrid=document.createElement('div');stateGrid.className='de-choice-grid';['Свобода','Покой','Значимость','Близость','Рост','Творчество','Безопасность','Радость','Самостоятельность','Признание'].forEach(function(v){var b=document.createElement('button');b.type='button';b.textContent=v;b.classList.toggle('selected',d.engineState===v);b.addEventListener('click',function(){d.engineState=d.engineState===v?'':v;stateGrid.querySelectorAll('button').forEach(function(x){x.classList.toggle('selected',x.textContent===d.engineState)});save();});stateGrid.append(b)});stateBox.append(stateGrid);host.append(stateBox);
var actions=document.createElement('div');actions.className='de-why-actions';var reset=document.createElement('button');reset.textContent='Начать заново';reset.addEventListener('click',function(){if(!confirm('Очистить цепочку ответов «Зачем?»?'))return;d.why=[];d.engineState='';d.whyStarted=false;save();whyRender()});var last=document.createElement('button');last.className='go';last.textContent='Сохранить и перейти к энергии';last.addEventListener('click',function(){d.wish=$('deWish').value.trim();if(!d.engineState){alert('Выбери одно главное состояние в конце цепочки.');stateBox.scrollIntoView({behavior:'smooth',block:'center'});return}advanceTo('energy',1);});actions.append(reset,last);host.append(actions);whySummary();
}
function whySummary(){var a=d.why.filter(Boolean);$('whySummary').textContent='Ответов в цепочке: '+a.length+' из 4. '+(d.engineState?'Главное состояние: '+d.engineState+'.':'Выбери одно главное состояние в конце цепочки.')+' Ответы сохраняются автоматически.'}
$('startWhy').addEventListener('click',function(){d.wish=$('deWish').value.trim();if(!d.wish){alert('Сначала запиши свое желание.');$('deWish').focus();return}d.whyStarted=true;save();whyRender()});whyRender();
var selectedOut=new Set(),selectedVerb='';
$('outcomeChoices').querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v;if(selectedOut.has(v))selectedOut.delete(v);else selectedOut.add(v);b.classList.toggle('selected',selectedOut.has(v))})});
$('toPeaks').addEventListener('click',function(){if(!d.activities.length){alert('Добавь хотя бы одно наблюдение об энергии, чтобы перейти дальше.');return}advanceTo('peaks',2)});
$('backToGoal').addEventListener('click',function(){activate('goal');$('panel-goal').scrollIntoView({behavior:'smooth',block:'start'})});
$('saveActivity').addEventListener('click',function(){var text=$('activity').value.trim();if(!text){alert('Опиши действие или ситуацию.');$('activity').focus();return}if(!selectedOut.size){alert('Отметь хотя бы одно состояние после действия.');return}d.activities.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),text:text,outcomes:Array.from(selectedOut),note:$('activityNote').value.trim(),at:Date.now()});save();$('activity').value='';$('activityNote').value='';selectedOut.clear();$('outcomeChoices').querySelectorAll('button').forEach(function(b){b.classList.remove('selected')});renderActivities();});
function renderActivities(){var host=$('activityList');host.replaceChildren();$('activityCount').textContent=d.activities.length+' '+plural(d.activities.length,'запись','записи','записей');if(!d.activities.length){host.innerHTML='<div class="de-empty">Пока нет наблюдений. Добавь первое действие и отметь, что произошло с твоим состоянием после него.</div>';return}d.activities.slice().reverse().forEach(function(r){var box=document.createElement('article');box.className='de-record';box.innerHTML='<strong>'+esc(r.text)+'</strong><p class="de-tags">'+r.outcomes.map(esc).join(' · ')+'</p><p class="de-date">'+new Date(r.at).toLocaleDateString('ru-RU')+'</p>'+(r.note?'<p>'+esc(r.note)+'</p>':'')+'<button type="button" data-remove="'+esc(r.id)+'">Удалить запись</button>';host.append(box)});host.querySelectorAll('[data-remove]').forEach(function(b){b.addEventListener('click',function(){d.activities=d.activities.filter(function(x){return x.id!==b.dataset.remove});save();renderActivities()})})}
$('verbChoices').querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){selectedVerb=b.dataset.v;$('verbChoices').querySelectorAll('button').forEach(function(x){x.classList.toggle('selected',x===b)})})});
$('toAttraction').addEventListener('click',function(){if(!d.peaks.length){alert('Добавь хотя бы один эпизод пикового опыта, чтобы перейти дальше.');return}advanceTo('attraction',3)});
$('backToEnergy').addEventListener('click',function(){activate('energy');$('panel-energy').scrollIntoView({behavior:'smooth',block:'start'})});
$('savePeak').addEventListener('click',function(){var event=$('peakEvent').value.trim(),feeling=$('peakFeeling').value.trim(),context=$('peakContext').value.trim();if(!event){alert('Опиши конкретный эпизод.');$('peakEvent').focus();return}if(!selectedVerb){alert('Выбери действие, которое лучше всего описывает твою роль.');return}d.peaks.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),event:event,verb:selectedVerb,feeling:feeling,context:context,at:Date.now()});if(d.peaks.length>7)d.peaks=d.peaks.slice(-7);save();$('peakEvent').value='';$('peakFeeling').value='';$('peakContext').value='';selectedVerb='';$('verbChoices').querySelectorAll('button').forEach(function(b){b.classList.remove('selected')});renderPeaks()});
function renderPeaks(){var host=$('peakList');host.replaceChildren();$('peakCount').textContent=d.peaks.length+' из 7';if(!d.peaks.length){host.innerHTML='<div class="de-empty">Здесь появятся эпизоды, в которых ты чувствовал себя особенно живым и на своем месте.</div>';return}d.peaks.slice().reverse().forEach(function(r){var box=document.createElement('article');box.className='de-record';box.innerHTML='<strong>'+esc(r.verb)+'</strong><p>'+esc(r.event)+'</p><p class="de-date">'+new Date(r.at).toLocaleDateString('ru-RU')+'</p>'+(r.feeling?'<p>Состояние: '+esc(r.feeling)+'</p>':'')+(r.context?'<p>Контекст: '+esc(r.context)+'</p>':'')+'<button type="button" data-remove="'+esc(r.id)+'">Удалить эпизод</button>';host.append(box)});host.querySelectorAll('[data-remove]').forEach(function(b){b.addEventListener('click',function(){d.peaks=d.peaks.filter(function(x){return x.id!==b.dataset.remove});save();renderPeaks()})})}

// Attraction / envy and admiration: structured choices, with free text only for the concrete scene.
var selectedAspects=new Set(),selectedChange='',selectedNeed='';
function bindMulti(id,set){$(id).querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){var v=b.dataset.v;if(set.has(v))set.delete(v);else set.add(v);b.classList.toggle('selected',set.has(v))})})}
function bindSingle(id,get,set){$(id).querySelectorAll('button').forEach(function(b){b.addEventListener('click',function(){set(b.dataset.v===get()?'':b.dataset.v);$(id).querySelectorAll('button').forEach(function(x){x.classList.toggle('selected',x.dataset.v===get())})})})}
bindMulti('attractionAspects',selectedAspects);
bindSingle('attractionChanges',function(){return selectedChange},function(v){selectedChange=v});
bindSingle('attractionNeeds',function(){return selectedNeed},function(v){selectedNeed=v});
$('toResult').addEventListener('click',function(){if(!d.attractions.length){alert('Добавь хотя бы одну ситуацию, которая тебя притягивает, чтобы собрать карту.');return}advanceTo('result',4)});
$('backToPeaks').addEventListener('click',function(){activate('peaks');$('panel-peaks').scrollIntoView({behavior:'smooth',block:'start'})});
$('saveAttraction').addEventListener('click',function(){
 var scene=$('attractionScene').value.trim();
 if(!scene){alert('Опиши ситуацию, которая тебя притянула.');$('attractionScene').focus();return}
 if(!selectedAspects.size||!selectedChange||!selectedNeed){alert('Выбери, что именно тебя притянуло, что изменилось бы в твоей жизни и какую потребность это могло бы удовлетворить.');return}
 d.attractions.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),scene:scene,aspects:Array.from(selectedAspects),change:selectedChange,need:selectedNeed,at:Date.now()});
 if(d.attractions.length>5)d.attractions=d.attractions.slice(-5);
 save();$('attractionScene').value='';selectedAspects.clear();selectedChange='';selectedNeed='';
 ['attractionAspects','attractionChanges','attractionNeeds'].forEach(function(id){$(id).querySelectorAll('button').forEach(function(b){b.classList.remove('selected')})});
 renderAttractions();
});
function renderAttractions(){
 var host=$('attractionList');host.replaceChildren();$('attractionCount').textContent=d.attractions.length+' из 5';
 if(!d.attractions.length){host.innerHTML='<div class="de-empty">Добавь ситуации, которые вызвали зависть, восхищение или сильное желание иметь подобное.</div>';return}
 d.attractions.slice().reverse().forEach(function(r){var box=document.createElement('article');box.className='de-record';box.innerHTML='<strong>'+esc(r.scene)+'</strong><p class="de-tags">'+r.aspects.map(esc).join(' · ')+'</p><p>Что изменилось бы: '+esc(r.change)+'</p><p>Потребность: <strong>'+esc(r.need)+'</strong></p><p class="de-date">'+new Date(r.at).toLocaleDateString('ru-RU')+'</p><button type="button" data-remove-attraction="'+esc(r.id)+'">Удалить наблюдение</button>';host.append(box)});
 host.querySelectorAll('[data-remove-attraction]').forEach(function(b){b.addEventListener('click',function(){d.attractions=d.attractions.filter(function(x){return x.id!==b.dataset.removeAttraction});save();renderAttractions()})});
}

function tally(list,field){var o={};list.forEach(function(x){(x[field]||[]).forEach(function(v){o[v]=(o[v]||0)+1})});return Object.keys(o).map(function(k){return {name:k,count:o[k]}}).sort(function(a,b){return b.count-a.count||a.name.localeCompare(b.name,'ru')})}

var VALUE_OPTIONS=['Свобода','Самостоятельность','Безопасность','Устойчивость','Творчество','Рост','Признание','Значимость','Влияние','Близость','Принадлежность','Забота','Радость','Покой','Мастерство','Достижение','Исследование','Смелость'];
var ACTION_OPTIONS=['Начал(а) дело без напоминания','Выделил(а) время и занимался(ась)','Регулярно практиковал(а) или тренировался(ась)','Завершил(а) важный этап','Сам(а) принял(а) решение','Отказался(ась) от неподходящего','Обозначил(а) личную границу','Освоил(а) новое и применил(а)','Создал(а) или воплотил(а) идею','Помог(ла) конкретным действием','Поддержал(а) близкого делом','Взял(а) ответственность','Защитил(а) важный принцип','Договорился(ась) и наладил(а) связь','Выступил(а) или показал(а) результат','Сделал(а) сложный, но нужный шаг','Навел(а) порядок или укрепил(а) устойчивость','Выбрал(а) отдых и восстановление','Вложил(а) деньги или ресурсы','Довел(а) начатое до результата'];
var CORE_STATES=['Свобода','Самостоятельность','Безопасность','Устойчивость','Творчество','Рост','Признание','Значимость','Влияние','Близость','Принадлежность','Забота','Радость','Покой','Мастерство','Достижение','Исследование','Смелость'];
var audit=d.valueAudit||{values:[],candidate:'',price:[],repeat:'',impact:[],conflict:{pair:'',outcome:''},realization:{method:'',obstacle:'',starter:''}};d.valueAudit=audit;audit.conflict=audit.conflict||{pair:'',outcome:''};audit.realization=audit.realization||{method:'',obstacle:'',starter:''};
function toggleArray(arr,v){var i=arr.indexOf(v);if(i>=0)arr.splice(i,1);else arr.push(v)}
function auditButton(host,v,selected,fn){var b=document.createElement('button');b.type='button';b.textContent=v;b.classList.toggle('selected',selected);b.addEventListener('click',fn);host.append(b)}
function renderAudit(){
 var root=$('auditValues');root.replaceChildren();
 VALUE_OPTIONS.forEach(function(v){auditButton(root,v,audit.values.some(function(x){return x.value===v}),function(){
  var ix=audit.values.findIndex(function(x){return x.value===v});
  if(ix>=0)audit.values.splice(ix,1);else if(audit.values.length<5)audit.values.push({value:v,actions:[]});else alert('Можно выбрать не более пяти ценностей.');
  save();renderAudit();
 })});
 var detail=document.createElement('div');root.append(detail);
 audit.values.forEach(function(item){
  var box=document.createElement('div');box.className='de-record';
  var head=document.createElement('strong');head.textContent=item.value+' — выбери два реальных поступка за последние 30 дней';box.append(head);
  var grid=document.createElement('div');grid.className='de-choice-grid';
  ACTION_OPTIONS.forEach(function(a){auditButton(grid,a,item.actions.indexOf(a)>=0,function(){if(item.actions.indexOf(a)<0&&item.actions.length>=2){alert('Для одной ценности достаточно двух поступков.');return}toggleArray(item.actions,a);save();renderAudit()})});
  box.append(grid);
  var count=document.createElement('p');count.className='de-hint';count.textContent='Подтверждающих поступков: '+item.actions.length+' из 2';box.append(count);detail.append(box);
 });
 var cand=$('auditCandidate');cand.replaceChildren();CORE_STATES.forEach(function(v){auditButton(cand,v,audit.candidate===v,function(){audit.candidate=audit.candidate===v?'':v;save();renderAudit()})});
 var price=$('auditPrice');price.replaceChildren();['Время','Усилия','Дискомфорт и выход из привычного','Регулярность','Деньги или другие ресурсы'].forEach(function(v){auditButton(price,v,audit.price.indexOf(v)>=0,function(){toggleArray(audit.price,v);save();renderAudit()})});
 var repeat=$('auditRepeat');repeat.replaceChildren();['Возвращается почти ежедневно','Возникает каждую неделю','Возвращается волнами, но регулярно','Было ярким эпизодом, пока не повторялось','Пока не могу определить'].forEach(function(v){auditButton(repeat,v,audit.repeat===v,function(){audit.repeat=v;save();renderAudit()})});
 var impact=$('auditImpact');impact.replaceChildren();['Работа и дело','Деньги и возможности','Отношения и близкие','Здоровье и энергия','Самореализация и творчество','Свобода и образ жизни','Дом и безопасность','Обучение и развитие','Вклад в других'].forEach(function(v){auditButton(impact,v,audit.impact.indexOf(v)>=0,function(){toggleArray(audit.impact,v);save();renderAudit()})});
 var conflictPairs=['Свобода и безопасность','Самостоятельность и близость','Признание и покой','Рост и устойчивость','Творчество и стабильность','Собственные решения и одобрение близких','Достижение и возможность отдыхать','Влияние и принадлежность','Я не замечаю конфликта','Пока не могу определить'];
  var pairHost=$('auditConflictPair');pairHost.replaceChildren();conflictPairs.forEach(function(v){auditButton(pairHost,v,audit.conflict.pair===v,function(){audit.conflict.pair=audit.conflict.pair===v?'':v;audit.conflict.outcome='';save();renderAudit()})});
  var outcomeHost=$('auditConflictOutcome');outcomeHost.replaceChildren();var pairParts=(audit.conflict.pair||'').split(' и ');var outcomes=pairParts.length===2?[pairParts[0]+' чаще приходится отодвигать',pairParts[1]+' чаще приходится отодвигать','Откладываю оба','Обычно удается совместить','Пока не могу определить']:audit.conflict.pair==='Я не замечаю конфликта'?['Подтверждаю: конфликта не замечаю']:audit.conflict.pair==='Пока не могу определить'?['Пока не могу определить']:['Сначала выбери пару выше'];outcomes.forEach(function(v){auditButton(outcomeHost,v,audit.conflict.outcome===v,function(){audit.conflict.outcome=audit.conflict.outcome===v?'':v;save();renderAudit()})});
  function renderSingle(id,key,options){var host=$(id);host.replaceChildren();options.forEach(function(v){auditButton(host,v,audit.realization[key]===v,function(){audit.realization[key]=audit.realization[key]===v?'':v;save();renderAudit()})})}
  renderSingle('auditMethod','method',['Готовлюсь заранее и затем делаю большой шаг','Двигаюсь небольшими последовательными шагами','Начинаю, когда появляется внешняя возможность или поддержка','Принимаю решение и резко включаюсь','Пока не могу определить']);
  renderSingle('auditObstacle','obstacle',['Не хватает ясности, с чего начать','Не хватает сил, времени или ресурсов','Жду подходящего момента','Боюсь сделать неидеально или ошибиться','Не хватает поддержки или обратной связи','Пока не могу определить']);
  renderSingle('auditStarter','starter',['Один конкретный небольшой шаг','Понятный план ближайших дней','Договоренность или срок','Поддержка человека, которому доверяю','Разрешение сделать неидеально','Восстановить силы и освободить время','Пока не могу определить']);
  var verified=audit.values.filter(function(x){return x.actions.length>=2}).length;
  $('auditSummary').textContent='Ценности с двумя подтверждающими поступками: '+verified+' из '+audit.values.length+'. Проверка двигателя: '+(audit.candidate?'выбрано состояние «'+audit.candidate+'»':'состояние пока не выбрано')+'; цена — '+audit.price.length+' отмет.; повторяемость — '+(audit.repeat||'не проверена')+'; возможные сферы изменений — '+audit.impact.length+'.';
}
renderAudit();

function renderResult(){
var host=$('resultContent');host.replaceChildren();
var out=tally(d.activities,'outcomes'),verbs={};d.peaks.forEach(function(x){verbs[x.verb]=(verbs[x.verb]||0)+1});var topVerbs=Object.keys(verbs).map(function(k){return {name:k,count:verbs[k]}}).sort(function(a,b){return b.count-a.count||a.name.localeCompare(b.name,'ru')});
function card(title,body){var c=document.createElement('section');c.className='de-result-card';var h=document.createElement('h3');h.textContent=title;c.append(h);if(typeof body==='string'){var p=document.createElement('p');p.textContent=body;c.append(p)}else c.append(body);host.append(c)}
card('Твое желание',d.wish||'Ты еще не записал конкретное желание. Начни с вкладки «Мое желание».');
if(d.engineState)card('Состояние, к которому ведет желание',d.engineState);
if(d.why.filter(Boolean).length){var why=document.createElement('div');d.why.forEach(function(v,i){if(v){var p=document.createElement('p');p.textContent=(i+1)+'. '+v;why.append(p)}});card('Как раскрывается его смысл',why)}else card('Глубинный мотив','Ответь на четыре вопроса и выбери одно главное состояние, чтобы проследить путь от объекта желания к тому, что для тебя действительно важно.');
if(topVerbs.length){var v=document.createElement('div');topVerbs.forEach(function(x){var p=document.createElement('p');p.textContent=x.name+' — '+x.count+' '+plural(x.count,'эпизод','эпизода','эпизодов');var m=document.createElement('div');m.className='de-meter';var i=document.createElement('i');i.style.width=(x.count/d.peaks.length*100)+'%';m.append(i);v.append(p,m)});card('Повторяющиеся способы проявляться',v)}else card('Пиковый опыт','Добавь несколько эпизодов и выбери действие для каждого. Повторяющиеся глаголы покажут, какие способы проявляться часто встречаются в твоих лучших переживаниях.');
if(out.length){var a=document.createElement('div'),positive=['Больше энергии','Спокойствие','Радость','Увлеченность','Наполненность','Удовлетворение','Ясность','Близость и связь'],negative=['Меньше энергии','Раздражение','Тревога','Опустошение','Усталость','Напряжение','Безразличие'];function group(title,names){var group=document.createElement('div'),head=document.createElement('p');head.innerHTML='<strong>'+title+'</strong>';group.append(head);var found=out.filter(function(x){return names.indexOf(x.name)>=0});if(!found.length){var p=document.createElement('p');p.textContent='Пока нет повторяющихся отметок.';group.append(p)}found.forEach(function(x){var p=document.createElement('p');p.textContent=x.name+' — '+x.count+' '+plural(x.count,'раз','раза','раз');var m=document.createElement('div');m.className='de-meter';var i=document.createElement('i');i.style.width=(x.count/d.activities.length*100)+'%';m.append(i);group.append(p,m)});a.append(group)}group('Что чаще поддерживает тебя',positive);group('Что чаще истощает или напрягает',negative);group('Смешанные реакции',out.filter(function(x){return positive.indexOf(x.name)<0&&negative.indexOf(x.name)<0}).map(function(x){return x.name}));card('Что чаще происходит после твоих действий',a)}else card('Энергетические закономерности','Добавь наблюдения во вкладке «Энергия». Несколько записей помогут увидеть повторяющиеся последствия.');
var needs={};d.attractions.forEach(function(x){needs[x.need]=(needs[x.need]||0)+1});var topNeeds=Object.keys(needs).map(function(k){return {name:k,count:needs[k]}}).sort(function(a,b){return b.count-a.count||a.name.localeCompare(b.name,'ru')});
if(d.attractions.length){
 var att=document.createElement('div');d.attractions.forEach(function(x,i){var p=document.createElement('p');p.textContent=(i+1)+'. '+x.scene+' — '+x.aspects.join(', ')+'. Запрос: '+x.need+'.';att.append(p)});card('Что притягивает в жизни других',att);
 var needBox=document.createElement('div');topNeeds.forEach(function(x){var p=document.createElement('p');p.textContent=x.name+' — '+x.count+' '+plural(x.count,'ситуация','ситуации','ситуаций');needBox.append(p)});card('Повторяющиеся запросы',needBox);
 var common=topNeeds.length?topNeeds[0].name:'';var declared=d.engineState||'';var whyTop=d.why.filter(Boolean);var compare=document.createElement('div');
 var cp=document.createElement('p');cp.textContent='По цепочке «Зачем?» ты выбрал(а): '+(whyTop.length?whyTop.join(' → '):'пока нет ответов')+'. Итоговое состояние: '+(declared||'пока не выделено')+'. По ситуациям зависти и восхищения чаще проявляется: '+(common||'пока не выделено')+'.';compare.append(cp);
 var match=document.createElement('p');match.textContent=declared&&common?(declared===common?'Оба направления указывают на один и тот же запрос. Это совпадение стоит проверить через реальные действия и дальнейшие наблюдения.':'Запросы пока различаются. Возможно, один отражает осознанную цель, а другой — привлекательный для тебя образ жизни. Не нужно выбирать один как единственно верный.'):'Заполни оба направления, чтобы увидеть, совпадают ли ответы.';compare.append(match);card('Сопоставление двух направлений',compare);
}else card('Что притягивает в жизни других','Добавь 3–5 ситуаций во вкладке «Что меня притягивает», чтобы проверить, какие внутренние запросы повторяются.');
var auditVerified=audit.values.filter(function(x){return x.actions.length>=2});
var auditBox=document.createElement('div');
var av=document.createElement('p');av.textContent='Подтвержденные поступками ценности: '+(auditVerified.length?auditVerified.map(function(x){return x.value}).join(', '):'пока нет ценностей с двумя отмеченными поступками')+'.';auditBox.append(av);
var priceLine=document.createElement('p');priceLine.textContent='Проверка цены: '+(audit.price.length?audit.price.join(', '):'не отмечена')+'. Повторяемость: '+(audit.repeat||'не проверена')+'. Возможные изменения в сферах: '+(audit.impact.length?audit.impact.join(', '):'пока не выбраны')+'.';auditBox.append(priceLine);
var repeats={};auditVerified.forEach(function(x){x.actions.forEach(function(a){repeats[a]=(repeats[a]||0)+1})});
var actLine=document.createElement('p');actLine.textContent='Отмеченные поступки: '+auditVerified.reduce(function(n,x){return n+x.actions.length},0)+'. Повторяющиеся формулировки поступков: '+Object.keys(repeats).filter(function(k){return repeats[k]>1}).join(', ');auditBox.append(actLine);
card('Проверка ценностей и двигателя',auditBox);
var diagnostic=document.createElement('div');
var conflictText=audit.conflict.pair?(audit.conflict.pair+' — '+(audit.conflict.outcome||'пара выбрана, но реакция еще не отмечена')):'конфликтующая пара пока не выбрана';
var cLine=document.createElement('p');cLine.textContent='Конфликт ценностей: '+conflictText+'. Это показывает субъективно ощущаемое напряжение, а не доказывает несовместимость ценностей.';diagnostic.append(cLine);
var rLine=document.createElement('p');rLine.textContent='Способ реализации: привычный способ — '+(audit.realization.method||'не отмечен')+'; препятствие — '+(audit.realization.obstacle||'не отмечено')+'; условие для старта — '+(audit.realization.starter||'не отмечено')+'.';diagnostic.append(rLine);
if(audit.realization.method&&audit.realization.obstacle&&audit.realization.starter){var advice={ 'Не хватает ясности, с чего начать':'Сузь задачу до одного понятного шага или составь короткий план ближайших действий.','Не хватает сил, времени или ресурсов':'Сначала определи, какой ресурс реально доступен, и уменьши объем шага до посильного.','Жду подходящего момента':'Не жди идеальных обстоятельств: выбери конкретный небольшой шаг или поставь себе срок.','Боюсь сделать неидеально или ошибиться':'Заранее разреши себе черновой, пробный вариант без требования идеального результата.','Не хватает поддержки или обратной связи':'Договорись с конкретным человеком о поддержке, сроке или короткой проверке прогресса.','Пока не могу определить':'Пока недостаточно данных, чтобы выбрать точку приложения.'};var align=document.createElement('p');align.textContent='Что можно проверить на практике: '+(advice[audit.realization.obstacle]||'выбери небольшой проверяемый шаг.')+' Выбранное условие старта: '+audit.realization.starter+'. Привычный способ, который раньше помогал: '+audit.realization.method+'. Это рабочая гипотеза, которую стоит проверить на одном ближайшем действии.';diagnostic.append(align)}
card('Внутренние противоречия и способ движения',diagnostic);
var n=document.createElement('p');n.textContent='Наблюдений об энергии: '+d.activities.length+' · Эпизодов пикового опыта: '+d.peaks.length+' · Ответов «зачем?»: '+d.why.filter(Boolean).length+' · Ситуаций зависти или восхищения: '+d.attractions.length+' · Ценностей проверено: '+audit.values.length;card('Основа этой карты',n);
}
$('refreshResult').addEventListener('click',renderResult);
renderActivities();renderPeaks();renderAttractions();updateProgress();
var tab=new URLSearchParams(location.search).get('tab');if(['goal','energy','peaks','attraction','result'].indexOf(tab)>=0)activate(tab);else activate('goal');
})();