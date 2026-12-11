/* Плашка поддержки: первый заход за день (после 4:00) или после перерыва 8+ часов. */
(function(){
var LK='alch_v5_mlast',IK='alch_v5_midx',now=Date.now(),last=+localStorage.getItem(LK)||0;
function dk(t){var d=new Date(t-4*3600e3);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}
function mark(){try{localStorage.setItem(LK,Date.now())}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)mark()});
var gap=now-last;if(last&&dk(last)===dk(now)&&gap<8*3600e3){mark();return}
mark();
var P={};try{P=JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')||{}}catch(e){}
var f=window.GGender?GGender()==='f':P.gender==='f';
function g(s){return s.replace(/\[([^|\]]*)\|([^\]]*)\]/g,function(_,m,w){return f?w:m})}
function cut(s,n){s=String(s||'').trim();return s.length>n?s.slice(0,n).replace(/\s+\S*$/,'')+'…':s}
var name=cut(P.name,30),longBreak=last&&gap>=3*864e5;
var GEN=['Ты уже ценн[ый|ая] просто потому, что ты есть. Сегодня не нужно ничего доказывать.',
'Новый день начинается с тебя. Позволь себе идти в своем темпе.',
'Ты имеешь право хотеть, выбирать и менять решения. Это и есть твоя жизнь.',
'Ты не обязан[|а] быть удобн[ым|ой], чтобы тебя любили.',
'Все, что ты уже прош[ел|ла], сделало тебя сильнее. Опирайся на это сегодня.',
'Твои чувства важны. Сегодня можно замечать их и не стыдиться.',
'Ты достаточно хорош[|а] уже сейчас, а не после очередного рывка.',
'Маленький шаг сегодня тоже шаг. Его достаточно.',
'Ты умеешь заботиться о других. Сегодня позаботься и о себе.',
'Сегодня ты можешь выбрать то, что откликается именно тебе.',
'В тебе уже есть все, чтобы этот день прошел по-твоему.',
'Отдых не нужно заслуживать. Он просто тебе положен.',
'Твое «хочу» имеет значение. Прислушайся к нему сегодня.',
'Ты важнее любого списка дел. Начни этот день с себя.',
'Мир стал теплее, потому что в нем есть ты.'];
var BRK=['Хорошо, что ты вернул[ся|ась]. Ты не начинаешь с нуля: все, что ты уже сделал[|а], с тобой.',
'Перерывы тоже часть пути. Ты здесь, и этого достаточно, чтобы продолжить.',
'Здесь тебя ждут без упреков. Продолжай в своем темпе, с того места, где тебе удобно.',
'Пауза ничего не отняла. Твои открытия и желания по-прежнему твои.'];
var PER=[];
var v=(P.valuesCore&&P.valuesCore.top3)||[];if(v.length)PER.push('Помни, что для тебя по-настоящему важно: '+v.slice(0,3).join(', ').toLowerCase()+'. Пусть сегодня найдется место хотя бы для одного из этого.');
var w=P.wishMod&&P.wishMod.big&&(P.wishMod.big.text||P.wishMod.big.raw);if(w)PER.push('Твое желание «'+cut(w,70)+'» уже в пути. Сегодня достаточно одного маленького шага к нему.');
try{var D=(P.gratitudeDiary&&P.gratitudeDiary.days)||{},ks=Object.keys(D).sort().reverse();for(var i=0;i<ks.length;i++){var gr=D[ks[i]].gratitude||[];if(gr.length){PER.push('Недавно ты благодарил[|а] за «'+cut(gr[Math.floor(Math.random()*gr.length)],60)+'». Хорошее рядом с тобой, и сегодня его тоже будет видно.');break}}}catch(e){}
var lk=null;try{for(var j=0;j<ks.length;j++){var lz=D[ks[j]].likes||[];if(lz.length){lk=lz;break}}}catch(e){}
if(lk)PER.push('Тебе нравится «'+cut(lk[Math.floor(Math.random()*lk.length)],50)+'». Подари себе сегодня хотя бы немного этого.');
if(name)PER.push(name+', ты на своем пути, и он уже меняет тебя. Сегодня можно просто продолжать.');
var h=new Date().getHours(),title=longBreak?'С возвращением':h>=4&&h<12?'Доброе утро':h<17&&h>=12?'Добрый день':h>=17&&h<23?'Добрый вечер':'Доброй ночи';
var pool=longBreak?BRK:(PER.length&&Math.random()<.6?PER:GEN),pre=longBreak?'b':pool===PER?'p':'g',prev=localStorage.getItem(IK)||'',k;
do{k=Math.floor(Math.random()*pool.length)}while(pool.length>1&&pre+k===prev);
try{localStorage.setItem(IK,pre+k)}catch(e){}
var text=g(pool[k]);if(name&&!longBreak&&text.indexOf(name)<0)title+=', '+name;
function show(){
var st=document.createElement('style');st.textContent='.mg-ov{position:fixed;inset:0;z-index:200;background:rgba(8,5,2,.72);display:flex;align-items:center;justify-content:center;padding:20px;opacity:0;transition:opacity .4s}.mg-ov.on{opacity:1}.mg-box{position:relative;max-width:420px;width:100%;background:radial-gradient(circle at 50% 0,#4a3418,#1d140b 70%);border:2px solid #e6bc6c;border-radius:22px;padding:34px 24px 24px;text-align:center;color:#fff4dc;box-shadow:0 0 40px #e6bc6c40;transform:translateY(16px);transition:transform .4s}.mg-ov.on .mg-box{transform:none}.mg-star{font-size:34px;color:#ffd77a;line-height:1;text-shadow:0 0 18px #ffcf6a}.mg-box h2{margin:10px 0 12px;color:#ffd98c;font:800 24px/1.3 Manrope,system-ui,sans-serif}.mg-box p{margin:0 0 22px;font:600 20px/1.55 Manrope,system-ui,sans-serif;color:#fff4dc}.mg-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;border-radius:50%;background:#ffffff14;color:#ffe1a0;font-size:24px;line-height:40px;cursor:pointer}.mg-ok{border:0;border-radius:999px;padding:12px 28px;background:linear-gradient(180deg,#f6c768,#d98a2b);color:#2a1a07;font:700 17px Manrope,system-ui,sans-serif;cursor:pointer}';
document.head.appendChild(st);
var ov=document.createElement('div');ov.className='mg-ov';ov.innerHTML='<div class="mg-box" role="dialog" aria-modal="true"><button class="mg-x" aria-label="Закрыть">×</button><div class="mg-star">✦</div><h2></h2><p></p><button class="mg-ok">Спасибо</button></div>';
ov.querySelector('h2').textContent=title;ov.querySelector('p').textContent=text;
function close(){ov.classList.remove('on');setTimeout(function(){ov.remove()},400)}
ov.querySelector('.mg-x').onclick=close;ov.querySelector('.mg-ok').onclick=close;ov.onclick=function(e){if(e.target===ov)close()};
document.body.appendChild(ov);requestAnimationFrame(function(){requestAnimationFrame(function(){ov.classList.add('on')})});
if(window.GSound&&GSound.reveal)try{GSound.reveal()}catch(e){}}
if(document.readyState==='complete')setTimeout(show,700);else addEventListener('load',function(){setTimeout(show,700)});
})();
