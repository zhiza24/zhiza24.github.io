/* Runs synchronously in <head>, before legacy scenes can write any data. */
(function(){
'use strict';
const file=location.pathname.split('/').pop()||'index.html',q=new URLSearchParams(location.search);
let target=null,u=null;window.GReview=GRoute.isVisualReview();
for(const step of GFLOW){const [name,query]=step.u.split('?'),params=new URLSearchParams(query||'');if(name!==file)continue;if(params.has('k')&&params.get('k')!==q.get('k'))continue;if(params.has('id')&&params.get('id')!==q.get('id'))continue;if(params.has('at')&&params.get('at')!==q.get('at'))continue;u=step.u;break;}
// Hero, diary and map remain permanent resources, not an alternate route.
const resource=['index.html','cover_v1.html','map.html','diary.html','hero.html','tasks.html','wish-track.html','herocard.html','reactor.html','info.html','learning.html','swipe.html','clearpath.html','wish.html','after-sky.html'].includes(file);
const OPTIONAL_LABS=['mechanism','km','arch_b','fs','ct','pi','rs','sv'];
const labResource=file==='slot.html'&&q.get('lab')==='1'&&OPTIONAL_LABS.indexOf(q.get('id'))>=0;
window.GLabMode=!!labResource;
if(['path.html','stage.html','wheel.html','crystal.html'].includes(file)||file==='slot.html'&&q.get('id')==='map_all')target='tasks.html';
if(!u&&!labResource&&['scene.html','slot.html'].includes(file)&&!['info','theme'].includes(q.get('id')))target='tasks.html';
const archPreview=q.get('preview')==='1'&&['ego.html','slot.html?id=arch_b','slot.html?id=arch_v','slot.html?id=arch_p','slot.html?id=arch_d','slot.html?id=km','slot.html?id=fs','slot.html?id=lab_d','slot.html?id=pi','slot.html?id=rs','slot.html?id=ct','slot.html?id=sv','slot.html?id=vsort','slot.html?id=dialog','slot.html?id=im'].includes(u);
let retake=(q.get('retake')==='1'||(u==='wish.html'&&q.get('change')==='1'))&&['slot.html?id=bg16','slot.html?id=arch_b','slot.html?id=arch_v','slot.html?id=arch_p','slot.html?id=arch_d','slot.html?id=km','slot.html?id=fs','slot.html?id=lab_d','slot.html?id=pi','slot.html?id=rs','slot.html?id=ct','slot.html?id=sv','slot.html?id=vsort','wish.html','betray.html','slot.html?id=im','values-main.html','benefit-main.html'].includes(u)&&GRoute.status(u)==='done';
let bgOld=false;if(u==='slot.html?id=bg16'&&!retake){try{const bp=(JSON.parse(localStorage.getItem('alch_v5_profile'))||{}).backgroundProfile||{};bgOld=!(bp.backgroundState&&bp.backgroundState.version>=4)}catch(e){}}
// Новая версия теста bg16: старый результат не мешает пройти тест заново.
if(bgOld)retake=true;
window.GRetake=retake;
let replay=q.get('replay')==='1';try{if(['map.html','tasks.html','index.html'].includes(file))sessionStorage.removeItem('gReplay');else if(replay)sessionStorage.setItem('gReplay','1');else replay=sessionStorage.getItem('gReplay')==='1'}catch(e){}
window.GReplay=replay
let browse=q.get('browse')==='1';
try{if(['map.html','tasks.html','index.html'].includes(file)){sessionStorage.removeItem('gBrowse');browse=q.get('browse')==='1'}
else browse=browse||sessionStorage.getItem('gBrowse')==='1'}catch(e){}
window.GBrowse=browse;
GRoute.reviewUrl=function(v){return v+(v.indexOf('?')>=0?'&':'?')+'browse=1'};
window.GViewOnly=!!(browse&&u&&GRoute.status(u)==='done');
window.GReview=window.GReview||window.GViewOnly;
if(window.GViewOnly){
 function blockSave(obj){
  if(!obj||typeof obj.save!=='function'||obj.__gBrowseReadOnly)return;
  obj.save=function(){return false};obj.__gBrowseReadOnly=true;
 }
 blockSave(window.GPro);blockSave(window.GProfile);
 GRoute.save=function(){return false};
 const original={complete:GRoute.complete,advance:GRoute.advance,init:GRoute.init,recordVisit:GRoute.recordVisit};
 GRoute.complete=function(){return false};
 GRoute.advance=function(){return false};
 GRoute.init=function(){};
 GRoute.recordVisit=function(){return GRoute.load()};
 const at=GFLOW.findIndex(function(x){return x.u===u}),next=at>=0&&GFLOW[at+1]?GFLOW[at+1].u:'tasks.html';
 function installView(){
  if(!document.body||document.getElementById('gBrowseView'))return;
  var main=document.querySelector('main')||document.body;
  function lock(){
   main.querySelectorAll('button,input,textarea,select,a,[role="button"],[contenteditable="true"]').forEach(function(el){
    if(el.closest('#gBrowseView'))return;
    if(el.tagName==='BUTTON'||el.tagName==='INPUT'||el.tagName==='TEXTAREA'||el.tagName==='SELECT')el.disabled=true;
    el.setAttribute('aria-disabled','true');el.style.pointerEvents='none';
   });
  }
  lock();
  function freeze(e){
   if(e.target&&e.target.closest&&e.target.closest('#gBrowseView'))return;
   if(e.type==='click')e.preventDefault();
   e.stopPropagation();if(e.stopImmediatePropagation)e.stopImmediatePropagation();
  }
  ['click','pointerdown','touchstart','keydown'].forEach(function(type){main.addEventListener(type,freeze,true)});
  var mo=new MutationObserver(lock);mo.observe(main,{childList:true,subtree:true});
  var panel=document.createElement('div');panel.id='gBrowseView';
  panel.innerHTML='<div class="gbv-note">Ты просматриваешь пройденный шаг. Твои ответы и прогресс сохранены.</div><button type="button" id="gBrowseContinue">Продолжить путь</button>';
  panel.style.cssText='position:fixed;z-index:10000;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom));max-width:536px;margin:auto;padding:12px;border:1px solid #c99a45;border-radius:16px;background:linear-gradient(145deg,#3a240c,#20170e);box-shadow:0 8px 30px rgba(0,0,0,.55);text-align:center';
  var note=panel.querySelector('.gbv-note');note.style.cssText='color:#f4dfb5;font:500 13px/1.4 Manrope,sans-serif;margin:0 0 8px';
  var btn=panel.querySelector('button');btn.style.cssText='width:100%;min-height:48px;border:0;border-radius:11px;background:linear-gradient(#f6d58b,#e8b257);color:#291a08;font:800 17px Manrope,sans-serif;cursor:pointer';
  btn.onclick=function(){
   var st=GRoute.status(next,GRoute.load());
   try{if(st==='done'||st==='locked')sessionStorage.setItem('gBrowse','1');else sessionStorage.removeItem('gBrowse')}catch(e){}
   location.href=next;
  };
  document.body.appendChild(panel);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',installView);else installView();
}
if(u&&!resource&&!archPreview&&!retake&&!browse){
 const status=GRoute.status(u),preview=(u==='slot.html?id=mirrors'||file==='breath.html')&&q.get('preview')==='1';
 if(status==='locked'&&!(preview&&file==='breath.html'))target='tasks.html?locked=1';
 if(!preview){
  if(status==='locked')target='tasks.html?locked=1';
  else if(status==='done'&&['wheel8.html','wheel-test.html'].indexOf(u)<0&&!replay&&!(window.GOpening&&GOpening.active)&&!window.GReview&&!(u==='slot.html?id=mirrors'&&q.has('review'))&&!(u==='wish.html'&&q.get('sky')==='1')&&!((u==='values-main.html'||u==='benefit-main.html')&&q.get('review')==='1'))target=GRoute.reviewUrl(u);
 }
}
// One-time cutscene before the Ego/Self dialogue; never changes route or saves.
// «Я есмь» теперь отдельный шаг маршрута после дыхания (flow.js), отдельный переход перед диалогом не нужен.
if(file==='scene.html'&&(!q.get('k')||q.get('k')==='start')){target=window.GOpening&&GOpening.active?GOpening.url('choose.html'):'choose.html';}
if(target){
 location.replace(target);
 // The remaining legacy document is parsed as inert template content while
 // navigation is pending. No old scripts, counters or autosaves can execute.
 document.write('<template data-route-redirect>');
}
})();
