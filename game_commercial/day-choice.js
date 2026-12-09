/* Практика ХОЧУ / НАДО и круг времени. Данные хранятся в общем профиле. */
(function(){
'use strict';
var host=document.getElementById('tasks');
if(!host||document.body.dataset.page!=='tasks')return;
var KEY='alch_v5_profile',FIELD='dayChoicePractice';
var GOLD='#C99A42',WANT='#65A978',NEED='#D9AD55',MUTED='#657080';
function load(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return {}}}
function save(p){if(window.GPro&&typeof GPro.save==='function')GPro.save(p);else localStorage.setItem(KEY,JSON.stringify(p));}
function dayKey(d){var x=d||new Date();return [x.getFullYear(),String(x.getMonth()+1).padStart(2,'0'),String(x.getDate()).padStart(2,'0')].join('-')}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function el(tag,cls,html){var n=document.createElement(tag);if(cls)n.className=cls;if(html!==undefined)n.innerHTML=html;return n}
var p=load();p[FIELD]=p[FIELD]||{items:[],activeId:null,enabled:true};var data=p[FIELD];
if(!Array.isArray(data.items))data.items=[];
var active=data.items.find(function(x){return x.id===data.activeId&&x.status==='active'});
function persist(){p=load();p[FIELD]=data;save(p)}
function closeActive(status){if(!active)return;active.end=Date.now();active.status=status;data.activeId=null;active=null}
var style=el('style');style.textContent=`
.day-practice{margin:28px 0;padding:20px;border:1px solid #735b36;border-radius:20px;background:linear-gradient(145deg,#241a10,#17110b);color:#f5ead6}
.day-practice h2{margin:0 0 8px;color:#edcf91;font:600 27px/1.2 Georgia,serif}
.dp-sub{color:#bda985;font-size:13px;margin:0 0 16px}
.dp-choice{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.dp-choice button,.dp-add,.dp-action{border:1px solid #705a39;border-radius:12px;min-height:48px;padding:10px 12px;font:700 15px Manrope,system-ui;cursor:pointer}
.dp-choice button{background:#211b13;color:#e8d7b8}
.dp-choice button.want{border-color:#65a978;color:#9bd3a7}
.dp-choice button.need{border-color:#d9ad55;color:#f0d18a}
.dp-choice button.selected.want{background:#23402d}.dp-choice button.selected.need{background:#4b391b}
.dp-entry{display:none;margin-top:12px}.dp-entry.open{display:block}
.dp-entry input{width:100%;min-height:50px;border-radius:11px;border:1px solid #76603d;background:#120e09;color:#fff4df;padding:12px 14px;font:16px Manrope,system-ui;outline:none}
.dp-entry input::placeholder{color:#8f806b}
.dp-add{width:100%;margin-top:8px;background:#dfbd78;color:#261a0b;border:0}.dp-self{display:none;width:100%;margin-top:7px;border:1px solid #a98542;border-radius:10px;background:transparent;color:#d9b76d;padding:8px;font:700 12px Manrope,system-ui;cursor:pointer}.dp-self.show{display:block}.dp-self.on{background:#5b431c;color:#ffe4a3}
.dp-ringbox{margin:20px auto 10px;max-width:390px}
.dp-ring{display:block;width:100%;overflow:visible}
.dp-ring text{font-family:Manrope,system-ui;fill:#d8c6a5}
.dp-ring .center-main{font:600 18px Georgia,serif;fill:#efd49c}
.dp-ring .center-small{font:11px Manrope,system-ui;fill:#bda985}
.dp-legend{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:center;color:#cbb995;font-size:12px}
.dp-dot{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:5px}
.dp-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:14px 0}
.dp-stat{padding:10px 8px;border-radius:12px;background:#17120c;text-align:center;border:1px solid #473722}
.dp-stat b{display:block;font:600 23px Georgia,serif;color:#f0d49b}.dp-stat span{font-size:11px;color:#bba985}
.dp-list{display:grid;gap:8px;margin-top:12px}
.dp-item{padding:12px;border:1px solid #51402a;border-radius:12px;background:#19130d}
.dp-item-top{display:flex;justify-content:space-between;gap:8px;align-items:flex-start}
.dp-item-name{font-size:14px;color:#f4e8d4;overflow-wrap:anywhere}
.dp-tag{font-size:10px;letter-spacing:.06em;font-weight:800}.dp-tag.want{color:#8acb9a}.dp-tag.need{color:#e4bf70}
.dp-meta{font-size:11px;color:#aa997d;margin-top:5px}
.dp-actions{display:flex;gap:7px;margin-top:9px}.dp-action{flex:1;min-height:38px;font-size:12px;padding:7px}
.dp-action.done{background:#25402e;color:#bce5c5;border-color:#548a60}.dp-action.cancel{background:#2b2418;color:#e1c58f;border-color:#8b7042}
.dp-toast{position:fixed;z-index:9999;inset:0;background:#080604b8;display:flex;align-items:center;justify-content:center;padding:24px}
.dp-toast-card{width:min(100%,360px);padding:28px 22px;border-radius:22px;text-align:center;background:linear-gradient(145deg,#fff1ce,#e6c77e 55%,#c89a48);color:#644719;box-shadow:0 18px 70px #0009;border:1px solid #f8e6b7}
.dp-toast-star{font-size:30px;color:#a8792b;line-height:1.2}.dp-toast-title{font:700 28px Georgia,serif;margin:8px 0 14px;color:#80571f}.dp-toast-text{font:500 17px/1.45 Georgia,serif}
.dp-toast button{margin-top:18px;border:1px solid #a87d35;border-radius:10px;background:#fff3d4;color:#68471a;padding:10px 24px;font-weight:700}
.dp-empty{color:#9e8d70;font-size:13px;text-align:center;padding:14px}
.dp-history{margin-top:12px}.dp-history summary{color:#cdb789;cursor:pointer;font-size:13px;padding:8px}
.dp-disabled{opacity:.55}
@media(max-width:400px){.day-practice{padding:15px}.dp-stats{gap:5px}.dp-stat{padding:8px 4px}}
`;
document.head.append(style);
var section=el('section','day-practice');section.innerHTML='<h2>Я ВЫБИРАЮ</h2><p class="dp-sub">Добавляй действия в течение дня</p><div class="dp-choice"><button type="button" class="want">ХОЧУ</button><button type="button" class="need">НАДО</button></div><div class="dp-entry"><input maxlength="180" placeholder="Сделать" aria-label="Сделать"><button class="dp-add" type="button">✓</button><button class="dp-self" type="button">✧ ДЛЯ СЕБЯ</button></div><div class="dp-ringbox"></div><div class="dp-legend"><span><i class="dp-dot" style="background:'+WANT+'"></i>ХОЧУ</span><span><i class="dp-dot" style="background:'+NEED+'"></i>НАДО</span><span><i class="dp-dot" style="background:'+GOLD+'"></i>ДЛЯ СЕБЯ</span></div><div class="dp-stats"></div><div class="dp-list"></div><details class="dp-history"><summary>История действий</summary><div class="dp-history-list"></div></details>';
var games=host.querySelector('#games');if(games)host.insertBefore(section,games);else host.append(section);
var wantBtn=section.querySelector('.want'),needBtn=section.querySelector('.need'),entry=section.querySelector('.dp-entry'),input=section.querySelector('input'),add=section.querySelector('.dp-add'),ringBox=section.querySelector('.dp-ringbox'),stats=section.querySelector('.dp-stats'),list=section.querySelector('.dp-list'),history=section.querySelector('.dp-history-list');
var choice=null,forSelf=false,selfBtn=section.querySelector('.dp-self');
function toast(message){var overlay=el('div','dp-toast','<div class="dp-toast-card"><div class="dp-toast-star">✧ ✦ ✧</div><div class="dp-toast-title">СДЕЛАНО!</div><div class="dp-toast-text">'+message+'</div><button type="button">ХОРОШО</button></div>');overlay.addEventListener('click',function(e){if(e.target===overlay||e.target.tagName==='BUTTON')overlay.remove()});document.body.append(overlay)}
function fmt(t){return new Date(t).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}
function dur(a,b){var m=Math.max(0,Math.round(((b||Date.now())-a)/60000));return m<60?m+' мин':Math.floor(m/60)+' ч'+(m%60?' '+m%60+' мин':'')}
function polar(cx,cy,r,min){var a=(min/1440)*Math.PI*2-Math.PI/2;return [cx+r*Math.cos(a),cy+r*Math.sin(a)]}
function arc(r,start,end,color,width){var cx=160,cy=160,s=polar(cx,cy,r,start),e=polar(cx,cy,r,end),delta=end-start;if(delta<=0)return '';var large=delta>720?1:0;return '<path d="M '+s[0].toFixed(2)+' '+s[1].toFixed(2)+' A '+r+' '+r+' 0 '+large+' 1 '+e[0].toFixed(2)+' '+e[1].toFixed(2)+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="butt"/>'}
function renderRing(items){var today=dayKey(),now=new Date(),mins=now.getHours()*60+now.getMinutes(),html='<svg class="dp-ring" viewBox="0 0 320 320" role="img" aria-label="Круг времени за 24 часа"><circle cx="160" cy="160" r="137" fill="none" stroke="#51432e" stroke-width="1"/>';
for(var h=0;h<24;h++){var a=polar(160,160,146,h*60),b=polar(160,160,151,h*60);html+='<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="#8c7958" stroke-width="'+(h%6===0?2:1)+'"/>';if(h%3===0){var q=polar(160,160,158,h*60);html+='<text x="'+q[0]+'" y="'+(q[1]+4)+'" text-anchor="middle" font-size="9">'+String(h).padStart(2,'0')+'</text>'}}
html+='<circle cx="160" cy="160" r="126" fill="none" stroke="#66563c" stroke-width="12"/>';
var todayItems=items.filter(function(x){return x.day===today&&x.start&&x.end}).sort(function(a,b){return a.start-b.start});
todayItems.forEach(function(x){var s=new Date(x.start),e=new Date(x.end),sm=s.getHours()*60+s.getMinutes(),em=e.getHours()*60+e.getMinutes();if(dayKey(e)!==today)em=1440;if(dayKey(s)!==today)sm=0;var col=x.kind==='want'?WANT:NEED;html+=arc(126,sm,Math.max(sm+2,em),col,12);if(x.forSelf)html+=arc(126,sm,Math.max(sm+2,em),GOLD,4)});
if(active&&active.day===today){var st=new Date(active.start),sm2=st.getHours()*60+st.getMinutes();html+=arc(126,sm2,Math.max(sm2+2,mins),active.kind==='want'?WANT:NEED,12)}
html+='<circle cx="160" cy="160" r="105" fill="none" stroke="#4b3b25" stroke-width="1"/><text x="160" y="151" text-anchor="middle" class="center-main">24 ЧАСА</text><text x="160" y="174" text-anchor="middle" class="center-small">'+todayItems.length+' ЗАПИСЕЙ</text></svg>';
ringBox.innerHTML=html}
function renderList(){var today=dayKey(),items=data.items.filter(function(x){return x.day===today}).sort(function(a,b){return a.created-b.created});list.innerHTML='';if(!items.length)list.innerHTML='<div class="dp-empty">Пока нет записей</div>';items.forEach(function(x){var card=el('article','dp-item');var state=x.status==='active'?'В работе':x.status==='done'?'Сделано':'Отмена';card.innerHTML='<div class="dp-item-top"><div class="dp-item-name">'+esc(x.text)+'</div><span class="dp-tag '+x.kind+'">'+(x.kind==='want'?'ХОЧУ':'НАДО')+'</span></div><div class="dp-meta">'+fmt(x.start)+' · '+state+(x.end?' · '+dur(x.start,x.end):'')+'</div>'+(x.status==='active'?'<div class="dp-actions"><button class="dp-action done" data-act="done">СДЕЛАНО</button><button class="dp-action cancel" data-act="cancel">ОТМЕНА</button></div>':'');card.dataset.id=x.id;list.append(card)});var done=items.filter(function(x){return x.status==='done'}).length,cancel=items.filter(function(x){return x.status==='cancelled'}).length;stats.innerHTML='<div class="dp-stat"><b>'+items.filter(function(x){return x.kind==='want'}).length+'</b><span>ХОЧУ</span></div><div class="dp-stat"><b>'+items.filter(function(x){return x.kind==='need'}).length+'</b><span>НАДО</span></div><div class="dp-stat"><b>'+done+'</b><span>СДЕЛАНО</span></div>';renderRing(data.items)}
function renderHistory(){var days={};data.items.forEach(function(x){if(x.day!==dayKey())days[x.day]=(days[x.day]||0)+1});var keys=Object.keys(days).sort().reverse();history.innerHTML=keys.length?keys.map(function(k){return '<p class="dp-meta">'+k+' · '+days[k]+' записей</p>'}).join(''):'<p class="dp-empty">История появится после первых записей</p>'}
function choose(kind){choice=kind;wantBtn.classList.toggle('selected',kind==='want');needBtn.classList.toggle('selected',kind==='need');entry.classList.add('open');selfBtn.classList.add('show');input.focus()}
wantBtn.onclick=function(){choose('want')};needBtn.onclick=function(){choose('need')};selfBtn.onclick=function(){forSelf=!forSelf;selfBtn.classList.toggle('on',forSelf)};
add.onclick=function(){var text=input.value.trim();if(!choice||!text)return;var now=Date.now();if(active){toast('Сначала отметь текущее действие');return}var item={id:'a'+now+'_'+Math.random().toString(36).slice(2,7),day:dayKey(new Date(now)),kind:choice,text:text,created:now,start:now,end:null,status:'active',forSelf:forSelf};data.items.push(item);data.activeId=item.id;active=item;input.value='';choice=null;forSelf=false;selfBtn.classList.remove('on','show');wantBtn.classList.remove('selected');needBtn.classList.remove('selected');entry.classList.remove('open');persist();renderList();};
input.addEventListener('keydown',function(e){if(e.key==='Enter')add.click()});
list.addEventListener('click',function(e){var b=e.target.closest('button[data-act]');if(!b)return;var card=b.closest('.dp-item'),item=data.items.find(function(x){return x.id===card.dataset.id});if(!item||item.status!=='active')return;var now=Date.now();closeActive(b.dataset.act==='done'?'done':'cancelled');persist();renderList();toast(b.dataset.act==='cancel'?'Я решил. Я завершаю.':'Все, что я хочу, приходит ко мне быстро, просто, легко и наилучшим образом для меня.');});
renderList();renderHistory();
})();
