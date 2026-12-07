(function(){
'use strict';
var KEY='alch_v5_profile';
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function save(P){try{if(window.GPro)GPro.save(P);else localStorage.setItem(KEY,JSON.stringify(P));return true}catch(e){return false}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function $(id){return document.getElementById(id)}
var P=read(),W=P.wishMod||(P.wishMod={}),F=W.fulfillment||(W.fulfillment={});
var wish=(W.big&&(W.big.text||W.big.raw))||(P.tracker&&P.tracker.declared&&(P.tracker.declared.text||P.tracker.declared.raw))||'Твое желание';
function bgLead(){
 var B=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},G=B.groups&&B.groups.protective||{},fam=Array.isArray(G.families)?G.families.slice():[],details={};
 (Array.isArray(B.families)?B.families:[]).forEach(function(x){if(x&&x.id)details[x.id]=x});
 fam.sort(function(a,b){return (b.points||0)-(a.points||0)});
 var x=fam[0];if(!x)return '';
 x=Object.assign({},details[x.id]||{},x);
 return x.title||x.name||x.id||'';
}
function behavior(){var d=P.desireLab||{},s=d.state||{};return s.behavior||''}
function resource(){
 var d=P.innerMechanism&&P.innerMechanism.result||{},r=Array.isArray(d.resourceSignals)?d.resourceSignals[0]:null;
 if(r)return r.text||r.name||'';
 var l=P.lab||{};if(Array.isArray(l.res)&&l.res.length){var x=l.res[0];return typeof x==='string'?x:(x&&typeof x==='object'?(x.name||x.text||''):'')}
 return '';
}
function show(which){
 $('revealScene').classList.toggle('active',which==='reveal');$('messageScene').classList.toggle('active',which==='message');
 $('chapter').textContent=which==='reveal'?'РАСКРЫТИЕ · 1 / 2':'ПОСЛАНИЕ · 2 / 2';$('progress').style.width=which==='reveal'?'50%':'100%';window.scrollTo(0,0);
}
function renderLetter(){
 P=read();W=P.wishMod||{};F=W.fulfillment||{};
 var meaning=(F.meaning||'').trim(),sign=(F.sign||'').trim(),lead=bgLead(),act=behavior(),res=resource();
 var html='<p class="salute">Алхимик, услышь.</p>'+
 '<p>У твоего желания теперь есть имя: <b>«'+esc(wish)+'»</b>. Оно стало видимым не только в тот миг, когда ты записал его, но и тогда, когда стало ясно: это действительно важно для тебя.</p>';
 if(meaning)html+='<p class="personal">В своих словах ты выделил главное: «'+esc(meaning)+'». Сохрани эту мысль. В дни сомнений она поможет отличить свое желание от чужих ожиданий.</p>';
 if(sign)html+='<p>Первым знаком приближения ты обозначил: <b>«'+esc(sign)+'»</b>. Замечай его, но не жди, что весь путь откроется сразу.</p>';
 if(lead)html+='<p>В твоих ответах часто звучало состояние <b>«'+esc(lead)+'»</b>. Когда оно возвращается, не спеши принимать его за окончательную правду о происходящем. Сделай паузу и спроси себя: какой следующий шаг поддержит то, что для меня важно?</p>';
 if(act)html+='<p>В твоих ответах уже проявился привычный способ действовать на пути к желанию: <b>'+esc(act)+'</b>. Не нужно воевать с собой. Важно научиться замечать этот момент раньше и оставлять себе возможность выбрать иначе.</p>';
 if(res)html+='<p class="personal">Твоя возможная опора уже проявилась в исследовании: <b>'+esc(res)+'</b>. Не обесценивай то, что у тебя уже есть.</p>';
 html+='<p>Не проси у пути гарантий, что все сложится без усилий. Проси ясности для следующего шага. Большие перемены редко приходят целиком: чаще они сначала выглядят как одна возможность, один разговор, одно решение, одно действие.</p>'+
 '<p>Не пытайся прожить весь путь сегодня. Выбери то, что действительно зависит от тебя, и начни с малого. Возвращайся к своему желанию не для того, чтобы требовать от себя результата, а чтобы помнить направление.</p>'+
 '<p class="sign">Пусть твой путь откроется шаг за шагом.</p>';
 $('letter').innerHTML=html;
}
$('wishText').textContent=wish;$('meaning').value=F.meaning||'';$('sign').value=F.sign||'';
function openMessage(){
 P=read();P.wishMod=P.wishMod||{};P.wishMod.fulfillment=P.wishMod.fulfillment||{};
 P.wishMod.fulfillment.meaning=$('meaning').value.trim();P.wishMod.fulfillment.sign=$('sign').value.trim();
 P.wishMod.fulfillment.openedAt=Date.now();P.wishMod.fulfillment.stage='message';
 if(!save(P)){alert('Не удалось сохранить ответы. Попробуй еще раз.');return}
 renderLetter();show('message');
}
$('openMessage').onclick=openMessage;$('backReveal').onclick=function(){show('reveal')};
$('toReactor').onclick=function(){P=read();if(window.GRoute&&GRoute.status('wish.html',P)==='current')GRoute.complete('wish.html',P);location.href='reactor.html'};
if(F.stage==='message'){renderLetter();show('message')}else show('reveal');
})();