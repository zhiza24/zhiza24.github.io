var _cur='tasks.html';
(function(){var cur=document.body.dataset.page||'';var _f=location.pathname.split('/').pop()||'index.html';if(_f==='index.html'||_f==='cover_v1.html'||cur==='tracker')return;
var built={'index.html':1,'map.html':1};
function L(h,t,k){return '<a href="'+h+'"'+(k==cur?' class="cur"':'')+'>'+t+'</a>'}
function entryHref(){try{var P=GRoute.load(),S=GRoute.state(P);if(S.finished)return 'tasks.html';var u=GRoute.resume();if(typeof u==='string'&&u)return u+(u.indexOf('?')>=0?'&':'?')+'menu=1'}catch(e){}return 'form.html'}
var d=document.createElement('div');d.className='gdraw';var DONATE='https://app.lava.top/mayayav?tabId=donate',ASK='';
function steps(){try{if(!window.GRoute||!window.GFLOW)return '';var P=GRoute.load(),cu=GRoute.resume(),pt=null,h='';GFLOW.forEach(function(x){if(x.sub||x.u==='index.html')return;var st=GRoute.status(x.u,P);if(x.pt!==pt){pt=x.pt;h+='<div class="gpt-h">'+(pt==='Финал'?'Финал':'Точка '+pt)+'</div>'}var t=x.t.replace(/^Заставка:?\s*/,'').replace(/^./,function(c){return c.toUpperCase()});var ic=st==='done'?'✓':st==='current'?'◆':'🔒';if(st==='locked')h+='<span class="gst lk"><i>'+ic+'</i>'+t+'</span>';else{var direct=x.u+(x.u.indexOf('?')>=0?'&':'?')+'menu=1';h+='<a class="gst '+(st==='current'?'cu':'dn')+'" href="'+direct+'"><i>'+ic+'</i>'+t+'</a>'}});return h}catch(e){return ''}}
d.innerHTML='<div class="sh"></div><div class="pn"><h3>Меню</h3>'+
L(entryHref(),'Вход в игру','entry')+L('map.html?v=hide-full-map-20261214','Моя карта','map')+'<details class="gmap"'+(cur==='map'?' open':'')+'><summary>Карта пути</summary><a class="gst op" href="map.html?v=hide-full-map-20261214">Открыть карту</a>'+steps()+'</details>'+L('hero.html?v=h5','Герой','hero')+L('tasks.html','Задания','tasks')+L('diary.html','Дневник','diary')+L('wish.html?sky=1','Небо желаний','wish')+L('reactor.html','Трекер','tracker')+L('info.html','Информация','info')+'<section class="gauth"><p class="gauth-t">Вы можете перевести донат в поддержку игры и автора, а также оставить свой вопрос в комментарии к переводу.</p><a class="gdon" href="https://app.lava.top/mayayav?tabId=donate" target="_blank" rel="noopener">♥ Поддержать автора и задать вопрос</a></section></div>';
var I=JSON.parse("{\"task\": \"<svg viewBox=\\\"0 0 32 32\\\" width=\\\"32\\\" height=\\\"32\\\" fill=\\\"none\\\" stroke=\\\"url(#gg)\\\" stroke-width=\\\"1.8\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path d=\\\"M8 6h15a3 3 0 0 1 0 6H11v14a3 3 0 0 1-6 0V9a3 3 0 0 1 3-3z\\\"/><path d=\\\"M23 12v11a3 3 0 0 1-3 3H8\\\"/><path d=\\\"M14 16h6M14 20h6\\\"/></svg>\", \"map\": \"<svg viewBox=\\\"0 0 32 32\\\" width=\\\"32\\\" height=\\\"32\\\" fill=\\\"none\\\" stroke=\\\"url(#gg)\\\" stroke-width=\\\"1.8\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><circle cx=\\\"16\\\" cy=\\\"16\\\" r=\\\"12\\\"/><circle cx=\\\"16\\\" cy=\\\"16\\\" r=\\\"8.5\\\" stroke-width=\\\"1\\\"/><path d=\\\"M16 4v3M16 25v3M4 16h3M25 16h3\\\"/><path d=\\\"M16 9l3 7-3 7-3-7z\\\" fill=\\\"#e0a940\\\"/></svg>\", \"diary\": \"<svg viewBox=\\\"0 0 32 32\\\" width=\\\"32\\\" height=\\\"32\\\" fill=\\\"none\\\" stroke=\\\"url(#gg)\\\" stroke-width=\\\"1.8\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path d=\\\"M6 7c4-1.5 7-1 10 1.5 3-2.5 6-3 10-1.5v18c-4-1.5-7-1-10 1.5-3-2.5-6-3-10-1.5z\\\"/><path d=\\\"M16 8.5v18\\\"/><path d=\\\"M27 3c-4 3-6 7-7 11l1.5.5c2-4 4-7 5.5-11.5z\\\" stroke-width=\\\"1.3\\\"/></svg>\", \"menu\": \"<svg viewBox=\\\"0 0 32 32\\\" width=\\\"32\\\" height=\\\"32\\\" fill=\\\"none\\\" stroke=\\\"url(#gg)\\\" stroke-width=\\\"1.8\\\" stroke-linecap=\\\"round\\\" stroke-linejoin=\\\"round\\\"><path d=\\\"M7 9h18M5 16h22M7 23h18\\\"/><circle cx=\\\"4\\\" cy=\\\"9\\\" r=\\\"1.3\\\"/><circle cx=\\\"28\\\" cy=\\\"9\\\" r=\\\"1.3\\\"/><circle cx=\\\"4\\\" cy=\\\"23\\\" r=\\\"1.3\\\"/><circle cx=\\\"28\\\" cy=\\\"23\\\" r=\\\"1.3\\\"/></svg>\"}");var n=document.createElement('nav');n.className='gnav';
function B(h,i,t,k){return '<a href="'+h+'"'+(k==cur?' class="on"':'')+'><span class="i">'+i+'</span>'+t+'</a>'}
n.innerHTML='<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="gg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset=".5" stop-color="#e0a940"/><stop offset="1" stop-color="#a8692a"/></linearGradient></defs></svg>'+B('tasks.html',I.task,'Задания','tasks')+B('map.html?v=hide-full-map-20261214',I.map,'Путь','map')+'<a href="hero.html?v=h5" class="hero'+(cur=='hero'?' on':'')+'"><img src="img/hero_icon.webp" alt="">Герой</a>'+B('diary.html',I.diary,'Дневник','diary')+'<a href="#menu" data-menu>'+I.menu+'Меню</a>';
var t=document.createElement('div');t.className='gtoast';t.textContent='Скоро откроется';
if(!document.getElementById('ginfo-css')){var gs=document.createElement('style');gs.id='ginfo-css';gs.textContent='.gdraw .pn{padding-bottom:calc(28px + env(safe-area-inset-bottom))}.gdraw details.gmap>summary{cursor:pointer;list-style:none;font:700 19px Manrope,sans-serif;color:#2a1a08;padding:12px 6px;border-bottom:1px solid rgba(140,90,30,.28)}.gdraw details.gmap>summary::-webkit-details-marker{display:none}.gdraw details.gmap>summary:after{content:" ▾";color:#a8692a}.gdraw details.gmap[open]>summary:after{content:" ▴"}.gdraw .gpt-h{font:800 12px Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#8a5a20;margin:12px 6px 4px}.gdraw .pn .gst{display:flex;gap:8px;align-items:center;font:600 16px/1.3 Manrope,sans-serif;padding:7px 6px 7px 12px;border:0;color:#2a1a08}.gdraw .pn .gst i{font-style:normal;width:18px;text-align:center;color:#a8692a}.gdraw .pn .gst.lk{color:#8d7d66}.gdraw .pn .gst.cu{background:linear-gradient(90deg,#f6c768,#e8b257);border-radius:10px;font-weight:800}.gdraw .pn .gst.cu i{color:#2a1a08}.gdraw .pn .gst.op{color:#8a5a20;font-weight:800}.gdraw .gauth{margin-top:14px;padding-top:12px;border-top:1px solid rgba(140,90,30,.28)}.gdraw .gauth-t{font:500 13px/1.4 Manrope,sans-serif;color:#7a5a30;margin:8px 6px 2px}.gdraw .pn a.gdon{display:block;margin-top:0;border:0;border-radius:999px;background:linear-gradient(#f6c768,#d98a2b);color:#2a1a08;font:700 15px/1.25 Manrope,sans-serif;text-align:center;text-decoration:none;padding:12px 10px;box-shadow:0 2px 8px rgba(0,0,0,.14)}.gdraw .pn a.ginfo{margin-top:10px;border-bottom:0;border-top:1px solid rgba(140,90,30,.28);padding-top:16px;font-weight:500;font-size:16px;color:#7a5a30}';(document.head||document.documentElement).appendChild(gs)}document.body.append(n,d,t);if(window.GOpening){var hint=document.createElement('p');hint.textContent='Ты снова в начале. Твой основной путь сохранен. Карта вернет к нему.';d.querySelector('.pn').prepend(hint);var map=n.querySelector('a[href^="map.html"]');map.lastChild.textContent='Мой путь';map.title='Вернуться к сохраненному пути';}
function toast(){t.classList.add('on');setTimeout(function(){t.classList.remove('on')},1600)}
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a)return;var h=a.getAttribute('href');
/* Сохраняем точный игровой шаг при любом переходе во вкладку «Задания» — из бокового меню или нижней навигации. */
if(h&&h.charAt(0)!=='#'&&document.body.dataset.page!=='tasks'){
 try{var taskTarget=new URL(h,location.href);if(taskTarget.origin===location.origin&&taskTarget.pathname.split('/').pop()==='tasks.html')sessionStorage.setItem('alch_menu_return',location.pathname+location.search)}catch(_){}
}
/* Для остальных ссылок бокового меню сохраняем источник возврата. */
if(d.contains(a)&&h&&h.charAt(0)!=='#'&&document.body.dataset.page!=='tasks'){try{sessionStorage.setItem('alch_menu_return',location.pathname+location.search)}catch(_){}}
/* Если шаг открыт непосредственно с карты, стрелка вернет на карту. */
if((document.body.dataset.page==='map'||(location.pathname.split('/').pop()||'')==='map.html')&&a.matches('.node,.cont,.start,[data-step]')){try{sessionStorage.setItem('alch_map_return','1')}catch(_){}}
if(a.hasAttribute('data-menu')){e.preventDefault();d.classList.add('open');return}
if(h=='#ask'){e.preventDefault();if(ASK){location.href=ASK;return}d.classList.remove('open');t.textContent='Связь с автором появится совсем скоро';toast();setTimeout(function(){t.textContent='Скоро откроется'},1700);return}
if(h=='#donate'){e.preventDefault();if(DONATE){window.open(DONATE,'_blank','noopener');return}d.classList.remove('open');t.textContent='Ссылка для поддержки появится совсем скоро';toast();setTimeout(function(){t.textContent='Скоро откроется'},1700);return}
if(h=='#soon'){e.preventDefault();d.classList.remove('open');toast()}});
d.querySelector('.sh').onclick=function(){d.classList.remove('open')};
/* Ссылка возврата #menu раскрывает сквозное меню после возврата со страницы шага. */
if(location.hash==='#menu')d.classList.add('open');
window.gToast=toast;})();

/* ===== ЕДИНЫЙ КАРКАС ПУТИ: порядок шагов, верхняя панель, цвет по пути ===== */
window.GSLOTS={
dialog:{k:'Диалог',h:'Спор Эго и Самости',d:'Сцена как в Disco Elysium: Защитник (Эго) и Голос Самости спорят. Игрок выбирает реплику, система показывает, из какого состояния сделан выбор. Итог уходит в дневник.'},
mirrors:{k:'Исследование',h:'Два зеркала',d:'Представление о себе и собственные действия за 14 дней. Шесть пар ответов и личное наблюдение без баллов и оценок.'},
source:{k:'Тест и практика',h:'Источник',d:'Тело и энергия: где напряжение, сколько сил. Короткая телесная практика.'},
pa_end:{k:'Заставка и ответ',h:'Итог Точки А',d:'Зодчий подводит итог: колесо, слабые сферы, список того, что хочется изменить. Артефакт уровня.'},
pb_intro:{k:'Заставка',h:'Точка Б: чего ты хочешь',d:'Появление персонажа Точки Б, как заставка Старца. Вход в ценности и желания.'},
sort:{k:'Исследование',h:'Разбор привычной схемы',d:'Шесть частей описания — ситуация, реакция, правило, защитная функция, цена и возможная новая настройка. Игрок отмечает, что действительно соответствует его опыту; ответы не складываются в балл и не делятся на Эго и Самость.'},
eraser:{k:'Практика',h:'Перенастройка привычного правила',d:'Символический жест помогает остановиться и посмотреть на старое правило. Игрок может принять, изменить или оставить открытой предложенную формулировку. Эффект не изображается как автоматическое стирание убеждения.'},
mirage:{k:'Тест',h:'Пустыня миражей',d:'Ложные цели и чужие желания: что из желаемого на самом деле не твое.'},
pb_end:{k:'Заставка и ответ',h:'Итог Точки Б',d:'Иерархия ценностей, желания Самости, отпущенные установки. Артефакт уровня.'},
pc_intro:{k:'Заставка',h:'Точка С: от понимания к действию',d:'Персонаж Точки С подтверждает три выбранных направления и вводит в трекер на 28 дней. Дневник переходит в трекер.'},
retest:{k:'Тест',h:'Повторное колесо',d:'Игрок снова проходит колесо и тест через 28 дней.'},
compare:{k:'Ответ',h:'Было и стало',d:'Наложенные колеса до и после, прирост по сферам и по трем направлениям. Доволен ли результатом.'},
end:{k:'Заставка',h:'Финал пути',d:'Финальная сцена, все артефакты героя, путь завершен.'}};
function gIdx(){var f=location.pathname.split('/').pop()||'index.html',q=new URLSearchParams(location.search),k=q.get('k'),id=q.get('id'),L=GFLOW;
for(var i=0;i<L.length;i++){var u=L[i].u,p=u.split('?'),qq=new URLSearchParams(p[1]||'');if(p[0]!==f)continue;if(qq.get('k')&&qq.get('k')!==k)continue;if(qq.get('id')&&qq.get('id')!==id)continue;if(qq.get('at')&&qq.get('at')!==q.get('at'))continue;return i}
if(f==='scene.html'){var m={fog:6,gap:6,fire:6,lvl:8};if(m[k]!==undefined)return m[k]}
if(f==='crystal.html')return 8;if(f==='stage.html'||f==='path.html'||f==='map.html')return -1;return -1}
window.gIdx=gIdx;window.flowNext=function(){var i=gIdx();return i>=0&&i<GFLOW.length-1?GFLOW[i+1].u:null};
;(function(){var pg=document.body.dataset.page||'',f=location.pathname.split('/').pop()||'index.html';
if(window.GRoute)GRoute.init();if(f==='index.html'||f==='cover_v1.html'||pg==='tracker'||pg==='tasks'||pg==='samost')return;
var i=gIdx(),pt=i>=0?GFLOW[i].pt:'';if(i>=0&&!window.GReview)try{sessionStorage.setItem('alch_v5_gLastStep',GFLOW[i].t)}catch(e){};if(window.GRoute)GRoute.init();
var sat={'0':.6,'А':.78,'Б':.9,'С':1,'Финал':1.05}[pt];if(sat)document.documentElement.style.filter='saturate('+sat+')';
document.querySelectorAll('.gtopb,.garr').forEach(function(e){e.remove()});
var st=document.createElement('style');st.textContent='.gtop{position:fixed;left:0;right:0;top:0;z-index:60;display:flex;align-items:center;gap:8px;padding:calc(8px + env(safe-area-inset-top)) 10px 8px;background:linear-gradient(#3a240c,#5a3a14);border-bottom:2px solid #c99a45;box-shadow:0 2px 10px rgba(0,0,0,.35);pointer-events:none}.gtop button{pointer-events:auto;width:40px;height:40px;border-radius:50%;border:1.5px solid #c99a45;background:rgba(58,36,12,.9);color:#f0c870;font:800 22px Manrope,sans-serif;line-height:36px;padding:0;cursor:pointer}.gtop button.off{opacity:.3}.gtop .gsp{flex:1}.gtop .gtools{display:flex;align-items:center;gap:10px}.gtop .gpt{flex:1;min-width:0;text-align:center;color:#f0c870;font:700 15px Manrope,sans-serif;letter-spacing:.2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 3px #000}';document.head.appendChild(st);
var bar=document.createElement('div');bar.className='gtop';var b=document.createElement('button'),t=document.createElement('div'),fw=document.createElement('button');b.textContent='‹';fw.textContent='›';b.setAttribute('aria-label','Назад');fw.setAttribute('aria-label','Вперед');t.className='gpt';t.textContent=pt?('Точка '+pt+(pt==='Финал'?'':'')).replace('Точка Финал','Финал')+' · '+GFLOW[i].t:'';/* Верхняя панель: только инструменты. Подпись шага убрана, «‹» и «›» по краям, круглые кнопки по центру. */t.textContent='';t.setAttribute('aria-hidden','true');var t2=document.createElement('div');t2.className='gsp';t2.setAttribute('aria-hidden','true');var tools=document.createElement('div');tools.className='gtools';if(window.GSound)tools.append(GSound.button());/* кнопка темы снята: всегда светлая тема */function slideCard(){var card=document.querySelector('.sc');if(!card||!card.querySelector('#go,button.go'))return null;var cs=getComputedStyle(card);if(cs.position!=='fixed')return null;var name=cs.animationName||'';if(!name||name==='none'||name.indexOf('up')<0)return null;return card}
function holdBack(on){b.classList.toggle('off',!!on);b.setAttribute('aria-disabled',on?'true':'false');b.style.pointerEvents=on?'none':'';b.dataset.cardWait=on?'1':''}
var card=slideCard();if(card)holdBack(true);
bar.append(b,t,tools,t2,fw);document.body.appendChild(bar);
if(card){var released=false;function relCard(){if(released)return;released=true;holdBack(false)}
card.addEventListener('animationend',function(e){if(!e.animationName||e.animationName==='up')relCard()});
try{var an=card.getAnimations&&card.getAnimations();if(an&&an.length&&an.every(function(a){return a.playState==='finished'}))relCard()}catch(e){}
setTimeout(relCard,2800)}
if(!window.GBook){var gbs=document.createElement('script');gbs.src='book.js?v=fx6';document.body.appendChild(gbs)}
/* Стрелки верхней панели работают как обычная история браузера.
   Назад/Вперед перемещают между реально открытыми страницами и не трогают данные игры. */
function sameOriginReferrer(){try{return !!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){return false}}
function syncHistoryButtons(){
 var canBack=history.length>1&&sameOriginReferrer();
 b.classList.toggle('off',!canBack);
 b.setAttribute('aria-disabled',canBack?'false':'true');
 /* Наличие будущей записи нельзя надежно прочитать во всех браузерах.
    Вперед всегда доступна: если записи нет, браузер просто остается на месте. */
 fw.classList.remove('off');
 fw.setAttribute('aria-disabled','false');
}
b.onclick=function(){
 if(!sameOriginReferrer()||history.length<=1)return;
 history.back();
};
fw.onclick=function(){history.forward()};
window.addEventListener('pageshow',syncHistoryButtons);
syncHistoryButtons();
})();;
/* Крестик закрытия на справочных страницах (дневник, герой, информация): вернуться туда, откуда открыли */
(function(){var pg=document.body&&document.body.dataset.page;if(['diary','info'].indexOf(pg)<0)return;
function run(){var h=document.querySelector('main h1, h1');if(!h||document.getElementById('gClose'))return;
var b=document.createElement('button');b.id='gClose';b.type='button';b.setAttribute('aria-label','Закрыть');b.textContent='✕';
b.style.cssText='position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1.5px solid #d98a2b;background:linear-gradient(#f6c768,#d98a2b);color:#2a1a08;font:800 20px/1 Manrope,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25);z-index:5';
h.style.position='relative';h.style.paddingRight='56px';h.appendChild(b);
b.onclick=function(){var r=document.referrer;try{if(r&&new URL(r).origin===location.origin&&new URL(r).pathname!==location.pathname&&history.length>1){history.back();return}}catch(e){}
var u='tasks.html';try{if(window.GRoute&&GRoute.resume){var x=GRoute.resume();if(typeof x==='string'&&x)u=x;else if(x&&x.u)u=x.u}}catch(e){}location.href=u}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,600)})();


/* ===== Надежная история для верхних стрелок: только навигация, без отмены данных ===== */
(function(){
 var bar=document.querySelector('.gtop');if(!bar)return;
 var buttons=bar.querySelectorAll('button');if(buttons.length<2)return;
 var back=buttons[0],forward=buttons[1],KEY='alch_page_history_v1',PENDING='alch_page_history_pending_v1';
 function url(){return location.pathname+location.search+location.hash}
 function read(){try{var x=JSON.parse(sessionStorage.getItem(KEY)||'null');if(x&&Array.isArray(x.items)&&typeof x.index==='number')return x}catch(e){}return null}
 function write(x){try{sessionStorage.setItem(KEY,JSON.stringify(x))}catch(e){}}
 function sameOrigin(u){try{return new URL(u,location.href).origin===location.origin}catch(e){return false}}
 function sync(){var x=read(),i=x?x.index:0,n=x?x.items.length:1;var canB=!!x&&i>0,canF=!!x&&i<n-1;
  back.classList.toggle('off',!canB);forward.classList.toggle('off',!canF);
  back.disabled=!canB;forward.disabled=!canF;
  back.setAttribute('aria-disabled',canB?'false':'true');forward.setAttribute('aria-disabled',canF?'false':'true');
  back.title=canB?'Шаг назад':'Нет предыдущей страницы';forward.title=canF?'Шаг вперед':'Нет следующей страницы';
 }
 function locate(x,preferred){var u=url(),found=-1;
  if(preferred>=0&&preferred<x.items.length&&x.items[preferred]===u)return preferred;
  for(var d=1;d<=x.items.length;d++){var a=preferred-d,b=preferred+d;if(a>=0&&x.items[a]===u)return a;if(b<x.items.length&&x.items[b]===u)return b}
  for(var j=x.items.length-1;j>=0;j--)if(x.items[j]===u){found=j;break}return found;
 }
 var x=read(),current=url(),pending=null;try{pending=sessionStorage.getItem(PENDING)}catch(e){}
 if(!x){x={items:[current],index:0};write(x)}
 else if(pending&&pending===current){x.items=x.items.slice(0,x.index+1);x.items.push(current);x.index=x.items.length-1;write(x)}
 else{
  var found=locate(x,x.index);
  if(found>=0)x.index=found;
  else{var ref=false;try{ref=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){}
   if(ref){x.items=x.items.slice(0,x.index+1);x.items.push(current);x.index=x.items.length-1}
   else{x={items:[current],index:0}}
   write(x)
  }
 }
 try{sessionStorage.removeItem(PENDING)}catch(e){}
 sync();
 document.addEventListener('click',function(e){
  var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(!a||e.defaultPrevented)return;
  if(a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
  var raw=a.getAttribute('href');if(!raw||raw.charAt(0)==='#'||raw.indexOf('javascript:')===0)return;
  var dest;try{dest=new URL(raw,location.href)}catch(_){return}
  if(dest.origin!==location.origin)return;
  var target=dest.pathname+dest.search+dest.hash;if(target===url())return;
  try{sessionStorage.setItem(PENDING,target)}catch(_){}
 },true);
 window.addEventListener('pageshow',function(){
  var z=read();if(!z)return;var p=locate(z,z.index);if(p>=0){z.index=p;write(z)}sync();
 });
 window.addEventListener('popstate',function(){var z=read();if(z){var p=locate(z,z.index);if(p>=0){z.index=p;write(z)}}sync()});
 back.onclick=function(){var z=read();if(z&&z.index>0)history.back()};
 forward.onclick=function(){var z=read();if(z&&z.index<z.items.length-1)history.forward()};
})();


/* Закрытие вкладки «Задания»: возврат к исходному игровому экрану. */
(function(){
 if(!document.body||document.body.dataset.page!=='tasks')return;
 function install(){
  var raw=null;
  try{raw=sessionStorage.getItem('alch_menu_return')}catch(e){}
  /* Referrer — резервный источник, если переход был сделан старой версией меню. */
  if(!raw){try{raw=document.referrer||null}catch(e){}}
  if(!raw)return;
  var target;
  try{
   target=new URL(raw,location.href);
   if(target.origin!==location.origin||target.pathname===location.pathname)return;
  }catch(e){return}
  var h=document.querySelector('#tasks h1')||document.querySelector('#tasks h2');
  if(!h||document.getElementById('gTasksClose'))return;
  h.style.position='relative';
  h.style.paddingRight='58px';
  var b=document.createElement('button');
  b.id='gTasksClose';b.type='button';b.textContent='×';
  b.setAttribute('aria-label','Закрыть задания');b.title='Вернуться к игре';
  b.style.cssText='position:absolute;right:0;top:50%;transform:translateY(-50%);width:44px;height:44px;border-radius:50%;border:1.5px solid #d98a2b;background:linear-gradient(#f6c768,#d98a2b);color:#2a1a08;font:800 27px/1 Manrope,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.25);z-index:20;display:flex;align-items:center;justify-content:center;opacity:1;visibility:visible';
  b.addEventListener('click',function(){
   try{sessionStorage.removeItem('alch_menu_return')}catch(e){}
   location.replace(target.href);
  });
  h.appendChild(b);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install);else install();
 if(window.MutationObserver){
  var root=document.getElementById('tasks')||document.body;
  new MutationObserver(function(){if(!document.getElementById('gTasksClose'))install()}).observe(root,{childList:true,subtree:true});
 }
 setTimeout(install,250);setTimeout(install,900);
})();
