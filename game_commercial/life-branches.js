(function(){
'use strict';
var host=document.getElementById('tasks');
if(!host||new URLSearchParams(location.search).has('review'))return;
var KEY='alch_v5_profile',FIELD='lifeBranches';
var SPHERES=[
 ['health','Здоровье и энергия'],['money','Деньги'],['work','Работа и реализация'],
 ['relationships','Отношения'],['family','Семья'],['friends','Окружение'],
 ['home','Дом и пространство'],['growth','Развитие и обучение']
];
var STATUS=[
 {id:'quick',label:'Быстро изменить',hint:'Есть желание заняться этим в первую очередь.'},
 {id:'gradual',label:'Менять постепенно',hint:'Нужно время, подготовка или несколько этапов.'},
 {id:'keep',label:'Не трогать',hint:'Сейчас здесь все устраивает. Сохраняю то, что работает.'},
 {id:'later',label:'Вернуться позже',hint:'Пока не принимаю решение.'}
];
var uid=function(){return 'b'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)};
function obj(x){return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}
function arr(x){return Array.isArray(x)?x:[]}
function clean(x,n){return String(x==null?'':x).trim().slice(0,n||300)}
function load(){try{return obj(JSON.parse(localStorage.getItem(KEY)))}catch(e){return {}}}
function save(data){
 try{var p=load();p[FIELD]=data;localStorage.setItem(KEY,JSON.stringify(p));return true}
 catch(e){return false}
}
function statusFor(s){
 if(s.attitude==='ok')return 'keep';
 if(s.attitude==='improve')return s.term==='month'?'quick':'gradual';
 var im=arr(s.improvements).filter(Boolean);
 if(im.some(function(x){return x.change==='no'}))return 'keep';
 if(im.some(function(x){return x.change==='yes'})){
  var u=im.map(function(x){return x.urgency}).filter(Boolean)[0];
  return u==='soon'?'quick':'gradual';
 }
 return 'later';
}
function defaultSteps(status){
 if(status==='keep')return ['Что в этой сфере уже работает?','Что важно сохранить?'];
 if(status==='later')return ['Что мне нужно понять, чтобы принять решение?','Когда я вернусь к этому вопросу?'];
 return ['Что именно я хочу изменить?','Какой результат будет для меня заметным?','Что уже есть и на что можно опереться?','Чего пока не хватает?','Какой первый реальный шаг я могу сделать?','Как я пойму, что продвинулся?'];
}
function makeBranch(id,name,status,source){
 return {id:uid(),sphereId:id||null,title:clean(name,100),status:status||'later',source:source||'custom',steps:defaultSteps(status||'later').map(function(t){return {id:uid(),text:t,done:false}}),createdAt:Date.now()};
}
var profile=load(),data=obj(profile[FIELD]);
if(!Array.isArray(data.branches))data.branches=[];
data.branches=arr(data.branches);
var wheel=obj(profile.wheelTest),wheelSpheres=arr(wheel.spheres);
if(wheelSpheres.length){
 wheelSpheres.forEach(function(s){
  s=obj(s);var id=clean(s.id,40),name=clean(s.name,100);
  if(!name)return;
  var found=data.branches.some(function(b){return b&&b.sphereId===id&&id});
  if(!found)data.branches.push(makeBranch(id,name,statusFor(s),'wheel'));
 });
}
if(!data.version)data.version=1;
if(!data.createdAt)data.createdAt=Date.now();
save(data);
function node(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e}
function button(txt,cls,fn){var b=node('button',cls||'',txt);b.type='button';b.addEventListener('click',fn);return b}
function field(value,placeholder,max){
 var i=node('input','lb-input');i.type='text';i.maxLength=max||220;i.value=value||'';i.placeholder=placeholder||'';return i
}
function persist(){data.updatedAt=Date.now();if(!save(data)){notice.textContent='Не удалось сохранить изменения. Проверь доступность хранилища браузера.';notice.classList.add('error')}else{notice.textContent='Сохранено на этом устройстве';notice.classList.remove('error')}}
var section=node('section','task-block life-branches');section.id='life-branches';
var head=node('div','lb-head');
head.append(node('p','lb-kicker','ТВОЯ КАРТА ИЗМЕНЕНИЙ'),node('h2','', 'Карта направлений'));
head.append(node('p','lb-intro','Отметь, что хочешь изменить, что сохранить, а к чему вернуться позже. Из каждого выбранного направления можно собрать собственную последовательность шагов.'));
var hub=node('div','lb-hub');hub.append(node('span','lb-hub-caption','ТВОЯ ТЕКУЩАЯ ТОЧКА'),node('strong','lb-hub-title','Ты сейчас'),node('span','lb-hub-sub','Отсюда расходятся возможные пути'));
var diagram=node('div','lb-diagram');diagram.append(hub);
var branchesWrap=node('div','lb-branches');
var toolbar=node('div','lb-toolbar');
var addBranch=button('+ Добавить свою ветку','lb-add',function(){
 var title=prompt('Как назовем новое направление?');title=clean(title,100);if(!title)return;
 data.branches.push(makeBranch(null,title,'later','custom'));persist();render();
});
toolbar.append(addBranch);
var notice=node('p','lb-notice','Изменения сохраняются только на этом устройстве.');
var foot=node('p','lb-foot','Это твоя рабочая карта: ветки и пункты можно менять, дополнять, удалять и пересобирать по мере изменения приоритетов.');
section.append(head,diagram,branchesWrap,toolbar,notice,foot);
var anchor=host.querySelector('#reflection');if(anchor)host.insertBefore(section,anchor);else host.append(section);
function getStatus(id){return STATUS.filter(function(s){return s.id===id})[0]||STATUS[3]}
function render(){
 branchesWrap.textContent='';
 if(!data.branches.length){
  var empty=node('div','lb-empty','Пока нет веток. Добавь свое направление или сначала заполни Колесо жизненного баланса — отмеченные там сферы появятся здесь.');
  branchesWrap.append(empty);
 }
 data.branches.forEach(function(branch,index){
  branch=obj(branch);branch.steps=arr(branch.steps);
  var card=node('article','lb-branch');
  var top=node('div','lb-branch-top');
  var num=node('span','lb-num',String(index+1).padStart(2,'0'));
  var title=field(branch.title,'Название направления',100);title.setAttribute('aria-label','Название ветки');
  title.addEventListener('change',function(){branch.title=clean(title.value,100)||'Новое направление';persist();title.value=branch.title});
  var remove=button('Удалить','lb-remove',function(){if(!confirm('Удалить эту ветку вместе с ее пунктами?'))return;data.branches=data.branches.filter(function(x){return x.id!==branch.id});persist();render()});
  top.append(num,title,remove);
  var meta=node('div','lb-meta');
  var select=node('select','lb-status');
  STATUS.forEach(function(s){var o=node('option','',s.label);o.value=s.id;select.append(o)});
  select.value=branch.status||'later';
  select.addEventListener('change',function(){branch.status=select.value;persist();render()});
  meta.append(select,node('span','lb-status-hint',getStatus(branch.status).hint));
  var path=node('div','lb-path');
  path.append(node('div','lb-path-origin','НАПРАВЛЕНИЕ'));
  branch.steps.forEach(function(step,si){
   step=obj(step);
   var row=node('div','lb-step'+(step.done?' is-done':''));
   var marker=node('span','lb-step-dot',String(si+1));
   var check=node('input','lb-check');check.type='checkbox';check.checked=!!step.done;check.setAttribute('aria-label','Отметить пункт выполненным');
   check.addEventListener('change',function(){step.done=check.checked;persist();row.classList.toggle('is-done',step.done)});
   var txt=field(step.text,'Следующий шаг',220);txt.addEventListener('change',function(){step.text=clean(txt.value,220);persist()});
   var del=button('×','lb-step-delete',function(){branch.steps=branch.steps.filter(function(x){return x.id!==step.id});persist();render()});del.setAttribute('aria-label','Удалить пункт');
   row.append(marker,check,txt,del);path.append(row);
  });
  var addStep=button('+ Добавить пункт','lb-add-step',function(){var value=prompt('Какой следующий шаг добавить?');value=clean(value,220);if(!value)return;branch.steps.push({id:uid(),text:value,done:false});persist();render()});
  var custom=node('div','lb-custom');
  if(branch.source==='wheel')custom.append(node('span','lb-source','Из Колеса жизненного баланса'));
  else custom.append(node('span','lb-source','Своя ветка'));
  card.append(top,meta,path,addStep,custom);
  branchesWrap.append(card);
 });
}
render();
})();