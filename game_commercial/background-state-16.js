/* UI «Ведущее фоновое состояние». Сохраняет черновик и результат в локальном профиле игры. */
(function(root){
'use strict';
var D=root.GBGS16,E=root.GBackgroundState16;
if(!D||!E)return;
function arr(x){return Array.isArray(x)?x:[]}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function tx(s){return String(s==null?'':s).replace(/\{([^{}|]*)\|([^{}]*)\}/g,function(_,a,b){return root.GG?root.GG(a,b):a})}
function css(){
 var id='bg16-css',s=document.getElementById(id);if(!s){s=document.createElement('style');s.id=id;}
 s.textContent="#m .bg16-mapc{margin:16px 0 6px;font-size:15px;letter-spacing:.04em;text-transform:uppercase;color:#8a5a1c}#m .bg16-mr{display:grid;grid-template-columns:1fr 38%;gap:10px;align-items:center;padding:7px 10px;margin:0 0 5px;border-radius:10px;background:rgba(120,80,30,.07);font-weight:700;font-size:15px;color:#392514}#m .bg16-mr i{height:10px;border-radius:5px;background:rgba(120,80,30,.15);overflow:hidden}#m .bg16-mr i b{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#d98a2b,#f6c768)}#m .bg16-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0}#m .bg16-tile{min-height:72px;padding:12px 10px;border-radius:14px;background:#fffaf0;border:1.5px solid #d9bf8c;color:#3a2410;font:600 16px/1.3 Manrope,sans-serif;hyphens:none;text-wrap:balance;box-shadow:none}#m .bg16-dq{font-size:22px;line-height:1.3;margin:14px 0 4px}#m .bg16-formula{margin:14px 0;padding:16px;border-radius:14px;background:linear-gradient(180deg,#fff3d1,#f6dc9c);border:1.5px solid #d9a441;font-size:18px;line-height:1.5;color:#2a1606}#m .bg16-dl{padding:12px 0;border-top:1px solid #e6d3a8}#m .bg16-dl span{display:block;font-size:13px;letter-spacing:.04em;text-transform:uppercase;color:#8a6a3a}#m .bg16-dl b{display:block;font-size:18px;margin:3px 0;color:#2a1606}#m .bg16-dl p{margin:4px 0;font-size:15px}#m .bg16-dl i{font-size:13px;color:#9a7a4a}#m #bg16DeepNext:disabled{opacity:.45}#m .bg16-mr em{font-style:normal;font-weight:800;color:#8a4a10;text-align:right}#m .bg16-mr.z{opacity:.5}#m .bg16-mr.on{background:linear-gradient(90deg,#f6c768,#e9b65a);box-shadow:0 2px 10px rgba(160,100,20,.35)}#m .bg16-mr.on i{background:rgba(255,255,255,.45)}#m .bg16-mr.on i b{background:#6a3a0c}#m .bg16{--ink:#392514;--muted:#765a39;box-sizing:border-box;margin:0 0 28px;padding:22px 16px 28px;border-radius:18px;background:#f4e8cf!important;color:var(--ink)!important;font-family:Manrope,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important}#m .bg16,#m .bg16 *{box-sizing:border-box;text-shadow:none!important;opacity:1!important}#m .bg16 p,#m .bg16 li,#m .bg16 span,#m .bg16 b,#m .bg16 strong,#m .bg16 label,#m .bg16 small{color:var(--ink)!important}#m .bg16 h1,#m .bg16 h2,#m .bg16 h3{font-family:'Cormorant Garamond',Georgia,serif!important;color:#5c3a12!important;-webkit-text-fill-color:#5c3a12!important;font-weight:700!important}#m .bg16 h1{font-size:30px;line-height:1.15;margin:8px 0 14px;text-align:center}#m .bg16 h2{font-size:23px;line-height:1.25;margin:16px 0 8px;text-align:center}#m .bg16 .bg16-sit{font-size:18px!important;line-height:1.55;margin:6px 0 12px;color:#392514!important}#m .bg16 .bg16-choice{font-size:17px!important;line-height:1.45!important;padding:14px 15px!important;text-align:left}#m .bg16 h3{font-size:20px;line-height:1.25;margin:0 0 8px}#m .bg16 p{font-size:17px;line-height:1.6;margin:10px 0;color:#4a3018!important}#m .bg16 .tag{display:inline-block;background:#e8c16c!important;color:#26190b!important;border:1px solid #c99a45!important;border-radius:20px;padding:4px 12px;font-size:13px;font-weight:700}#m .bg16-kicker{display:block;color:#8a5212!important;font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:800;text-align:center;margin:12px 0 7px}#m .bg16-muted{color:#765a39!important;font-size:15px!important;line-height:1.5;text-align:center}#m .bg16-card,#m .bg16-secondary{margin:15px 0;padding:16px;border:1px solid #d9bf8c!important;border-radius:14px;background:#fffaf0!important;color:#392514!important;box-shadow:none}#m .bg16-card * ,#m .bg16-secondary *{color:#392514!important}#m .bg16-card h2,#m .bg16-card h3{color:#5c3a12!important}#m .bg16-choices{display:grid;gap:9px;margin:15px 0}#m .bg16 .bg16-sit{font-size:20px!important;line-height:1.45!important;font-weight:700!important;color:#2a1606!important}#m .bg16-subs{list-style:none;padding:0;margin:8px 0 14px}#m .bg16-subs li{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;margin:0 0 6px;border-radius:10px;background:rgba(224,169,64,.18);font-weight:700;font-size:16px;color:#392514}#m .bg16-subs b{min-width:28px;text-align:center;border-radius:14px;background:linear-gradient(180deg,#f6c768,#d98a2b);color:#2a1606}#m .bg16-choice,#m .bg16-special{display:block;width:100%;min-height:52px;padding:13px 14px;border:1.5px solid #c9a46a!important;border-radius:12px;background:#fffaf0!important;color:#392514!important;text-align:left;font:600 15px/1.45 Manrope,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif!important;white-space:normal;overflow-wrap:anywhere;box-shadow:none}#m .bg16-choice.selected,#m .bg16-tile.selected,#m .bg16-special.selected{border:2px solid #9e783a!important;background:linear-gradient(180deg,#ffe9a8,#e0a940)!important;color:#2a1606!important;font-weight:800!important}#m .bg16-choice.selected:before{content:'✓';display:inline-block;margin-right:9px;color:#2a1606!important}#m .bg16-actions{display:flex;flex-direction:column;gap:9px;margin-top:20px;align-items:center}#m .bg16-actions button{display:block;width:100%;max-width:340px;min-height:50px;margin:0 auto;padding:12px 17px;border:0!important;border-radius:12px;background:#edc879!important;color:#291a08!important;font:800 16px/1.35 Manrope,sans-serif!important;box-shadow:none!important}#m .bg16-actions button.gh{background:#fffaf0!important;border:1.5px solid #c9a46a!important;color:#392514!important;font-weight:700!important}#m .bg16-actions button:disabled{background:#e8dfcd!important;color:#8a7658!important}#m .bg16 progress{display:block;width:100%;height:8px;accent-color:#e0a940;border-radius:8px;margin:8px 0 16px}#m .bg16 textarea{display:block;width:100%;min-height:86px;padding:12px;border:1px solid #c9a46a;border-radius:11px;background:#fffaf0;color:#392514;font:14px/1.5 Manrope,sans-serif;resize:vertical}#m .bg16 .bg16-option{display:flex;align-items:flex-start;gap:9px;margin:8px 0;padding:11px 12px;border-radius:11px;background:#fffaf0;border:1px solid #d9bf8c;font-size:17px;line-height:1.45}#m .bg16 .bg16-option input{flex:0 0 19px;width:19px;height:19px;margin:2px 0 0;accent-color:#9e783a}#m .bg16-result{margin:14px 0;padding:15px;border:1px solid #d9bf8c;border-radius:13px;background:#fffaf0}#m .bg16-result h2{margin-top:4px}#m .bg16-result .formula{font-weight:800;font-size:16px;line-height:1.5;color:#68431b!important}#m .bg16-result h3{margin-top:14px}#m .bg16-result ul{padding-left:20px;margin:8px 0}#m .bg16-result li{font-size:16px;line-height:1.5;margin:6px 0}#m .bg16-tag{display:inline-block;padding:5px 9px;border:1px solid #c9a46a;border-radius:999px;color:#7a4512!important;font-size:12px;font-weight:800;margin:3px 4px 3px 0;background:#fff6e2}#m .bg16 a{color:#7a4512!important;text-decoration:underline}#m .bg16 button:focus-visible,#m .bg16 input:focus-visible,#m .bg16 textarea:focus-visible{outline:3px solid #9e783a!important;outline-offset:3px}";
 if(!s.parentNode)document.head.appendChild(s);
}
function random(seed){var x=seed>>>0;return function(){x=(x+0x6D2B79F5)|0;var t=Math.imul(x^x>>>15,1|x);t^=t+Math.imul(t^t>>>7,61|t);return ((t^t>>>14)>>>0)/4294967296}}
function shuffle(a,r){var b=a.slice();for(var i=b.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=b[i];b[i]=b[j];b[j]=t}return b}
function freshDraft(){
 var seed=(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0,r=random(seed),order=shuffle(D.Q.map(function(q){return q[0]}),r),optionOrder={};
 D.Q.forEach(function(q){optionOrder[q[0]]=shuffle(q[3].map(function(_,i){return i}),r)});
 return {version:5,seed:seed,order:order,optionOrder:optionOrder,answers:{},followup:{},startedAt:Date.now(),updatedAt:Date.now()};
}
function mount(box){
 css();
 var G=root.GTests||{},preview=!!G.preview,retake=!!G.retakeMode;
 var P=root.GProfile?root.GProfile.load():(G.load?G.load():{}),bp=P.backgroundProfile&&typeof P.backgroundProfile==='object'?P.backgroundProfile:{};
 var saved=bp.backgroundState&&bp.backgroundState.algoVersion>=6?bp.backgroundState:null;
 var legacyResult=bp.backgroundState&&bp.backgroundState.version<4?bp.backgroundState:null;
 var legacyDraft=bp.backgroundStateDraft16&&bp.backgroundStateDraft16.version!==4?bp.backgroundStateDraft16:null;
 var draft=bp.backgroundStateDraft16&&bp.backgroundStateDraft16.version===5?bp.backgroundStateDraft16:null;
 var step=0,stage='intro',N=D.Q.length;
 if(preview){try{draft=JSON.parse(sessionStorage.getItem('alch_v5_bg16_preview')||'null')||draft}catch(e){}}
 if(!draft||!Array.isArray(draft.order)||draft.order.length!==D.Q.length)draft=null;
 function saveDraft(){
  draft.updatedAt=Date.now();
  if(preview){try{sessionStorage.setItem('alch_v5_bg16_preview',JSON.stringify(draft))}catch(e){}return true}
  try{
   var p=root.GProfile?GProfile.load():(G.load?G.load():{}),b=p.backgroundProfile&&typeof p.backgroundProfile==='object'?p.backgroundProfile:{};
   if(b.backgroundStateDraft16&&b.backgroundStateDraft16.version!==4&&!b.backgroundStateDraft16Legacy)b.backgroundStateDraft16Legacy=b.backgroundStateDraft16;
   b.backgroundStateDraft16=draft;p.backgroundProfile=b;
   if(p.modules&&p.modules.backgroundProfile){p.modules.backgroundProfile.result=JSON.parse(JSON.stringify(b));p.modules.backgroundProfile.updatedAt=Date.now()}
   if(root.GProfile)GProfile.save(p);else localStorage.setItem('alch_v5_profile',JSON.stringify(p));
   P=p;bp=b;return true;
  }catch(e){return false}
 }
 function saveResult(r){
  r.completedAt=Date.now();r.at=r.completedAt;
  if(preview){saved=r;root.GBackgroundState16PreviewResult=r;return}
  var p=root.GProfile?GProfile.load():(G.load?G.load():{}),b=p.backgroundProfile&&typeof p.backgroundProfile==='object'?p.backgroundProfile:{};
  if(b.backgroundState){b.backgroundStateHistory=arr(b.backgroundStateHistory);b.backgroundStateHistory.push(b.backgroundState);if(b.backgroundStateHistory.length>5)b.backgroundStateHistory.shift()}
  try{var pl=(r.groups&&r.groups.protective&&r.groups.protective.leaders||[])[0];if(pl&&D.PROFILES[pl]&&!(p.ego&&p.ego.v===2))p.ego={top:D.PROFILES[pl].title,src:'bg16',at:Date.now()}}catch(e){}
  if(r.style)p.energyStyle={social:r.style.social,channel:r.style.channel,second:r.style.second,at:Date.now(),src:'bg16'};
  b.backgroundState=r;b.algoVersion=6;delete b.backgroundStateDraft16;p.backgroundProfile=b;
  if(root.GProfile)GProfile.saveResult('backgroundProfile',b,null,{profile:p,save:true});else localStorage.setItem('alch_v5_profile',JSON.stringify(p));
  if(root.GTests&&GTests.reactorIn){var current=root.GProfile?GProfile.load():JSON.parse(localStorage.getItem('alch_v5_profile')||'{}');current.reactorIn=GTests.reactorIn(current);if(root.GProfile)GProfile.save(current);else localStorage.setItem('alch_v5_profile',JSON.stringify(current));p=current;b=current.backgroundProfile||b}
  P=p;bp=b;saved=r;
 }
 function shell(html){box.innerHTML='<div class="bg16">'+html+'</div>';bind()}
 function bg16Top(){try{var y=box.getBoundingClientRect().top+window.pageYOffset-12;window.scrollTo({top:Math.max(0,y),behavior:'auto'});var sc=box.closest('#m');if(sc&&sc.scrollHeight>sc.clientHeight)sc.scrollTop=0}catch(e){}}
 function qById(id){for(var i=0;i<D.Q.length;i++)if(D.Q[i][0]===id)return D.Q[i];return null}
 function firstMissing(){if(!draft)return 0;for(var i=0;i<draft.order.length;i++){var a=draft.answers[draft.order[i]];if(!a||a.primary==null&&!a.skipped)return i}return draft.order.length}
 function intro(){
  var count=Object.keys(draft&&draft.answers||{}).filter(function(k){var a=draft.answers[k];return a&&(a.primary!=null||a.skipped)}).length;
  shell('<span class="tag">Точка 0 · Исследование</span><h1>Ведущее фоновое состояние</h1>'+
   '<p>Это исследование не ставит оценок и не делит людей на хороших и плохих. Оно помогает увидеть, в какое внутреннее состояние ты чаще всего возвращаешься, даже не замечая этого.</p>'+
   '<p>'+tx('Перед тобой 21 жизненная ситуация. Читай ее целиком и выбирай вариант, который чаще всего похож на твою первую естественную реакцию. Не выбирай самый зрелый или правильный ответ: здесь нет хороших и плохих вариантов. Ориентируйся на последние полгода или год, а не только на последние дни.')+'</p><p>'+tx('Если ни один вариант не подходит, нажми «Пропустить». Лучше пропустить, чем выбрать наугад.')+'</p>'+
   '<div class="bg16-card"><b>Как это устроено</b><p>Сначала 21 ситуация. Потом небольшая сверка: несколько узнаваемых признаков и пять вопросов о том, как ты восстанавливаешь силы. По ним мы подберем задания для трекера на 28 дней.</p><p class="bg16-muted">21 ситуация · 5 сфер жизни · примерно 12 минут</p></div>'+
   (count?'<p class="bg16-muted">Сохранено: '+count+' из '+D.Q.length+' ситуаций. Можно продолжить с того же места.</p>':'')+
   (legacyResult?'<p class="bg16-muted">В профиле сохранен результат предыдущей версии. Он останется в истории; новая версия использует другой набор ситуаций, поэтому ее нужно пройти отдельно.</p>':'')+
   (legacyDraft?'<p class="bg16-muted">Черновик предыдущей версии сохранен отдельно. Новые ответы будут записываться в новый формат.</p>':'')+
   (saved&&!retake?'<p class="bg16-muted">Предыдущий результат новой версии сохранен. Его можно посмотреть или пройти исследование заново.</p>':'')+
   '<div class="bg16-actions"><button type="button" id="bg16Start">'+(count?'Продолжить исследование':saved?'Начать заново':'Начать исследование')+'</button>'+
   (saved&&!retake?'<button type="button" class="gh" id="bg16Show">Посмотреть предыдущий результат</button>':'')+'</div>');
 }
 function question(){
  stage='questions';
  var qid=draft.order[step],q=qById(qid),a=draft.answers[qid]||{},indices=draft.optionOrder[qid]&&draft.optionOrder[qid].length===q[3].length?draft.optionOrder[qid]:q[3].map(function(_,i){return i}),primary=a.primary,opts=indices.map(function(i){return q[3][i]});
  var html=indices.map(function(i){var o=q[3][i];return '<button type="button" class="bg16-choice '+(a.opt===i?'selected':'')+'" data-bg16-opt="'+i+'">'+esc(tx(o[0]))+'</button>'}).join('');
  var secondary='';
  if(false){
   secondary='<div class="bg16-secondary"><b>Есть еще одна реакция, которая тебе знакома?</b><p class="bg16-muted">Это необязательно. Выбери один дополнительный вариант, если он тоже бывает у тебя. Он будет учитываться с меньшим весом.</p><div class="bg16-choices">'+opts.filter(function(o){return o[1]!==primary}).map(function(o){return '<button type="button" class="bg16-choice '+(a.secondary===o[1]?'selected':'')+'" data-bg16-secondary="'+o[1]+'">'+esc(tx(o[0]))+'</button>'}).join('')+'<button type="button" class="bg16-special '+(!a.secondary?'selected':'')+'" data-bg16-secondary="">Без дополнительного ответа</button></div></div>';
  }
  shell('<span class="tag">Ситуация '+(step+1)+' из '+N+'</span><div class="bg16-kicker">'+esc(D.SPHERES[q[1]])+'</div><progress max="'+N+'" value="'+(step+1)+'"></progress>'+(q[4]?'<h2>'+esc(tx(q[4]))+'</h2>':'')+'<p class="bg16-sit">'+esc(tx(q[2]))+'</p><p class="bg16-muted">Отвечай быстро: первый отклик честнее обдуманного.</p><div class="bg16-choices">'+html+'</div>'+secondary+
   '<div class="bg16-actions">'+(primary!=null?'<button type="button" id="bg16Next">'+(step===N-1?'Перейти к уточнениям':'Далее')+'</button>':'')+'<button type="button" class="gh" id="bg16Skip">Ни один не подходит</button><button type="button" class="gh" id="bg16Back" '+(step===0?'disabled':'')+'>Назад</button></div>');
 }

 var DP=root.GBGS16Deep,di=0;
 function leadName(){try{var r=E.calculate(draft.answers,{},{});var f=r.groups.protective.families.filter(function(x){return x.points>0})[0];return f?D.PROFILES[f.id].title:''}catch(e){return ''}}
 function deepStart(){followup()}
 function deep(){
  stage='deep';var q=DP.Q[di],f=draft.followup||(draft.followup={}),sel=(f.deep=f.deep||{})[q.id]||[],ln=leadName();
  var h='<span class="tag">Разбор состояния · '+(di+1)+' из '+DP.Q.length+'</span><div class="bg16-kicker">Как это у тебя устроено</div>'+
   (di===0?'<div class="bg16-card"><p>Ситуации показали, куда ты чаще приходишь внутри'+(ln?': <b>'+esc(ln)+'</b>':'')+'. Теперь несколько коротких вопросов про то, как это состояние у тебя включается. Вспоминай моменты, когда оно звучит.</p><p class="bg16-muted">Можно выбрать несколько вариантов.</p></div>':'')+
   (di>0&&ln?'<p class="bg16-muted">Про состояние: <b>'+esc(ln)+'</b></p>':'')+'<h2 class="bg16-dq">'+esc(tx(q.q))+'</h2><div class="bg16-tiles">'+q.o.map(function(o,i){return '<button type="button" class="bg16-tile'+(sel.indexOf(i)>=0?' selected':'')+'" data-bg16-deep="'+i+'">'+esc(tx(o[0]))+'</button>'}).join('')+'</div>'+
   '<div class="bg16-actions"><button type="button" id="bg16DeepNext"'+(sel.length?'':' disabled')+'>Дальше</button><button type="button" class="gh" id="bg16DeepBack">Назад</button></div>';
  shell(h);bg16Top();
  box.querySelectorAll('[data-bg16-deep]').forEach(function(b){b.onclick=function(){var i=+b.dataset.bg16Deep,k=sel.indexOf(i);if(k>=0)sel.splice(k,1);else sel.push(i);f.deep[q.id]=sel;saveDraft();b.classList.toggle('selected',k<0);box.querySelector('#bg16DeepNext').disabled=!sel.length}});
  box.querySelector('#bg16DeepNext').onclick=function(){if(di<DP.Q.length-1){di++;deep()}else{followup();bg16Top()}};
  box.querySelector('#bg16DeepBack').onclick=function(){if(di>0){di--;deep()}else{step=N-1;question()}};
 }
 function topHtml(r){var fs=r.groups.protective.families.filter(function(x){return x.points>0}).slice(0,3);if(fs.length<2)return '';var mx=fs[0].points||1;
  var h='<section class="bg16-card"><h2>Твои ведущие состояния по убыванию</h2><p class="bg16-muted">Первое звучит сильнее всего. Второе и третье тоже твои и часто включаются вместе с ним.</p>';
  fs.forEach(function(f,i){h+='<div class="bg16-mr on"><span>'+(i+1)+'. '+esc(tx(D.PROFILES[f.id].title))+'</span><i><b style="width:'+Math.round(f.points/mx*100)+'%"></b></i></div>'});
  if(fs[1].points>=fs[0].points*.8)h+='<p>Первые два состояния почти равны, поэтому они звучат у тебя вместе.</p>';
  return h+'</section>'}
 function stratHtml(r){return '';var g=r.groups&&r.groups.strategy;if(!g)return '';var f=g.families.filter(function(x){return x.points>0})[0];if(!f)return '';var p=D.PROFILES[f.id],to=r.stratTo&&r.stratTo[f.id];
  return '<section class="bg16-card"><h2>Как ты от этого защищаешься</h2><p><b>'+esc(tx(p.title))+'.</b> '+esc(tx(p.summary))+'</p>'+(to&&D.PROFILES[to]?'<p>Это не само чувство, а способ не чувствовать его так остро. За этой защитой у тебя чаще всего стоит: <b>'+esc(tx(D.PROFILES[to].title))+'</b>.</p>':'')+'</section>'}
 function deepHtml(r){
  var lid=r.groups.protective.leaders[0]||((r.groups.protective.families.filter(function(x){return x.points>0})[0]||{}).id),lp=lid&&D.PROFILES[lid];
  if(lp&&lp.methods&&lp.methods.length){var hm='<section class="bg16-card bg16-deep"><h2>Как это у тебя устроено</h2><p class="bg16-muted">Состояние «'+esc(tx(lp.title))+'» по семи методикам психологии.</p>';lp.methods.forEach(function(m){hm+='<div class="bg16-dl"><span>'+esc(m.name)+'</span><p>'+esc(tx(m.text))+'</p></div>'});return hm+'</section>'}
  if(!DP||!DP.auto)return '';var ln0=r.groups.protective.leaders[0]||((r.groups.protective.families.filter(function(x){return x.points>0})[0]||{}).id),sg=r.groups.strategy&&r.groups.strategy.families.filter(function(x){return x.points>0})[0],a=DP.auto(ln0,sg&&sg.id);if(!a.any)return '';var T=DP.T;
  function lab(m,k){var v=T[m].c[k];return v?tx(v):''}
  function list(m){return a[m].map(function(k){return lab(m,k)}).filter(Boolean).join(', а еще ')}
  var ln=(r.groups.protective.leaders[0]||((r.groups.protective.families.filter(function(x){return x.points>0})[0]||{}).id)),lt=ln&&D.PROFILES[ln]?D.PROFILES[ln].title:'';
  var w=a.wish[0]&&T.wish.f[a.wish[0]],ro=list('ro'),hr=a.horney[0]&&T.horney.f[a.horney[0]];
  var html='<section class="bg16-card bg16-deep"><h2>Как это у тебя устроено</h2><p class="bg16-muted">Картина собрана из твоих ответов в 21 ситуации и разложена по семи методикам.</p>';
  if(w||ro||hr)html+='<div class="bg16-formula">'+(lt?'<b>'+esc(lt)+'.</b> ':'')+'Когда ты '+esc(tx(w||'чего-то очень хочешь'))+(ro?', ты ждешь, '+esc(ro):'')+(hr?', и тогда '+esc(tx(hr)):'')+'.'+(a.beck[0]?' Первая мысль: '+esc(lab('beck',a.beck[0]))+'.':'')+(a.young[0]?' За этим стоит потребность: '+esc(lab('young',a.young[0]))+'.':'')+'</div>';
  ['beck','berne','wish','ro','horney','young','driver','adler','kohut'].forEach(function(m){var v=list(m);if(!v)return;var extra=m==='horney'&&a.horney[0]?'<p class="bg16-muted">По схема-терапии Янга этот способ справляться называется так: '+esc(T.horney.y[a.horney[0]])+'.</p>':'';html+='<div class="bg16-dl"><span>'+esc(tx(T[m].name))+'</span><b>'+esc(v)+'</b><p>'+esc(tx(T[m].x))+'</p><i>'+esc(T[m].src)+'</i>'+extra+'</div>'});
  return html+'</section>';
 }
 function radios(key,opts,current){
  return '<div class="bg16-choices">'+opts.map(function(o){return '<label class="bg16-option"><input type="radio" name="'+key+'" value="'+esc(o)+'" '+(current===o?'checked':'')+' data-bg16-follow="'+key+'">'+esc(tx(o))+'</label>'}).join('')+'</div>';
 }
 function followup(){
  stage='followup';var f=draft.followup||{},cand=E.candidates(draft.answers),h='';
  if(cand.length){h+='<div class="bg16-card"><b>Насколько это похоже на тебя?</b><p class="bg16-muted">Отметь честно, как бывает обычно.</p></div>';cand.forEach(function(id,i){h+='<div class="bg16-card"><b>'+(i+1)+'. '+esc(tx(D.PROFILES[id].echo))+'</b>'+radios('c_'+id,D.ECHO_OPTS,f['c_'+id])+'</div>'})}
  h+='<div class="bg16-card"><b>Как ты восстанавливаешь силы</b><p class="bg16-muted">Это поможет подобрать задания именно под тебя.</p></div>';
  D.STYLE.forEach(function(q){h+='<div class="bg16-card"><b>'+esc(tx(q[1]))+'</b>'+radios(q[0],q[2].map(function(o){return o[0]}),f[q[0]])+'</div>'});
  h+='<div class="bg16-card"><b>Когда неприятное чувство все-таки приходит, сколько оно держится?</b>'+radios('recovery',D.FOLLOW.recovery,f.recovery)+'</div>'+
   '<div class="bg16-card"><b>Насколько это неприятное чувство связано с реальными фактами?</b>'+radios('context',D.FOLLOW.context,f.context)+'</div>';
  shell('<span class="tag">Последняя часть</span><div class="bg16-kicker">Небольшая сверка</div><h1>Уточним картину</h1>'+h+
   '<div class="bg16-actions"><button type="button" id="bg16Finish">Собрать мою карту</button><button type="button" class="gh" id="bg16BackToQuestions">Назад к ситуациям</button></div><p class="bg16-muted">Любой вопрос можно оставить без ответа.</p>');
 }
 function subsHtml(id){var r=saved||E.calculate(draft.answers,draft.followup,{}),f=r.families.filter(function(x){return x.id===id})[0];if(!f||!f.subs)return '';var k=Object.keys(f.subs).sort(function(a,b){return f.subs[b]-f.subs[a]});if(!k.length)return '';
  return '<h3>Как ты сюда приходишь</h3><p class="bg16-muted">Разные ситуации, разные мысли, но все они ведут к одному состоянию.</p><ul class="bg16-subs">'+k.map(function(x){return '<li><span>'+esc(tx(x))+'</span><b>'+f.subs[x]+'</b></li>'}).join('')+'</ul>'}
 function profileHtml(id,rank){
  var p=D.PROFILES[id];if(!p)return '';
  var f=(saved||E.calculate(draft.answers,draft.followup,{startedAt:draft.startedAt,seed:draft.seed})).families.filter(function(x){return x.id===id})[0];
  return '<article class="bg16-result"><span class="bg16-tag">'+(rank||'Наблюдение')+'</span><h2>'+esc(tx(p.title))+'</h2><p class="formula">'+esc(tx(p.formula))+'</p><p>'+esc(tx(p.summary))+'</p>'+
   subsHtml(id)+'<h3>Что поддерживает это состояние</h3><p>'+esc(tx(p.mechanism))+'</p>'+
   '<h3>Как это может проявляться в жизни</h3><ul>'+p.manifestations.map(function(x){return '<li>'+esc(tx(x))+'</li>'}).join('')+'</ul>'+
   '<h3>Чем оно обходится</h3><p>'+esc(tx(p.cost))+'</p>'+
   '<h3>Куда направить внимание</h3><p>'+esc(tx(p.direction))+'</p>'+
   '<h3>Вопрос для дальнейшего исследования</h3><p><b>'+esc(tx(p.question))+'</b></p>'+
   (f?'<p class="bg16-muted">Выборов: '+f.picks+' · проявилось в '+f.sphereCount+' из '+D.SPHERES.length+' сфер'+(f.echo?' · подтверждено сверкой':'')+'.</p>':'')+'</article>';
 }
 function groupResult(r,key,title){
  var g=r.groups[key],html='<section class="bg16-card"><h2>'+title+'</h2>';
  if(g.leaders.length){
   html+='<p>'+(g.status==='two_close'?'В ответах выделяются два близких сигнала.':'В ответах выделяется повторяющийся сигнал.')+'</p>';
   g.leaders.forEach(function(id,i){html+=profileHtml(id,g.leaders.length>1?'Ведущее состояние '+(i+1):'Ведущее состояние')});
  }else{
   var cand=g.families.filter(function(x){return x.points>0}).slice(0,2);
   if(cand.length){html+='<p>Ближе всего к тебе это состояние. Оно пока проявилось не во всех сферах, поэтому это предварительный вывод.</p>';cand.slice(0,1).forEach(function(x){html+=profileHtml(x.id,'Ближе всего к тебе')});if(cand[1])html+='<p class="bg16-muted">Рядом звучит еще: '+esc(D.PROFILES[cand[1].id].title)+'.</p>'}
   else html+='<p><b>Выраженного состояния пока не выявлено.</b> Возможно, реакции сильно зависят от обстоятельств.</p>';
  }
  return html+'</section>';
 }
 function result(){
  stage='result';var r=saved||E.calculate(draft.answers,draft.followup,{startedAt:draft.startedAt,seed:draft.seed});
  var html='<span class="tag">Точка 0 · Результат</span><div class="bg16-kicker">Твоя карта фоновых состояний</div><h1>Твое ведущее фоновое состояние</h1>'+
   '<div class="bg16-card"><b>Что показали ответы</b><p>Учтено '+r.coverage.answered+' из '+D.Q.length+' ситуаций, охвачено '+r.coverage.spheres+' из '+D.SPHERES.length+' сфер жизни. Первая мысль в каждой ситуации и сверка признаков вместе показывают, куда ты чаще приходишь внутри.</p>'+(r.coverage.answered<12?'<p><b>Пока это предварительная картина:</b> для надежного наблюдения ответь хотя бы на 12 ситуаций.</p>':'')+'<p class="bg16-muted">Это авторская карта самонаблюдения, а не диагноз.</p></div>'+
   topHtml(r)+groupResult(r,'protective','Главное, что показали ответы')+stratHtml(r)+deepHtml(r)+
   groupResult(r,'resource','Твой ресурс');
  html+='<section class="bg16-card"><h2>Где что звучит</h2><p class="bg16-muted">В разных сферах жизни может включаться разное состояние.</p>';D.SPHERES.forEach(function(sp){var c={};(r.evidence||[]).forEach(function(e){var fm=r.stratTo&&r.stratTo[e.family]||e.family;if(e.sphere===sp&&D.PROFILES[fm]&&D.PROFILES[fm].group==='protective'&&!(r.groups.strategy&&r.groups.strategy.families.some(function(x){return x.id===fm})))c[fm]=(c[fm]||0)+e.points});var k=Object.keys(c).sort(function(a,b){return c[b]-c[a]});html+='<div class="bg16-mr'+(k.length?'':' z')+'"><span>'+esc(sp)+'</span><em>'+(k.length?esc(D.PROFILES[k[0]].title):'почти не проявилось')+'</em></div>'});html+='</section>';
  var mx=Math.max.apply(null,r.families.map(function(f){return f.points||0}).concat([1]));html+='<section class="bg16-card"><h2>Карта фоновых состояний</h2><p class="bg16-muted">Все состояния, которые заложены в исследовании. Чем длиннее полоска, тем чаще ты выбирал'+(root.GG?GG('','а'):'а')+' это состояние в ситуациях.</p>';
  Object.keys(D.CATS).forEach(function(c){html+='<h3 class="bg16-mapc">'+esc(D.CATS[c])+'</h3>';Object.keys(D.PROFILES).filter(function(id){return D.PROFILES[id].cat===c}).forEach(function(id){var f=r.families.filter(function(x){return x.id===id})[0]||{points:0},w=Math.round((f.points||0)/mx*100),on=(r.groups.protective.leaders||[]).concat(r.groups.resource.leaders||[]).indexOf(id)>=0||(f.points&&f.points===mx);html+='<div class="bg16-mr'+(f.points?'':' z')+(on?' on':'')+'"><span>'+esc(tx(D.PROFILES[id].title))+'</span><i><b style="width:'+w+'%"></b></i></div>'})});
  html+='</section>';
  var st=r.style;if(st){var T=D.STYLE_TXT;html+='<section class="bg16-card"><h2>Как ты восстанавливаешь силы</h2><p><b>'+esc(T[st.social].t)+'.</b> '+esc(T[st.social].x)+'</p>'+(st.channel?'<p><b>'+esc(T[st.channel].t)+'.</b> '+esc(T[st.channel].x)+(st.second?' Также тебе подходит: '+esc(T[st.second].t.toLowerCase())+'.':'')+'</p>':'')+'</section>'}
  html+='<section class="bg16-card"><h2>Как пользоваться этой картой</h2><p>Посмотри, в каких ситуациях реакция включается особенно часто. В следующий раз попробуй заметить момент, когда появляется привычный внутренний вывод, и отделить его от того, что действительно произошло.</p><p>Не нужно заставлять себя немедленно реагировать иначе. Сначала важно увидеть повторение, понять, что его запускает, и найти доступный способ поддержать себя.</p></section>'+
   '<p class="bg16-muted">Реальная опасность, нехватка денег, нарушение границ и несправедливое отношение не объясняются автоматически внутренним состоянием. Учитывай реальные обстоятельства, а не только собственную реакцию.</p>'+
   '<div class="bg16-actions"><button type="button" id="bg16Continue">'+(preview||retake?'Вернуться к заданиям':'Продолжить путь')+'</button><button type="button" class="gh" id="bg16Retake">Пройти исследование заново</button></div>';
  shell(html);
  if(root.GResultCard&&!preview){
   var pLead=(r.groups.protective.leaders||[]).map(function(id){return tx(D.PROFILES[id].title)}).join(' · ');
   var resLead=(r.groups.resource.leaders||[]).map(function(id){return tx(D.PROFILES[id].title)}).join(' · ');
   root.GResultCard.attachDiaryBar(box.querySelector('.bg16')||box,{id:'bg16',step:'slot.html?id=bg16',title:'Ведущее фоновое состояние',passed:'Точка 0',lead:r.coverage.answered+' из '+D.Q.length+' ситуаций, охвачено сфер: '+r.coverage.spheres+'.',strong:pLead,insight:resLead,insightLabel:'Твой ресурс',at:r.completedAt||Date.now()});
  }
 }
 function bind(){
  var start=box.querySelector('#bg16Start');if(start)start.onclick=function(){if(!draft)draft=freshDraft();step=firstMissing();if(step>=N)deepStart();else question()};
  var show=box.querySelector('#bg16Show');if(show)show.onclick=function(){result()};
  box.querySelectorAll('[data-bg16-opt]').forEach(function(b){b.onclick=function(){var qid=draft.order[step],a=draft.answers[qid]||{},o=qById(qid)[3][+b.dataset.bg16Opt];a.opt=+b.dataset.bg16Opt;a.primary=o[1];a.sub=o[2]||null;if(a.secondary===a.primary)a.secondary=null;delete a.skipped;draft.answers[qid]=a;saveDraft();box.querySelectorAll('[data-bg16-opt]').forEach(function(x){x.classList.toggle('selected',x===b);x.disabled=true});setTimeout(function(){step++;saveDraft();if(step>=N)deepStart();else question();bg16Top()},380)}});
  box.querySelectorAll('[data-bg16-secondary]').forEach(function(b){b.onclick=function(){var qid=draft.order[step],a=draft.answers[qid]||{};a.secondary=b.dataset.bg16Secondary||null;draft.answers[qid]=a;saveDraft();question()}});
  var back=box.querySelector('#bg16Back');if(back)back.onclick=function(){if(step>0){step--;question();bg16Top()}};
  var skip=box.querySelector('#bg16Skip');if(skip)skip.onclick=function(){var qid=draft.order[step];draft.answers[qid]={primary:null,secondary:null,skipped:true};saveDraft();step++;if(step>=N)deepStart();else question();bg16Top()};
  var next=box.querySelector('#bg16Next');if(next)next.onclick=function(){var qid=draft.order[step],a=draft.answers[qid];if(!a||a.primary==null)return;step++;saveDraft();if(step>=N)deepStart();else question();bg16Top()};
  box.querySelectorAll('[data-bg16-follow]').forEach(function(b){b.onchange=function(){draft.followup[b.dataset.bg16Follow]=b.value;saveDraft()}});
  var backQ=box.querySelector('#bg16BackToQuestions');if(backQ)backQ.onclick=function(){step=N-1;question()};
  var finish=box.querySelector('#bg16Finish');if(finish)finish.onclick=function(){var r=E.calculate(draft.answers,draft.followup,{startedAt:draft.startedAt,seed:draft.seed});saveResult(r);result()};
  var cont=box.querySelector('#bg16Continue');if(cont)cont.onclick=function(){if(preview||retake){location.href='tasks.html'+(retake?'#skipped':'');return}if(root.GRoute&&GRoute.advance)location.href=GRoute.advance();else location.href='tasks.html'};
  var again=box.querySelector('#bg16Retake');if(again)again.onclick=function(){draft=freshDraft();step=0;saveDraft();intro()};
 }
 if(saved&&!(draft&&draft.updatedAt&&draft.updatedAt>(saved.completedAt||saved.at||0))&&!retake){result();return}
 intro();
}
root.GBackgroundState16Test={mount:mount};
})(window);
