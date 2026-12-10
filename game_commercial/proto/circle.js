(function(){'use strict';
var KEY='proto_circle_v2';
var ICONS=[
 {id:'self_m',g:'☀',t:'Утро для себя',k:'self',sp:'health'},{id:'work',g:'▣',t:'Работа',k:'need',sp:'work'},{id:'home',g:'⌂',t:'Дела',k:'need'},{id:'food',g:'◒',t:'Еда',k:'need',sp:'health'},
 {id:'road',g:'➜',t:'Дорога',k:'need'},{id:'money',g:'₽',t:'Финансы',k:'need',sp:'money'},{id:'talk',g:'◎',t:'Друзья',k:'want',sp:'friends'},{id:'love',g:'❣',t:'Романтика',k:'want',sp:'relationships'},
 {id:'family',g:'✿',t:'Семья и дети',k:'want',sp:'family'},{id:'rest',g:'☕',t:'Отдых',k:'want',sp:'rest'},{id:'hobby',g:'♫',t:'Хобби',k:'want',sp:'rest'},{id:'move',g:'✺',t:'Движение',k:'want',sp:'health'},
 {id:'learn',g:'✎',t:'Учеба',k:'want',sp:'growth'},{id:'sleep',g:'☾',t:'Сон',k:'need',sp:'health'},{id:'self_e',g:'☽',t:'Вечер для себя',k:'self',sp:'health'},{id:'own',g:'＋',t:'Свое',k:'want'}];
var SPH=[['health','Здоровье и энергия'],['money','Финансы'],['work','Карьера и работа'],['relationships','Отношения и любовь'],['family','Семья'],['friends','Друзья и общение'],['growth','Развитие'],['rest','Отдых и хобби']];
var COL={want:'#6EAE82',need:'#D9AD63',self:'#F3DFA8'};
var TRACKS=[{id:'habit',t:'Привычки',c:'#E6A26B'},{id:'goal',t:'Шаги к целям',c:'#8FC3D9'},{id:'grat',t:'Благодарность',c:'#E39AA8'},{id:'pract',t:'Практики',c:'#B7A2E0'}];
var STATES=[['e','Энергия','нет сил','полно сил'],['m','Настроение','плохое','отличное'],['f','Эмоциональный фон','тревожно','спокойно'],['z','Самочувствие','плохо','отлично']];
var SCOL={e:'#F6C768',m:'#E39AA8',f:'#8FC3D9',z:'#9FD3A9'};
function dk(d){d=d||new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function shift(k,n){var a=k.split('-').map(Number),d=new Date(a[0],a[1]-1,a[2]+n,12);return dk(d)}
function icon(id){return ICONS.find(function(x){return x.id===id})||ICONS[ICONS.length-1]}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var TODAY=dk(),YEST=shift(TODAY,-1);
function demo(){var tpl={};[0,1,2,3,4,5,6,23].forEach(function(h){tpl[h]='sleep'});tpl[7]='self_m';tpl[8]='road';[9,10,11,12,14,15,16,17].forEach(function(h){tpl[h]='work'});tpl[13]='food';tpl[18]='road';tpl[22]='self_e';
 var y={h:{},own:{},auto:[],like:[19],st:{}};Object.keys(tpl).forEach(function(h){y.h[h]=tpl[h]});y.h[19]='move';y.h[20]='talk';y.h[21]='rest';y.h[15]='learn';
 y.auto=[{tr:'habit',h:7},{tr:'habit',h:21},{tr:'goal',h:15},{tr:'grat',h:22},{tr:'pract',h:20}];
 y.st={8:{e:6,m:7,f:6,z:7},13:{e:5,m:6,f:5,z:6},17:{e:3,m:5,f:4,z:5},19:{e:7,m:8,f:7,z:7},22:{e:5,m:8,f:8,z:7}};
 var D={};D[YEST]=y;return {tpl:tpl,useTpl:true,days:D,habits:[{t:'Стакан воды после пробуждения',on:{}},{t:'Зарядка 10 минут',on:{}}],start:shift(TODAY,-9)}}
var S;try{S=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!S||!S.days)S=demo();
S.habits.forEach(function(hb,i){if(!Object.keys(hb.on).length){for(var j=-9;j<0;j++)if((j+i)%3)hb.on[shift(TODAY,j)]=1}});
function save(){localStorage.setItem(KEY,JSON.stringify(S))}
function day(k){return S.days[k]||(S.days[k]={h:{},own:{},auto:[],like:[],st:{}})}
var cur=TODAY;var $=function(s){return document.querySelector(s)};
function nowH(){return new Date().getHours()}
function cellIcon(D,h){if(Object.prototype.hasOwnProperty.call(D.h,h))return D.h[h]?{id:D.h[h],tpl:false}:null;if(S.useTpl&&S.tpl[h]&&(cur<TODAY||(cur===TODAY&&h<=nowH())))return {id:S.tpl[h],tpl:true};return null}
function P(r,deg){var a=(deg-90)*Math.PI/180;return [170+r*Math.cos(a),170+r*Math.sin(a)]}
function arc(r,h0,h1,gap){var a=h0*15+(gap||0),b=h1*15-(gap||0),s=P(r,a),e=P(r,b);return 'M'+s[0].toFixed(1)+' '+s[1].toFixed(1)+' A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+e[0].toFixed(1)+' '+e[1].toFixed(1)}
function wedge(r0,r1,h){var a=h*15,b=a+15,p1=P(r1,a),p2=P(r1,b),p3=P(r0,b),p4=P(r0,a);return 'M'+p1+' A'+r1+' '+r1+' 0 0 1 '+p2+' L'+p3+' A'+r0+' '+r0+' 0 0 0 '+p4+'Z'}
function ring(){var D=day(cur),o='<svg class="ring" viewBox="-14 -14 368 368">';
 o+='<defs><radialGradient id="gl"><stop offset="0" stop-color="#3a2a14"/><stop offset="1" stop-color="#17110b"/></radialGradient></defs>';
 [[0,6,'#0c0906'],[6,12,'#2a2012'],[12,18,'#33270f'],[18,22,'#241a10'],[22,24,'#0c0906']].forEach(function(z){o+='<path d="'+arc(110,z[0],z[1])+'" fill="none" stroke="'+z[2]+'" stroke-width="82" opacity=".9"/>'});
 for(var h=0;h<24;h++){o+='<path d="'+arc(132,h,h+1,.8)+'" fill="none" stroke="#3a2d1c" stroke-width="26"/>'}
 TRACKS.forEach(function(t,i){o+='<circle cx="170" cy="170" r="'+(106-i*10)+'" fill="none" stroke="#2c2216" stroke-width="7"/>'});
 for(h=0;h<24;h++){var c=cellIcon(D,h);if(c){var ic=icon(c.id);o+='<path d="'+arc(132,h,h+1,.8)+'" fill="none" stroke="'+COL[ic.k]+'" stroke-width="26" opacity="'+(c.tpl?.28:1)+'"/>';var q=P(132,h*15+7.5);o+='<text x="'+q[0]+'" y="'+(q[1]+4.5)+'" text-anchor="middle" font-size="12" fill="'+(c.tpl?'#d8c6a5':'#2a1a08')+'" opacity="'+(c.tpl?.6:1)+'">'+ic.g+'</text>'}}
 D.auto.forEach(function(a){var i=TRACKS.findIndex(function(t){return t.id===a.tr});if(i<0)return;o+='<path d="'+arc(106-i*10,a.h,a.h+1,1.2)+'" fill="none" stroke="'+TRACKS[i].c+'" stroke-width="7" stroke-linecap="round"/>'});
 D.like.forEach(function(h){o+='<path d="'+wedge(70,147,h)+'" fill="#F6C768" opacity=".30"/><path d="'+arc(151,h,h+1,.4)+'" fill="none" stroke="#FFD97A" stroke-width="4"/><path d="'+arc(70,h,h+1,.4)+'" fill="none" stroke="#FFD97A" stroke-width="2"/>'});
 Object.keys(D.st).forEach(function(h){var s=D.st[h],v=(s.e+s.m+s.f+s.z)/4,q=P(159,h*15+7.5);o+='<circle cx="'+q[0]+'" cy="'+q[1]+'" r="'+(2.5+v/2.2)+'" fill="'+(v>=7?'#9FD3A9':v>=4.5?'#F6C768':'#E39AA8')+'" stroke="#120d08" stroke-width="1.5"/>'});
 for(h=0;h<24;h+=3){var t=P(176,h*15);o+='<text x="'+t[0]+'" y="'+(t[1]+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="#c9b48f">'+h+'</text>'}
 if(cur===TODAY){var n=new Date(),deg=(n.getHours()*60+n.getMinutes())/4,a1=P(66,deg),a2=P(150,deg);o+='<line x1="'+a1[0]+'" y1="'+a1[1]+'" x2="'+a2[0]+'" y2="'+a2[1]+'" stroke="#fff1cc" stroke-width="2" stroke-linecap="round"/>'}
 for(h=0;h<24;h++)o+='<path class="hour" data-h="'+h+'" d="'+wedge(68,150,h)+'" fill="transparent"/>';
 var cnt={want:0,need:0,self:0};for(h=0;h<24;h++){var cc=cellIcon(D,h);if(cc&&!cc.tpl)cnt[icon(cc.id).k]++}
 o+='<g class="hour" data-center="1"><circle cx="170" cy="170" r="62" fill="url(#gl)" stroke="#6f5734"/><text x="170" y="158" text-anchor="middle" font-size="11" fill="#bda985" letter-spacing="1">ХОЧУ '+cnt.want+' · НАДО '+cnt.need+'</text><text x="170" y="180" text-anchor="middle" font-size="17" fill="#edcf91" font-family="Georgia">Как я</text><text x="170" y="198" text-anchor="middle" font-size="17" fill="#edcf91" font-family="Georgia">сейчас?</text></g>';
 return o+'</svg>'}
function legend(){return '<div class="legend"><span><i style="background:'+COL.want+'"></i>ХОЧУ</span><span><i style="background:'+COL.need+'"></i>НАДО</span><span><i style="background:'+COL.self+'"></i>Для себя</span><span><i style="background:#F6C768;box-shadow:0 0 0 2px #FFD97A"></i>То, что нравится</span>'+TRACKS.map(function(t){return '<span><i style="background:'+t.c+'"></i>'+t.t+'</span>'}).join('')+'</div>'}
function dayLabel(k){var a=k.split('-').map(Number);return new Date(a[0],a[1]-1,a[2]).toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'})}
function spheres(){var D=day(cur),n={},tot=0;for(var h=0;h<24;h++){var c=cellIcon(D,h);if(c&&!c.tpl){var sp=icon(c.id).sp;if(sp){n[sp]=(n[sp]||0)+1;tot++}}}var mx=Math.max.apply(null,SPH.map(function(x){return n[x[0]]||0}).concat([1]));
 return '<div class="card"><h2>Время по сферам колеса</h2><p class="mute">Каждая иконка относится к сфере колеса баланса. За 28 дней станет видно, куда уходит время, и это можно будет сравнить с оценками колеса.</p>'+SPH.map(function(x){var v=n[x[0]]||0;return '<div style="margin:7px 0"><div class="sl-top" style="font-size:12.5px">'+x[1]+'<em>'+v+' ч</em></div><div style="height:8px;border-radius:8px;background:#2c2216"><i style="display:block;height:8px;border-radius:8px;width:'+(v/mx*100)+'%;background:linear-gradient(90deg,#d98a2b,#f6c768)"></i></div></div>'}).join('')+'<p class="mute" style="margin-top:8px">Сон, еда и движение идут в здоровье. Дела по дому и дорога не относятся ни к одной сфере.</p></div>'}
function habits(){var o='<div class="card"><h2>Привычки</h2><p class="mute">Один кубик на день: привычка сделана, кубик закрашен. Отметка сама ляжет на круг в этот час.</p>';
 S.habits.forEach(function(hb,i){var n=0,cubes='';for(var d=0;d<28;d++){var k=shift(S.start,d),on=!!hb.on[k];if(on)n++;cubes+='<button class="cube'+(on?' on':'')+(k===TODAY?' today':'')+(k>TODAY?' fut':'')+'" data-hb="'+i+'" data-k="'+k+'">'+(d+1)+'</button>'}
  o+='<div class="habit"><div class="habit-top"><b>'+esc(hb.t)+'</b><span>'+n+' из 28</span></div><div class="cubes">'+cubes+'</div></div>'});return o+'</div>'}
function graph(){var D=day(cur),hs=Object.keys(D.st).map(Number).sort(function(a,b){return a-b}),W=340,H=150,sl=[],wk=0,fill=0;for(var x=0;x<24;x++){var c=cellIcon(D,x);if(c&&!c.tpl){fill++;if(c.id==='sleep')sl.push(x);if(c.id==='work')wk++}}
 var o='<div class="card"><h2>Состояние за день</h2><div class="row2" style="grid-template-columns:repeat(3,1fr);margin:6px 0 10px">'+[['Сон',sl.length],['Работа',wk],['Бодрствование',fill?fill-sl.length:0]].map(function(x){return '<div style="text-align:center;padding:9px 4px;border:1px solid #5d4a2d;border-radius:12px;background:#1b150d"><b style="display:block;color:#f6c768;font:700 20px Manrope">'+x[1]+' ч</b><small style="color:#bda985;font-size:11px">'+x[0]+'</small></div>'}).join('')+'</div>';
 if(!hs.length)return o+'<p class="mute">Тапни в центр круга и отметь, как ты сейчас. Здесь появится график.</p></div>';
 o+='<svg viewBox="0 0 '+W+' '+(H+22)+'" style="width:100%;display:block">';sl.forEach(function(x){o+='<rect x="'+(x/24*W)+'" y="0" width="'+(W/24+.5)+'" height="'+H+'" fill="#3b3550" opacity=".45"/>'});for(var y=1;y<=10;y+=3){var yy=H-(y-1)/9*(H-12)-6;o+='<line x1="0" x2="'+W+'" y1="'+yy+'" y2="'+yy+'" stroke="#3a2d1c"/>'}
 for(var h=0;h<=24;h+=6)o+='<text x="'+(h/24*W)+'" y="'+(H+16)+'" font-size="10" fill="#9f8c6b" text-anchor="'+(h===0?'start':h===24?'end':'middle')+'">'+h+':00</text>';
 STATES.forEach(function(s){var pts=hs.map(function(h){return [((h+.5)/24*W).toFixed(1),(H-(D.st[h][s[0]]-1)/9*(H-12)-6).toFixed(1)]});o+='<polyline points="'+pts.map(function(p){return p.join(',')}).join(' ')+'" fill="none" stroke="'+SCOL[s[0]]+'" stroke-width="2.5" stroke-linejoin="round"/>'+pts.map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.5" fill="'+SCOL[s[0]]+'"/>'}).join('')});
 return o+'</svg><div class="legend">'+STATES.map(function(s){return '<span><i style="background:'+SCOL[s[0]]+'"></i>'+s[1]+'</span>'}).join('')+'<span><i style="background:#3b3550"></i>Сон</span></div></div>'}
function render(){var D=day(cur),likeToday=D.like.length>0;
 var o='<h1>Мой день</h1><p class="sub">Прототип круга. Данные примерные, можно смело нажимать</p><div class="card"><div class="daynav"><button data-nav="-1">‹</button><div>'+dayLabel(cur)+'<small>'+(cur===TODAY?'СЕГОДНЯ':cur===YEST?'ВЧЕРА · ПРИМЕР ЗАПОЛНЕННОГО ДНЯ':'')+'</small></div><button data-nav="1"'+(cur>=TODAY?' disabled style="opacity:.3"':'')+'>›</button></div>'+ring()+legend()+'</div>';
 o+='<div class="card"><h2>Что я делаю сейчас</h2><p class="mute">Тап по иконке подсветит текущий час. Чтобы отметить другое время, тапни на час на круге.</p><div class="icons"><button class="ic like'+(likeToday?' done':'')+'" data-like="1"><b>♥</b>'+(likeToday?'Для себя сегодня сделано':'Делаю то, что нравится')+'</button>'+ICONS.map(function(ic){return '<button class="ic '+ic.k+'" data-ic="'+ic.id+'"><b>'+ic.g+'</b>'+ic.t+'</button>'}).join('')+'</div></div>';
 o+=spheres()+graph()+habits();
 o+='<div class="card"><h2>Само отметится на круге</h2><p class="mute">В игре это будет происходить без нажатий: человек просто пользуется трекером и заданиями. Здесь кнопки, чтобы посмотреть, как это выглядит.</p><div class="row2"><button class="ghost" data-auto="grat">Благодарность</button><button class="ghost" data-auto="pract">Практика</button><button class="ghost" data-auto="goal">Шаг к цели</button><button class="ghost" data-auto="habit">Привычка</button></div></div>';
 o+='<div class="card"><h2>Мой обычный день</h2><p class="mute">Привычный распорядок задается один раз. Каждый день круг бледно заполнен им, человеку остается только поправить то, что было иначе.</p><button class="capsule" data-tpl="today">Сегодня все как обычно</button><button class="ghost" data-tpl="make">Сделать этот день шаблоном</button><button class="ghost" data-tpl="toggle">'+(S.useTpl?'Не показывать шаблон':'Показывать шаблон')+'</button><button class="ghost danger" data-reset="1">Вернуть пример как было</button></div>';
 $('#app').innerHTML=o}
function toast(t){var n=$('#toast');n.textContent=t;n.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(function(){n.classList.remove('show')},2300)}
function sheet(html){var bg=document.createElement('div');bg.className='sheet-bg';bg.innerHTML='<div class="sheet">'+html+'</div>';bg.addEventListener('click',function(e){if(e.target===bg)bg.remove()});document.body.appendChild(bg);return bg}
function hh(h){return String(h).padStart(2,'0')+':00'}
function hourSheet(h){var D=day(cur),c=cellIcon(D,h),ic=c&&icon(c.id),auto=D.auto.filter(function(a){return a.h===h}),liked=D.like.indexOf(h)>=0;
 var o='<h3>'+hh(h)+' – '+hh(h+1)+'</h3><p class="mute">'+(c?(c.tpl?'По обычному распорядку здесь «'+ic.t+'». Было так?':'Отмечено: '+ic.g+' '+esc(D.own[h]||ic.t)):'Пока пусто. Что было в этот час?')+(auto.length?'<br>Само отметилось: '+auto.map(function(a){return TRACKS.find(function(t){return t.id===a.tr}).t}).join(', '):'')+'</p>';
 if(c&&c.tpl)o+='<button class="capsule" data-yes="1">Да, было так</button>';
 o+='<div class="icons" style="margin-top:12px">'+ICONS.map(function(x){return '<button class="ic '+x.k+'" data-set="'+x.id+'"'+(c&&!c.tpl&&c.id===x.id?' style="box-shadow:0 0 0 2px #f6c768"':'')+'><b>'+x.g+'</b>'+x.t+'</button>'}).join('')+'</div>';
 o+='<button class="ghost" data-likeh="1">'+(liked?'♥ Убрать «то, что нравится»':'♥ Это было то, что мне нравится')+'</button><button class="ghost" data-st="1">Мое состояние в этот час</button>'+(c&&!c.tpl?'<button class="ghost danger" data-clear="1">Очистить час</button>':'');
 var bg=sheet(o);
 bg.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
  if(b.dataset.yes){D.h[h]=c.id}
  else if(b.dataset.set){if(b.dataset.set==='own'){var w=prompt('Свое слово (необязательно)','');D.own[h]=w||'Свое'}else delete D.own[h];D.h[h]=b.dataset.set}
  else if(b.dataset.likeh){var i=D.like.indexOf(h);if(i>=0)D.like.splice(i,1);else D.like.push(h)}
  else if(b.dataset.clear){delete D.h[h];delete D.own[h];if(S.tpl[h])D.h[h]=null}
  else if(b.dataset.st){bg.remove();stateSheet(h);return}
  else return;
  save();bg.remove();render()})}
function stateSheet(h){var D=day(cur),s=D.st[h]||{e:5,m:5,f:5,z:5};
 var o='<h3>Как я в '+hh(h)+'</h3><p class="mute">Сдвинь бегунки. Можно отмечать когда захочется, хоть раз в день.</p>'+STATES.map(function(x){return '<div class="sl"><div class="sl-top">'+x[1]+'<em id="v'+x[0]+'">'+s[x[0]]+'</em></div><input type="range" min="1" max="10" value="'+s[x[0]]+'" data-k="'+x[0]+'"><div class="sl-words"><span>'+x[2]+'</span><span>'+x[3]+'</span></div></div>'}).join('')+'<button class="capsule" data-ok="1">Сохранить</button>';
 var bg=sheet(o);bg.addEventListener('input',function(e){var k=e.target.dataset.k;if(k){s[k]=+e.target.value;bg.querySelector('#v'+k).textContent=s[k]}});
 bg.addEventListener('click',function(e){if(e.target.dataset.ok){D.st[h]=s;save();bg.remove();render();toast('Отмечено на круге и в графике')}})}
document.addEventListener('click',function(e){if(e.target.closest('.sheet-bg'))return;var t=e.target.closest('[data-h],[data-center],[data-nav],[data-ic],[data-like],[data-hb],[data-auto],[data-tpl],[data-reset]');if(!t)return;var D=day(cur);
 if(t.dataset.center){stateSheet(cur===TODAY?nowH():12);return}
 if(t.dataset.h!=null){hourSheet(+t.dataset.h);return}
 if(t.dataset.nav){var n=shift(cur,+t.dataset.nav);if(n<=TODAY){cur=n;render()}return}
 if(t.dataset.ic||t.dataset.like||t.dataset.auto){if(cur!==TODAY){cur=TODAY;D=day(cur)}var h=nowH();
  if(t.dataset.ic){if(t.dataset.ic==='own'){D.own[h]=prompt('Свое слово (необязательно)','')||'Свое'}D.h[h]=t.dataset.ic;toast(hh(h)+' — '+icon(t.dataset.ic).t)}
  else if(t.dataset.like){if(D.like.indexOf(h)<0)D.like.push(h);toast('Час для себя закрашен золотом')}
  else{D.auto.push({tr:t.dataset.auto,h:h});toast('Отметилось в '+hh(h))}
  save();render();return}
 if(t.dataset.hb){var hb=S.habits[+t.dataset.hb],k=t.dataset.k;if(k>TODAY)return;if(hb.on[k])delete hb.on[k];else{hb.on[k]=1;if(k===TODAY)day(TODAY).auto.push({tr:'habit',h:nowH()})}save();render();return}
 if(t.dataset.tpl){if(t.dataset.tpl==='today'){var T=day(TODAY);for(var i=0;i<=nowH();i++)if(S.tpl[i]&&T.h[i]===undefined)T.h[i]=S.tpl[i];cur=TODAY;toast('Сегодняшние часы заполнены по обычному дню')}
  else if(t.dataset.tpl==='make'){var nt={};for(var x=0;x<24;x++){var cx=cellIcon(D,x);if(cx)nt[x]=cx.id}S.tpl=nt;nt=null;if(0)Object.keys(D.h).forEach(function(k){if(D.h[k])nt[k]=D.h[k]});S.tpl=nt;toast('Теперь это твой обычный день')}
  else{S.useTpl=!S.useTpl}save();render();return}
 if(t.dataset.reset){S=demo();S.habits.forEach(function(hb,i){for(var j=-9;j<0;j++)if((j+i)%3)hb.on[shift(TODAY,j)]=1});save();cur=TODAY;render()}});
render();setInterval(function(){if(!document.querySelector('.sheet-bg'))render()},60000);
})();
