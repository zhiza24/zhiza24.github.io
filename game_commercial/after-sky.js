(function(){
'use strict';
var KEY='alch_v5_profile',index=0,selected='';
var $=function(id){return document.getElementById(id)};
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function write(P){try{localStorage.setItem(KEY,JSON.stringify(P));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function gx(s){var f=read().gender==='f';return String(s||'').replace(/\{([^{}|]*)\|([^{}|]*)\}/g,function(_,m,w){return f?w:m})}
function arr(x){return Array.isArray(x)?x:[]}
function stateData(P){
 var r=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},g=r.groups&&r.groups.protective||{},detail={};arr(r.families).forEach(function(x){if(x&&x.id)detail[x.id]=x});var families=arr(g.families).filter(function(x){return x&&x.points>0}).map(function(x){var full=detail[x.id]||{};return Object.assign({},full,x)}).sort(function(a,b){return b.points-a.points});
 return {result:r,leaders:families.slice(0,3),answered:r.coverage&&r.coverage.answered||0,total:r.coverage&&r.coverage.total||21};
}
function stateHtml(P){
 var d=stateData(P),max=d.leaders.length?Math.max.apply(null,d.leaders.map(function(x){return x.points||0})):1;
 if(!d.leaders.length)return '<div class="empty">Карта фоновых состояний не найдена в сохраненных результатах. Мы не будем придумывать ее за тебя. Ты можешь вернуться к этому исследованию позже.</div>';
 return '<div class="data-card"><span class="meta">Твои ответы · '+d.answered+' из '+d.total+' ситуаций</span><h3>Три наиболее заметных сигнала</h3><p>Это три состояния с наибольшим числом баллов в твоей карте. Первое не отменяет остальные: они могут включаться в разных обстоятельствах.</p>'+d.leaders.map(function(x,i){
  var subs=Object.keys(x.subs||{}).sort(function(a,b){return x.subs[b]-x.subs[a]}).slice(0,3);
  return '<div class="rank"><b>'+(i+1)+'</b><div class="bar"><i style="width:'+Math.max(3,Math.round(x.points/max*100))+'%"></i></div><small>'+Math.round(x.points)+'</small></div><h3>'+esc(gx(x.title||x.id))+'</h3><p>'+esc(gx(x.summary||''))+'</p>'+(subs.length?'<div class="pills">'+subs.map(function(k){return '<span class="pill">'+esc(gx(k))+(x.subs[k]>1?' · '+x.subs[k]:'')+'</span>'}).join('')+'</div>':'')+(x.spheres&&x.spheres.length?'<p class="note">Проявилось в ситуациях из сфер: '+esc(x.spheres.join(', '))+'.</p>':'');
 }).join('')+'</div>';
}
function reactionHtml(P){
 var parts=[],ld=P.desireLab||{},st=ld.state||{},im=P.innerMechanism&&P.innerMechanism.result||{},tr=im.triggers||{},groups=arr(tr.groups),res=arr(tr.resources);
 if(st.behavior)parts.push('<div class="data-card"><span class="meta">Лабиринт желаний · твой ответ</span><h3>На пути к желанию</h3><p>'+esc(gx(st.behavior))+'</p>'+(st.fn?'<p class="note">Возможная функция: '+esc(gx(st.fn))+'. Это гипотеза для сверки, а не установленная причина.</p>':'')+'</div>');
 if(ld.stop){
  var stop=[];if(ld.stop.after)stop.push('После отсрочки: '+ld.stop.after);if(ld.stop.inner)stop.push('Внутренний барьер: '+ld.stop.inner);if(ld.stop.obstacle)stop.push('При препятствии: '+ld.stop.obstacle);
  if(stop.length)parts.push('<div class="data-card"><span class="meta">Лабиринт желаний</span><h3>Что происходит перед действием</h3><p>'+stop.map(esc).join('<br>')+'</p></div>');
 }
 if(groups.length){
  parts.push('<div class="data-card"><span class="meta">Лаборатория внутреннего механизма</span><h3>Что чаще запускает реакцию</h3>'+groups.slice(0,3).map(function(g){return '<p><b>'+esc(g.name)+'</b></p>'+arr(g.items).slice(0,2).map(function(x){return '<p>· '+esc(x.text)+' <span class="note">('+esc(x.label||'')+')</span></p>'}).join('')}).join('')+'</div>');
 }
 var ct=P.ctTest||P.modules&&P.modules.ctTest&&P.modules.ctTest.result||{},cs=ct.situations&&ct.situations.score;
 if(cs){var labels={critical:'Проверяющая стратегия',reactive:'Быстрая реакция',avoidant:'Выход из анализа'};parts.push('<div class="data-card"><span class="meta">Карта решений · 12 ситуаций</span><h3>Как ты обходишься с информацией</h3>'+Object.keys(labels).map(function(k){return '<p>'+labels[k]+' · <b>'+(+cs[k]||0)+'</b></p>'}).join('')+'<p class="note">Это отдельный исследовательский слой. Он не равен эмоциональной реакции в жизненной ситуации.</p></div>')}
 if(res.length)parts.push('<div class="data-card"><span class="meta">Что может поддерживать</span><h3>Ресурсные сигналы</h3>'+res.slice(0,3).map(function(x){return '<p>'+esc(x.text)+' — '+esc(x.label||'')+'</p>'}).join('')+'</div>');
 if(!parts.length)parts.push('<div class="empty">Дополнительные исследования реакции пока не найдены. Ниже мы опираемся только на карту фоновых состояний.</div>');
 return parts.join('');
}
function routeHtml(P){
 var d=stateData(P),ld=P.desireLab||{},st=ld.state||{},tr= P.innerMechanism&&P.innerMechanism.result&&P.innerMechanism.result.triggers||{},groups=arr(tr.groups);
 var trigger=groups.length?groups[0].name:(ld.stop&&ld.stop.inner?ld.stop.inner:'Триггер пока не выделен в сохраненных ответах');
 var state=d.leaders[0]&&d.leaders[0].title||'Ведущее состояние пока не выделено';
 var behavior=st.behavior||'Способ действия в этом исследовании пока не выделен';
 var fn=st.fn||'Функция реакции пока не определена по ответам';
 return '<div class="route-node" data-n="01"><strong>СИТУАЦИЯ / СИГНАЛ</strong><p>'+esc(trigger)+'</p></div><div class="route-node" data-n="02"><strong>ВНУТРЕННИЙ ОТКЛИК</strong><p>'+esc(gx(state))+'</p></div><div class="route-node" data-n="03"><strong>ПРИВЫЧНОЕ ДЕЙСТВИЕ</strong><p>'+esc(gx(behavior))+'</p></div><div class="route-node" data-n="04"><strong>ЧТО ЭТО МОЖЕТ ДАВАТЬ</strong><p>'+esc(gx(fn))+'</p></div><p class="note">Каждый блок основан на отдельном исследовании. Пропуски не заполняются предположениями; возможную функцию реакции важно проверить на собственном примере.</p>';
}
var CHOICES=[
 ['notice','Сначала замечать, что именно меня задело, и не спешить с выводом.'],
 ['facts','Отделять факты от предположений, прежде чем реагировать.'],
 ['own','Не отодвигать свое желание или мнение автоматически.'],
 ['step','Делать небольшой шаг, даже если пока нет полной уверенности.'],
 ['boundary','Спокойно обозначать границу или просить о том, что мне нужно.'],
 ['support','Просить поддержку и не брать все на себя.']
];
function choicesHtml(){return CHOICES.map(function(x){return '<button type="button" class="choice'+(selected===x[0]?' selected':'')+'" data-choice="'+x[0]+'">'+esc(x[1])+'</button>'}).join('')}
function renderChoices(){ $('switchChoices').innerHTML=choicesHtml();$('switchChoices').querySelectorAll('[data-choice]').forEach(function(b){b.onclick=function(){selected=b.dataset.choice;renderChoices()}})}
function show(n){
 index=Math.max(0,Math.min(4,n));
 document.querySelectorAll('.scene').forEach(function(x){x.classList.toggle('active',+x.dataset.scene===index)});
 $('stepCount').textContent='ОТКРЫТИЕ · '+(index+1)+' / 5';
 $('progressFill').style.width=((index+1)*20)+'%';
 $('backBtn').style.visibility=index===0?'hidden':'visible';
 $('skipBtn').style.visibility=index===4?'hidden':'visible';
 window.scrollTo(0,0);
}
document.querySelectorAll('.next').forEach(function(b){b.onclick=function(){show(index+1)}});
$('backBtn').onclick=function(){show(index-1)};
$('skipBtn').onclick=function(){if(window.confirm('Перейти в Реактор без этого разбора?'))goReactor()};
function goReactor(){
 var P=read();P.afterSky=P.afterSky||{};P.afterSky.completedAt=Date.now();P.afterSky.choice=selected||null;P.afterSky.choiceText=CHOICES.filter(function(x){return x[0]===selected}).map(function(x){return x[1]})[0]||null;
 if(!write(P)){alert('Не удалось сохранить выбор. Попробуй еще раз.');return}
 if(window.GRoute&&GRoute.advance){location.href=GRoute.advance();}else{location.href='reactor.html'}
}
$('enterReactor').onclick=function(){if(!selected){$('switchChoices').scrollIntoView({behavior:'smooth',block:'center'});$('switchChoices').classList.add('needs-choice');setTimeout(function(){$('switchChoices').classList.remove('needs-choice')},1200);return}goReactor()};
var P=read();$('stateMap').innerHTML=stateHtml(P);$('reactionMap').innerHTML=reactionHtml(P);$('routeMap').innerHTML=routeHtml(P);
var ld=P.desireLab||{},st=ld.state||{},d=stateData(P),lead=d.leaders[0]&&d.leaders[0].title;
if(st.behavior)$('checkQuestion').textContent='Ты узнаешь этот способ действия в своей жизни? В каких обстоятельствах он помогает, а в каких мешает?';
else if(lead)$('checkQuestion').textContent='В каких конкретных ситуациях это состояние включается чаще всего? Что происходит прямо перед ним?';
renderChoices();show(0);
})();