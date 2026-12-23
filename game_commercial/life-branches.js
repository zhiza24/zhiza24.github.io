(function(){
'use strict';
var host=document.getElementById('tasks');if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile',FIELD='lifeBranches';
var STATUS=[{id:'quick',label:'Быстро изменить',color:'#d9a441'},{id:'gradual',label:'Менять постепенно',color:'#63a58c'},{id:'keep',label:'Не трогать',color:'#8d9b91'},{id:'later',label:'Вернуться позже',color:'#a38eb8'}];
var STEP_COLORS=['#d9a441','#63a58c','#77a9d3','#d48eaa','#b69bd6','#dfab77','#79c1bf','#a8bb75'];
var uid=function(){return 'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)};
var obj=function(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{}},arr=function(x){return Array.isArray(x)?x:[]},clean=function(x,n){return String(x||'').trim().slice(0,n||220)};
function load(){try{return obj(JSON.parse(localStorage.getItem(KEY)))}catch(e){return {}}}
var profile=load(),data=obj(profile[FIELD]);data.branches=arr(data.branches);
function save(){try{var p=load();p[FIELD]=data;localStorage.setItem(KEY,JSON.stringify(p));notice.textContent='Сохранено на этом устройстве'}catch(e){notice.textContent='Не удалось сохранить изменения'}}
function statusFor(s){if(s.attitude==='ok')return 'keep';if(s.attitude==='improve')return s.term==='month'?'quick':'gradual';var a=arr(s.improvements);if(a.some(x=>x.change==='no'))return 'keep';if(a.some(x=>x.change==='yes'))return a.some(x=>x.urgency==='soon')?'quick':'gradual';return 'later'}
function stepsFor(st){return st==='keep'?['Что здесь уже работает?','Что важно сохранить?']:st==='later'?['Что мне нужно понять?','Когда я вернусь к этому вопросу?']:['Что именно я хочу изменить?','Какой результат мне нужен?','Что у меня уже есть?','Чего не хватает?','Какой первый шаг?','Как я пойму, что продвинулся?']}
function addBranch(id,name,status,source){return {id:uid(),sphereId:id||null,title:clean(name,90),status:status||'later',source:source||'custom',steps:stepsFor(status||'later').map(t=>({id:uid(),text:t,done:false,suggested:true,open:false}))}}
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
function renderMap(){
 map.textContent='';
 var count=data.branches.length,w=1000,h=760,cx=500,cy=380;
 var graphic=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':'Карта маршрутов в стиле схемы метро'});
 var defs=svg('defs',{}),filter=svg('filter',{id:'softglow',x:'-50%',y:'-50%',width:'200%',height:'200%'});filter.append(svg('feGaussianBlur',{stdDeviation:'3',result:'blur'}));defs.append(filter);graphic.append(defs);
 var palette=['#d9a441','#63a58c','#77a9d3','#d48eaa','#b69bd6','#dfab77','#79c1bf','#a8bb75','#c18cdb','#6da9a0','#d17f63','#8fa7d8'];
 function atDistance(points,distance){var left=distance;for(var q=1;q<points.length;q++){var a=points[q-1],z=points[q],len=Math.hypot(z.x-a.x,z.y-a.y);if(left<=len){var f=len?left/len:0;return{x:a.x+(z.x-a.x)*f,y:a.y+(z.y-a.y)*f}}left-=len}return points[points.length-1]}
 data.branches.forEach(function(b,i){
  var angle=(-Math.PI/2)+(Math.PI*2*i/Math.max(count,1)),ux=Math.cos(angle),uy=Math.sin(angle),px=-uy,py=ux;
  var ex=cx+ux*405,ey=cy+uy*285,st=getStatus(b.status),color=palette[i%palette.length],side=(i%2===0?1:-1),bend=54+(i%3)*15;
  /* У каждой линии свой маршрут с несколькими поворотами, а не прямой луч от центра. */
  var points=[
   {x:cx+ux*55,y:cy+uy*55},
   {x:cx+ux*150,y:cy+uy*105},
   {x:cx+ux*220+px*bend*side,y:cy+uy*165+py*bend*side},
   {x:cx+ux*315+px*bend*side,y:cy+uy*230+py*bend*side},
   {x:ex,y:ey}
  ];
  var d=points.map(function(p,q){return(q?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)}).join(' ');
  graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':'13','stroke-linecap':'round','stroke-linejoin':'round',opacity:'.13'}));
  graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':'5','stroke-linecap':'round','stroke-linejoin':'round'}));
  var steps=arr(b.steps).filter(function(step){return !!clean(step.text)&&!(step.suggested&&!step.open)}),stepCount=steps.length,total=0;
  for(var q=1;q<points.length;q++)total+=Math.hypot(points[q].x-points[q-1].x,points[q].y-points[q-1].y);
  steps.forEach(function(step,j){
   var pos=atDistance(points,total*(j+1)/(steps.length+1)),sx=pos.x,sy=pos.y,stepIndex=b.steps.indexOf(step);
   var node=svg('circle',{cx:sx,cy:sy,r:13,fill:step.color||STEP_COLORS[b.steps.indexOf(step)%STEP_COLORS.length],stroke:'#f4e7cf','stroke-width':'3',tabindex:'0',role:'button','aria-label':'Открыть шаг '+step.text+' в ветке '+b.title});
   node.style.cursor='pointer';node.addEventListener('click',function(e){e.stopPropagation();showDetail(b,stepIndex)});node.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,stepIndex)}});graphic.append(node);
  });
  var station=svg('circle',{cx:ex,cy:ey,r:14,fill:'#19160f',stroke:color,'stroke-width':'4'});graphic.append(station);
  var anchor=ux>0.28?'start':ux<-.28?'end':'middle',tx=ex+(anchor==='start'?22:anchor==='end'?-22:0),ty=ey+(uy<-.55?-19:uy>.55?29:5);
  var label=svg('text',{x:tx,y:ty,'text-anchor':anchor,fill:'#f3e7d0','font-size':'16','font-weight':'700'});label.textContent=b.title||'Без названия';label.style.pointerEvents='none';graphic.append(label);
  var countLabel=svg('text',{x:tx,y:ty+18,'text-anchor':anchor,fill:'#bca982','font-size':'11'});countLabel.textContent=stepCount+' шагов · '+st.label.toLowerCase();countLabel.style.pointerEvents='none';graphic.append(countLabel);
  var hit=svg('circle',{cx:ex,cy:ey,r:25,fill:'transparent',stroke:'transparent',tabindex:'0',role:'button','aria-label':'Открыть ветку '+b.title});hit.style.cursor='pointer';hit.addEventListener('click',function(){showDetail(b,null)});hit.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,null)}});graphic.append(hit);
 });
 graphic.append(svg('circle',{cx,cy,r:49,fill:'#322516',stroke:'#d8b46c','stroke-width':'3'}));
 var t=svg('text',{x:cx,y:cy-3,'text-anchor':'middle',fill:'#f8e7bf','font-size':'15','font-weight':'700'});t.textContent='Я СЕЙЧАС';graphic.append(t);
 var sub=svg('text',{x:cx,y:cy+15,'text-anchor':'middle',fill:'#cdbb98','font-size':'10'});sub.textContent='ТОЧКА ОТСЧЕТА';graphic.append(sub);
 map.append(graphic);
 if(!data.branches.length)map.append(el('p','lb-empty','Заполни Колесо жизненного баланса или добавь первую ветку — и здесь появится твоя карта маршрутов.'));
}
function render(){renderMap();detail.textContent=''}
function hideDetail(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('lb-modal-open')}
function showDetail(b,focusStep){
 detail.textContent='';modalTitle.textContent=b.title||'Маршрут';
 var card=el('article','lb-route-detail'),top=el('div','lb-route-head');
 var name=el('input','lb-input');name.value=b.title;name.maxLength=90;
 name.addEventListener('change',function(){b.title=clean(name.value,90);modalTitle.textContent=b.title||'Маршрут';save();renderMap()});
 var status=el('select','lb-status');STATUS.forEach(function(s){var o=el('option','',s.label);o.value=s.id;status.append(o)});status.value=b.status;
 status.addEventListener('change',function(){b.status=status.value;save();renderMap();showDetail(b)});
 top.append(name,status,btn('Удалить ветку','lb-remove',function(){if(confirm('Удалить ветку и все ее станции?')){data.branches=data.branches.filter(function(x){return x.id!==b.id});save();render();hideDetail()}}));card.append(top);
 var line=el('div','lb-stations'),suggestions=el('div','lb-suggestions');
 b.steps=arr(b.steps);
 b.steps.forEach(function(step,i){
  if(step.suggested===undefined)step.suggested=stepsFor(b.status).indexOf(step.text)>=0;
  if(step.open===undefined)step.open=!step.suggested;
  if(step.suggested&&!step.open){
   suggestions.append(btn('＋ '+(step.text||'Подсказка'),'lb-suggestion',function(){step.suggested=false;step.open=true;save();renderMap();showDetail(b,i)}));
   return;
  }
  var row=el('div','lb-station'),dot=btn('','lb-color-dot',function(){picker.classList.toggle('is-open')});
  dot.style.backgroundColor=step.color||STEP_COLORS[i%STEP_COLORS.length];
  dot.setAttribute('aria-label','Выбрать цвет шага');
  var label=el('span','lb-step-name',step.text||'');
  var input=null;
  function startEditing(){
   if(input)return;
   input=el('input','lb-input');input.placeholder='Название шага';input.maxLength=220;input.value=step.text||'';
   label.replaceWith(input);input.focus();
   input.addEventListener('input',function(){step.text=clean(input.value,220);step.suggested=false;step.open=true;save();renderMap()});
   input.addEventListener('blur',function(){step.text=clean(input.value,220);save();if(step.text){var next=el('span','lb-step-name',step.text);input.replaceWith(next);label=next;input=null}});
   input.addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();input.blur()}});
  }
  var picker=el('div','lb-color-picker');
  STEP_COLORS.forEach(function(color){
   var swatch=btn('','lb-color-swatch',function(){step.color=color;save();renderMap();dot.style.backgroundColor=color;picker.classList.remove('is-open')});
   swatch.style.backgroundColor=color;swatch.setAttribute('aria-label','Цвет '+color);picker.append(swatch);
  });
  var edit=btn('✎','lb-step-edit',startEditing);
  var del=btn('×','lb-step-delete',function(){b.steps=b.steps.filter(function(x){return x.id!==step.id});save();renderMap();showDetail(b)});
  row.append(dot,label,edit,del);
  var wrap=el('div','lb-step-wrap');wrap.append(row,picker);line.append(wrap);
  if(!step.text){startEditing()}
 });
 if(suggestions.childNodes.length){card.append(el('p','lb-route-caption','ДОПОЛНИТЕЛЬНЫЕ ШАГИ'));card.append(suggestions)}
 card.append(line,btn('+ Добавить шаг','lb-add-step',function(){var step={id:uid(),text:'',color:STEP_COLORS[0],suggested:false,open:true};b.steps.push(step);save();showDetail(b,b.steps.length-1)}));
 detail.append(card);modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.classList.add('lb-modal-open');closeModal.focus();
 if(Number.isInteger(focusStep)){var inputs=detail.querySelectorAll('.lb-station .lb-input');if(inputs.length){inputs[inputs.length-1].focus()}}
}
save();render();
})();