/* Shared close behavior for additional practices. */
(function(){
'use strict';
var body=document.body;if(!body)return;
var file=(location.pathname.split('/').pop()||'index.html');
if(file==='tasks.html')return;
var page=body.dataset.page||'';
/* This script is included only by task/practice pages: every such page gets an always-visible close control. */
function sameOriginPrevious(){
 var current=location.pathname+location.search+location.hash;
 try{
  var h=JSON.parse(sessionStorage.getItem('alch_page_history_v1')||'null');
  if(h&&Array.isArray(h.items)&&typeof h.index==='number'){
   var idx=h.index;
   if(h.items[idx]!==current){for(var i=h.items.length-1;i>=0;i--)if(h.items[i]===current){idx=i;break}}
   if(idx>0){var prev=h.items[idx-1],u=new URL(prev,location.href);if(u.origin===location.origin&&u.pathname+u.search+u.hash!==current)return true}
  }
 }catch(e){}
 try{var r=document.referrer;if(r){var u2=new URL(r);if(u2.origin===location.origin&&u2.pathname+u2.search+u2.hash!==current)return true}}catch(e){}
 return false;
}
window.GTaskClose=function(){
 if(window.parent!==window){try{window.parent.postMessage({type:'alch-samost-close'},location.origin);return}catch(e){}}
 if(history.length>1&&sameOriginPrevious()){history.back();return}
 location.replace('tasks.html');
};
function bind(btn){
 /* Встроенная практика сама закрывает свою панель и остается на странице-источнике (например, в трекере). */
 if(!btn||btn.classList.contains('sp-close')||btn.dataset.taskCloseBound==='1')return;
 btn.dataset.taskCloseBound='1';btn.classList.add('task-close');
 btn.addEventListener('click',function(e){e.preventDefault();window.GTaskClose()});
}
function install(){
 var found=document.querySelectorAll('#benefitClose,#beliefClose,#samostClose,.benefit-close,.bl-close,.samost-close,.vl-close,.vl-intro-close');
 if(found.length){found.forEach(bind);return}
 if(document.querySelector('.task-close')||document.getElementById('gPracticeClose'))return;
 var b=document.createElement('button');b.id='gPracticeClose';b.type='button';b.textContent='×';b.setAttribute('aria-label','Закрыть практику');b.title='Закрыть';document.body.appendChild(b);bind(b);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
if(window.MutationObserver){new MutationObserver(install).observe(document.body,{childList:true,subtree:true})}
})();
