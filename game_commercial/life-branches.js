(function(){
'use strict';
var host=document.getElementById('tasks');if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile',FIELD='lifeBranches';
var STATUS=[{id:'quick',label:'Быстро изменить',color:'#d9a441'},{id:'gradual',label:'Менять постепенно',color:'#63a58c'},{id:'keep',label:'Не трогать',color:'#8d9b91'},{id:'later',label:'Вернуться позже',color:'#a38eb8'}];
var uid=function(){return 'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)};
var obj=function(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{}},arr=function(x){return Array.isArray(x)?x:[]},clean=function(x,n){return String(x||'').trim().slice(0,n||220)};
function load(){try{return obj(JSON.parse(localStorage.getItem(KEY)))}catch(e){return {}}}
var profile=load(),data=obj(profile[FIELD]);data.branches=arr(data.branches);
function save(){try{var p=load();p[FIELD]=data;localStorage.setItem(KEY,JSON.stringify(p));notice.textContent='Сохранено на этом устройстве'}catch(e){notice.textContent='Не удалось сохранить изменения'}}
function statusFor(s){if(s.attitude==='ok')return 'keep';if(s.attitude==='improve')return s.term==='month'?'quick':'gradual';var a=arr(s.improvements);if(a.some(x=>x.change==='no'))return 'keep';if(a.some(x=>x.change==='yes'))return a.some(x=>x.urgency==='soon')?'quick':'gradual';return 'later'}
function stepsFor(st){return st==='keep'?['Что здесь уже работает?','Что важно сохранить?']:st==='later'?['Что мне нужно понять?','Когда я вернусь к этому вопросу?']:['Что именно я хочу изменить?','Какой результат мне нужен?','Что у меня уже есть?','Чего не хватает?','Какой первый шаг?','Как я пойму, что продвинулся?']}
function addBranch(id,name,status,source){return {id:uid(),sphereId:id||null,title:clean(name,90),status:status||'later',source:source||'custom',steps:stepsFor(status||'later').map(t=>({id:uid(),text:t,done:false}))}}
var wheel=obj(profile.wheelTest);
function normTitle(x){return clean(x,90).toLocaleLowerCase('ru').replace(/[\\s/]+/g,' ').trim()}
var imported={};
data.branches.forEach(function(b){if(b.source==='wheel'){var k=normTitle(b.title);if(k&&!imported[k])imported[k]=b}});
arr(wheel.spheres).forEach(function(raw,i){
 var s=obj(raw),name=clean(s.name,90);if(!name)return;
 var sid='wheel-'+i,existing=data.branches.find(function(b){return b.sphereId===sid});
 if(!existing){var legacy=data.branches.find(function(b){return b.source==='wheel'&&normTitle(b.title)===normTitle(name)});if(legacy){legacy.sphereId=sid;existing=legacy}}
 if(!existing){var b=addBranch(sid,name,statusFor(s),'wheel');data.branches.push(b)}
});
/* Удаляем только дубли автоматически импортированных сфер; пользовательские ветки не затрагиваем. */
var seenWheel={};data.branches=data.branches.filter(function(b){if(b.source!=='wheel')return true;var k=b.sphereId||normTitle(b.title);if(seenWheel[k])return false;seenWheel[k]=true;return true});
function el(tag,cls,txt){var n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n}
function btn(txt,cls,fn){var b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b}
function getStatus(id){return STATUS.find(s=>s.id===id)||STATUS[3]}
var section=el('section','task-block life-branches');section.id='life-branches';
var head=el('div','lb-head');head.append(el('p','lb-kicker','ТВОЯ КАРТА ИЗМЕНЕНИЙ'),el('h2','','Схема'),el('p','lb-intro','Ты — в центре. Отсюда расходятся направления, которые можно менять, сохранять или исследовать. Нажми на станцию, чтобы открыть маршрут.'));
var map=el('div','lb-map');map.setAttribute('role','group');map.setAttribute('aria-label','Карта жизненных направлений');
var modal=el('div','lb-modal');modal.setAttribute('aria-hidden','true');var dialog=el('section','lb-modal-dialog');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Редактирование маршрута');var modalHead=el('div','lb-modal-top');var modalTitle=el('strong','lb-modal-title','Маршрут');var closeModal=btn('×','lb-modal-close',hideDetail);modalHead.append(modalTitle,closeModal);var detail=el('div','lb-detail');dialog.append(modalHead,detail);modal.append(dialog);document.body.append(modal);modal.addEventListener('click',function(e){if(e.target===modal)hideDetail()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('is-open'))hideDetail()});var toolbar=el('div','lb-toolbar');var notice=el('p','lb-notice','Ветки и пункты можно менять. Изменения хранятся на этом устройстве.');
toolbar.append(btn('+ Добавить свою ветку','lb-add',function(){var t=prompt('Название новой ветки');t=clean(t,90);if(!t)return;data.branches.push(addBranch(null,t,'later','custom'));save();render()}));
section.append(head,map,toolbar,notice,el('p','lb-foot','Схема не задает обязательный порядок жизни. Это твоя карта: можно менять линии, станции и последовательность шагов.'));
host.append(section);
function svg(tag,attrs){var n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.keys(attrs||{}).forEach(k=>n.setAttribute(k,attrs[k]));return n}
function render(){
 map.textContent='';detail.textContent='';
 var count=data.branches.length,w=760,h=Math.max(520, count>8?count*82:520),cx=w/2,cy=h/2;
 var graphic=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':'Отдельная ветка для каждого желания или направления'});
 var defs=svg('defs',{}),filter=svg('filter',{id:'softglow',x:'-50%',y:'-50%',width:'200%',height:'200%'});filter.append(svg('feGaussianBlur',{stdDeviation:'3',result:'blur'}));defs.append(filter);graphic.append(defs);
 var palette=['#d9a441','#63a58c','#77a9d3','#d48eaa','#b69bd6','#dfab77','#79c1bf','#a8bb75','#c18cdb','#6da9a0','#d17f63','#8fa7d8'];
 data.branches.forEach(function(b,i){
  var angle=(-Math.PI/2)+(Math.PI*2*i/Math.max(count,1)),ux=Math.cos(angle),uy=Math.sin(angle);
  var ex=cx+ux*250,ey=cy+uy*190,st=getStatus(b.status),color=palette[i%palette.length];
  var mx=cx+ux*115,my=cy+uy*86;
  var d='M'+(cx+ux*49)+' '+(cy+uy*38)+' L'+mx+' '+my+' L'+ex+' '+ey;
  graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':'9','stroke-linecap':'round','stroke-linejoin':'round',opacity:'.16'}));
  graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':'3.5','stroke-linecap':'round','stroke-linejoin':'round'}));
  var steps=arr(b.steps),stepCount=steps.length;
  /* Центр — общий узел карты, а не станция ветки. У ветки одна конечная станция; ее шаги лежат промежуточными узлами на линии. */
  steps.forEach(function(step,j){
   var f=(j+1)/(steps.length+1),sx=cx+ux*(49+(250-49)*f),sy=cy+uy*(38+(190-38)*f);
   var stepNode=svg('circle',{cx:sx,cy:sy,r:8,fill:step.done?'#d9b66f':'#21190f',stroke:color,'stroke-width':'2.5'});graphic.append(stepNode);
   var sn=svg('text',{x:sx,y:sy+3,'text-anchor':'middle',fill:'#f7e8ca','font-size':'9','font-weight':'700'});sn.textContent=String(j+1);graphic.append(sn);
   var stepHit=svg('circle',{cx:sx,cy:sy,r:18,fill:'transparent',stroke:'transparent',tabindex:'0',role:'button','aria-label':'Открыть шаг '+(j+1)+' в ветке '+b.title});stepHit.style.cursor='pointer';stepHit.addEventListener('click',()=>showDetail(b,j));stepHit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,j)}});graphic.append(stepHit);
  });
  var station=svg('circle',{cx:ex,cy:ey,r:13,fill:'#19160f',stroke:color,'stroke-width':'4'});graphic.append(station);
  var anchor=ux>0.28?'start':ux<-.28?'end':'middle',tx=ex+(anchor==='start'?20:anchor==='end'?-20:0),ty=ey+(uy<-.55?-16:uy>.55?26:5);
  var label=svg('text',{x:tx,y:ty,'text-anchor':anchor,fill:'#f3e7d0','font-size':'15','font-weight':'700'});label.textContent=b.title||'Без названия';graphic.append(label);
  var countLabel=svg('text',{x:tx,y:ty+17,'text-anchor':anchor,fill:'#bca982','font-size':'10'});countLabel.textContent=stepCount+' шагов · '+st.label.toLowerCase();graphic.append(countLabel);
  var hit=svg('circle',{cx:ex,cy:ey,r:24,fill:'transparent',stroke:'transparent',tabindex:'0',role:'button','aria-label':'Открыть конечную станцию ветки '+b.title});hit.style.cursor='pointer';hit.addEventListener('click',()=>showDetail(b,null));hit.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,null)}});graphic.append(hit);
 });
 graphic.append(svg('circle',{cx,cy,r:49,fill:'#322516',stroke:'#d8b46c','stroke-width':'3'}),svg('circle',{cx,cy,r:40,fill:'none',stroke:'#d8b46c','stroke-width':'1',opacity:'.6'}));
 var t=svg('text',{x:cx,y:cy-3,'text-anchor':'middle',fill:'#f8e7bf','font-size':'15','font-weight':'700'});t.textContent='Я СЕЙЧАС';graphic.append(t);
 var sub=svg('text',{x:cx,y:cy+15,'text-anchor':'middle',fill:'#cdbb98','font-size':'10'});sub.textContent='ТОЧКА ОТСЧЕТА';graphic.append(sub);
 map.append(graphic);
 if(!data.branches.length)map.append(el('p','lb-empty','Заполни Колесо жизненного баланса или добавь первую ветку — и здесь появится твоя карта маршрутов.'));
}
function hideDetail(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true')}
function showDetail(b,focusStep){
 detail.textContent='';modalTitle.textContent=b.title||'Маршрут';var st=getStatus(b.status),card=el('article','lb-route-detail');var top=el('div','lb-route-head');
 var name=el('input','lb-input');name.value=b.title;name.maxLength=90;name.addEventListener('change',()=>{b.title=clean(name.value,90);save();render();showDetail(b)});
 var status=el('select','lb-status');STATUS.forEach(s=>{var o=el('option','',s.label);o.value=s.id;status.append(o)});status.value=b.status;status.addEventListener('change',()=>{b.status=status.value;save();render();showDetail(b)});
 top.append(name,status,btn('Удалить ветку','lb-remove',()=>{if(confirm('Удалить ветку и все ее станции?')){data.branches=data.branches.filter(x=>x.id!==b.id);save();render()}}));card.append(top);
 card.append(el('p','lb-route-caption','МАРШРУТ · СТАНЦИИ ПО ПОРЯДКУ'));
 var line=el('div','lb-stations');
 b.steps=arr(b.steps);b.steps.forEach((s,i)=>{var row=el('div','lb-station'+(s.done?' is-done':''));var dot=el('span','lb-station-dot',String(i+1));var check=el('input','lb-check');check.type='checkbox';check.checked=!!s.done;check.addEventListener('change',()=>{s.done=check.checked;save();row.classList.toggle('is-done',s.done)});var input=el('input','lb-input');input.value=s.text;input.maxLength=220;input.addEventListener('change',()=>{s.text=clean(input.value);save()});row.append(dot,check,input,btn('×','lb-step-delete',()=>{b.steps=b.steps.filter(x=>x.id!==s.id);save();showDetail(b)}));line.append(row)});
 card.append(line,btn('+ Добавить станцию','lb-add-step',()=>{var t=clean(prompt('Название следующего шага'),220);if(!t)return;b.steps.push({id:uid(),text:t,done:false});save();showDetail(b)}));
 detail.append(card);modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');closeModal.focus();if(Number.isInteger(focusStep)){var target=detail.querySelectorAll('.lb-station .lb-input')[focusStep];if(target)target.focus()}
}
save();render();
})();