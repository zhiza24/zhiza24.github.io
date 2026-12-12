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
var ESSENCE={
 NT:{title:'Когда ошибка становится выводом о себе',summary:'В сложной ситуации внимание может быстро переключаться с того, что произошло, на то, что это будто бы говорит о тебе. Тогда один промах или чужая реакция начинают весить больше конкретных обстоятельств.',focus:'Что ты в этот момент заключаешь о себе? И какие факты относятся к ситуации, а не к твоей ценности?'},
 RZ:{title:'Когда ожидание гаснет раньше времени',summary:'Если результат задерживается или человек отвечает не так, как хотелось, может появиться желание перестать рассчитывать и эмоционально отойти. Это иногда бережет от повторного разочарования, но может заставить завершить историю раньше, чем появились новые данные.',focus:'В какой момент ты перестаешь ждать и вкладываться? Что уже известно к этому моменту, а что пока только предполагается?'},
 ZH:{title:'Когда невысказанное копится внутри',summary:'Если вклад или потребность остаются незамеченными, может расти ощущение несправедливости. Вместо прямого разговора иногда остаются терпение, обида или дистанция — и окружающие не всегда понимают, чего ты ждешь.',focus:'Что тебе важно получить или изменить? Было ли это сказано прямо и понятно?'},
 SR:{title:'Когда неопределенность забирает внимание',summary:'Когда нет ясного ответа, внимание может уходить на поиск рисков и просчет того, что способно пойти не так. Подготовка дает ощущение контроля, но решение иногда откладывается до полной уверенности, которой может не быть.',focus:'Какая ясность тебе действительно нужна для следующего шага, а какую невозможно получить заранее?'},
 ZS:{title:'Когда свое откладывается ради чужого',summary:'Ты можешь быстро замечать ожидания других и подстраиваться, чтобы сохранить контакт и не разочаровать. Это помогает ладить, но собственные желания рискуют постоянно ждать своей очереди.',focus:'Чего ты сам хочешь в этой ситуации, если на минуту отложить ожидания окружающих?'},
 TI:{title:'Когда спокойствие зависит от контроля',summary:'Если ситуация выходит из привычного плана, может возникать импульс настоять, ускорить или взять управление на себя. Так проще вернуть определенность, но не всегда остается место для чужой позиции и совместного решения.',focus:'Что здесь действительно требует твоего контроля, а где можно прояснить позиции и договориться?'}
};
function crossThreads(P){
 var im=P.im||P.modules&&P.modules.im&&P.modules.im.result||{};
 return (Array.isArray(im.threads)?im.threads:[]).filter(function(x){return x&&x.text}).slice(0,3);
}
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
   var human=ESSENCE[f.id]||{title:'Повторяющийся способ реагировать',summary:'В нескольких ситуациях проявился похожий ход реакции. Посмотри, в каких обстоятельствах он действительно тебе знаком, а где не подходит.',focus:'Что общего у этих ситуаций и что в них различается?'};
   var evidence=Array.isArray(f.evidence)?f.evidence:[];
   var spheres=evidence.map(function(x){return x&&x.sphere||''}).filter(Boolean).filter(function(x,i,a){return a.indexOf(x)===i});
   return {id:f.id,title:human.title,summary:human.summary,focus:human.focus,points:Number(f.points)||0,share:Number(f.share)||0,evidence:evidence,spheres:spheres};
 });
}
function blankAnswers(){return {example:'',rule:'',evidence:'',exception:'',alternative:''}}
function ensureDraft(P,states){
 var old=P.threeMirrors&&typeof P.threeMirrors==='object'?P.threeMirrors:{};
 var byId=old.byState&&typeof old.byState==='object'?old.byState:{};
 var next={};
 states.forEach(function(s){next[s.id]=Object.assign(blankAnswers(),byId[s.id]||{})});
 var synthesis=old.synthesis&&typeof old.synthesis==='object'?old.synthesis:{};
 var ids=states.map(function(s){return s.id});
 if(!old.version||JSON.stringify(old.stateIds||[])!==JSON.stringify(ids)){
   old={version:1,stateIds:ids,byState:next,synthesis:synthesis,activeIndex:Math.min(Number(old.activeIndex)||0,Math.max(0,states.length-1)),updatedAt:Date.now()};
 }else{
   old.byState=next;old.synthesis=synthesis;old.activeIndex=Math.min(Number(old.activeIndex)||0,Math.max(0,states.length-1));
 }
 P.threeMirrors=old;
 return old;
}
function css(){
 if(document.getElementById('tm-css'))return;
 var s=document.createElement('style');s.id='tm-css';
 s.textContent=
 '.tm .tm-state-title,.tm .tm-state-summary{color:#fff!important;text-shadow:none!important}.tm .tm-section p{color:#f4ead7!important;text-shadow:none!important}.tm h1{font:700 32px/1.1 "Cormorant Garamond",Georgia,serif;color:#f0c870;text-align:center;margin:14px 0}.tm .tm-lead{font-size:16px;line-height:1.6;color:#e4d3b7;text-align:center}.tm .tm-note{border:1px solid rgba(201,162,74,.35);background:linear-gradient(145deg,#3a2a18,#2a1e10);border-radius:16px;padding:14px;margin:14px 0;color:#fff!important;font-size:14px;line-height:1.5}.tm .tm-note p,.tm .tm-panel p,.tm .tm-section p,.tm .tm-state-summary,.tm .tm-quote,.tm .tm-final p{color:#fff}.tm .tm-chip{color:#fff}.tm .tm-lead{color:#fff}.tm .tm-note p,.tm .tm-note li,.tm .tm-note span,.tm .tm-note small,.tm .tm-panel p,.tm .tm-panel li,.tm .tm-panel span,.tm .tm-panel small,.tm .tm-section p,.tm .tm-section li,.tm .tm-section span,.tm .tm-section small,.tm .tm-final p,.tm .tm-final li,.tm .tm-final span,.tm .tm-final small{color:#f4ead7!important;text-shadow:none!important}.tm .tm-section h2,.tm .tm-section h3,.tm .tm-panel h2,.tm .tm-panel h3,.tm .tm-final h2,.tm .tm-final h3{color:#f2d18e!important}.tm .tm-label,.tm .tm-k{color:#e4bd72!important}.tm .tm-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;margin:18px 0}.tm .tm-tab{min-width:0;border:1px solid #80602e;border-radius:12px;background:#20170e;color:#e9d8b8;padding:10px 5px;font:700 13px Manrope,sans-serif;cursor:pointer}.tm .tm-tab.active{background:linear-gradient(#f5d68a,#d5a64d);color:#2a1908;border-color:#f0c870}.tm .tm-tab small{display:block;font:500 11px Manrope,sans-serif;opacity:.8;margin-top:3px}.tm .tm-panel{border:1px solid #75572c;border-radius:18px;background:linear-gradient(160deg,#5a4a38,#4a3a28);padding:16px 14px;margin:12px 0;color:#fff!important}.tm .tm-k{font:800 11px Manrope,sans-serif;letter-spacing:.13em;text-transform:uppercase;color:#c9a24a;text-align:center}.tm .tm-state-title{font:700 28px/1.15 "Cormorant Garamond",Georgia,serif;color:#fff!important;text-align:center;margin:8px 0}.tm .tm-state-summary{font-size:15px;line-height:1.55;color:#fff!important}.tm .tm-meter{height:5px;border-radius:5px;background:#46331c;overflow:hidden;margin:12px 0 18px}.tm .tm-meter i{display:block;height:100%;background:linear-gradient(90deg,#9a6b2b,#f0c870)}.tm .tm-section{border-top:1px solid rgba(201,162,74,.2);padding-top:14px;margin-top:15px}.tm .tm-section h2{font:700 22px/1.2 "Cormorant Garamond",Georgia,serif;color:#f0c870;margin:0 0 7px}.tm .tm-section p{font-size:14px;line-height:1.5;color:#fff!important;margin:6px 0;position:relative;z-index:3}.tm .tm-quote{padding:10px 12px;border-left:2px solid #c9a24a;background:rgba(201,162,74,.08);border-radius:0 10px 10px 0;color:#fff;font-size:14px;line-height:1.5;margin:8px 0}.tm .tm-label{display:block;font:700 13px Manrope,sans-serif;color:#f0d18a;margin:12px 0 6px}.tm textarea{width:100%;min-height:72px;resize:vertical;box-sizing:border-box;border:1px solid #775a30;border-radius:11px;background:#100c08;color:#fff4df;padding:11px;font:500 14px/1.5 Manrope,sans-serif;outline:none}.tm textarea:focus{border-color:#e4bd67;box-shadow:0 0 0 2px rgba(228,189,103,.12)}.tm .tm-options{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.tm .tm-chip{border:1px solid rgba(201,162,74,.42);border-radius:999px;background:rgba(201,162,74,.08);color:#e8d8ba;padding:7px 10px;font:500 12px/1.35 Manrope,sans-serif;cursor:pointer;text-align:left}.tm .tm-open{border:0;background:none;color:#bfa77f;text-decoration:underline;font:500 12px Manrope,sans-serif;padding:5px 0;cursor:pointer}.tm .tm-save{font:500 11px Manrope,sans-serif;color:#a99470;text-align:right;min-height:16px}.tm .tm-actions{display:flex;gap:8px;margin-top:18px}.tm .tm-actions button{flex:1;min-width:0;min-height:48px;border-radius:12px;border:1px solid #9e783a;background:#20170e;color:#f4ecdf;font:700 14px Manrope,sans-serif;padding:9px}.tm .tm-actions .primary{background:linear-gradient(#f5d68a,#d5a64d);color:#2a1908;border:0}.tm .tm-final{border:1px solid #8a6a38;background:linear-gradient(145deg,#2b2016,#120e0a);border-radius:16px;padding:14px;margin:12px 0}.tm .tm-final h2{font:700 23px "Cormorant Garamond",Georgia,serif;color:#f0c870;margin:0 0 6px}.tm .tm-final p{font-size:14px;line-height:1.5;color:#fff;margin:5px 0}.tm .tm-final button{margin-top:8px;border:1px solid #80602e;border-radius:999px;background:#20170e;color:#f0d18a;padding:7px 12px;font:700 12px Manrope,sans-serif}.tm .tm-footer{font-size:12px;line-height:1.5;color:#bfa77f;text-align:center;margin:12px 0}@media(min-width:560px){.tm .tm-panel{padding:20px}.tm .tm-tabs{gap:10px}.tm .tm-tab{font-size:14px}}';

 s.textContent +=
 '.tm .tm-note,.tm .tm-panel,.tm .tm-final{background:linear-gradient(150deg,#3a2a18,#17110b)!important;color:#f7eddb!important}'+
 '.tm .tm-note p,.tm .tm-note b,.tm .tm-note strong,.tm .tm-panel p,.tm .tm-section p,.tm .tm-final p,.tm .tm-lead,.tm .tm-state-summary,.tm .tm-footer{color:#f4ead7!important;text-shadow:none!important}'+
 '.tm .tm-section h2,.tm .tm-final h2,.tm .tm-note h3{color:#f2d18e!important}'+
 '.tm .tm-label{color:#f2d18e!important}'+
 '.tm .tm-chip{color:#f7eddb!important;background:#24190e!important;border-color:rgba(224,185,108,.6)!important}'+
 '.tm textarea{color:#fff4df!important;background:#100c08!important}'+
 '.tm .tm-tab{color:#f7eddb!important}';
 document.head.appendChild(s);
 var force=document.createElement('style');force.textContent='.tm .tm-panel,.tm .tm-panel *,.tm .tm-note,.tm .tm-note *,.tm .tm-state-title,.tm .tm-state-summary,.tm .tm-tab,.tm .tm-k,.tm .tm-footer{color:#fff!important}.tm .tm-section,.tm .tm-section *,.tm .tm-label,.tm textarea,.tm .tm-chip{color:#2a1908!important}';document.head.appendChild(force);
}
function researchContext(P){
 var L=P&&P.researchLedger||{},rows=L.rows||{},v=rows.valuesMain,b=rows.benefitMain;
 if(!v||!b)return '';
 var vr=v.raw||{},br=b.raw||{},vals=v.result&&v.result.inner||[],needs=b.result&&b.result.needs||[];
 var valueNames=vals.map(function(x){return x.name||x.value}).filter(Boolean);
 var goalV=vr.goal||'',goalB=br.goal||'';
 var A=L.analysis&&L.analysis.findings||[],sphereFinding=A.filter(function(x){return x.id==='values-benefit'})[0]||null;
 var same=!!(sphereFinding&&sphereFinding.sameSphere),comparable=!!(sphereFinding&&sphereFinding.comparableSpheres);
 var cross=A.filter(function(x){return x.id==='values-benefit'||x.id==='background-betray'});
 var html='<section class="tm-note"><b>Контекст выбранного направления</b>';
 if(goalV)html+='<p><b>Цель в исследовании ценностей:</b> '+esc(goalV)+'</p>';
 if(valueNames.length)html+='<p><b>Что важно сохранить:</b> '+esc(valueNames.join(' · '))+'</p>';
 if(goalB)html+='<p><b>Цель в исследовании потребностей:</b> '+esc(goalB)+'</p>';
 if(needs.length)html+='<p><b>Что должен поддержать результат:</b> '+esc(needs.join(' · '))+'</p>';
 var sphereNote=!sphereFinding?'Оба конструктора сохранены как самостоятельные исследования.':!comparable?'Для выбранных сфер нет надежного прямого соответствия между классификациями.':same?'Оба конструктора исследовали близкое направление.':'Конструкторы исследовали разные направления.';
 html+='<p>'+sphereNote+' Ценности и потребности описывают разные уровни, их не нужно складывать в единый балл или переносить выводы из одной сферы в другую. Используй их как контекст, когда будешь разбирать конкретные ситуации ниже.</p>';
 cross.forEach(function(x){html+='<p><b>'+esc(x.title)+':</b> '+esc(x.text||'')+'</p>'});
 return html+'</section>';
}
function diaryEntry(P,states,draft){
 var parts=[],answers=[],threads=crossThreads(P),syn=draft.synthesis||{};
 var L=P.researchLedger||{},rows=L.rows||{},v=rows.valuesMain,b=rows.benefitMain;
 if(v&&b){
  var vr=v.raw||{},br=b.raw||{},vn=(v.result&&v.result.inner||[]).map(function(x){return x.name||x.value}).filter(Boolean),bn=b.result&&b.result.needs||[];
  parts.push('<h3>Ценности и потребности выбранного направления</h3>');
  if(vr.goal)parts.push('<p><b>Цель в исследовании ценностей:</b> '+esc(vr.goal)+'</p>');
  if(vn.length)parts.push('<p><b>Приоритеты:</b> '+esc(vn.join(' · '))+'</p>');
  if(br.goal)parts.push('<p><b>Цель в исследовании потребностей:</b> '+esc(br.goal)+'</p>');
  if(bn.length)parts.push('<p><b>Потребности:</b> '+esc(bn.join(' · '))+'</p>');
  answers.push('Ценности и потребности выбранного направления сохранены как два самостоятельных слоя.');
 }
 var cross=L.analysis&&L.analysis.findings||[];
 cross.filter(function(x){return x.id==='values-benefit'||x.id==='background-betray'||x.id==='bridge-choice'}).forEach(function(x){parts.push('<h3>'+esc(x.title)+'</h3><p>'+esc(x.text||'')+'</p>')});
 states.forEach(function(s,i){
  var a=draft.byState[s.id]||blankAnswers();
  parts.push('<h3>'+esc((i+1)+'. '+tx(s.title))+'</h3>');
  parts.push('<p><b>Где проявлялось:</b> '+esc(s.spheres.join(', ')||'Сферы не уточнены')+'</p>');
  [['Как проявляется',a.example],['Привычное правило',a.rule],['Что говорит в его пользу',a.evidence],['Что не вписывается или остается неизвестным',a.exception],['Более точный взгляд',a.alternative]].forEach(function(pair){
    parts.push('<p><b>'+esc(pair[0])+':</b> '+esc(pair[1]||'Вопрос оставлен открытым')+'</p>');
    if(pair[1])answers.push(tx(s.title)+' · '+pair[0]+': '+pair[1]);
  });
 });
 if(threads.length){parts.push('<h3>Нить между исследованиями</h3>');threads.forEach(function(t){parts.push('<p><b>'+esc(t.title||'Связь')+':</b> '+esc(t.text)+'</p>')})}
 if(syn.commonThread)parts.push('<p><b>Что объединяет ситуации по твоему наблюдению:</b> '+esc(syn.commonThread)+'</p>');
 if(syn.nextChoice)parts.push('<p><b>Что хочется попробовать иначе:</b> '+esc(syn.nextChoice)+'</p>');
 var lead=states.length===3?'Сопоставлены три повторяющихся хода реакции и твои наблюдения о том, как они проявляются в жизни.':states.length?'По имеющимся ответам выделено ходов реакции: '+states.length+'. Недостающие не добавляли искусственно.':'В исследовании пока недостаточно данных, чтобы собрать персональную картину.';
 return {
  id:'three_mirrors',step:'slot.html?id=three_mirrors',title:'Три зеркала',passed:'Три зеркала',
  lead:lead,strong:threads.length?'В результатах игры проявились возможные переклички между разными сторонами твоего опыта. Их можно сверить с твоими примерами.':'В трех разборах собраны твои наблюдения. Общую закономерность ты сформулировал(а) сам(а), без автоматических догадок.',
  insight:'Персональное открытие строится на совпадениях между исследованиями и твоих собственных примерах. Возможные связи остаются гипотезами, а не окончательными выводами.',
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
  d.synthesis=Object.assign({},d.synthesis||{},draft.synthesis||{});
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
  var evidenceCount=s.evidence.length;
  var sphereText=s.spheres.length?' Сигналы отмечены в сферах: '+s.spheres.join(', ')+'.':'';
  var html='<div class="tm" style="color:#fff!important"><span class="tag">Точка А · Исследование</span><h1>Три зеркала</h1><p class="tm-lead">'+(count===3?'Мы сопоставили три наиболее заметных повторяющихся хода реакции.':'В ответах проявилось '+count+' повторяющихся хода. Недостающие не будем додумывать.')+' Здесь важны не названия тестов, а то, как эти ходы могут проявляться в твоей жизни.</p>'+
   '<div class="tm-note" style="color:#fff!important;background:#3a2a18">Это не диагноз и не характеристика личности. Мы рассматриваем повторяющиеся реакции как гипотезы: они могут быть точными в одних обстоятельствах и не подходить к другим. Можно согласиться, уточнить или оставить вопрос открытым.</div>'+researchContext(P)+
   '<div class="tm-tabs">'+tabs+'</div><div class="tm-panel" style="color:#fff!important"><div class="tm-k">Зеркало '+(index+1)+' из '+count+'</div><h2 class="tm-state-title">'+esc(tx(s.title))+'</h2><p class="tm-state-summary">'+esc(tx(s.summary))+'</p><p class="tm-footer">'+(evidenceCount?'Этот ход отмечен в '+evidenceCount+' ситуациях.'+esc(sphereText):'По этому ходу пока мало конкретных ситуационных сигналов.')+'</p>'+
   '<div class="tm-meter"><i style="width:'+Math.round((index+1)/count*100)+'%"></i></div>'+
   '<section class="tm-section" style="color:#2a1908!important"><h2>1. Узнать знакомую реакцию</h2><p>В каких недавних ситуациях ты замечал(а) что-то похожее? Не обязательно искать большой эпизод — подойдет обычный разговор, решение или мысль.</p>'+
   '<p>Вспомни конкретный момент, когда это могло проявиться. Важно не название состояния, а то, что ты сделал(а), подумал(а) или решил(а) в той ситуации.</p>'+
   field('Мой пример','example','Что произошло? Как ты отреагировал(а)? Что сделал(а) дальше.')+
   '</section><section class="tm-section" style="color:#2a1908!important"><h2>2. Какое правило звучит внутри?</h2><p>Когда возникает эта реакция, какое заключение о себе, людях или жизни кажется очевидным?</p>'+
   '<p>'+esc(tx(s.focus))+'</p>'+
   field('Мое привычное правило','rule','Какое негласное правило будто бы управляет твоим решением?')+
   '</section><section class="tm-section" style="color:#2a1908!important"><h2>3. Проверить это правило</h2><p>Не нужно доказывать, что оно неверно. Сначала посмотри на факты с обеих сторон.</p>'+
   field('Что говорит в пользу этой мысли?','evidence','Какие конкретные события ты вспоминаешь?')+
   field('Что не вписывается? Были ли исключения?','exception','Когда было иначе? От чего это зависело?',['Были случаи, когда все складывалось иначе.','Это зависит от конкретной ситуации и людей.','Пока не нахожу исключений.'])+
   '</section><section class="tm-section" style="color:#2a1908!important"><h2>4. Найти более точный взгляд</h2><p>Как можно описать ситуацию так, чтобы учесть факты, но не превращать одну реакцию в универсальное правило? Не обязательно искать позитивную формулировку.</p>'+
   field('Мой более точный взгляд','alternative','Можно написать свою версию или пока оставить вопрос открытым.',['Это первая мысль, а не доказанный факт.','Даже если часть этого верна, она не описывает всю ситуацию.','Мне пока не хватает данных, чтобы сделать вывод.'])+
   '</section><div class="tm-save">Ответы сохраняются автоматически</div><div class="tm-actions">'+
   '<button type="button" id="tm-prev" '+(index===0?'disabled':'')+'>Назад</button>'+
   '<button type="button" class="primary" id="tm-next">'+(index===count-1?(count===3?'Посмотреть все три зеркала':'Посмотреть итог'):'Следующее зеркало')+'</button></div></div>'+
   '<p class="tm-footer">Можно вернуться к любому зеркалу и изменить ответы. Пропущенный вопрос не нужно заполнять ради завершения.</p></div>';
  box.innerHTML='<style>.tm .tm-panel,.tm .tm-panel *,.tm .tm-note,.tm .tm-note *,.tm .tm-state-title,.tm .tm-state-summary,.tm .tm-tab{color:#fff!important}.tm .tm-section,.tm .tm-section *,.tm .tm-label,.tm textarea{color:#2a1908!important}</style><style>.tm .tm-panel,.tm .tm-panel *,.tm .tm-note,.tm .tm-note *,.tm .tm-state-title,.tm .tm-state-summary,.tm .tm-k,.tm .tm-footer,.tm h2,.tm p,.tm .tm-tab{color:#fff!important;text-shadow:none!important}.tm .tm-section p{color:#f4ead7!important;text-shadow:none!important}.tm .tm-label{color:#f2d18e!important;text-shadow:none!important}.tm textarea{color:#fff4df!important;text-shadow:none!important}.tm .tm-tab.active{color:#2a1908!important}</style>'+html;bind();
 }
 function bind(){
 setTimeout(function(){document.querySelectorAll('.tm-panel,.tm-panel *,.tm-note,.tm-note *,.tm-state-title,.tm-state-summary,.tm-tab').forEach(function(el){el.style.color='#fff'});document.querySelectorAll('.tm-section,.tm-section *,.tm-label,textarea').forEach(function(el){el.style.color='#2a1908'})},100);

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
  var html='<div class="tm" style="color:#fff!important"><span class="tag">Точка А · Итог</span><h1>Что показали зеркала</h1><p class="tm-lead">Ты можешь вернуться к любому состоянию, дополнить ответы или оставить часть вопросов открытыми.</p>';
  states.forEach(function(s,i){var a=draft.byState[s.id]||blankAnswers();
   html+='<section class="tm-final"><h2>'+(i+1)+'. '+esc(tx(s.title))+'</h2>'+
    '<p><b>Пример:</b> '+esc(a.example||'Вопрос оставлен открытым')+'</p>'+
    '<p><b>Привычное правило:</b> '+esc(a.rule||'Вопрос оставлен открытым')+'</p>'+
    '<p><b>Проверка:</b> '+esc(a.evidence||'Не записано')+' '+esc(a.exception||'')+'</p>'+
    '<p><b>Более точный взгляд:</b> '+esc(a.alternative||'Вопрос оставлен открытым')+'</p>'+
    '<button type="button" data-edit="'+i+'">Вернуться к этому зеркалу</button></section>';
  });
  var Pnow=load(),threads=crossThreads(Pnow),syn=draft.synthesis||{};
  html+='<section class="tm-final"><h2>Нить между зеркалами</h2>'+
   (threads.length?threads.map(function(t){return '<p><b>'+esc(t.title||'Связь между исследованиями')+':</b> '+esc(t.text)+'</p>'}).join(''):'<p>Пока не хватает данных, чтобы показать надежную перекличку между исследованиями. Не будем подменять ее догадкой.</p>')+
   '<p>Посмотри на три истории вместе. Что в них повторяется именно у тебя — не в названиях результатов, а в моменте выбора?</p>'+
   '<label class="tm-label" for="tm-common">Что объединяет эти ситуации?</label><textarea id="tm-common" data-synthesis="commonThread" rows="3" placeholder="Своя мысль, наблюдение или пока открытый вопрос">'+esc(syn.commonThread||'')+'</textarea>'+
   '<label class="tm-label" for="tm-choice">Что теперь хочется попробовать иначе?</label><textarea id="tm-choice" data-synthesis="nextChoice" rows="3" placeholder="Не обещание себе, а один возможный новый выбор">'+esc(syn.nextChoice||'')+'</textarea></section>'+
   '<div class="tm-note" style="color:#fff!important;background:#3a2a18">В дневнике сохранятся твои примеры, правила, факты, исключения, личная нить и связи с другими исследованиями. Ответы останутся на этом устройстве.</div><button type="button" class="next" id="tm-finish">Завершить и продолжить путь</button><p class="tm-footer">Можно вернуться к любому зеркалу и дополнить исследование позже.</p></div>';
  box.innerHTML=html;
  box.querySelectorAll('[data-edit]').forEach(function(b){b.onclick=function(){draft.activeIndex=+b.dataset.edit;persist();render()}});
  box.querySelectorAll('[data-synthesis]').forEach(function(el){el.oninput=function(){draft.synthesis=draft.synthesis||{};draft.synthesis[el.dataset.synthesis]=el.value;persist()}});
  box.querySelector('#tm-finish').onclick=function(){persist();finishAndAdvance(false)};
 }
 function finishAndAdvance(noData){
  P=load();draft=P.threeMirrors||draft;draft.completedAt=Date.now();draft.noData=!!noData;draft.updatedAt=Date.now();P.threeMirrors=draft;
  if(!save(P)){var saveError=box.querySelector('.tm-save');if(saveError)saveError.textContent='Не удалось сохранить исследование. Проверь память браузера и попробуй еще раз.';return}
  if(w.GResultCard&&typeof w.GResultCard.saveToDiary==='function'){
   try{var entry=diaryEntry(P,states,draft);
    if(noData){entry.lead='В сохраненных ответах пока недостаточно данных, чтобы выделить ведущие фоновые состояния. Выводы не подменялись предположениями.';entry.insightMore='<p>Игрок продолжил маршрут без персонального разбора, поскольку в результатах не было достаточно данных.</p>'}
    w.GResultCard.saveToDiary(entry);
   }catch(e){}
  }
  /* Завершаем именно экран «Три зеркала» и проверяем, что маршрут сдвинулся. */
  var routeStep='slot.html?id=three_mirrors';
  if(w.GRoute&&w.GRoute.complete)w.GRoute.complete(routeStep,P);
  var next=w.GRoute&&w.GRoute.resume?w.GRoute.resume():'map.html';
  if(!next||next===routeStep){
   var routeError=box.querySelector('.tm-save');
   if(routeError)routeError.textContent='Ответы сохранены, но маршрут не подтвердил переход. Обнови экран и попробуй продолжить еще раз.';
   return;
  }
  location.href=next;
 }
 render();
}
w.GThreeMirrors={mount:mount,getStates:getStates};
})(window);