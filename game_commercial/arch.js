/* Большой тест «Архитектура личности» в игре: показ вопросов, подсчет, итоги, сохранение.
   Части по маршруту: a (Маг, ego.html), b (Эхо), v (Зодчий), p (Страж), d (Архитектор).
   Сохранение: P.ego (линия А), P.archB, P.archV, P.archP, P.archD в alch_v5_profile.
   ?preview=1 — просмотр без сохранения в профиль (ответы живут во вкладке). */
(function(){
'use strict';
var D=window.GARCH,K='alch_v5_profile',PV='alch_v5_arch_preview';
var Q=new URLSearchParams(location.search),preview=Q.get('preview')==='1',retakeMode=!preview&&Q.get('retake')==='1';
var NEXT_PV={a:'slot.html?id=arch_b&preview=1',b:'slot.html?id=arch_v&preview=1',v:'slot.html?id=arch_p&preview=1',p:'slot.html?id=arch_d&preview=1',d:'tasks.html'};
var FIELD={a:'ego',b:'archB',v:'archV',p:'archP',d:'archD'};
function prof(){try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return {}}}
function fem(){return (window.GGender?GGender():(prof().gender==='f'?'f':'m'))==='f'}
function g(s){if(s==null)return '';var f=fem();return String(s).replace(/\{([^{}|]*)\|([^{}|]*)\}/g,function(_,m,w){return f?w:m})}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&','<':'<','>':'>','"':'"',"'":'&#39;'}[c]})}
function h(s){return esc(g(s))}
function pvs(){try{return JSON.parse(sessionStorage.getItem(PV))||{}}catch(e){return {}}}
function data(){var P=prof();if(preview){var o=pvs();Object.keys(FIELD).forEach(function(k){var f=FIELD[k];if(o[f]!==undefined)P[f]=o[f]})}return P}
function store(part,val,raw,logText,extra){var f=FIELD[part];
 if(preview){var o=pvs();o[f]=val;if(o.archDrafts)delete o.archDrafts[f];sessionStorage.setItem(PV,JSON.stringify(o));return}
 var P=prof();if(P.archDrafts)delete P.archDrafts[f];(P.log=P.log||[]).push({t:Date.now(),x:logText});if(extra)extra(P);
 if(window.GProfile)GProfile.saveResult(f,val,raw,{profile:P});else{P[f]=val;localStorage.setItem(K,JSON.stringify(P))}}
function go(part){if(preview){location.href=NEXT_PV[part];return}location.href=window.GRoute?GRoute.advance():'map.html'}
/* rest of file truncated for this call - full file will be uploaded in next step if needed */
})();