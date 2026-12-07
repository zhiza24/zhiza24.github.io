/* «Три зеркала»: персональное исследование трех наиболее выраженных защитных фоновых состояний.
   Ответы сохраняются в alch_v5_profile по мере ввода. Никаких диагнозов и принудительной позитивной замены убеждений. */
(function(w){
'use strict';
if(w.GThreeMirrors)return;
var KEY='alch_v5_profile';
function load(){try{return w.GPro?w.GPro.load():(JSON.parse(localStorage.getItem(KEY)||'{}')||{})}catch(e){return {}}}
function save(P){try{if(w.GPro)w.GPro.save(P);else localStorage.setItem(KEY,JSON.stringify(P));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tx(s){return String(s==null?'':s).replace(/\{([^|}]*)\|([^}]*)\}/g,function(_,m,f){return w.GG?w.GG(m,f):m})}
function profileData(){return w.GBGS16&&w.GBGS16.PROFILES||{}}
function getStates(P){
 var B=P.backgroundProfile&&P.backgroundProfile.backgroundState||{};
 var group=B.groups&&B.groups.protective||{};
 var families=Array.isArray(group.families)?group.families:[];
 var profiles=profileData();
 return families.filter(function(f){
   var p=profiles[f.id];
   return f&&p&&p.group==='protective'&&p.cat==='lead'&&Number(f.points)>0;
 }).sort(function(a,b){
   return (Number(b.points)||0)-(Number(a.points)||0)||(Number(b.share)||0)-(Number(a.share)||0);
 }).slice(0,3).map(function(f){
   var p=profiles[f.id];
   return {id:f.id,title:p.title,formula:p.formula||'',summary:p.summary||p.description||'',
     manifestations:Array.isArray(p.manifestations)?p.manifestations:[],
     echo:p.echo||'',direction:p.direction||'',cost:p.cost||'',
     points:Number(f.points)||0,share:Number(f.share)||0,
     evidence:Array.isArray(p.subs)?p.subs:[]};
 });
}
function blankAnswers(){return {example:'',rule:'',evidence:'',exception:'',alternative:''}}
function ensureDraft(P,states){
 var old=P.threeMirrors&&typeof P.threeMirrors==='object'?P.threeMirrors:{};
 var byId=old.byState&&typeof old.byState==='object'?old.byState:{};
 var next={};
 states.forEach(function(s){next[s.id]=Object.assign(blankAnswers(),byId[s.id]||{})});
 var ids=states.map(function(s){return s.id});
 if(!old.version||JSON.stringify(old.stateIds||[])!==JSON.stringify(ids)){
   old={version:1,stateIds:ids,byState:next,activeIndex:Math.min(Number(old.activeIndex)||0,Math.max(0,states.length-1)),updatedAt:Date.now()};
 }else{
   old.byState=next;old.activeIndex=Math.min(Number(old.activeIndex)||0,Math.max(0,states.length-1));
 }
 P.threeMirrors=old;
 return old;
}
function css(){
 if(document.getElementById('tm-css'))return;
 var s=document.createElement('style');s.id='tm-css';
 s.textContent=
 '.tm{color:#f4ecdf}.tm h1{font:700 32px/1.1 "Cormorant Garamond",Georgia,serif;color:#f0c870;text-align:center;margin:14px 0}.tm .tm-lead{font-size:16px;line-height:1.6;color:#e4d3b7;text-align:center}.tm .tm-note{border:1px solid rgba(201,162,74,.35);background:linear-gradient(145deg,#241a10,#120d08);border-radius:16px;padding:14px;margin:14px 0;color:#e8d9bf;font-size:14px;line-height:1.5}.tm .tm-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:18px 0}.tm .tm-tab{min-width:0;border:1px solid #80602e;border-radius:12px;background:#20170e;color:#e9d8b8;padding:10px 5px;font:700 13px Manrope,sans-serif;cursor:pointer}.tm .tm-tab.active{background:linear-gradient(#f5d68a,#d5a64d);color:#2a1908;border-color:#f0c870}.tm .tm-tab small{display:block;font:500 11px Manrope,sans-serif;opacity:.8;margin-top:3px}.tm .tm-panel{border:1px solid #75572c;border-radius:18px;background:linear-gradient(160deg,#2b2016,#120e0a);padding:16px 14px;margin:12px 0}.tm .tm-k{font:800 11px Manrope,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#c9a24a;text-align:center}.tm .tm-state-title{font:700 28px/1.15 "Cormorant Garamond",Georgia,serif;color:#ffe1a0;text-align:center;margin:8px 0}.tm .tm-state-summary{font-size:15px;line-height:1.55;color:#e7d8bd}.tm .tm-meter{height:5px;border-radius:5px;background:#46331c;overflow:hidden;margin:12px 0 18px}.tm .tm-meter i{display:block;height:100%;background:linear-gradient(90deg,#9a6b2b,#f0c870)}.tm .tm-section{border-top:1px solid rgba(201,162,74,.2);padding-top:14px;margin-top:15px}.tm .tm-section h2{font:700 22px/1.2 "Cormorant Garamond",Georgia,serif;color:#f0c870;margin:0 0 7px}.tm .tm-section p{font-size:14px;line-height:1.5;color:#e2d2b8;margin:6px 0}.tm .tm-quote{padding:10px 12px;border-left:2px solid #c9a24a;background:rgba(201,162,74,.08);border-radius:0 10px 10px 0;color:#f5e6c8;font-size:14px;line-height:1.5;margin:8px 0}.tm .tm-label{display:block;font:700 13px Manrope,sans-serif;color:#f0d18a;margin:12px 0 6px}.tm textarea{width:100%;min-height:72px;resize:vertical;box-sizing:border-box;border:1px solid #775a30;border-radius:11px;background:#100c08;color:#fff4df;padding:11px;font:500 14px/1.5 Manrope,sans-serif;outline:none}.tm textarea:focus{border-color:#e4bd67;box-shadow:0 0 0 2px rgba(228,189,103,.12)}.tm .tm-options{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tm .tm-chip{border:1px solid rgba(201,162,74,.42);border-radius:999px;background:rgba(201,162,74,.08);color:#e8d8ba;padding:7px 10px;font:500 12px/1.35 Manrope,sans-serif;cursor:pointer;text-align:left}.tm .tm-open{border:0;background:none;color:#bfa77f;text-decoration:underline;font:500 12px Manrope,sans-serif;padding:5px 0;cursor:pointer}.tm .tm-save{font:500 11px Manrope,sans-serif;color:#a99470;text-align:right;min-height:16px}.tm .tm-actions{display:flex;gap:8px;margin-top:18px}.tm .tm-actions button{flex:1;min-width:0;min-height:48px;border-radius:12px;border:1px solid #9e783a;background:#20170e;color:#f4ecdf;font:700 14px Manrope,sans-serif;padding:9px}.tm .tm-actions .primary{background:linear-gradient(#f5d68a,#d5a64d);color:#2a1908;border:0}.tm .tm-final{border:1px solid #8a6a38;background:linear-gradient(145deg,#2b2016,#120e0a);border-radius:16px;padding:14px;margin:12px 0}.tm .tm-final h2{font:700 23px "Cormorant Garamond",Georgia,serif;color:#f0c870;margin:0 0 6px}.tm .tm-final p{font-size:14px;line-height:1.5;color:#e7d8bd;margin:5px 0}.tm .tm-final button{margin-top:8px;border:1px solid #80602e;border-radius:999px;background:#20170e;color:#f0d18a;padding:7px 12px;font:700 12px Manrope,sans-serif}.tm .tm-footer{font-size:12px;line-height:1.5;color:#bfa77f;text-align:center;margin:12px 0}@media(min-width:560px){.tm .tm-panel{padding:20px}.tm .tm-tabs{gap:10px}.tm .tm-tab{font-size:14px}}';
 document.head.appendChild(s);
}
function diaryEntry(P,states,draft){
 var parts=[],answers=[];
 states.forEach(function(s,i){
  var a=draft.byState[s.id]||blankAnswers();
  parts.push('<h3>'+esc((i+1)+'. '+tx(s.title))+'</h3>');
  [['Как проявляется',a.example],['Привычное правило',a.rule],['Что говорит в его пользу',a.evidence],['Что не вписывается или остается неизвестным',a.exception],['Более точный взгляд',a.alternative]].forEach(function(pair){
    parts.push('<p><b>'+esc(pair[0])+':</b> '+esc(pair[1]||'Вопрос оставлен открытым')+'</p>');
    if(pair[1])answers.push(tx(s.title)+' · '+pair[0]+': '+pair[1]);
  });
 });
 var lead=states.length===3?'Исследованы три наиболее выраженных защитных фоновых состояния по твоим ответам.':states.length?'По имеющимся ответам выделено состояний: '+states.length+'. Недостающие состояния не добавляли искусственно.':'В исследовании пока недостаточно данных, чтобы выделить ведущие состояния.';
 return {
  id:'three_mirrors',step:'slot.html?id=three_mirrors',title:'Три зеркала',passed:'Три зеркала',
  lead:lead,strong:'В трех разборах собраны твои наблюдения о знакомых реакциях и правилах, которые могут за ними стоять.',
  insight:'Это не ярлыки и не окончательные выводы. Важны твои примеры, контрпримеры и собственные формулировки.',
  insightMore:parts.join(''),answers:answers,at:Date.now()
 };
}
function mount(box){
 css();
 var P=load(),states=getStates(P),draft=ensureDraft(P,states),root=null;
 function persist(){
  P=load();var d=P.threeMirrors&&P.threeMirrors.version===1?P.threeMirrors:draft;
  d.byState=d.byState||{};
  states.forEach(function(s){d.byState[s.id]=Object.assign(blankAnswers(),d.byState[s.id]||{},draft.byState&&draft.byState[s.id]||{});});
  d.activeIndex=draft.activeIndex;d.updatedAt=Date.now();P.threeMirrors=d;
  var ok=save(P);draft=d;
  var n=box.querySelector('.tm-save');if(n)n.textContent=ok?'Сохраняется автоматически':'Не удалось сохранить — проверь память браузера';
  return ok;
 }
 function current(){return states[draft.activeIndex]||states[0]}
 function field(label,key,placeholder,options){
  var a=draft.byState[current().id]||blankAnswers(),v=a[key]||'';
  var chips=(options||[]).map(function(x){return '<button type="button" class="tm-chip" data-add="'+esc(x)+'" data-field="'+key+'">'+esc(tx(x))+'</button>'}).join('');
  return '<label class="tm-label" for="tm-'+key+'">'+label+'</label><textarea id="tm-'+key+'" data-field="'+key+'" rows="3" placeholder="'+esc(placeholder)+'">'+esc(v)+'</textarea>'+
   (chips?'<div class="tm-options">'+chips+'</div>':'')+
   '<button type="button" class="tm-open" data-open="'+key+'">Оставить вопрос открытым</button>';
 }
 function render(){
  P=load();states=getStates(P);draft=ensureDraft(P,states);var count=states.length;
  if(!count){renderNoData();return}
  var s=current(),a=draft.byState[s.id]||blankAnswers(),index=draft.activeIndex;
  var tabs=states.map(function(x,i){return '<button type="button" class="tm-tab '+(i===index?'active':'')+'" data-index="'+i+'">'+(i+1)+' · Зеркало<small>'+esc(tx(x.title))+'</small></button>'}).join('');
  var examples=s.manifestations.slice(0,3);
  var html='<div class="tm"><span class="tag">Точка А · Исследование</span><h1>Три зеркала</h1><p class="tm-lead">'+(count===3?'Три состояния, которые чаще других проявились в твоих ответах.':'В ответах выделились '+count+' состояния. Не будем додумывать недостающие.')+' Посмотри на каждое без попытки спорить с собой или немедленно его изменить.</p>'+
   '<div class="tm-note">Это не диагноз и не характеристика личности. Мы рассматриваем повторяющиеся реакции как гипотезы: они могут быть точными в одних обстоятельствах и не подходить к другим. Можно согласиться, уточнить или оставить вопрос открытым.</div>'+
   '<div class="tm-tabs">'+tabs+'</div><div class="tm-panel"><div class="tm-k">Зеркало '+(index+1)+' из '+count+'</div><h2 class="tm-state-title">'+esc(tx(s.title))+'</h2><p class="tm-state-summary">'+esc(tx(s.summary))+'</p>'+
   '<div class="tm-meter"><i style="width:'+Math.round((index+1)/count*100)+'%"></i></div>'+
   '<section class="tm-section"><h2>1. Узнать знакомую реакцию</h2><p>В каких недавних ситуациях ты замечал(а) что-то похожее? Не обязательно искать большой эпизод — подойдет обычный разговор, решение или мысль.</p>'+
   (s.echo?'<div class="tm-quote">Внутренний голос: «'+esc(tx(s.echo))+'»</div>':'')+
   (examples.length?'<p>В ответах могли проявляться такие варианты:</p><div class="tm-options">'+examples.map(function(x){return '<button type="button" class="tm-chip" data-add="'+esc(x)+'" data-field="example">'+esc(tx(x))+'</button>'}).join('')+'</div>':'')+
   field('Мой пример','example','Опиши ситуацию своими словами. Можно коротко.')+
   '</section><section class="tm-section"><h2>2. Какое правило звучит внутри?</h2><p>Когда возникает эта реакция, какое заключение о себе, людях или жизни кажется очевидным?</p>'+
   '<div class="tm-quote">Возможная формулировка: «'+esc(tx(s.formula))+'»</div>'+
   field('Мое привычное правило','rule','Запиши свою формулировку или измени предложенную.',[s.formula,s.echo].filter(Boolean))+
   '</section><section class="tm-section"><h2>3. Проверить это правило</h2><p>Не нужно доказывать, что оно неверно. Сначала посмотри на факты с обеих сторон.</p>'+
   field('Что говорит в пользу этой мысли?','evidence','Какие конкретные события ты вспоминаешь?')+
   field('Что не вписывается? Были ли исключения?','exception','Когда было иначе? От чего это зависело?',['Были случаи, когда все складывалось иначе.','Это зависит от конкретной ситуации и людей.','Пока не нахожу исключений.'])+
   '</section><section class="tm-section"><h2>4. Найти более точный взгляд</h2><p>Как можно описать ситуацию так, чтобы учесть факты, но не превращать одну реакцию в универсальное правило? Не обязательно искать позитивную формулировку.</p>'+
   field('Мой более точный взгляд','alternative','Можно написать свою версию или пока оставить вопрос открытым.',['Это первая мысль, а не доказанный факт.','Даже если часть этого верна, она не описывает всю ситуацию.','Мне пока не хватает данных, чтобы сделать вывод.'])+
   '</section><div class="tm-save">Ответы сохраняются автоматически</div><div class="tm-actions">'+
   '<button type="button" id="tm-prev" '+(index===0?'disabled':'')+'>Назад</button>'+
   '<button type="button" class="primary" id="tm-next">'+(index===count-1?(count===3?'Посмотреть все три зеркала':'Посмотреть итог'):'Следующее зеркало')+'</button></div></div>'+
   '<p class="tm-footer">Можно вернуться к любому зеркалу и изменить ответы. Пропущенный вопрос не нужно заполнять ради завершения.</p></div>';
  box.innerHTML=html;bind();
 }
 function bind(){
  box.querySelectorAll('[data-field]').forEach(function(el){
   if(el.tagName==='TEXTAREA')el.oninput=function(){var s=current();draft.byState[s.id]=draft.byState[s.id]||blankAnswers();draft.byState[s.id][el.dataset.field]=el.value;persist()};
  });
  box.querySelectorAll('[data-add]').forEach(function(b){b.onclick=function(){
   var key=b.dataset.field,s=current(),a=draft.byState[s.id]||blankAnswers(),el=box.querySelector('[data-field="'+key+'"]');
   if(!el)return;
   var value=tx(b.dataset.add),old=el.value.trim();
   el.value=old?(old.indexOf(value)>=0?old:old+'\n'+value):value;
   a[key]=el.value;draft.byState[s.id]=a;persist();
  }});
  box.querySelectorAll('[data-open]').forEach(function(b){b.onclick=function(){
   var key=b.dataset.open,s=current(),a=draft.byState[s.id]||blankAnswers(),el=box.querySelector('[data-field="'+key+'"]');
   if(!el)return;el.value='Пока оставлю этот вопрос открытым.';a[key]=el.value;draft.byState[s.id]=a;persist();
  }});
  box.querySelectorAll('[data-index]').forEach(function(b){b.onclick=function(){persist();draft.activeIndex=+b.dataset.index;persist();render()}});
  var prev=box.querySelector('#tm-prev');if(prev)prev.onclick=function(){persist();draft.activeIndex=Math.max(0,draft.activeIndex-1);persist();render()};
  var next=box.querySelector('#tm-next');if(next)next.onclick=function(){persist();if(draft.activeIndex<states.length-1){draft.activeIndex++;persist();render()}else renderSummary()};
 }
 function renderNoData(){
  box.innerHTML='<div class="tm"><span class="tag">Точка А · Исследование</span><h1>Три зеркала</h1><p class="tm-lead">В сохраненных ответах пока недостаточно данных, чтобы честно выделить ведущие состояния.</p><div class="tm-note">Не будем придумывать тебе три состояния или подставлять общие характеристики. Можно продолжить путь и вернуться к исследованию фонового состояния позже.</div><button type="button" class="next" id="tm-no-data">Продолжить путь</button></div>';
  box.querySelector('#tm-no-data').onclick=function(){finishAndAdvance(true)};
 }
 function renderSummary(){
  var html='<div class="tm"><span class="tag">Точка А · Итог</span><h1>Что показали зеркала</h1><p class="tm-lead">Ты можешь вернуться к любому состоянию, дополнить ответы или оставить часть вопросов открытыми.</p>';
  states.forEach(function(s,i){var a=draft.byState[s.id]||blankAnswers();
   html+='<section class="tm-final"><h2>'+(i+1)+'. '+esc(tx(s.title))+'</h2>'+
    '<p><b>Пример:</b> '+esc(a.example||'Вопрос оставлен открытым')+'</p>'+
    '<p><b>Привычное правило:</b> '+esc(a.rule||'Вопрос оставлен открытым')+'</p>'+
    '<p><b>Проверка:</b> '+esc(a.evidence||'Не записано')+' '+esc(a.exception||'')+'</p>'+
    '<p><b>Более точный взгляд:</b> '+esc(a.alternative||'Вопрос оставлен открытым')+'</p>'+
    '<button type="button" data-edit="'+i+'">Вернуться к этому зеркалу</button></section>';
  });
  html+='<div class="tm-note">В дневнике сохранится полный разбор: твои примеры, исходные правила, факты, исключения и новые формулировки. Ответы останутся на этом устройстве.</div><button type="button" class="next" id="tm-finish">Завершить и продолжить путь</button><p class="tm-footer">Дальше по маршруту — карта исходного положения, затем вход в Точку Б и «Небо желаний».</p></div>';
  box.innerHTML=html;
  box.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){draft.activeIndex=+b.dataset.edit;persist();render()}});
  box.querySelector('#tm-finish').onclick=function(){finishAndAdvance(false)};
 }
 function finishAndAdvance(noData){
  P=load();draft=P.threeMirrors||draft;draft.completedAt=Date.now();draft.noData=!!noData;draft.updatedAt=Date.now();P.threeMirrors=draft;save(P);
  if(w.GResultCard&&typeof w.GResultCard.saveToDiary==='function'){
   var entry=diaryEntry(P,states,draft);
   if(noData){entry.lead='В сохраненных ответах пока недостаточно данных, чтобы выделить ведущие фоновые состояния. Выводы не подменялись предположениями.';entry.insightMore='<p>Игрок продолжил маршрут без персонального разбора, поскольку в результатах не было достаточно данных.</p>'}
   w.GResultCard.saveToDiary(entry);
  }
  var next=w.GRoute&&w.GRoute.advance?w.GRoute.advance():'tasks.html';
  location.href=next||'tasks.html';
 }
 render();
}
w.GThreeMirrors={mount:mount,getStates:getStates};
})(window);