/* Runs synchronously in <head>, before legacy scenes can write any data. */
(function(){
'use strict';
const file=location.pathname.split('/').pop()||'index.html',q=new URLSearchParams(location.search);
let target=null,u=null;const menuEntry=q.get('menu')==='1';window.GReview=GRoute.isVisualReview();
const retiredThreeMirrors=file==='slot.html'&&q.get('id')==='three_mirrors';
if(retiredThreeMirrors){const resume=GRoute.resume()||'values-main.html';target=resume+(resume.indexOf('?')>=0?'&':'?')+'menu=1';}
for(const step of GFLOW){const [name,query]=step.u.split('?'),params=new URLSearchParams(query||'');if(name!==file)continue;if(params.has('k')&&params.get('k')!==q.get('k'))continue;if(params.has('id')&&params.get('id')!==q.get('id'))continue;if(params.has('at')&&params.get('at')!==q.get('at'))continue;u=step.u;break;}
// Hero, diary and map remain permanent resources, not an alternate route.
const resource=['index.html','cover_v1.html','map.html','diary.html','hero.html','tasks.html','wish-track.html','herocard.html','reactor.html','info.html','learning.html','swipe.html','clearpath.html','wish.html','after-sky.html'].includes(file);
const OPTIONAL_LABS=['mechanism','km','arch_b','fs','ct','pi','rs','sv'];
const labResource=file==='slot.html'&&q.get('lab')==='1'&&OPTIONAL_LABS.indexOf(q.get('id'))>=0;
window.GLabMode=!!labResource;
if(['path.html','stage.html','wheel.html','crystal.html'].includes(file)||file==='slot.html'&&q.get('id')==='map_all')target='tasks.html';
if(!u&&!labResource&&!retiredThreeMirrors&&['scene.html','slot.html'].includes(file)&&!['info','theme'].includes(q.get('id')))target='tasks.html';
const archPreview=q.get('preview')==='1'&&['ego.html','slot.html?id=arch_b','slot.html?id=arch_v','slot.html?id=arch_p','slot.html?id=arch_d','slot.html?id=km','slot.html?id=fs','slot.html?id=lab_d','slot.html?id=pi','slot.html?id=rs','slot.html?id=ct','slot.html?id=sv','slot.html?id=vsort','slot.html?id=dialog','slot.html?id=im'].includes(u);
let retake=(q.get('retake')==='1'||(u==='wish.html'&&q.get('change')==='1'))&&['slot.html?id=bg16','slot.html?id=arch_b','slot.html?id=arch_v','slot.html?id=arch_p','slot.html?id=arch_d','slot.html?id=km','slot.html?id=fs','slot.html?id=lab_d','slot.html?id=pi','slot.html?id=rs','slot.html?id=ct','slot.html?id=sv','slot.html?id=vsort','wish.html','betray.html','slot.html?id=im'].includes(u)&&GRoute.status(u)==='done';
let bgOld=false;if(u==='slot.html?id=bg16'&&!retake){try{const bp=(JSON.parse(localStorage.getItem('alch_commercial_profile'))||{}).backgroundProfile||{};bgOld=!(bp.backgroundState&&bp.backgroundState.version>=4)}catch(e){}}
// Новая версия теста bg16: старый результат не мешает пройти тест заново.
if(bgOld)retake=true;
window.GRetake=retake;
/* Точка А -> Точка Б: восстанавливаем курсор по подтвержденной отметке завершения.
   Экран Точки А сохраняет completed до перехода; старый current не должен закрывать следующий шаг. */
if(u==='slot.html?id=pb_intro'){
 try{
  const checkpoint=GPro.load(),flow=checkpoint.flow||{},done=flow.completed||{};
  if(done['slot.html?id=pa_end']){
   if(flow.current!==u||flow.last!==u){
    flow.current=u;flow.last=u;flow.version=2;checkpoint.flow=flow;GPro.save(checkpoint);
   }
  }
 }catch(e){}
}
if(u&&!resource&&!archPreview&&!retake){
 const status=GRoute.status(u),preview=(u==='slot.html?id=mirrors'||file==='breath.html')&&q.get('preview')==='1';
 if(status==='locked'&&!(preview&&file==='breath.html'))target='tasks.html?locked=1';
 if(!preview){
  if(status==='locked')target='tasks.html?locked=1';
  else if(status==='done'&&!menuEntry&&!(window.GOpening&&GOpening.active)&&!window.GReview&&!(u==='slot.html?id=mirrors'&&q.has('review')))target=GRoute.reviewUrl(u);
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
