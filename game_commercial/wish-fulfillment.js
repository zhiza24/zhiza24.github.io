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
 var B=P.backgroundProfile&&P.backgroundProfile.backgroundState||{},G=B.groups&&B.groups.protective||{},fam=Array.isArray(G.families)?G.families.slice():[];
 fam.sort(function(a,b){return (b.points||0)-(a.points||0)});
 var id=(G.leaders&&G.leaders[0])||(fam[0]&&fam[0].id);
 var x=fam.filter(function(v){return v.id===id})[0];
 return id?{id:id,title:x&&x.title||id}:null;
}
var RESOURCES={
 P1:{title:'Со мной все в порядке',prompt:'Ошибка или чужое мнение не перечеркивают твою ценность.'},
 P2:{title:'Доверие к жизни',prompt:'Можно пробовать, даже если пока не все понятно.'},
 P3:{title:'Автор своей жизни',prompt:'Ты замечаешь свой выбор и выбираешь следующий шаг.'},
 P4:{title:'Безопасность',prompt:'Можно сначала вернуть себе ощущение опоры, а затем действовать.'},
 P5:{title:'Я ценен просто так',prompt:'Тебе не нужно заслуживать право на желание, отдых или заботу.'},
 P6:{title:'Могу договариваться',prompt:'Можно говорить о своем и слышать другого без давления и отказа от себя.'},
 P7:{title:'Есть силы и опора',prompt:'Можно опереться на людей и занятия, которые помогают тебе двигаться.'}
};
var DEFAULT_RESOURCE={NT:'P1',RZ:'P2',ZH:'P3',SR:'P4',ZS:'P5',TI:'P6'};
function resourceChoice(){
 var saved=(P.wishMod&&P.wishMod.fulfillment&&P.wishMod.fulfillment.resourceState)||(P.backgroundProfile&&P.backgroundProfile.stateReflection&&P.backgroundProfile.stateReflection.resourceState);
 var lead=bgLead();return RESOURCES[saved]?saved:(lead&&DEFAULT_RESOURCE[lead.id]||'P3');
}
function genderWord(m,f){return P.gender==='f'?f:m}
function resourceTitle(id){var x=RESOURCES[id]||RESOURCES.P3;return id==='P5'?(P.gender==='f'?'Я ценна просто так':'Я ценен просто так'):x.title}
function setResourcePrompt(){var id=$('resourceState').value,x=RESOURCES[id]||RESOURCES.P3;$('resourcePrompt').textContent=x.prompt}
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
 var resourceId=F.resourceState||resourceChoice(),resourceName=resourceTitle(resourceId),next=(F.nextStep||'').trim();
 var html='<p class="salute">Алхимик, услышь.</p>'+
 '<p>У твоего желания теперь есть имя: <b>«'+esc(wish)+'»</b>. Оно стало видимым в тот миг, когда ты '+genderWord('разрешил','разрешила')+' себе признать: это действительно важно для тебя.</p>';
 if(meaning)html+='<p class="personal">Ты '+genderWord('сам','сама')+' '+genderWord('назвал','назвала')+', что в этом главное: «'+esc(meaning)+'». Сохрани эту мысль. Она поможет отличить свое желание от чужих ожиданий.</p>';
 if(sign)html+='<p>Первым знаком приближения ты '+genderWord('обозначил','обозначила')+': <b>«'+esc(sign)+'»</b>. Замечай его, но не жди, что весь путь откроется сразу.</p>';
 if(lead)html+='<p>В твоих ответах часто звучало состояние <b>«'+esc(lead.title)+'»</b>. Это знакомая реакция, а не окончательная правда о тебе и не приговор твоему желанию.</p>';
 html+='<p class="personal">Теперь ты '+genderWord('выбрал','выбрала')+' смотреть на желание из ресурсной позиции <b>«'+esc(resourceName)+'»</b>. '+esc((RESOURCES[resourceId]||RESOURCES.P3).prompt)+'</p>';
 if(act)html+='<p>На пути к желанию у тебя уже проявлялся привычный способ действовать: <b>'+esc(act)+'</b>. Не нужно воевать с собой. Важно заметить этот момент раньше и оставить себе возможность выбрать иначе.</p>';
 if(res)html+='<p>В исследовании также проявилась возможная опора: <b>'+esc(res)+'</b>. Это не требование ощущать силу прямо сейчас, а подсказка, на что можно опереться.</p>';
 if(next)html+='<p class="personal">Твой следующий шаг: <b>«'+esc(next)+'»</b>. Не обесценивай его из-за небольшого размера.</p>';
 html+='<p>Если старая привычная реакция попытается вернуться, не спорь с ней. Сделай паузу и спроси себя: <b>«Какой следующий шаг из состояния „'+esc(resourceName)+'“ поддержит то, что для меня важно?»</b></p>'+
 '<p>Не проси у пути гарантий, что все сложится без усилий. Проси ясности для следующего шага. Большие перемены редко приходят целиком: чаще они сначала выглядят как одна возможность, один разговор, одно решение, одно действие.</p>'+
 '<p>Не пытайся прожить весь путь сегодня. Выбери то, что действительно зависит от тебя, и начни с малого. Возвращайся к своему желанию не для того, чтобы требовать от себя результата, а чтобы помнить направление.</p>'+
 '<p class="sign">Пусть твой путь откроется шаг за шагом.</p>';
 $('letter').innerHTML=html;
}
$('wishText').textContent=wish;$('meaning').value=F.meaning||'';$('sign').value=F.sign||'';$('nextStep').value=F.nextStep||'';
 $('resourceState').value=resourceChoice();
 if(P.gender==='f'){$('resourceState').querySelector('option[value="P5"]').textContent='Я ценна просто так'}
 setResourcePrompt();$('resourceState').onchange=setResourcePrompt;
function openMessage(){
 P=read();P.wishMod=P.wishMod||{};P.wishMod.fulfillment=P.wishMod.fulfillment||{};
 P.wishMod.fulfillment.meaning=$('meaning').value.trim();P.wishMod.fulfillment.sign=$('sign').value.trim();P.wishMod.fulfillment.resourceState=$('resourceState').value;P.wishMod.fulfillment.nextStep=$('nextStep').value.trim();
 P.wishMod.fulfillment.openedAt=Date.now();P.wishMod.fulfillment.stage='message';
 if(!save(P)){alert('Не удалось сохранить ответы. Попробуй еще раз.');return}
 renderLetter();show('message');
}
$('openMessage').onclick=openMessage;$('backReveal').onclick=function(){show('reveal')};
$('toReactor').onclick=function(){P=read();if(window.GRoute&&GRoute.status('wish.html',P)==='current')GRoute.complete('wish.html',P);location.href='reactor.html'};
if(F.stage==='message'){renderLetter();show('message')}else show('reveal');
})();