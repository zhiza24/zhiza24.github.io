(function(){
'use strict';
var KEY='alch_benefit_lab_v1',app=document.getElementById('benefitApp');
var SPHERES=[
 ['Деньги и материальная устойчивость','Доход, достаток и финансовая самостоятельность'],
 ['Работа и реализация','Профессия, собственное дело и профессиональный рост'],
 ['Отношения','Близость, партнерство и личные границы'],
 ['Семья и родные','Обязанности, ожидания и распределение ролей'],
 ['Самоценность','Право выбирать себя, хотеть и проявляться'],
 ['Здоровье и тело','Забота о себе, режим и изменения'],
 ['Творчество и самовыражение','Свои идеи, проекты и публичность'],
 ['Свобода и образ жизни','Время, самостоятельность и привычный уклад'],
 ['Признание и влияние','Видимость, статус и отношение окружающих'],
 ['Обучение и перемены','Новые навыки, решения и следующий этап']
];
var ENTRY1={title:'На каком этапе чаще всего останавливается движение к желаемому?',options:[
 {text:'Еще до первого шага: трудно решиться и начать',next:'before'},
 {text:'После начала: движение прерывается или не приводит к завершению',next:'after'}
]};
var ENTRY2={
 before:{title:'Что точнее описывает то, что происходит?',options:[
  {text:'Я долго выбираю: трудно отказаться от других возможностей и принять решение',next:'choice'},
  {text:'Решение уже есть, но я откладываю конкретное действие',next:'action'}
 ]},
 after:{title:'В какой момент чаще всего возникает остановка?',options:[
  {text:'Когда растут нагрузка, объем работы или ответственность',next:'overload'},
  {text:'Когда нужно завершить дело, показать результат или перейти на новый уровень',next:'visibility'}
 ]}
};
var PATHS={
 choice:{name:'Трудность выбора',qs:[
  {q:'Если выбрать одно направление, что может оказаться труднее всего?',a:[['Закрыть другие возможности и потерять свободу маневра','freedom'],['Взять на себя ответственность за последствия выбора','responsibility']]},
  {q:'Что неприятнее представить после принятого решения?',a:[['Обнаружить, что выбрал не лучший вариант','failure'],['Понять, что теперь нельзя бесконечно откладывать и нужно действовать','avoidance']]},
  {q:'Если бы можно было сначала проверить направление небольшим обратимым шагом, стало бы легче начать?',a:[['Да, возможность проверить без окончательного выбора помогла бы','uncertainty'],['Нет, даже небольшой шаг я бы продолжал откладывать','avoidance']]},
  {q:'Что нынешняя неопределенность позволяет пока не делать?',a:[['Не отказываться от других вариантов','freedom'],['Не сталкиваться с оценкой результата своего выбора','failure']]}
 ]},
 action:{name:'Трудность первого действия',qs:[
  {q:'Что сильнее всего меняется, когда намерение становится конкретным действием?',a:[['Появляется риск ошибки и разочарования в себе','failure'],['Становится возможной оценка или критика со стороны других','exposure']]},
  {q:'Если бы никто не узнал о твоей попытке, начать было бы заметно легче?',a:[['Да, без чужой оценки действовать проще','exposure'],['Нет, даже без чужого внимания остается страх не справиться','failure']]},
  {q:'Что было бы тяжелее, если действие приведет к результату?',a:[['Придется поддерживать новый уровень и отвечать за него','responsibility'],['Придется выйти из привычного образа себя и изменить уклад','identity']]},
  {q:'Что откладывание помогает сохранить прямо сейчас?',a:[['Возможность не проверять свои силы на практике','hope'],['Привычное ощущение безопасности и контроля','security']]}
 ]},
 overload:{name:'Остановка при росте нагрузки',qs:[
  {q:'Когда задач и ожиданий становится больше, что ощущается тяжелее?',a:[['Потерять время, отдых и возможность распоряжаться собой','rest'],['Не оправдать ожидания людей, которые на меня рассчитывают','approval']]},
  {q:'Если бы можно было двигаться медленнее, не теряя цель, стало бы легче продолжать?',a:[['Да, более бережный темп помог бы','rest'],['Нет, меня все равно останавливает ощущение, что я должен справляться идеально','failure']]},
  {q:'Что может измениться в отношениях с окружающими, если ты перестанешь делать привычный объем?',a:[['Кто-то может начать меньше рассчитывать на меня или быть недовольным','role'],['Отношения останутся прежними, но мне придется самому выдерживать новый уровень ответственности','responsibility']]},
  {q:'Что текущий темп или остановка позволяют не допустить?',a:[['Перегрузки и потери личного времени','rest'],['Чужого недовольства и необходимости менять привычные роли','approval']]}
 ]},
 visibility:{name:'Остановка перед завершением или проявленностью',qs:[
  {q:'Когда результат становится заметным, что кажется более трудным?',a:[['Столкнуться с оценкой, критикой или сравнением','exposure'],['Получить новые ожидания и обязательства вместе с результатом','responsibility']]},
  {q:'Если бы результат можно было показать только тем, кому ты доверяешь, завершить было бы легче?',a:[['Да, дело прежде всего в публичной оценке','exposure'],['Нет, даже без публики меня останавливают последствия перемен','identity']]},
  {q:'Что может оказаться под угрозой, если все действительно получится?',a:[['Привычные отношения и мое место в них','role'],['Свобода распоряжаться временем и выбирать нагрузку','freedom']]},
  {q:'Что незавершенность позволяет пока сохранить?',a:[['Не сталкиваться с окончательной оценкой результата','exposure'],['Не входить в новый уровень требований и ответственности','responsibility']]}
 ]}
};
var FUNCTIONS={
 freedom:['Сохранить свободу выбора','Незавершенность может оставлять открытыми другие пути и не требовать окончательно связывать себя одним решением.'],
 responsibility:['Избежать новых обязательств','Пока результат не достигнут, не приходится принимать весь объем новых решений, ожиданий и ответственности.'],
 failure:['Не проверять себя на возможную неудачу','Откладывание может защищать от болезненного столкновения с ошибкой, разочарованием или сомнением в собственных силах.'],
 exposure:['Избежать чужой оценки','Пока действие или результат не видны другим, можно не сталкиваться с критикой, сравнением и вниманием.'],
 avoidance:['Отложить момент, когда придется действовать','Сохранение паузы помогает не переходить от размышлений к шагу, который уже нельзя бесконечно переносить.'],
 uncertainty:['Сохранить возможность сначала все проверить','Потребность в ясности и гарантиях может удерживать от шага, где часть условий заранее неизвестна.'],
 overload:['Сохранить силы и личное время','Остановка может ограничивать нагрузку и защищать от режима, в котором на себя и восстановление не остается места.'],
 rest:['Защитить отдых и автономию','Текущая ситуация может не давать нагрузке вырасти до уровня, при котором исчезают свободное время и возможность восстановиться.'],
 approval:['Сохранить принятие и избежать недовольства','Привычный сценарий может помогать не сталкиваться с чужим разочарованием и неодобрением.'],
 role:['Сохранить привычное место в отношениях','Перемены могут затронуть распределение ролей: кто помогает, решает, обеспечивает или от кого зависят другие.'],
 identity:['Не менять привычное представление о себе','Пока перемены не произошли, можно оставаться в знакомом образе себя и не перестраивать привычную жизнь.'],
 hope:['Сохранить надежду непроверенной','Пока попытка не сделана, желаемый результат остается возможным в воображении и не сталкивается с реальной проверкой.'],
 security:['Сохранить предсказуемость и контроль','Пауза может удерживать знакомые условия и снижать контакт с неопределенностью.']
};
var state={sphere:null,stage:'intro',entry1:null,path:null,pathIndex:0,answers:[],external:null,history:[]};
function load(){try{var x=JSON.parse(localStorage.getItem(KEY)||'null');if(x&&x.v===1){state=Object.assign(state,x);}}catch(e){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(Object.assign({v:1},state)));}catch(e){}}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function reset(){state={sphere:null,stage:'intro',entry1:null,path:null,pathIndex:0,answers:[],external:null,history:state.history||[]};save()}
function button(t,fn,cls){var b=document.createElement('button');b.type='button';b.className=cls||'bl-option';b.textContent=t;b.onclick=fn;return b}
function intro(){document.body.classList.remove('bl-question-mode');app.innerHTML='<p class="bl-eyebrow">ЛИЧНАЯ ЛАБОРАТОРИЯ · ИССЛЕДОВАНИЕ</p><h1>Что удерживает ситуацию?</h1><p class="bl-intro">Иногда проблема причиняет неудобство, но одновременно помогает что-то сохранить или чего-то не допустить. Мы не будем спрашивать об этом напрямую. Пройди цепочку жизненных выборов: по ответам мы проверим возможную защитную функцию ситуации.</p><section class="bl-panel"><p>Выбери сферу, в которой хочешь перемен, но движение почему-то останавливается.</p><div class="bl-note">Здесь нет правильных ответов. Не выбирай то, что звучит разумнее. Отмечай вариант, который точнее описывает твой опыт.</div><div class="bl-actions"><button class="bl-primary" id="startBenefit">Начать исследование</button></div></section>'+archive();document.getElementById('startBenefit').onclick=function(){state.stage='sphere';save();renderSphere()};wireArchive()}
function renderSphere(){document.body.classList.remove('bl-question-mode');app.innerHTML='<p class="bl-eyebrow">ВЫБЕРИ СФЕРУ</p><h1>Где хочется перемен?</h1><section class="bl-panel"><div class="bl-spheres">'+SPHERES.map(function(s,i){return '<button class="bl-sphere" data-s="'+i+'"><strong>'+esc(s[0])+'</strong><span>'+esc(s[1])+'</span></button>'}).join('')+'</div></section>';app.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){state.sphere=Number(b.dataset.s);state.stage='entry1';state.entry1=null;state.path=null;state.pathIndex=0;state.answers=[];state.external=null;save();renderEntry1()}})}
function question(title,options,meta,onPick){document.body.classList.add('bl-question-mode');app.innerHTML='';var s=document.createElement('section');s.className='bl-question-screen';var e=document.createElement('p');e.className='bl-eyebrow';e.textContent=meta||'ИССЛЕДОВАНИЕ ВТОРИЧНОЙ ВЫГОДЫ';s.append(e);var h=document.createElement('h1');h.className='bl-question';h.textContent=title;s.append(h);var opts=document.createElement('div');opts.className='bl-binary-options';options.forEach(function(o,i){opts.append(button(o.text,function(){onPick(o,i)},'bl-option'))});s.append(opts);app.append(s)}
function renderEntry1(){question(ENTRY1.title,ENTRY1.options,'ШАГ 1 · СИТУАЦИЯ',function(o){state.entry1=o.next;state.stage='entry2';save();renderEntry2()})}
function renderEntry2(){var item=ENTRY2[state.entry1];question(item.title,item.options,'ШАГ 2 · УТОЧНЕНИЕ',function(o){state.path=o.next;state.pathIndex=0;state.stage='path';save();renderPath()})}
function renderPath(){var path=PATHS[state.path],item=path.qs[state.pathIndex];if(!item){state.stage='reality';save();renderReality();return}var pct=Math.round((state.pathIndex/path.qs.length)*100);question(item.q, item.a.map(function(x){return {text:x[0],tag:x[1]}}),'ШАГ '+(state.pathIndex+3)+' · '+path.name.toUpperCase(),function(o){state.answers.push({question:item.q,answer:o.text,tag:o.tag});state.pathIndex++;save();renderPath()});var meter=document.createElement('div');meter.className='bl-progress';var fill=document.createElement('i');fill.style.width=pct+'%';meter.append(fill);app.querySelector('.bl-question-screen').insertBefore(meter,app.querySelector('.bl-question'))}
function renderReality(){question('Есть ли сейчас реальные внешние обстоятельства, которые объективно мешают этому изменению?',[
 {text:'Да. Есть ограничения, которые нельзя просто отменить моим решением',value:true},
 {text:'Нет. Возможности для движения в целом есть, но я все равно останавливаюсь',value:false}
 ],'ПОСЛЕДНЯЯ ПРОВЕРКА',function(o){state.external=o.value;state.stage='result';save();renderResult()})}
function counts(){var c={};state.answers.forEach(function(a){c[a.tag]=(c[a.tag]||0)+1});return Object.keys(c).map(function(k){return [k,c[k]]}).sort(function(a,b){return b[1]-a[1]})}
function renderResult(){document.body.classList.remove('bl-question-mode');var top=counts(),best=top.slice(0,2);var sphere=SPHERES[state.sphere]||['Выбранная сфера'];var path=PATHS[state.path];var out='<p class="bl-eyebrow">ТВОЯ КАРТА НАБЛЮДЕНИЙ</p><h1>Что может удерживать</h1><p class="bl-intro">'+esc(sphere[0])+' · '+esc(path.name)+'</p><section class="bl-panel"><div class="bl-result-row"><strong>Что ты сейчас пытаешься изменить</strong><p>Ты хочешь сдвига в сфере «'+esc(sphere[0])+'», но движение чаще всего останавливается: '+(state.entry1==='before'?'до первого шага.':'после начала.')+'</p></div><h2>Возможная защитная функция</h2>';
best.forEach(function(x){var f=FUNCTIONS[x[0]];if(f)out+='<div class="bl-result-row"><strong>'+esc(f[0])+'</strong><p>'+esc(f[1])+'</p><p class="bl-meter-label">Проявилось в ответах: '+x[1]+' раз</p></div>'});
out+='<h2>Какие ответы привели к этой гипотезе</h2>';
best.forEach(function(x){var f=FUNCTIONS[x[0]];var found=state.answers.filter(function(a){return a.tag===x[0]});if(found.length){out+='<div class="bl-evidence"><strong>'+esc(f?f[0]:x[0])+'</strong>'+found.map(function(a){return '<p>«'+esc(a.answer)+'»</p>'}).join('')+'</div>'}});
out+='<h2>Проверка реальности</h2><div class="bl-result-row"><p>'+(state.external?'Ты отметил реальные внешние ограничения. Поэтому нельзя сводить ситуацию только к внутренней защите: здесь могут одновременно действовать обстоятельства и внутренние опасения.':'Ты не отметил непреодолимых внешних ограничений. Это делает гипотезу о защитной функции более уместной для дальнейшей проверки, но не доказывает ее.')+'</p></div><div class="bl-caution">Это не диагноз и не доказательство того, что ты сознательно выбираешь проблему. Ответы показывают возможную функцию привычного сценария: что он помогает сохранить или не переживать. Проверь, узнаешь ли ты себя в этой гипотезе. Если нет — не принимай ее за истину.</div><div class="bl-actions"><button class="bl-primary" id="saveBenefit">Сохранить исследование</button></div></section>';
app.innerHTML=out;document.getElementById('saveBenefit').onclick=function(){state.history.push({date:new Date().toISOString(),sphere:sphere[0],path:path.name,answers:state.answers.slice(),external:state.external,findings:best.map(function(x){return x[0]})});reset();intro();window.scrollTo(0,0)}}
function archive(){var h=(state.history||[]).slice(-5).reverse();if(!h.length)return '';return '<section class="bl-archive"><h2>Завершенные исследования</h2>'+h.map(function(x,i){return '<div class="bl-archive-item"><div><strong>'+esc(x.sphere)+'</strong><small>'+new Date(x.date).toLocaleDateString('ru-RU')+' · '+esc(x.path)+'</small></div><button data-history="'+i+'">Ответы</button></div>'}).join('')+'</section>'}
function wireArchive(){var h=(state.history||[]).slice(-5).reverse();app.querySelectorAll('[data-history]').forEach(function(b){b.onclick=function(){var x=h[Number(b.dataset.history)];var out='<button class="bl-secondary" id="histBack">← К исследованиям</button><p class="bl-eyebrow">СОХРАНЕННОЕ ИССЛЕДОВАНИЕ</p><h1>'+esc(x.sphere)+'</h1><section class="bl-panel"><h2>'+esc(x.path)+'</h2>'+x.answers.map(function(a){return '<div class="bl-evidence"><strong>'+esc(a.question)+'</strong><p>«'+esc(a.answer)+'»</p></div>'}).join('')+'</section>';app.innerHTML=out;document.getElementById('histBack').onclick=intro}})}
load();if(state.stage==='sphere')renderSphere();else if(state.stage==='entry1')renderEntry1();else if(state.stage==='entry2')renderEntry2();else if(state.stage==='path')renderPath();else if(state.stage==='reality')renderReality();else if(state.stage==='result')renderResult();else intro();
})();