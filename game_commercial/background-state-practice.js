(function(){
'use strict';
var host=document.getElementById('tasks');
if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile';
var STATES={
NT:{title:'Со мной что-то не так',to:'Самоценность и принятие себя',actions:['Отдели факт от вывода о себе: запиши, что произошло, без оценки себя','Вспомни один свой результат и признай собственный вклад','Сделай небольшой шаг, не пытаясь никому доказать свою ценность','Прими добрые слова без оправданий и обесценивания']},
RZ:{title:'Разочарование',to:'Доверие к жизни и новым возможностям',actions:['Выбери один небольшой шаг к тому, чего тебе хочется','Заметь, что сегодня получилось, даже если результат небольшой','Уточни ожидания вместо того, чтобы заранее ждать неудачи','Разреши себе порадоваться тому хорошему, что уже произошло']},
ZH:{title:'Жертва',to:'Авторство и право выбирать',actions:['Сделай для себя одно небольшое дело, не откладывая его ради чужих задач','Сформулируй и прямо озвучь одну конкретную просьбу','Определи, что в этой ситуации зависит от тебя, и выбери один шаг','Откажись от лишнего обязательства или предложи другой вариант']},
SR:{title:'Страх',to:'Безопасность и внутренняя опора',actions:['Отдели то, что происходит сейчас, от того, чего ты опасаешься','Назови три факта, которые известны тебе в этой ситуации','Сделай один безопасный шаг, не дожидаясь полной ясности','Выдели время на восстановление и верни внимание к настоящему']},
ZS:{title:'Должен/должна заслужить',to:'Самопринятие и право быть собой',actions:['Выбери одно небольшое дело потому, что этого хочешь ты','Откажись от небольшой просьбы, на которую у тебя нет сил','Отдохни немного без попытки сначала заслужить отдых','Прими благодарность или похвалу, не уменьшая свой вклад']},
TI:{title:'Все должно быть по-моему (контроль)',to:'Доверие, отпускание и отдых',actions:['Оставь другому человеку возможность сделать что-то своим способом','Не перепроверяй то, что уже проверено и завершено','Спокойно скажи, что для тебя важно, без давления','Передай кому-то небольшую задачу и не вмешивайся в процесс','Выдели время, когда не нужно ничего решать и контролировать']}
};
var ORDER=['NT','RZ','ZH','SR','ZS','TI'];
function read(){try{return window.GProfile&&GProfile.load?GProfile.load():(window.GRoute&&GRoute.load?GRoute.load():JSON.parse(localStorage.getItem(KEY)||'{}'))||{}}catch(e){return {}}}
function save(p){try{if(window.GProfile&&GProfile.save)GProfile.save(p);else localStorage.setItem(KEY,JSON.stringify(p));return true}catch(e){return false}}
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function stateData(p){p.backgroundProfile=p.backgroundProfile||{};var d=p.backgroundProfile.statePractice||(p.backgroundProfile.statePractice={version:1,records:[],progressByState:{}});d.records=Array.isArray(d.records)?d.records:[];d.progressByState=d.progressByState||{};return d}
function result(p){
var bp=p.backgroundProfile||{},m=p.modules&&p.modules.backgroundProfile&&p.modules.backgroundProfile.result||{},cs=[bp.backgroundState,bp.result,m.backgroundState,m.result,m,bp],b=null;
for(var i=0;i<cs.length;i++){var z=cs[i];if(z&&z.groups&&z.groups.protective&&Array.isArray(z.families)){b=z;break}}
if(!b)b=cs.filter(Boolean)[0]||{};
var g=b.groups&&b.groups.protective||{},fs=Array.isArray(g.families)?g.families:[],ds=Array.isArray(b.families)?b.families:[],map={},dm={};
fs.forEach(function(x){if(x&&STATES[x.id])map[x.id]=x});
ds.forEach(function(x){if(x&&STATES[x.id]){dm[x.id]=x;if(!map[x.id]&&x.group==='protective')map[x.id]=x}});
return ORDER.map(function(id,i){var f=map[id]||{},d=dm[id]||{},subs=d.subs||{},sum=Object.keys(subs).reduce(function(n,k){return n+Number(subs[k]||0)},0),items=Object.keys(subs).map(function(k){return {name:k,count:Number(subs[k]||0)}}).filter(function(x){return x.count>0}).sort(function(a,b){return b.count-a.count}).map(function(x){return {name:x.name,percent:sum?Math.round(x.count/sum*100):0}});return {id:id,title:STATES[id].title,points:Number(f.points||f.weight||0),present:!!(map[id]||dm[id]),subs:items,order:i}}).sort(function(a,b){return b.points-a.points||a.order-b.order})
}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function css(){if(document.getElementById('sp-repair-css'))return;var s=document.createElement('style');s.id='sp-repair-css';s.textContent='#sp-state-pane{margin-top:18px}#sp-state-pane .sp-intro,#sp-state-pane .sp-card{border:1px solid #80653e;background:#21180f;border-radius:15px;padding:15px;margin:12px 0;color:#f4ecdf}#sp-state-pane .sp-intro{background:linear-gradient(110deg,#403019,#21180f)}#sp-state-pane h2,#sp-state-pane h3{color:#efd08d}#sp-state-pane .sp-card summary{cursor:pointer;list-style:none;padding:4px}#sp-state-pane .sp-card summary::-webkit-details-marker{display:none}#sp-state-pane .sp-name{display:block;color:#f1d28f;font-size:21px;font-weight:700;margin:5px 0}#sp-state-pane .sp-rank,#sp-state-pane .sp-meta,#sp-state-pane .sp-note{display:block;color:#c7b18b;font-size:14px}#sp-state-pane .sp-body{padding-top:12px}#sp-state-pane .sp-sub{padding:10px;border:1px solid #66502f;border-radius:10px;margin:8px 0;color:#eee0c5}#sp-state-pane .sp-sub small{float:right;color:#e7c475}#sp-state-pane .sp-dir{padding:10px;border-left:3px solid #d2a34e;background:#2b2115;color:#f2dfb8;margin:10px 0}#sp-state-pane input[type=range]{width:100%;accent-color:#f6c768;min-height:30px}#sp-state-pane .sp-action{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid #695438;border-radius:10px;margin:8px 0;color:#eee0c5}#sp-state-pane button{background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#2a1a08!important;border:0!important;border-radius:999px;padding:9px 16px;min-height:42px;font-weight:700}#sp-state-pane .sp-back{background:transparent!important;color:#f0c870!important;border:1px solid #80653e!important;margin-bottom:12px}#sp-state-pane .sp-progress{display:flex;justify-content:space-between;color:#e8d5b3;font-weight:700}#sp-state-pane .sp-history{border-top:1px solid #5b472c;padding-top:8px;margin-top:12px;color:#cbb995}#sp-state-pane .sp-own{display:flex;gap:8px;flex-wrap:wrap}#sp-state-pane .sp-own input{flex:1;min-width:150px;background:#17120c;color:white;border:1px solid #80663d;border-radius:10px;padding:10px;font-size:16px}#sp-state-pane .sp-primary{display:inline-flex!important;background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#291a08!important;border:0!important;border-radius:12px;padding:10px 16px;font-weight:800;text-decoration:none!important}';document.head.appendChild(s)}
function init(){
var title=host.querySelector('h1'),card=null;
if(!title)return;
[].forEach.call(host.querySelectorAll('#reflection .task-card'),function(c){var h=c.querySelector('h3');if(h&&h.textContent.trim()==='Ведущее фоновое состояние')card=c});
if(!card)return;
var a=card.querySelector('a');if(!a)return;
a.textContent='Открыть карту действий';a.href='#background-practice';a.classList.add('primary');a.style.cssText='display:inline-flex!important;background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#291a08!important;border:0!important;opacity:1!important;pointer-events:auto!important;position:relative;z-index:2';
var original=document.createElement('div');original.id='sp-original';while(title.nextSibling)original.appendChild(title.nextSibling);
var pane=document.createElement('section');pane.id='sp-state-pane';pane.hidden=true;title.after(original,pane);
function render(){
var p=read(),d=stateData(p),res=result(p),cnt={};d.records.forEach(function(r){cnt[r.stateId]=(cnt[r.stateId]||0)+1});
var html='<button type="button" class="sp-back" id="sp-back">← Назад к заданиям</button><div class="sp-intro"><b>РАБОТА С РЕЗУЛЬТАТОМ ИССЛЕДОВАНИЯ</b><h2>От привычной реакции к новому выбору</h2><p>Шесть состояний расположены по результатам теста. Внутри карточек показаны промежуточные проявления из твоих ответов. Отмечай выполненные действия и двигай бегунок. Пропуски не обнуляют движение.</p><p>Данные общие с проработкой в трекере.</p></div>';
if(!res.some(function(x){return x.present}))html+='<div class="sp-intro">Результат исследования пока не найден. Сначала пройди исследование фоновых состояний.</div>';
res.forEach(function(x,i){var st=STATES[x.id],n=cnt[x.id]||0,v=Math.max(0,Math.min(100,d.progressByState[x.id]!=null?Number(d.progressByState[x.id]):n*5)),hist=d.records.filter(function(r){return r.stateId===x.id}).slice(-5).reverse();
html+='<details class="sp-card" '+(i===0?'open':'')+'><summary><span class="sp-rank">'+(i<3?'ВЕДУЩЕЕ СОСТОЯНИЕ':'ОСТАЛЬНОЕ СОСТОЯНИЕ')+' · '+(x.points?x.points+' баллов':'без баллов')+'</span><span class="sp-name">'+esc(st.title)+'</span><span class="sp-meta">Выполнено действий: '+n+'</span></summary><div class="sp-body">';
if(x.subs.length)html+='<b>Промежуточные проявления</b>'+x.subs.map(function(z){return '<div class="sp-sub">'+esc(z.name)+'<small>'+z.percent+'%</small></div>'}).join('');
html+='<div class="sp-dir"><b>Направление: '+esc(st.to)+'</b></div><div class="sp-progress"><span>Привычная реакция</span><span>Новое направление</span></div><input type="range" min="0" max="100" step="5" value="'+v+'" data-range="'+x.id+'"><div class="sp-progress"><span data-old="'+x.id+'">'+(100-v)+'%</span><span data-new="'+x.id+'">'+v+'%</span></div><h3>Выбери действие</h3>';
st.actions.forEach(function(t,j){html+='<div class="sp-action"><span>'+esc(t)+'</span><button type="button" data-done="'+x.id+'" data-index="'+j+'">Сделано</button></div>'});
html+='<div class="sp-action sp-own"><input maxlength="160" placeholder="Или впиши свое действие" data-own="'+x.id+'"><button type="button" data-done="'+x.id+'" data-index="own">Сделано</button></div>';
if(hist.length)html+='<div class="sp-history"><b>Последние действия</b>'+hist.map(function(r){return '<p>'+esc(r.text)+' · '+new Date(r.at).toLocaleDateString('ru-RU')+'</p>'}).join('')+'</div>';
html+='</div></details>'});
pane.innerHTML=html;
}
function show(){original.hidden=true;pane.hidden=false;render();window.scrollTo(0,0)}
a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();show()});
pane.addEventListener('click',function(e){
if(e.target.id==='sp-back'){pane.hidden=true;original.hidden=false;window.scrollTo(0,0);return}
var b=e.target.closest('[data-done]');if(!b)return;
var id=b.dataset.done,idx=b.dataset.index,st=STATES[id],txt;
if(idx==='own'){var inp=pane.querySelector('[data-own="'+id+'"]');txt=inp&&inp.value.trim();if(!txt){if(inp)inp.focus();return}}else txt=st.actions[Number(idx)];
var p=read(),d=stateData(p);d.records.push({stateId:id,text:txt,at:Date.now(),day:today()});d.progressByState[id]=Math.min(100,Number(d.progressByState[id]||0)+5);if(!save(p))return;
render();var card=pane.querySelector('details.sp-card');if(card)card.open=true;
});
pane.addEventListener('input',function(e){var r=e.target.closest('[data-range]');if(!r)return;var id=r.dataset.range,v=Number(r.value),o=pane.querySelector('[data-old="'+id+'"]'),n=pane.querySelector('[data-new="'+id+'"]');if(o)o.textContent=(100-v)+'%';if(n)n.textContent=v+'%'});
pane.addEventListener('change',function(e){var r=e.target.closest('[data-range]');if(!r)return;var p=read(),d=stateData(p);d.progressByState[r.dataset.range]=Number(r.value);save(p)});
}
css();init();
})();