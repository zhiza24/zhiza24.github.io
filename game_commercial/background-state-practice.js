(function(){
'use strict';
var host=document.getElementById('tasks');
if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile';
var STATES={
NT:{title:'Со мной что-то не так',to:'Самоценность и принятие себя',actions:['Отдели факт от вывода о себе: запиши, что произошло, без оценки себя','Вспомни один свой результат и признай собственный вклад','Сделай небольшой шаг, не пытаясь никому доказать свою ценность','Прими добрые слова без оправданий и обесценивания']},
RZ:{title:'Разочарование',to:'Доверие к жизни и новым возможностям',actions:['Выбери один небольшой шаг к тому, чего тебе хочется','Заметь, что сегодня получилось, даже если результат небольшой','Уточни ожидания вместо того, чтобы заранее ждать неудачи','Разреши себе порадоваться тому хорошему, что уже произошло']},
ZH:{title:'Жертва',to:'Авторство и право выбирать',actions:['Сделай для себя одно небольшое дело, не откладывая его ради чужих задач','Сформулируй и прямо озвучь одну конкретную просьбу','Определи, что в этой ситуации зависит от тебя, и выбери один шаг','Откажись от лишнего обязательства или предложи другой вариант','Назови свою потребность прямо, не дожидаясь, пока другой догадается']},
SR:{title:'Страх',to:'Безопасность и внутренняя опора',actions:['Отдели то, что происходит сейчас, от того, чего ты опасаешься','Назови три факта, которые известны тебе в этой ситуации','Сделай один безопасный шаг, не дожидаясь полной ясности','Выдели время на восстановление и верни внимание к настоящему']},
ZS:{title:'Нужно заслужить',to:'Самопринятие и право быть собой',actions:['Выбери одно небольшое дело потому, что этого хочешь ты','Откажись от небольшой просьбы, на которую у тебя нет сил','Отдохни немного без попытки сначала заслужить отдых','Прими благодарность или похвалу, не уменьшая свой вклад']},
TI:{title:'Все должно быть по-моему (контроль)',to:'Доверие, отпускание и отдых',actions:['Оставь другому человеку возможность сделать что-то своим способом','Не перепроверяй то, что уже проверено и завершено','Спокойно скажи, что для тебя важно, без давления и требований','Передай кому-то небольшую задачу и не вмешивайся в процесс','Выдели время, когда не нужно ничего решать и контролировать','Оставь одну несрочную мелочь на потом и спокойно отдохни']}
};
var ORDER=['NT','RZ','ZH','SR','ZS','TI'];
var MAX_POINTS={NT:54,RZ:47,ZH:31,SR:47,ZS:47,TI:46};
function statePercent(id,points,max){var den=Number(max)||MAX_POINTS[id]||1;return Math.max(0,Math.min(100,Math.round(Number(points||0)/den*100)))}
function cleanPercent(value){return Math.max(0,Math.min(100,Math.round((Number(value)||0)*10)/10))}
function formatPercent(value){var n=cleanPercent(value);return Number.isInteger(n)?String(n):n.toFixed(1)}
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
var protectiveTotal=fs.reduce(function(n,x){return n+Math.max(0,Number(x&&x.points||x&&x.weight||0))},0);
var source=bp.statePractice&&bp.statePractice.source;
if(!source||Number(source.version)<11||Number(source.completedAt||0)!==Number(b.completedAt||b.at||0)){
 var sourceFamilies=fs.filter(function(z){return z&&STATES[z.id]});
 if(sourceFamilies.length){
  var sd=stateData(p);
  sd.source={version:11,completedAt:b.completedAt||b.at||null,totalPoints:protectiveTotal,states:sourceFamilies.slice().sort(function(a,b){return Number(b.points||b.weight||0)-Number(a.points||a.weight||0)||Number(b.picks||0)-Number(a.picks||0)||Number(b.sphereCount||0)-Number(a.sphereCount||0)||String(a.id).localeCompare(String(b.id))}).map(function(z,k){var pts=Number(z.points||z.weight||0),max=Number(z.maxPoints||MAX_POINTS[z.id]||0),pct=z.sharePercent!=null?Number(z.sharePercent):(z.intensity!=null?Number(z.intensity):statePercent(z.id,pts,max));return {id:z.id,title:STATES[z.id].title,points:pts,percent:cleanPercent(pct),maxPoints:max,rank:k+1}})};
  save(p);source=sd.source;
 }
}
return ORDER.map(function(id,i){
 var f=map[id]||{},d=dm[id]||{},subs=d.subs||{},sum=Object.keys(subs).reduce(function(n,k){return n+Number(subs[k]||0)},0);
 var items=Object.keys(subs).map(function(k){return {name:k,count:Number(subs[k]||0)}}).filter(function(x){return x.count>0}).sort(function(a,b){return b.count-a.count}).map(function(x){return {name:x.name,percent:sum?Math.round(x.count/sum*100):0}});
 var ss=source&&Array.isArray(source.states)?source.states.filter(function(z){return z.id===id})[0]:null;
 var points=Number(f.points||f.weight||0);
 return {id:id,title:STATES[id].title,points:points,present:!!(map[id]||dm[id]),percent:ss?cleanPercent(ss.percent):cleanPercent(statePercent(id,points,Number(f.maxPoints||d.maxPoints||0))),rank:ss?Number(ss.rank||0):0,subs:items,order:i}
}).sort(function(a,b){return (a.rank>0?a.rank:999)-(b.rank>0?b.rank:999)||b.points-a.points||a.order-b.order})
}
function today(){var d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function css(){if(document.getElementById('sp-repair-css'))return;var s=document.createElement('style');s.id='sp-repair-css';s.textContent='body.sp-practice-open #gTasksClose{display:none!important}#sp-state-pane{margin-top:18px}#sp-state-pane .sp-intro,#sp-state-pane .sp-card{border:1px solid #80653e;background:#21180f;border-radius:15px;padding:15px;margin:12px 0;color:#f4ecdf}#sp-state-pane .sp-intro{background:linear-gradient(110deg,#403019,#21180f)}#sp-state-pane h2,#sp-state-pane h3{color:#efd08d}#sp-state-pane .sp-card summary{cursor:pointer;list-style:none;padding:4px}#sp-state-pane .sp-card summary::-webkit-details-marker{display:none}#sp-state-pane .sp-name{display:block;color:#f1d28f;font-size:21px;font-weight:700;margin:5px 0}#sp-state-pane .sp-rank,#sp-state-pane .sp-meta,#sp-state-pane .sp-note{display:block;color:#c7b18b;font-size:14px}#sp-state-pane .sp-body{padding-top:12px}#sp-state-pane .sp-sub{padding:10px;border:1px solid #66502f;border-radius:10px;margin:8px 0;color:#eee0c5}#sp-state-pane .sp-sub small{float:right;color:#e7c475}#sp-state-pane .sp-dir{padding:10px;border-left:3px solid #d2a34e;background:#2b2115;color:#f2dfb8;margin:10px 0}#sp-state-pane input[type=range]{display:block;width:100%;height:34px;margin:9px 0 2px;padding:0 2px;border:0;border-radius:999px;appearance:none;-webkit-appearance:none;background:transparent;touch-action:pan-y;outline:none;cursor:pointer}#sp-state-pane input[type=range]::-webkit-slider-runnable-track{height:12px;border:1px solid #80663d;border-radius:999px;background:linear-gradient(90deg,#9c958a 0%,#cfc8bc var(--sp-split,100%),#e6bd68 var(--sp-split,100%),#ffd97a 100%)}#sp-state-pane input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:25px;height:25px;border:3px solid #fff0c8;border-radius:50%;background:var(--sp-knob,#d99535);box-shadow:0 1px 8px #0009,0 0 10px var(--sp-glow,#f6c76888);margin-top:-7px}#sp-state-pane input[type=range]::-moz-range-track{height:12px;border:1px solid #80663d;border-radius:999px;background:linear-gradient(90deg,#cfc8bc 0%,#9c958a var(--sp-split,100%),#f6c768 var(--sp-split,100%),#ffd97a 100%)}#sp-state-pane input[type=range]::-moz-range-thumb{width:22px;height:22px;border:3px solid #fff0c8;border-radius:50%;background:var(--sp-knob,#d99535);box-shadow:0 0 10px var(--sp-glow,#f6c76888)}#sp-state-pane .sp-action{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px;border:1px solid #695438;border-radius:10px;margin:8px 0;color:#eee0c5}#sp-state-pane button:not(.sp-close){display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;width:112px;min-width:112px;height:44px;min-height:44px;flex:0 0 112px;padding:0 10px;background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#2a1a08!important;border:0!important;border-radius:999px;font-size:14px;line-height:1;font-weight:800;white-space:nowrap}#sp-state-pane .sp-back{background:transparent!important;color:#f0c870!important;border:1px solid #80653e!important;margin-bottom:12px}#sp-state-pane .sp-baseline{margin:12px 0 16px;padding:10px 12px;border:1px solid #80653e;border-radius:10px;background:#2a2116}#sp-state-pane .sp-baseline>div{display:flex;justify-content:space-between;gap:8px;align-items:center;color:#f0d18e}#sp-state-pane .sp-baseline small{font-size:10px;letter-spacing:.06em;color:#c7b18b}#sp-state-pane .sp-baseline i{display:block;height:10px;margin-top:9px;border:1px solid #80663d;border-radius:99px;background:#51422d}#sp-state-pane .sp-baseline i b{display:block;height:100%;width:var(--sp-base);border-radius:99px;background:linear-gradient(90deg,#d7b36e,#ffd97a)}#sp-state-pane .sp-leaders{margin:14px 0 18px;padding:15px;border:1px solid #80653e;border-radius:15px;background:linear-gradient(110deg,#302719,#1c1710);color:#eee0c5}#sp-state-pane .sp-leaders h3{margin:0 0 6px;color:#efd08d;font-size:18px}#sp-state-pane .sp-leaders>p{margin:0 0 12px;color:#c7b18b;font-size:14px}#sp-state-pane .sp-leader{margin:12px 0}#sp-state-pane .sp-leader>div{display:flex;justify-content:space-between;gap:12px;align-items:center;color:#f1d28f}#sp-state-pane .sp-leader strong{white-space:nowrap;color:#f6d58d}#sp-state-pane .sp-leader>i{display:block;height:12px;margin-top:7px;overflow:hidden;border:1px solid #80663d;border-radius:99px;background:linear-gradient(90deg,#77736d,#b7b0a4)}#sp-state-pane .sp-leader>i>b{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#b9b2a6,#d7b36e,#ffd97a);box-shadow:0 0 9px #e6bd6880}#sp-state-pane .sp-progress{display:flex;justify-content:space-between;gap:12px;color:#e8d5b3;font-weight:700}#sp-state-pane .sp-poles{align-items:flex-start;margin:12px 0 4px}#sp-state-pane .sp-poles>span{display:flex;flex-direction:column;gap:4px;width:48%;font-size:12px;line-height:1.3}#sp-state-pane .sp-poles>span:last-child{text-align:right;align-items:flex-end}#sp-state-pane .sp-poles small{font-size:9px;letter-spacing:.07em;color:#c7b18b}#sp-state-pane .sp-poles b{color:#f0d18e}#sp-state-pane .sp-history{border-top:1px solid #5b472c;padding-top:8px;margin-top:12px;color:#cbb995}#sp-state-pane .sp-own{display:flex;gap:8px;flex-wrap:wrap}#sp-state-pane .sp-own input{flex:1;min-width:150px;background:#17120c;color:white;border:1px solid #80663d;border-radius:10px;padding:10px;font-size:16px}#sp-state-pane .sp-primary{display:inline-flex!important;background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#291a08!important;border:0!important;border-radius:12px;padding:10px 16px;font-weight:800;text-decoration:none!important}';document.head.appendChild(s)}
function init(){
var title=host.querySelector('h1'),card=null;
if(!title)return;
[].forEach.call(host.querySelectorAll('#reflection .task-card'),function(c){var h=c.querySelector('h3');if(h&&h.textContent.trim()==='Ведущее фоновое состояние')card=c});
if(!card)return;
var a=card.querySelector('a');if(!a)return;
a.textContent='Открыть карту действий';a.href='#background-practice';a.classList.add('primary');a.style.cssText='display:inline-flex!important;background:linear-gradient(90deg,#f6c768,#d98a2b)!important;color:#291a08!important;border:0!important;opacity:1!important;pointer-events:auto!important;position:relative;z-index:2';
var original=document.createElement('div');original.id='sp-original';while(title.nextSibling)original.appendChild(title.nextSibling);
var pane=document.createElement('section');pane.id='sp-state-pane';pane.hidden=true;title.after(original,pane);
function applyKnob(r){if(!r)return;var v=Math.max(0,Math.min(100,Number(r.value)||0)),t=(100-v)/100,a=[156,149,138],b=[217,149,53],rgb=a.map(function(x,i){return Math.round(x+(b[i]-x)*t)}),col='rgb('+rgb.join(',')+')';r.style.setProperty('--sp-split',v+'%');r.style.setProperty('--sp-knob',col);r.style.setProperty('--sp-glow',t>.5?'rgba(246,199,104,.78)':'rgba(156,149,138,.42)')}
function render(){
var p=read(),d=stateData(p),res=result(p),cnt={},seeded=false,migrate=d.progressSeedVersion!==5;d.records.forEach(function(r){cnt[r.stateId]=(cnt[r.stateId]||0)+1});res.forEach(function(x){var base=cleanPercent(x.percent),count=cnt[x.id]||0,newSeed=cleanPercent(Math.max(0,base-count*5));if(migrate||d.progressByState[x.id]==null){d.progressByState[x.id]=newSeed;seeded=true}});if(migrate){d.progressSeedVersion=5;seeded=true}if(seeded)save(p);
var html='<div class="sp-intro"><b>РАБОТА С РЕЗУЛЬТАТОМ ИССЛЕДОВАНИЯ</b><h2>От привычной реакции к новому выбору</h2><p>Шесть состояний расположены по результатам теста. Внутри карточек показаны промежуточные проявления из твоих ответов. Отмечай выполненные действия и двигай бегунок. Пропуски не обнуляют движение.</p></div>';
if(!res.some(function(x){return x.present})){html+='<div class="sp-intro">Результат исследования пока не найден. Сначала пройди исследование фоновых состояний.</div>';}else{
var leaders=res.filter(function(x){return x.rank>0&&x.rank<=3}).sort(function(a,b){return a.rank-b.rank});
if(!leaders.length)leaders=res.filter(function(x){return x.present}).slice(0,3);
html+='<section class="sp-leaders"><h3>ТРИ ВЕДУЩИХ ФОНОВЫХ СОСТОЯНИЯ</h3>'+leaders.map(function(x,i){var pct=Math.max(0,Math.min(100,Number(x.percent)||0));return '<div class="sp-leader"><div><b>'+(i+1)+'. '+esc(x.title)+'</b><strong>'+pct+'%</strong></div><i><b style="width:'+pct+'%"></b></i></div>'}).join('')+'</section>';
res.forEach(function(x,i){var st=STATES[x.id],n=cnt[x.id]||0,v=Math.max(0,Math.min(100,d.progressByState[x.id]!=null?Number(d.progressByState[x.id]):n*5)),hist=d.records.filter(function(r){return r.stateId===x.id}).slice(-5).reverse();
html+='<details class="sp-card" data-card="'+x.id+'" '+(i===0?'open':'')+'><summary><span class="sp-rank">'+(i<3?'ВЕДУЩЕЕ СОСТОЯНИЕ':'ОСТАЛЬНОЕ СОСТОЯНИЕ')+'</span><span class="sp-name">'+esc(st.title)+'</span><span class="sp-meta">Выполнено действий: '+n+'</span></summary><div class="sp-body">';
if(x.subs.length)html+='<b>Промежуточные проявления</b>'+x.subs.map(function(z){return '<div class="sp-sub">'+esc(z.name)+'<small>'+z.percent+'%</small></div>'}).join('');
html+='<div class="sp-progress sp-poles"><span><small>СЕЙЧАС</small><b>'+esc(st.title)+'</b></span><span><small>К ЧЕМУ ИДУ</small><b>'+esc(st.to)+'</b></span></div><input type="range" min="0" max="100" step="0.1" value="'+v+'" data-range="'+x.id+'" ><div class="sp-progress"><span data-old="'+x.id+'">'+formatPercent(v)+'%</span><span data-new="'+x.id+'">'+formatPercent(100-v)+'%</span></div><h3>Выбери действие</h3>';
st.actions.forEach(function(t,j){html+='<div class="sp-action"><span>'+esc(t)+'</span><button type="button" data-done="'+x.id+'" data-index="'+j+'">Сделано</button></div>'});
html+='<div class="sp-action sp-own"><input maxlength="160" placeholder="Или впиши свое действие" data-own="'+x.id+'"><button type="button" data-done="'+x.id+'" data-index="own">Сделано</button></div>';
if(hist.length)html+='<div class="sp-history"><b>Последние действия</b>'+hist.map(function(r){return '<p>'+esc(r.text)+' · '+new Date(r.at).toLocaleDateString('ru-RU')+'</p>'}).join('')+'</div>';
html+='</div></details>'});}
pane.innerHTML=html;[].forEach.call(pane.querySelectorAll('[data-range]'),applyKnob);
}
function closePane(){
 /* Если практика открыта из трекера, крестик возвращает именно в трекер, а не в список заданий. */
 if(new URLSearchParams(location.search).get('from')==='tracker'){location.replace('reactor.html');return;}
 document.body.classList.remove('sp-practice-open');pane.hidden=true;original.hidden=false;
 var oldUrl=location.pathname+location.search+location.hash,newUrl=location.pathname+location.search;
 if(location.hash==='#background-practice'){
  try{history.replaceState(history.state,'',newUrl)}catch(e){}
  try{var h=JSON.parse(sessionStorage.getItem('alch_page_history_v1')||'null');if(h&&Array.isArray(h.items)&&typeof h.index==='number'&&h.items[h.index]===oldUrl){h.items[h.index]=newUrl;sessionStorage.setItem('alch_page_history_v1',JSON.stringify(h))}}catch(e){}
 }
 window.scrollTo(0,0);
}
function show(){document.body.classList.add('sp-practice-open');original.hidden=true;pane.hidden=false;render();var close=document.createElement('button');close.type='button';close.className='task-close sp-close';close.textContent='×';close.setAttribute('aria-label','Закрыть практику');close.title='Закрыть';close.addEventListener('click',closePane);pane.append(close);window.scrollTo(0,0)}
a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();show()});
/* Прямая ссылка открывает карту действий; крестик возвращает к списку заданий. */
if(location.hash==='#background-practice')show();
pane.addEventListener('click',function(e){
var b=e.target.closest('[data-done]');if(!b)return;
var id=b.dataset.done,idx=b.dataset.index,st=STATES[id],txt;var opened=[].map.call(pane.querySelectorAll('details.sp-card[open]'),function(x){return x.dataset.card});if(opened.indexOf(id)<0)opened.push(id);
if(idx==='own'){var inp=pane.querySelector('[data-own="'+id+'"]');txt=inp&&inp.value.trim();if(!txt){if(inp)inp.focus();return}}else txt=st.actions[Number(idx)];
var p=read(),d=stateData(p);d.records.push({id:'sp_'+Date.now()+'_'+Math.random().toString(36).slice(2,7),stateId:id,actionId:idx==='own'?'own':Number(idx),text:txt,at:Date.now(),day:today()});if(d.records.length>1500)d.records=d.records.slice(-1500);d.progressByState[id]=cleanPercent(Math.max(0,Number(d.progressByState[id]!=null?d.progressByState[id]:0)-5));d.updatedAt=Date.now();if(!save(p))return;
render();[].forEach.call(pane.querySelectorAll('details.sp-card'),function(x){if(opened.indexOf(x.dataset.card)>=0)x.open=true});
});
pane.addEventListener('input',function(e){var r=e.target.closest('[data-range]');if(!r)return;var id=r.dataset.range,v=cleanPercent(r.value),o=pane.querySelector('[data-old="'+id+'"]'),n=pane.querySelector('[data-new="'+id+'"]');r.value=String(v);if(o)o.textContent=formatPercent(v)+'%';if(n)n.textContent=formatPercent(100-v)+'%';applyKnob(r)});
pane.addEventListener('change',function(e){var r=e.target.closest('[data-range]');if(!r)return;var p=read(),d=stateData(p);d.progressByState[r.dataset.range]=cleanPercent(r.value);d.updatedAt=Date.now();save(p)});
}
css();init();
})();