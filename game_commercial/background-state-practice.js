/* Практика работы с фоновыми состояниями. Отдельные данные, исходный тест не меняется. */
(function(){
'use strict';
var host=document.getElementById('tasks');
if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile';
var STATES={
 NT:{title:'Со мной что-то не так',to:'Самоценность и принятие себя',actions:['Отдели факт от вывода о себе: запиши, что произошло, без оценки себя','Вспомни один свой результат и признай свой вклад в него','Сделай небольшой шаг, не пытаясь никому доказать свою ценность','Прими добрые слова без оправданий и обесценивания']},
 RZ:{title:'Разочарование',to:'Доверие к жизни и новым возможностям',actions:['Выбери один небольшой шаг к тому, чего тебе хочется','Заметь, что сегодня получилось, даже если результат небольшой','Уточни ожидания вместо того, чтобы заранее ждать неудачи','Разреши себе порадоваться тому хорошему, что уже произошло']},
 ZH:{title:'Жертва',to:'Авторство и право выбирать',actions:['Сделай для себя одно небольшое дело, не откладывая его ради чужих задач','Сформулируй и прямо озвучь одну конкретную просьбу','Определи, что в этой ситуации зависит от тебя, и выбери один шаг','Откажись от лишнего обязательства или предложи другой вариант','Назови свою потребность прямо, не дожидаясь, пока другой догадается']},
 SR:{title:'Страх',to:'Безопасность и внутренняя опора',actions:['Отдели то, что происходит сейчас, от того, чего ты опасаешься','Назови три факта, которые известны тебе в этой ситуации','Сделай один безопасный шаг, не дожидаясь полной ясности','Выдели время на восстановление и верни внимание к настоящему']},
 ZS:{title:'Должен/должна заслужить',to:'Самопринятие и право быть собой',actions:['Выбери одно небольшое дело потому, что этого хочешь ты','Откажись от небольшой просьбы, на которую у тебя нет сил','Отдохни немного без попытки сначала заслужить отдых','Прими благодарность или похвалу, не уменьшая свой вклад']},
 TI:{title:'Все должно быть по-моему (контроль)',to:'Доверие, отпускание и отдых',actions:['Оставь другому человеку возможность сделать что-то своим способом','Не перепроверяй один раз то, что уже проверено и завершено','Перед просьбой или требованием спокойно скажи, что для тебя важно','Передай кому-то небольшую задачу и не вмешивайся в процесс','Выдели время, когда не нужно ничего решать и контролировать','Оставь одну не срочную мелочь на потом и спокойно отдохни']}
};
var ORDER=['NT','RZ','ZH','SR','ZS','TI'];

function read(){try{return window.GProfile&&GProfile.load?GProfile.load():(window.GRoute&&GRoute.load?GRoute.load():JSON.parse(localStorage.getItem(KEY)||'{}'))||{}}catch(e){return {}}}
function write(p){try{if(window.GProfile&&GProfile.save)GProfile.save(p);else localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function getResult(p){
 var bp=p.backgroundProfile||{},mod=p.modules&&p.modules.backgroundProfile&&p.modules.backgroundProfile.result||{},candidates=[bp.backgroundState,bp.result,mod.backgroundState,mod.result,mod,bp],b=null;
 for(var i=0;i<candidates.length;i++){var z=candidates[i];if(z&&z.groups&&z.groups.protective&&Array.isArray(z.families)){b=z;break}}
 if(!b)b=candidates.filter(Boolean)[0]||{};
 var g=b.groups&&b.groups.protective||{},fs=Array.isArray(g.families)?g.families:[],details=Array.isArray(b.families)?b.families:[],by={},detailBy={};
 fs.forEach(function(f){if(f&&STATES[f.id])by[f.id]=f});
 details.forEach(function(f){if(f&&STATES[f.id]){detailBy[f.id]=f;if(!by[f.id]&&f.group==='protective')by[f.id]=f}});
 return ORDER.map(function(id,i){var f=by[id]||{},d=detailBy[id]||{},counts=d.subs||{},total=Object.keys(counts).reduce(function(n,k){return n+Number(counts[k]||0)},0),subs=Object.keys(counts).map(function(k){return {name:k,count:Number(counts[k]||0)}}).filter(function(x){return x.count>0}).sort(function(a,b){return b.count-a.count||a.name.localeCompare(b.name)}).map(function(x){x.percent=total?Math.round(x.count/total*100):0;return x});return {id:id,title:STATES[id].title,points:Number(f.points||f.weight||0),spheres:Number(f.sphereCount||f.chapterCount||0),present:!!(fs.some(function(x){return x&&x.id===id})||detailBy[id]),subs:subs,order:i}})
 .sort(function(a,b){return b.points-a.points||a.order-b.order});
}
function data(p){p.backgroundProfile=p.backgroundProfile||{};p.backgroundProfile.statePractice=p.backgroundProfile.statePractice||{version:1,records:[],progressByState:{}};var d=p.backgroundProfile.statePractice;if(!Array.isArray(d.records))d.records=[];d.progressByState=d.progressByState||{};return d}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function injectStyle(){
 if(document.getElementById('state-practice-css'))return;
 var s=document.createElement('style');s.id='state-practice-css';
 s.textContent="body .sp-kicker{font-size:13px!important}body .sp-muted,body .sp-intro p{font-size:18px!important;line-height:1.5!important}body .sp-rank{font-size:13px!important}body .sp-meta{font-size:15px!important}body .sp-direction{font-size:18px!important}body .sp-meter-labels{font-size:15px!important}body .sp-meter-note{font-size:16px!important;line-height:1.45!important}body .sp-action{font-size:17px!important}body .sp-count{font-size:14px!important}body .sp-history li{font-size:16px!important}"+
".sp-range{width:100%;min-height:30px;accent-color:#f6c768;cursor:pointer}.sp-subtypes{padding:12px;margin:8px 0 13px;border:1px solid #66502f;border-radius:12px;background:#19130d}.sp-subtypes>b{color:#f1d28f}.sp-subtypes-note{font-size:14px;color:#c7b18b;margin:4px 0 8px}.sp-subtype{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-top:1px solid #493923;color:#eee0c5;font-size:15px}.sp-subtype small{color:#e7c475;font-weight:800}.sp-meter2{display:flex;height:16px!important;border-radius:999px;overflow:hidden;background:#1a140d;border:1px solid #6b5530}.sp-meter-old{background:linear-gradient(90deg,#cfc8bc,#9c958a);transition:width .9s ease}.sp-meter-new{margin-left:auto;background:linear-gradient(90deg,#f6c768,#ffd97a);box-shadow:0 0 12px #f6c76899;transition:width .9s ease}.sp-meter-nums{display:flex;justify-content:space-between;color:#e8d5b3;font:700 15px Manrope,sans-serif;margin:5px 0 6px}.sp-pulse{animation:spPulse 1.2s ease}@keyframes spPulse{0%,100%{box-shadow:none}40%{box-shadow:0 0 0 3px #f6c768aa,0 0 22px #f6c768}}.sp-plus{color:#ffe39a;font:800 17px Manrope,sans-serif;margin:8px 0;text-align:right;animation:spUp 2.2s ease forwards}@keyframes spUp{0%{opacity:0;transform:translateY(6px)}15%,75%{opacity:1;transform:none}100%{opacity:0}}.sp-own input{flex:1;min-width:0;width:100%;box-sizing:border-box;min-height:46px;padding:10px 12px;border-radius:10px;border:1px solid #80663d;background:#17120c;color:#fff1d6;font:500 17px Manrope,sans-serif}.sp-own input.sp-need{border-color:#f6c768;box-shadow:0 0 0 2px #f6c76888}"+
".sp-back[hidden]{display:none!important}"+
".sp-back{display:block;margin:0 0 14px;background:none;border:0;padding:6px 0;color:#f0c870;font:700 17px Manrope,sans-serif;cursor:pointer}"+
".task-switch{display:flex;gap:8px;margin:12px 0 22px;position:sticky;top:0;z-index:5;padding:8px 0;background:linear-gradient(#0c0804 85%,transparent)}"+
 ".task-switch button{flex:1;min-height:46px;border:1px solid #80653e;border-radius:12px;background:#21180f;color:#ead7b2;font:700 14px Manrope,system-ui,sans-serif;padding:8px}"+
 ".task-switch button[aria-selected=true]{background:linear-gradient(110deg,#f4d48e,#d8ad61);color:#291a08;border-color:#f4d48e}"+
 ".sp-intro,.sp-card{border:1px solid #66502f;background:#21180f;border-radius:16px;padding:16px;margin:12px 0}.sp-intro{background:linear-gradient(110deg,#403019,#21180f);border-color:#a98248}"+
 ".sp-kicker{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#d8b46d;font-weight:800}.sp-muted{color:#c7b18b;font-size:15px;line-height:1.55}"+
 ".sp-group-title{color:#efd08d;font:600 23px Cormorant Garamond,Georgia,serif;margin:24px 0 8px}.sp-card{padding:0;overflow:hidden}"+
 ".sp-card summary{list-style:none;cursor:pointer;padding:15px 16px;display:block}.sp-card summary::-webkit-details-marker{display:none}.sp-card summary:after{content:'＋';float:right;color:#e5c27e;font-size:18px}.sp-card[open] summary:after{content:'−'}"+
 ".sp-rank{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#d7b36e}.sp-name{display:block;color:#f1d28f;font:600 23px Cormorant Garamond,Georgia,serif;margin:4px 28px 5px 0}.sp-meta{font-size:13.5px;color:#c7b18b}"+
 ".sp-body{padding:0 16px 16px}.sp-direction{padding:11px 13px;border-left:3px solid #d2a34e;background:#2b2115;color:#f2dfb8;border-radius:0 10px 10px 0;margin:6px 0 14px;font-size:16px}"+
 ".sp-meter-labels{display:flex;justify-content:space-between;gap:10px;font-size:14px;font-weight:700;color:#cdbb99;margin:10px 0 6px}.sp-meter{height:13px;border-radius:20px;background:#3a2a17;overflow:hidden;box-shadow:inset 0 1px 3px #0008}.sp-meter-fill{height:100%;background:linear-gradient(90deg,#d98a2b,#f6c768);box-shadow:0 0 10px rgba(246,199,104,.5);border-radius:20px;transition:width .35s ease}.sp-meter-note{font-size:13px;color:#bca986;margin:6px 0 14px}"+
 ".sp-actions{display:grid;gap:8px;margin-top:12px}.sp-action{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 11px;border:1px solid #695438;border-radius:11px;background:#17110b;color:#eee0c5;font-size:15.5px;line-height:1.45}.sp-action button{flex:none;margin:0;min-height:40px;padding:8px 16px;border:0;border-radius:999px;background:linear-gradient(90deg,#f6c768,#d98a2b);color:#2a1a08;font:700 15px Manrope,system-ui,sans-serif}.sp-count{display:inline-flex;align-items:center;justify-content:center;min-width:28px;height:24px;border-radius:20px;background:#d9b66f;color:#2a1a08;font-size:12px;font-weight:800}.sp-history{border-top:1px solid #5b472c;margin-top:15px;padding-top:10px}.sp-history li{font-size:14px;color:#cbb995;margin:6px 0}.sp-empty{border:1px solid #80653e;border-radius:14px;padding:16px;background:#21180f}"+
 "@media(max-width:400px){.task-switch button{font-size:12px;padding:7px}.sp-card summary{padding:13px}.sp-body{padding:0 13px 13px}.sp-action{align-items:flex-start;flex-direction:column}.sp-action button{width:100%}}";
 document.head.append(s);
}
function render(){
 var p=read(),result=getResult(p),d=data(p),records=d.records,counts={};
 records.forEach(function(x){counts[x.stateId]=(counts[x.stateId]||0)+1});
 var max=Math.max.apply(null,result.map(function(x){return x.points}).concat([1]));
 var top=result.slice(0,3),rest=result.slice(3);
 function card(x,i,isTop){
  var st=STATES[x.id],n=counts[x.id]||0;
  var progress=Math.max(0,Math.min(100,d.progressByState[x.id]!=null?Number(d.progressByState[x.id]):n*5)),history=records.filter(function(r){return r.stateId===x.id}).slice(-5).reverse();
  var actions=st.actions.map(function(a,j){return '<div class="sp-action"><span>'+esc(a)+'</span><button type="button" data-sp-done="'+esc(x.id)+'" data-sp-action="'+j+'">Сделано</button></div>'}).join('');
  var subs=x.subs&&x.subs.length?'<div class="sp-subtypes"><b>Промежуточные проявления</b><div class="sp-subtypes-note">Так это состояние проявлялось в ответах исследования.</div>'+x.subs.map(function(v){return '<div class="sp-subtype"><span>'+esc(v.name)+'</span><small>'+v.percent+'%</small></div>'}).join('')+'</div>':'';\n  var hist=history.length?'<div class="sp-history"><b class="sp-muted">Последние действия</b><ul>'+history.map(function(r){return '<li>'+esc(r.text)+' · '+esc(new Date(r.at).toLocaleDateString('ru-RU'))+'</li>'}).join('')+'</ul></div>':'';
  return '<details class="sp-card" data-sp-card="'+esc(x.id)+'" '+(isTop&&i===0?'open':'')+'><summary><span class="sp-rank">'+(isTop?'Ведущее состояние '+(i+1):'Дополнительное состояние')+' · '+(x.points?x.points+' баллов':'пока без баллов')+'</span><span class="sp-name">'+esc(x.title)+'</span><span class="sp-meta">Авторских действий: '+n+'</span></summary><div class="sp-body">'+subs+'<div class="sp-direction"><b>Направление: '+esc(st.to)+'</b></div><div class="sp-meter-labels"><span>Привычная реакция</span><span>Новое направление</span></div><input class="sp-range" type="range" min="0" max="100" step="5" value="'+progress+'" data-sp-range="'+esc(x.id)+'"><div class="sp-meter-nums"><span data-sp-old="'+esc(x.id)+'">'+(100-progress)+'%</span><span data-sp-new="'+esc(x.id)+'">'+progress+'%</span></div><div class="sp-meter-note">Стартовая отметка учитывает выраженность состояния в тесте. Каждое выполненное действие добавляет шаг к новому направлению. Это индикатор практики, а не повторный тест.</div><h3>Выбери действие</h3><div class="sp-actions">'+actions+'<div class="sp-action sp-own"><input type="text" maxlength="160" placeholder="Или впиши свое действие" data-sp-own-input="'+esc(x.id)+'"><button type="button" data-sp-done="'+esc(x.id)+'" data-sp-action="own">Сделано</button></div></div>'+hist+'</div></details>';
 }
 var html='<div class="sp-intro"><span class="sp-kicker">РАБОТА С РЕЗУЛЬТАТОМ ИССЛЕДОВАНИЯ</span><h2>От привычной реакции к новому выбору</h2><p>Шесть основных состояний расположены по результатам теста. Внутри карточек показаны промежуточные проявления из твоих ответов. Выбирай действие и отмечай его после выполнения.</p><p class="sp-muted">Шкала и история общие с проработкой в трекере. Пропуски не обнуляют движение.</p></div>
 if(!result.some(function(x){return x.present})){
  html+='<div class="sp-empty"><h3>Результат пока не найден</h3><p class="sp-muted">Сначала пройди исследование ведущего фонового состояния. После сохранения результата здесь появятся твои состояния и индивидуальная карта работы.</p><a class="primary" href="slot.html?id=bg16">Пройти исследование</a></div>';
 }else{
  html+='<div class="sp-group-title">Три ведущих состояния</div>'+top.map(function(x,i){return card(x,i,true)}).join('');
  html+='<div class="sp-group-title">Остальные состояния</div>'+rest.map(function(x,i){return card(x,i,false)}).join('');
  html+='<div class="sp-intro"><b>Всего авторских действий: '+records.length+'</b><p class="sp-muted">Сегодня: '+records.filter(function(r){return r.day===today()}).length+'. История сохраняется на этом устройстве.</p></div>';
 }
 var h=document.createElement('div');h.innerHTML=html;
 var pane=document.getElementById('sp-state-pane');pane.innerHTML='';pane.append(h);
}
function setupTabs(){
 var title=host.querySelector('h1');if(!title)return;
 var original=document.createElement('div');original.id='sp-main-pane';
 while(title.nextSibling)original.append(title.nextSibling);
 var pane=document.createElement('div');pane.id='sp-state-pane';pane.hidden=true;
 title.after(original,pane);
 function showStates(on){
  original.hidden=on;pane.hidden=!on;
  if(on){
   render();
   var bk=document.createElement('button');bk.type='button';bk.className='sp-back';bk.textContent='← Назад к заданиям';
   bk.onclick=function(){showStates(false)};
   pane.insertBefore(bk,pane.firstChild);
  }
  window.scrollTo(0,0);
 }
 var cards=host.querySelectorAll('#reflection .task-card'),card=null;
 [].forEach.call(cards,function(c){var h=c.querySelector('h3');if(h&&h.textContent.trim()==='Ведущее фоновое состояние')card=c});
 if(!card)return;
 var open=card.querySelector('a');
 if(open){
  open.href='#background-practice';
  open.textContent='Открыть карту действий';
  open.onclick=function(e){e.preventDefault();showStates(true)};
 }
 pane.addEventListener('input',function(e){var r=e.target.closest('[data-sp-range]');if(!r)return;var id=r.dataset.spRange,v=Number(r.value),a=pane.querySelector('[data-sp-old="'+id+'"]'),b=pane.querySelector('[data-sp-new="'+id+'"]');if(a)a.textContent=(100-v)+'%';if(b)b.textContent=v+'%'});\n pane.addEventListener('change',function(e){var r=e.target.closest('[data-sp-range]');if(!r)return;var p=read(),d=data(p);d.progressByState[r.dataset.spRange]=Number(r.value);d.updatedAt=Date.now();write(p)});\n pane.addEventListener('click',function(e){var b=e.target.closest('[data-sp-done]');if(!b)return;
  var id=b.dataset.spDone,own=b.dataset.spAction==='own',index=own?'own':Number(b.dataset.spAction),st=STATES[id];if(!st)return;var text;
  if(own){var inp=pane.querySelector('[data-sp-own-input="'+id+'"]');text=inp&&inp.value.trim();if(!text){if(inp){inp.focus();inp.classList.add('sp-need');setTimeout(function(){inp.classList.remove('sp-need')},1200)}return}}
  else{if(!st.actions[index])return;text=st.actions[index]}
  var openIds=[].map.call(pane.querySelectorAll('details.sp-card[open] [data-sp-meter]'),function(m){return m.dataset.spMeter});
  if(openIds.indexOf(id)<0)openIds.push(id);
  var y=window.pageYOffset,p=read(),d=data(p);
  d.records.push({id:'sp_'+Date.now()+'_'+Math.random().toString(36).slice(2,7),stateId:id,actionId:index,text:text,at:Date.now(),day:today()});d.progressByState=d.progressByState||{};d.progressByState[id]=Math.min(100,Number(d.progressByState[id]!=null?d.progressByState[id]:(d.records.filter(function(r){return r.stateId===id}).length-1)*5)+5);
  if(d.records.length>1500)d.records=d.records.slice(-1500);
  d.updatedAt=Date.now();
  if(!write(p)){b.textContent='Повтори';return}
  render();
  [].forEach.call(pane.querySelectorAll('details.sp-card'),function(dt){var m=dt.querySelector('[data-sp-meter]');if(m&&openIds.indexOf(m.dataset.spMeter)>=0)dt.open=true});
  window.scrollTo(0,y);
  var mt=pane.querySelector('[data-sp-meter="'+id+'"]');
  if(mt){
   var nw=mt.querySelector('.sp-meter-new'),ol=mt.querySelector('.sp-meter-old'),w=nw.style.width,wo=ol.style.width;
   nw.style.transition='none';ol.style.transition='none';nw.style.width=(parseFloat(w)-5)+'%';ol.style.width=(parseFloat(wo)+5)+'%';void mt.offsetWidth;
   nw.style.transition='';ol.style.transition='';nw.style.width=w;ol.style.width=wo;mt.classList.add('sp-pulse');
   setTimeout(function(){mt.classList.remove('sp-pulse')},1300);
   var tip=document.createElement('div');tip.className='sp-plus';tip.textContent='+1 шаг к направлению «'+st.to+'»';mt.parentNode.insertBefore(tip,mt);
   setTimeout(function(){tip.remove()},2200);
  }
 });
 if(new URLSearchParams(location.search).get('practice')==='background')showStates(true);
}
injectStyle();setupTabs();if(new URLSearchParams(location.search).get('tab')==='states'){var tb=host.querySelector('[data-sp-tab=states]');if(tb)tb.click()}
})();