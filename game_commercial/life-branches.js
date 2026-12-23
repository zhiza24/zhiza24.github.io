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
function save(){try{var p=load();p[FIELD]=data;localStorage.setItem(KEY,JSON.stringify(p))}catch(e){console.warn('Не удалось сохранить схему',e)}}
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
var modal=el('div','lb-modal');modal.setAttribute('aria-hidden','true');var dialog=el('section','lb-modal-dialog');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Редактирование маршрута');var modalHead=el('div','lb-modal-top');var modalTitle=el('strong','lb-modal-title','Маршрут');var closeModal=btn('×','lb-modal-close',hideDetail);modalHead.append(modalTitle,closeModal);var detail=el('div','lb-detail');dialog.append(modalHead,detail);modal.append(dialog);document.body.append(modal);modal.addEventListener('click',function(e){if(e.target===modal)hideDetail()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('is-open'))hideDetail()});var toolbar=el('div','lb-toolbar');
toolbar.append(btn('+ Добавить свою ветку','lb-add',function(){var t=prompt('Название новой ветки');t=clean(t,90);if(!t)return;data.branches.push(addBranch(null,t,'later','custom'));save();render()}));
section.append(head,map,toolbar);
host.append(section);
function svg(tag,attrs){var n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.keys(attrs||{}).forEach(k=>n.setAttribute(k,attrs[k]));return n}
function renderMap(){
 map.textContent='';
 var w=1000,h=760,cx=500,cy=380;
 var graphic=svg('svg',{viewBox:'0 0 '+w+' '+h,role:'img','aria-label':'Карта изменений в стиле схемы метро'});
 var palette=['#d9a441','#63a58c','#77a9d3','#d48eaa','#b69bd6','#dfab77','#79c1bf','#a8bb75'];
 /* Четыре кольца — четыре недели; внешний контур отделяет месячный горизонт от более дальних целей. */
 [90,120,150,180].forEach(function(r,i){
  graphic.append(svg('circle',{cx:cx,cy:cy,r:r,fill:'none',stroke:i===3?'#d9b66f':'#9a8057','stroke-width':i===3?2.4:1.35,opacity:i===3?'.88':'.42'}));
  var week=svg('text',{x:cx+7,y:cy-r+13,'text-anchor':'start',fill:'#c7ad7b','font-size':'10','font-weight':'700','paint-order':'stroke','stroke':'#21180f','stroke-width':'3'});week.textContent=(i+1)+' НЕДЕЛЯ';graphic.append(week);
 });
 /* Восемь ортогональных маршрутов: повороты и параллельные участки вместо лучей. */
 var routes=[
  [[475,340],[475,260],[390,260],[390,105],[220,105]],
  [[525,340],[525,220],[620,220],[620,95],[800,95]],
  [[550,365],[700,365],[700,270],[910,270]],
  [[550,395],[730,395],[730,500],[910,500]],
  [[525,420],[525,545],[620,545],[620,665],[800,665]],
  [[475,420],[475,565],[380,565],[380,665],[200,665]],
  [[450,395],[290,395],[290,500],[90,500]],
  [[450,365],[270,365],[270,270],[90,270]]
 ];
 function pathD(points){return points.map(function(p,i){return(i?'L':'M')+p[0]+' '+p[1]}).join(' ')}
 function pointAt(points,t){var lens=[],sum=0;for(var i=1;i<points.length;i++){var n=Math.hypot(points[i][0]-points[i-1][0],points[i][1]-points[i-1][1]);lens.push(n);sum+=n}var left=sum*t;for(var j=0;j<lens.length;j++){if(left<=lens[j]){var f=left/(lens[j]||1);return[points[j][0]+(points[j+1][0]-points[j][0])*f,points[j][1]+(points[j+1][1]-points[j][1])*f]}left-=lens[j]}return points[points.length-1]}
 function textOf(v){return v&&typeof v==='object'?(v.f||v.m||''):String(v||'')}
 function pointAtRadius(points,radius){
  for(var i=1;i<points.length;i++){
   var ax=points[i-1][0]-cx,ay=points[i-1][1]-cy,dx=points[i][0]-points[i-1][0],dy=points[i][1]-points[i-1][1];
   var A=dx*dx+dy*dy,B=2*(ax*dx+ay*dy),C=ax*ax+ay*ay-radius*radius,disc=B*B-4*A*C;
   if(disc<0||!A)continue;
   var roots=[(-B-Math.sqrt(disc))/(2*A),(-B+Math.sqrt(disc))/(2*A)];
   for(var q=0;q<roots.length;q++){var t=roots[q];if(t>=0&&t<=1)return[points[i-1][0]+dx*t,points[i-1][1]+dy*t]}
  }
  return pointAt(points,.55);
 }
 function wheelItems(b){
  if(b.source!=='wheel'||!b.sphereId)return [];
  var idx=Number(String(b.sphereId).replace('wheel-','')),s=arr(wheel.spheres)[idx];if(!s)return [];
  var items=[];
  arr(s.improvements).forEach(function(im,q){
   if(im.change!=='yes')return;
   var question=arr((window.WHEEL_QUESTIONS||[])[idx]&&WHEEL_QUESTIONS[idx].questions)[q];
   var urgency=String(im.urgency||'');
   items.push({text:question?textOf(question.text):'Изменение '+(q+1),term:urgency.indexOf('месяц')>=0?'month':'year',urgency:urgency,strength:im.strength||0});
  });
  return items;
 }
 data.branches.forEach(function(b,i){
  var color=palette[i%palette.length],route=routes[i%routes.length],items=wheelItems(b);
  var month=items.filter(function(x){return x.term==='month'}),year=items.filter(function(x){return x.term==='year'});
  /* Для веток, добавленных вручную, сохраняем станции из редактора. */
  if(!items.length)items=arr(b.steps).filter(function(s){return clean(s.text)&&!(s.suggested&&!s.open)}).map(function(s){return{text:s.text,term:b.status==='quick'?'month':'year'}});
  var offset=items.length>1?[-7,7]:[0];
  function drawTrack(list,term,shift){
   if(!list.length)return;
   var pts=route.map(function(p){return[p[0]+(Math.abs(p[0]-cx)<1?shift:0),p[1]+(Math.abs(p[1]-cy)<1?shift:0)]});
   var d=pathD(pts),width=term==='month'?13:5;
   graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':width+8,'stroke-linecap':'round','stroke-linejoin':'round',opacity:'.08'}));
   graphic.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',opacity:term==='month'?'1':'.96','stroke-dasharray':term==='year'?'9 6':'none'}));
   list.forEach(function(item,j){
    /* Месячные желания стоят на внешнем контуре; все более дальние — за ним. */
    var spread=(j-(list.length-1)/2)*9,target=term==='month'?180+spread:240+spread;
    var p=pointAtRadius(pts,target),r=term==='month'?12:10;
    graphic.append(svg('circle',{cx:p[0],cy:p[1],r:r+4,fill:'#19140e',opacity:'.94'}));
    graphic.append(svg('circle',{cx:p[0],cy:p[1],r:r,fill:'#19140e',stroke:color,'stroke-width':term==='month'?5:3,'stroke-dasharray':term==='year'?'3 2':'none'}));
    var side=p[0]<cx?-1:1;
    var label=svg('text',{x:p[0]+side*16,y:p[1]-13,'text-anchor':side<0?'end':'start',fill:'#fff0d3','font-size':'14','font-weight':term==='month'?'800':'700','paint-order':'stroke','stroke':'#21180f','stroke-width':'5','stroke-linejoin':'round'});label.textContent=item.text;label.style.pointerEvents='none';graphic.append(label);
   });
  }
  if(month.length&&year.length){drawTrack(month,'month',-5);drawTrack(year,'year',5)}
  else drawTrack(items,items[0]&&items[0].term||'year',0);
  var end=route[route.length-1],left=end[0]<cx,anchor=left?'end':'start',tx=end[0]+(left?-17:17),ty=end[1]-12;
  var station=svg('circle',{cx:end[0],cy:end[1],r:16,fill:'#19160f',stroke:color,'stroke-width':'5'});graphic.append(station);
  graphic.append(svg('circle',{cx:end[0],cy:end[1],r:4,fill:color,stroke:'#19160f','stroke-width':'1'}));
  var label=svg('text',{x:tx,y:ty,'text-anchor':anchor,fill:'#f3e7d0','font-size':'18','font-weight':'800','paint-order':'stroke','stroke':'#21180f','stroke-width':'5','stroke-linejoin':'round'});label.textContent=b.title||'Без названия';graphic.append(label);
  var termLabel=svg('text',{x:tx,y:ty+17,'text-anchor':anchor,fill:'#bca982','font-size':'13','font-weight':'700','paint-order':'stroke','stroke':'#21180f','stroke-width':'4'});termLabel.textContent=(month.length?'МЕСЯЦ':'')+(month.length&&year.length?'  /  ':'')+(year.length?'ГОД':'')||'СВОЯ ВЕТКА';graphic.append(termLabel);
  var hit=svg('circle',{cx:end[0],cy:end[1],r:25,fill:'transparent',stroke:'transparent',tabindex:'0',role:'button','aria-label':'Открыть ветку '+b.title});hit.style.cursor='pointer';hit.addEventListener('click',function(){showDetail(b,null)});hit.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,null)}});graphic.append(hit);
 });
 graphic.append(svg('circle',{cx,cy,r:58,fill:'#322516',stroke:'#d8b46c','stroke-width':'3'}));
 var t=svg('text',{x:cx,y:cy-3,'text-anchor':'middle',fill:'#f8e7bf','font-size':'17','font-weight':'800'});t.textContent='Я СЕЙЧАС';graphic.append(t);
 var sub=svg('text',{x:cx,y:cy+15,'text-anchor':'middle',fill:'#cdbb98','font-size':'10'});sub.textContent='ТОЧКА ОТСЧЕТА';graphic.append(sub);
 var legendY=cy+76;
 [{label:'В течение месяца',width:9,y:legendY},{label:'В течение года',width:4,y:legendY+23}].forEach(function(x){graphic.append(svg('path',{d:'M435 '+x.y+' h40',stroke:'#d9b66f','stroke-width':x.width,'stroke-linecap':'round','stroke-dasharray':x.width===5?'8 5':'none'}));var l=svg('text',{x:485,y:x.y+4,fill:'#d6c6a9','font-size':'14','font-weight':'700'});l.textContent=x.label;graphic.append(l)});
 map.append(graphic);
 if(!data.branches.length)map.append(el('p','lb-empty','Заполни Колесо жизненного баланса или добавь первую ветку — и здесь появится твоя карта маршрутов.'));
}
function render(){renderMap();detail.textContent=''}
function hideDetail(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('lb-modal-open')}
function showDetail(b,focusStep){
 detail.textContent='';modalTitle.textContent=b.title||'Маршрут';
 var card=el('article','lb-route-detail');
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