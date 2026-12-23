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
var head=el('div','lb-head');head.append(el('h2','','ТВОЯ КАРТА НАПРАВЛЕНИЙ И ПОСЛЕДОВАТЕЛЬНЫХ ШАГОВ'));
var map=el('div','lb-map');map.setAttribute('role','group');map.setAttribute('aria-label','Карта жизненных направлений');
var modal=el('div','lb-modal');modal.setAttribute('aria-hidden','true');var dialog=el('section','lb-modal-dialog');dialog.setAttribute('role','dialog');dialog.setAttribute('aria-modal','true');dialog.setAttribute('aria-label','Редактирование маршрута');var modalHead=el('div','lb-modal-top');var modalTitle=el('strong','lb-modal-title','Маршрут');var closeModal=btn('×','lb-modal-close',hideDetail);modalHead.append(modalTitle,closeModal);var detail=el('div','lb-detail');dialog.append(modalHead,detail);modal.append(dialog);document.body.append(modal);modal.addEventListener('click',function(e){if(e.target===modal)hideDetail()});document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('is-open'))hideDetail()});var toolbar=el('div','lb-toolbar');
toolbar.append(btn('+ Добавить свою ветку','lb-add',function(){var t=prompt('Название новой ветки');t=clean(t,90);if(!t)return;data.branches.push(addBranch(null,t,'later','custom'));save();render()}));
section.append(head,map,toolbar);
host.append(section);
function wheelItems(b){
 if(!b||b.source!=='wheel'||!b.sphereId)return [];
 var idx=Number(String(b.sphereId).replace('wheel-','')),sphere=arr(wheel.spheres)[idx];
 if(!sphere)return [];
 var questions=window.WHEEL_QUESTIONS||[],questionSet=questions[idx]||{},items=[];
 arr(sphere.improvements).forEach(function(im,q){
  im=obj(im);if(im.change!=='yes')return;
  var question=arr(questionSet.questions)[q],saved=arr(b.wheelEdits).find(function(x){return x.questionIndex===q});
  var urgency=String(im.urgency||'');
  var rawText=question&&question.text!==undefined?question.text:'';var label=rawText&&typeof rawText==='object'?(rawText.f||rawText.m||'Шаг '+(q+1)):String(rawText||'Шаг '+(q+1));
  items.push({text:saved&&saved.text!==undefined?saved.text:label,term:urgency.indexOf('В течение месяца')===0?'month':'year',urgency:urgency,strength:im.strength||0,questionIndex:q});
 });
 return items;
}
function svg(tag,attrs){var n=document.createElementNS('http://www.w3.org/2000/svg',tag);Object.keys(attrs||{}).forEach(k=>n.setAttribute(k,attrs[k]));return n}
function renderMap(){
 map.textContent='';
 var w=1000,h=760,cx=500,cy=380;
 var desktop=window.matchMedia('(min-width: 700px)').matches;var graphic=svg('svg',{viewBox:desktop?'0 0 1000 760':'0 0 450 342',role:'img','aria-label':'Карта направлений и последовательных шагов'});var layer=svg('g',desktop?{}:{transform:'translate(225 171) scale(.45) translate(-500 -380)'});
 var palette=['#d9a441','#63a58c','#77a9d3','#d48eaa','#b69bd6','#dfab77','#79c1bf','#a8bb75'];
 var sphereIcons=['✚','₽','✧','♡','⌂','♧','↗','☼'];
 /* Четыре широких кольца обозначают четыре недели. Подписи вынесены с линий маршрутов. */
 var rings=[75,135,195,255];
 rings.forEach(function(r,i){
  layer.append(svg('circle',{cx:cx,cy:cy,r:r,fill:'none',stroke:i===3?'#d9b66f':'#a88a5b','stroke-width':i===3?3:2,opacity:i===3?'.95':'.58'}));
  var lx=cx+10,ly=cy-r-7,txt=(i+1)+' НЕДЕЛЯ',tw=78;
  layer.append(svg('rect',{x:lx-5,y:ly-15,width:tw,height:22,rx:9,fill:'#21180f',stroke:'#927447','stroke-width':'1',opacity:'.98'}));
  var week=svg('text',{x:lx+tw/2-5,y:ly,'text-anchor':'middle',fill:'#f0d7a5','font-size':'21','font-weight':'800'});week.textContent=txt;layer.append(week);
 });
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
 function shortLines(value){
  var words=String(value||'').split(/\s+/),lines=[],line='';
  words.forEach(function(word){var next=line?line+' '+word:word;if(next.length>21&&line){lines.push(line);line=word}else line=next});
  if(line)lines.push(line);if(lines.length>3)lines=lines.slice(0,3),lines[2]=lines[2].slice(0,18)+'…';return lines;
 }
 var labelBoxes=[];
 function addEditablePoint(p,item,b,color,term,index){
  var g=svg('g',{tabindex:'0',role:'button','aria-label':'Изменить шаг: '+item.text});
  g.style.cursor='pointer';
  var r=term==='month'?11:9;
  g.append(svg('circle',{cx:p[0],cy:p[1],r:r+6,fill:'#17120d',stroke:color,'stroke-width':'2',opacity:'.98'}));
  g.append(svg('circle',{cx:p[0],cy:p[1],r:r,fill:color,stroke:'#fff0d3','stroke-width':'2'}));
  var lines=shortLines(item.text),fontSize=desktop?20:30,lineHeight=desktop?24:34;
  var width=Math.max.apply(null,lines.map(function(x){return x.length})) * fontSize * .59;
  var height=fontSize+(lines.length-1)*lineHeight, gap=12;
  var candidates=[
   {x:p[0]+20,y:p[1]-height/2+fontSize*.8,anchor:'start',side:'right'},
   {x:p[0]-20,y:p[1]-height/2+fontSize*.8,anchor:'end',side:'left'},
   {x:p[0],y:p[1]-r-15,anchor:'middle',side:'above'},
   {x:p[0],y:p[1]+r+fontSize+12,anchor:'middle',side:'below'}
  ];
  var best=null,bestScore=Infinity;
  candidates.forEach(function(c){
   var left=c.anchor==='start'?c.x:c.anchor==='end'?c.x-width/2:c.x-width/2;
   var right=c.anchor==='start'?c.x+width:c.anchor==='end'?c.x+width/2:c.x+width/2;
   var top=c.y-fontSize*.82,bottom=top+height;
   var overflow=Math.max(0,8-left)+Math.max(0,right-992)+Math.max(0,8-top)+Math.max(0,bottom-752);
   var score=overflow*100;
   labelBoxes.forEach(function(box){
    var ox=Math.max(0,Math.min(right,box.right+gap)-Math.max(left,box.left-gap));
    var oy=Math.max(0,Math.min(bottom,box.bottom+gap)-Math.max(top,box.top-gap));
    score+=ox*oy;
   });
   if(score<bestScore){bestScore=score;best={x:c.x,y:c.y,anchor:c.anchor,left:left,right:right,top:top,bottom:bottom}}
  });
  labelBoxes.push({left:best.left,right:best.right,top:best.top,bottom:best.bottom});
  var label=svg('text',{x:best.x,y:best.y,'text-anchor':best.anchor,'dominant-baseline':'auto',fill:'#fff4df','font-size':fontSize,'font-weight':'700','paint-order':'stroke','stroke':'#21180f','stroke-width':desktop?'5':'6','stroke-linejoin':'round'});
  lines.forEach(function(line,j){var span=svg('tspan',{x:best.x,dy:j===0?0:lineHeight});span.textContent=line;label.append(span)});
  g.append(label);
  function open(){if(item.questionIndex===undefined)showDetail(b,null);else showWheelEdit(b,item)}
  g.addEventListener('click',open);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}});
  layer.append(g);
 }
 data.branches.forEach(function(b,i){
  var sphereIndex=b.source==='wheel'?Number(String(b.sphereId||'').replace('wheel-','')):i%8;var color=palette[sphereIndex%palette.length],route=routes[sphereIndex%routes.length],items=wheelItems(b);
  var month=items.filter(function(x){return x.term==='month'}),year=items.filter(function(x){return x.term==='year'});
  if(!items.length)items=arr(b.steps).filter(function(s){return clean(s.text)&&!(s.suggested&&!s.open)}).map(function(s){return{text:s.text,term:b.status==='quick'?'month':'year'}});
  function drawTrack(list,term,shift){
   if(!list.length)return;
   var pts=route.map(function(p){return[p[0]+(Math.abs(p[0]-cx)<1?shift:0),p[1]+(Math.abs(p[1]-cy)<1?shift:0)]});
   var d=pathD(pts),width=term==='month'?13:5;
   layer.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':width+9,'stroke-linecap':'round','stroke-linejoin':'round',opacity:'.10'}));
   layer.append(svg('path',{d:d,fill:'none',stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round',opacity:'.98','stroke-dasharray':term==='year'?'10 8':'none'}));
   list.forEach(function(item,j){
    var radius=term==='month'?[105,165,225,225][j]:[285,315,345,345][j];
    var p=pointAtRadius(pts,radius),dotColor=STEP_COLORS[(i*3+j)%STEP_COLORS.length];
    addEditablePoint(p,item,b,dotColor,term,j);
   });
  }
  if(month.length&&year.length){drawTrack(month,'month',-5);drawTrack(year,'year',5)}
  else drawTrack(items,items[0]&&items[0].term||'year',0);
  var end=route[route.length-1];
  layer.append(svg('circle',{cx:end[0],cy:end[1],r:23,fill:'#19160f',stroke:color,'stroke-width':'4'}));
  var icon=svg('text',{x:end[0],y:end[1],'text-anchor':'middle','dominant-baseline':'central',fill:color,'font-size':'38','font-weight':'800'});icon.textContent=sphereIcons[sphereIndex%8];layer.append(icon);
  var hit=svg('circle',{cx:end[0],cy:end[1],r:27,fill:'transparent',stroke:'transparent',tabindex:'0',role:'button','aria-label':'Открыть сферу'});hit.style.cursor='pointer';hit.addEventListener('click',function(){showDetail(b,null)});hit.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();showDetail(b,null)}});layer.append(hit);
 });
 layer.append(svg('circle',{cx,cy,r:59,fill:'#322516',stroke:'#d8b46c','stroke-width':'3'}));
 var t1=svg('text',{x:cx,y:cy-17,'text-anchor':'middle',fill:'#f8e7bf','font-size':'32','font-weight':'800'});t1.textContent='Я';layer.append(t1);
 var t2=svg('text',{x:cx,y:cy+5,'text-anchor':'middle',fill:'#f8e7bf','font-size':'30','font-weight':'800'});t2.textContent='СЕЙЧАС';layer.append(t2);
 var t3=svg('text',{x:cx,y:cy+27,'text-anchor':'middle',fill:'#cdbb98','font-size':'22','font-weight':'700'});t3.textContent='ТОЧКА ОТСЧЕТА';layer.append(t3);
 graphic.append(layer);map.append(graphic);
 if(!data.branches.length)map.append(el('p','lb-empty','Заполни Колесо жизненного баланса или добавь первую ветку — и здесь появится твоя карта маршрутов.'));
}
function showWheelEdit(b,item){
 detail.textContent='';modalTitle.textContent=b.title||'Шаг';
 var card=el('article','lb-route-detail'),caption=el('p','lb-route-caption','РЕДАКТИРОВАНИЕ ШАГА');
 var input=el('textarea','lb-wheel-edit');input.value=item.text||'';input.maxLength=220;input.rows=3;input.setAttribute('aria-label','Текст шага');
 input.addEventListener('input',function(){b.wheelEdits=arr(b.wheelEdits);var saved=b.wheelEdits.find(function(x){return x.questionIndex===item.questionIndex});if(!saved){saved={questionIndex:item.questionIndex,text:''};b.wheelEdits.push(saved)}saved.text=clean(input.value,220);item.text=saved.text;save()});
 var done=btn('Готово','lb-add-step',hideDetail);
 card.append(caption,input,done);detail.append(card);modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.classList.add('lb-modal-open');input.focus();
}

function render(){renderMap();detail.textContent=''}
function hideDetail(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('lb-modal-open');renderMap()}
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