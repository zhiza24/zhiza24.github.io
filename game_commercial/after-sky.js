(function(){
'use strict';
var KEY='alch_v5_profile',index=0,selected='',reflectionMode=new URLSearchParams(location.search).get('reflection')==='1';
var $=function(id){return document.getElementById(id)};
function read(){try{if(window.GProfile&&GProfile.load)return GProfile.load();return JSON.parse(localStorage.getItem('alch_commercial_profile')||localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function write(P){try{if(window.GProfile&&GProfile.save){GProfile.save(P);return true}localStorage.setItem('alch_commercial_profile',JSON.stringify(P));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function gx(s){var f=read().gender==='f';return String(s||'').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,function(_,m,w){return f?w:m})}
function arr(x){return Array.isArray(x)?x:[]}
function pct(x){return Math.round(x*100)}
function stateData(P){
 var r=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},g=r.groups&&r.groups.protective||{},detail={};
 arr(r.families).forEach(function(x){if(x&&x.id)detail[x.id]=x});
 var families=arr(g.families).filter(function(x){return x&&x.points>0}).map(function(x){return Object.assign({},detail[x.id]||{},x)}).sort(function(a,b){return b.points-a.points});
 return {result:r,leaders:families.slice(0,3),answered:r.coverage&&r.coverage.answered||0,total:r.coverage&&r.coverage.total||21};
}
function labelForAnswer(DATA,v,stored){if(stored)return stored;var o=arr(DATA&&DATA.scale).filter(function(x){return x.v===v})[0];return o?o.l:String(v)}
function innerData(P){
 var S=P.innerMechanism||{},R=S.result||{},DATA=window.GIM_DATA,answers=S.answers||{},families=DATA&&DATA.families||{},sections=DATA&&DATA.sections||[];
 if(!sections.length)return {families:arr(R.families),triggers:arr(R.triggers&&R.triggers.groups),resources:arr(R.resourceSignals),costs:[],protective:arr(R.protectiveSignals),answered:R.answered||0,total:R.total||60,episodes:S.episodes||{}};
 var scores={},counts={},rows=[],triggerRows=[],resourceRows=[],costRows=[],answered=0;
 sections.forEach(function(sec){
  sec.items.forEach(function(q){
   var v=answers[q[0]];if(v===undefined||v===null||typeof v!=='number')return;answered++;
   var id=q[2],kind=q[3];scores[id]=(scores[id]||0)+v;counts[id]=(counts[id]||0)+1;
   var item={id:q[0],text:q[1],value:v,label:labelForAnswer(DATA,v,S.answerLabels&&S.answerLabels[q[0]]),section:sec.title,family:id,kind:kind};
   if(sec.id==='triggers'&&kind==='protective'&&v>=1)triggerRows.push(item);
   if(sec.id==='cost'&&kind==='protective'&&v>=2)costRows.push(item);
   if(kind==='resource'&&v>=2)resourceRows.push(item);
  });
 });
 Object.keys(scores).forEach(function(id){
  var kind=sections.some(function(sec){return sec.items.some(function(q){return q[2]===id&&q[3]==='protective'})})?'protective':'resource';
  rows.push({id:id,name:families[id]||id,score:scores[id],max:counts[id]*3,answered:counts[id],kind:kind,percent:counts[id]?scores[id]/(counts[id]*3):0});
 });
 rows.sort(function(a,b){return b.percent-a.percent});
 var by={};triggerRows.forEach(function(x){var g=by[x.family]||(by[x.family]={id:x.family,name:families[x.family]||x.family,items:[],score:0});g.items.push(x);g.score+=x.value});
 var triggers=Object.keys(by).map(function(k){var g=by[k];g.items.sort(function(a,b){return b.value-a.value});g.score=g.score/g.items.length;return g}).sort(function(a,b){return b.score-a.score});
 triggerRows.sort(function(a,b){return b.value-a.value});resourceRows.sort(function(a,b){return b.value-a.value});costRows.sort(function(a,b){return b.value-a.value});
 return {families:rows,triggers:triggers,resources:resourceRows,costs:costRows,protective:rows.filter(function(x){return x.kind==='protective'}),answered:answered,total:60,episodes:S.episodes||{}};
}

function synthesis(P){try{return window.GPersonalSynthesis&&GPersonalSynthesis.build?GPersonalSynthesis.build(P):P.personalSynthesis||{}}catch(e){return P.personalSynthesis||{}}}
function storyCard(title,body,kind){if(!body)return '';return '<div class="data-card '+(kind||'')+'"><h3>'+esc(title)+'</h3>'+body+'</div>'}
function stateHtml(P){
 var st=synthesis(P).story||{},parts=[];
 if(st.opening)parts.push('<p>'+esc(gx(st.opening))+'</p>');
 arr(st.background).forEach(function(x){parts.push('<p>'+esc(gx(x))+'</p>')});
 return parts.length?storyCard('Твой внутренний фон',parts.join(''),'story-card'):'<div class="empty">Когда в таблице появятся результаты исследования фоновых состояний, здесь сложится их персональная расшифровка.</div>';
}
function reactionHtml(P){
 var st=synthesis(P).story||{},parts=[];
 arr(st.mechanism).forEach(function(x){parts.push('<p>'+esc(gx(x))+'</p>')});
 arr(st.desire).forEach(function(x){parts.push('<p>'+esc(gx(x))+'</p>')});
 return parts.length?storyCard('Как ты отвечаешь на происходящее',parts.join(''),'story-card'):'<div class="empty">Здесь появится описание твоих способов реагирования и выбора, когда соответствующие исследования будут сохранены.</div>';
}
function routeHtml(P){
 var st=synthesis(P).story||{},out='';
 if(st.tension)out+=storyCard('Где сталкиваются желание и привычный сценарий','<p>'+esc(gx(st.tension))+'</p>','story-card tension-card');
 if(st.support&&st.support.length)out+=storyCard('Что уже может стать твоей опорой','<p>'+esc(gx('В результатах проявились ресурсы: '+st.support.join('; ')+'. Их не нужно создавать с нуля — важно начать пользоваться ими в конкретных ситуациях.'))+'</p>','story-card');
 if(st.switch)out+=storyCard(st.switch.title,'<p>'+esc(gx(st.switch.action))+'</p>','story-card switch-card');
 return out||'<div class="empty">Для цельного сопоставления пока недостаточно сохраненных результатов. Отдельные ответы не будут выдаваться за доказанную закономерность.</div>';
}
var AFTER={relief:'на короткое время становится легче: не нужно рисковать и проверять, получится ли',calm:'сохраняется привычный порядок, в котором пока все понятно',nofail:'не приходится сталкиваться с возможной неудачей',time:'освобождается время для других дел, а решение можно отложить',support:'сохраняется участие и поддержка близких',dream:'можно оставаться в приятном ожидании, не проверяя желание реальностью',none:'решение просто переносится, хотя заметного облегчения не возникает',act:'ты переходишь к действию, даже если не все заранее ясно'};
var INNER={fear:'страх, что не получится',how:'неясно, с чего начать',eval:'чужая оценка',change:'необходимость менять привычное',unsure:'сомнение, действительно ли это твое желание',free:'ты не видишь внутреннего препятствия'};
var OBST={self:'ищешь шаг, который можешь сделать самостоятельно',help:'обращаешься за помощью',wait:'ждешь, пока изменятся обстоятельства или другие люди',unfair:'останавливаешься, когда происходящее кажется несправедливым'};
var FN={av:'избежать риска, отказа или неудачи',cm:'сохранить привычный порядок и предсказуемость',im:'не проверять свои возможности реальным результатом',sp:'сохранить внимание и поддержку близких',rl:'не менять привычный формат отношений',dc:'не принимать окончательное решение'};
function desireData(P){
 var ld=P.desireLab||{},stop=ld.stop||{},fn=arr(ld.functions).map(function(k){return FN[k]||k}).filter(Boolean);
 return {state:ld.state||{},stop:stop,functions:fn,after:AFTER[stop.after]||'',inner:INNER[stop.inner]||'',obstacle:OBST[stop.obstacle]||'',wish:ld.desire||ld.wish||''};
}
function reactionHtml(P){
 var im=innerData(P),ld=desireData(P),parts=[],top=im.triggers.slice(0,3),support=im.resources.slice(0,4);
 if(top.length){
  parts.push('<div class="data-card"><span class="meta">Лаборатория внутреннего механизма · ситуации, отмеченные в ответах</span><h3>Что чаще запускает реакцию</h3>'+top.map(function(g){return '<div class="signal"><b>'+esc(g.name)+'</b>'+g.items.slice(0,2).map(function(x){return '<p>«'+esc(x.text)+'» <span class="note">— '+esc(x.label)+'</span></p>'}).join('')+'</div>'}).join('')+'</div>');
 }else if(im.answered){
  parts.push('<div class="data-card"><span class="meta">Лаборатория внутреннего механизма</span><h3>Что запускает реакцию</h3><p>В ответах этого блока пока нет ситуаций, отмеченных как частые. Поэтому не будем называть их сильными триггерами. Ниже покажем более широкие повторяющиеся сигналы из других разделов.</p></div>');
 }
 if(im.protective.length){
  parts.push('<div class="data-card"><span class="meta">Повторяющиеся внутренние сигналы</span><h3>Что происходит внутри</h3>'+im.protective.slice(0,4).map(function(x){return '<p><b>'+esc(x.name)+'</b> · '+pct(x.percent)+'% от возможного балла в отмеченных утверждениях</p>'}).join('')+'</div>');
 }
 if(ld.state.behavior){
  parts.push('<div class="data-card"><span class="meta">Лабиринт желаний · твой ответ</span><h3>Как ты действуешь на пути к желанию</h3><p>'+esc(gx(ld.state.behavior))+'</p>'+(ld.state.fn?'<p class="note">Возможная защитная функция: '+esc(gx(ld.state.fn))+'. Это гипотеза, которую стоит сверить с опытом.</p>':'')+'</div>');
 }
 var stop=[];
 if(ld.after)stop.push('<b>После откладывания:</b> '+esc(ld.after));
 if(ld.inner)stop.push('<b>Внутреннее препятствие:</b> '+esc(ld.inner));
 if(ld.obstacle)stop.push('<b>Когда возникает препятствие:</b> '+esc(ld.obstacle));
 if(stop.length||ld.functions.length)parts.push('<div class="data-card"><span class="meta">Лабиринт желаний</span><h3>Что может удерживать на месте</h3>'+stop.map(function(x){return '<p>'+x+'</p>'}).join('')+(ld.functions.length?'<p class="note">Возможная выгода паузы: '+ld.functions.map(esc).join('; ')+'.</p>':'')+'</div>');
 var ct=P.ctTest||P.modules&&P.modules.ctTest&&P.modules.ctTest.result||{},cs=ct.situations&&ct.situations.score;
 if(cs){var labels={critical:'Проверяющая стратегия',reactive:'Быстрая реакция',avoidant:'Выход из анализа'};parts.push('<div class="data-card"><span class="meta">Карта решений · отдельный исследовательский слой</span><h3>Как ты обходишься с информацией</h3>'+Object.keys(labels).map(function(k){return '<p>'+labels[k]+' · <b>'+(+cs[k]||0)+'</b></p>'}).join('')+'</div>')}
 if(support.length)parts.push('<div class="data-card"><span class="meta">Ресурсные сигналы · '+support.length+' примера</span><h3>Что уже помогает тебе действовать иначе</h3>'+support.map(function(x){return '<p>«'+esc(x.text)+'» <span class="note">— '+esc(x.label)+'</span></p>'}).join('')+'</div>');
 if(!parts.length)parts.push('<div class="empty">В профиле не сохранился результат Лаборатории внутреннего механизма. Карта фоновых состояний и Лабиринт желаний используются отдельно, без подстановки вымышленных ответов.</div>');
 return parts.join('');
}
function routeHtml(P){
 var sd=stateData(P),im=innerData(P),ld=desireData(P),lead=sd.leaders[0],tr=im.triggers[0],protective=im.protective[0],behavior=ld.state.behavior;
 var signal=tr&&tr.items[0]&&tr.items[0].text;
 var response=lead&&(lead.title||lead.id);
 var action=behavior|| (ld.inner?'Перед действием возникает препятствие: '+ld.inner:'В ответах пока нет одного явно выраженного способа действия');
 var gain=ld.after||ld.functions[0]||'';
 var cost=im.costs&&im.costs[0]?im.costs[0].text:'';
 var nodes=[];
 if(signal)nodes.push(['СИТУАЦИЯ / СИГНАЛ',signal]);
 if(response)nodes.push(['ВНУТРЕННИЙ ОТКЛИК',response]);
 if(action)nodes.push(['ПРИВЫЧНЫЙ ОТВЕТ',action]);
 if(gain)nodes.push(['ЧТО ЭТО МОЖЕТ ДАВАТЬ',gain]);
 if(cost)nodes.push(['ВОЗМОЖНАЯ ЦЕНА',cost]);
 var formula=[];
 if(signal)formula.push('Когда возникает ситуация «'+signal.replace(/[«»]/g,'')+'»');
 if(response)formula.push('ты можешь смотреть на нее через состояние «'+gx(response)+'»');
 if(action)formula.push('и привычно '+gx(action).replace(/[.!?]+$/,'').toLowerCase());
 if(gain)formula.push('— это может помогать '+gx(gain).replace(/[.!?]+$/,'').toLowerCase());
 var out='<div class="formula-card"><span class="meta">ТВОЯ РАБОЧАЯ ФОРМУЛА</span><p>'+esc(formula.length?formula.join('. ')+'.':'По твоим сохраненным ответам пока нельзя надежно собрать одну цепочку. Ниже показаны отдельные подтвержденные сигналы.')+'</p><small>Формула соединяет результаты разных исследований. Это версия для проверки на собственном опыте, не диагноз и не утверждение о причинах.</small></div>';
 out+='<div class="route-map-inner">'+nodes.map(function(n,i){return '<div class="route-node" data-n="'+('0'+(i+1)).slice(-2)+'"><strong>'+esc(n[0])+'</strong><p>'+esc(gx(n[1]))+'</p></div>'}).join('')+'</div>';
 var resources=im.resources.slice(0,3);
 if(resources.length)out+='<div class="data-card"><span class="meta">ТВОЯ ОПОРА</span><h3>Что уже есть в твоем распоряжении</h3>'+resources.map(function(x){return '<p>«'+esc(x.text)+'»</p>'}).join('')+'</div>';
 return out;
}
var CHOICES=[
 ['notice','Сначала замечать, что именно меня задело, и не спешить с выводом.'],
 ['facts','Отделять факты от предположений, прежде чем реагировать.'],
 ['own','Не отодвигать свое желание или мнение автоматически.'],
 ['step','Делать небольшой шаг, даже если пока нет полной уверенности.'],
 ['boundary','Спокойно обозначать границу или просить о том, что мне нужно.'],
 ['support','Просить поддержку и не брать все на себя.']
];
function personalizedSamost(P){
 var ld=desireData(P),im=innerData(P),sd=stateData(P),lead=sd.leaders[0],tr=im.triggers[0],wish=ld.wish;
 var situation=tr&&tr.items[0]&&tr.items[0].text;
 var behavior=ld.state.behavior;
 var want=wish?'<p class="personal-prompt"><b>Твое желание:</b> '+esc(gx(wish))+'</p>':'';
 var example=situation?'<p class="personal-prompt"><b>Ситуация из твоих ответов:</b> '+esc(situation)+'</p>':'';
 var state=lead?'<p class="personal-prompt"><b>Фоновое состояние:</b> '+esc(gx(lead.title||lead.id))+'</p>':'';
 var response=behavior?'<p class="personal-prompt"><b>Привычный ответ на пути к желанию:</b> '+esc(gx(behavior))+'</p>':'';
 var prompt=situation?'<p class="samost-question">В следующий раз попробуй разделить две вещи: что произошло на самом деле — и какой смысл ты сразу этому придал. Между ними может появиться пространство для твоего выбора.</p>':'';
 $('samostContext').innerHTML=want+example+state+response+prompt;
}
function choicesHtml(){return CHOICES.map(function(x){return '<button type="button" class="choice'+(selected===x[0]?' selected':'')+'" data-choice="'+x[0]+'">'+esc(x[1])+'</button>'}).join('')}
function renderChoices(){ $('switchChoices').innerHTML=choicesHtml();$('switchChoices').querySelectorAll('[data-choice]').forEach(function(b){b.onclick=function(){selected=b.dataset.choice;renderChoices()}})}
function show(n){
 index=Math.max(0,Math.min(4,n));
 document.querySelectorAll('.scene').forEach(function(x){x.classList.toggle('active',+x.dataset.scene===index)});
 $('stepCount').textContent='ОТКРЫТИЕ · '+(index+1)+' / 5';
 $('progressFill').style.width=((index+1)*20)+'%';
 $('backBtn').style.visibility=index===0?'hidden':'visible';
 $('skipBtn').style.visibility=index===4?'hidden':'visible';
 var active=document.querySelector('.scene.active');if(active)active.scrollTop=0;
}
document.querySelectorAll('.next').forEach(function(b){b.onclick=function(){show(index+1)}});
$('backBtn').onclick=function(){show(index-1)};
$('skipBtn').onclick=function(){if(reflectionMode){location.href='tasks.html';return}if(window.confirm('Перейти в Реактор без этого разбора?'))goReactor()};
function goReactor(){
 var P=read();P.afterSky=P.afterSky||{};P.afterSky.completedAt=Date.now();P.afterSky.choice=selected||null;P.afterSky.choiceText=CHOICES.filter(function(x){return x[0]===selected}).map(function(x){return x[1]})[0]||null;
 if(!write(P)){alert('Не удалось сохранить выбор. Попробуй еще раз.');return}
 if(reflectionMode){location.href='tasks.html';return}
 if(window.GRoute&&GRoute.advance){location.href=GRoute.advance();}else{location.href='reactor.html'}
}
$('enterReactor').onclick=function(){if(!selected){$('switchChoices').scrollIntoView({behavior:'smooth',block:'center'});$('switchChoices').classList.add('needs-choice');setTimeout(function(){$('switchChoices').classList.remove('needs-choice')},1200);return}goReactor()};
var P=read();$('stateMap').innerHTML=stateHtml(P);$('reactionMap').innerHTML=reactionHtml(P);$('routeMap').innerHTML=routeHtml(P);personalizedSamost(P);
var ld=desireData(P),d=stateData(P),lead=d.leaders[0]&&d.leaders[0].title,im=innerData(P);
if(ld.state.behavior)$('checkQuestion').textContent='Ты узнаешь этот способ действия в своей жизни? В каких обстоятельствах он помогает, а в каких мешает?';
else if(im.triggers.length)$('checkQuestion').textContent='Какая из показанных ситуаций действительно запускает у тебя сильную реакцию? Что происходит внутри за секунду до привычного ответа?';
else if(lead)$('checkQuestion').textContent='В каких конкретных ситуациях это состояние включается чаще всего? Что помогает тебе не действовать на автомате?';
renderChoices();
if(reflectionMode){document.title='Карта препятствий — Путь современного Алхимика';var e0=document.querySelector('[data-scene="0"]');if(e0){var ey=e0.querySelector('.eyebrow'),hh=e0.querySelector('h1'),pp=e0.querySelector('.lead'),qq=e0.querySelector('.quote'),bb=e0.querySelector('.primary');if(ey)ey.textContent='ЛИЧНОЕ ИССЛЕДОВАНИЕ';if(hh)hh.innerHTML='Карта препятствий.<br><em>И точка выбора.</em>';if(pp)pp.textContent='Вернись к результатам своих исследований. Здесь собраны состояния, реакции и повторяющиеся маршруты, которые могут влиять на твои решения.';if(qq)qq.textContent='«Увидеть привычный маршрут — значит получить возможность выбрать другой».';if(bb)bb.innerHTML='Открыть мою карту <span>→</span>';}var enter=$('enterReactor');if(enter)enter.innerHTML='Сохранить ориентир <span>→</span>';var skip=$('skipBtn');if(skip)skip.textContent='К заданиям';}
show(0);
})();