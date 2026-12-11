(function(){
'use strict';
const MAIN_ROUTE=/values-main\.html$/.test(location.pathname),VQ=new URLSearchParams(location.search),V_REVIEW=MAIN_ROUTE&&VQ.get('review')==='1',V_RETAKE=MAIN_ROUTE&&VQ.get('retake')==='1';
const GAME_ROUTE=MAIN_ROUTE&&!V_REVIEW&&!V_RETAKE&&window.GRoute&&GRoute.currentUrl()==='values-main.html'&&GRoute.status('values-main.html')==='current';
const KEY=MAIN_ROUTE?'alch_commercial_values_main_route_v1':'alch_values_lab_v1';
const app=document.getElementById('valuesApp');
if(GAME_ROUTE)document.body.classList.add('game-route-lab');
const domains=[
{n:'Деньги и материальная устойчивость',q:'Какой формат работы и дохода тебе ближе?',a:'Активно увеличивать доход, брать на себя больше задач и ответственности. Я понимаю, что ради высокой финансовой отдачи другие сферы жизни могут отходить на второй план',b:'Самому выбирать проекты, график и нагрузку, сохранять свободу и личные границы. Я готов к колебаниям дохода ради самостоятельности',c:'Выбрать понятные условия работы, умеренный доход и предсказуемый график',va:'Высокая финансовая активность и достижения',vb:'Свобода и самостоятельность',vc:'Устойчивость и предсказуемый доход'},
{n:'Работа и профессиональная реализация',q:'Какой формат профессиональной жизни тебе ближе?',a:'Стать надежным специалистом, на которого можно положиться',b:'Создать собственное дело или проект и самостоятельно определять, что и как делать',c:"Выбрать должность с понятными задачами, фиксированным графиком и знакомыми условиями",vc:"Предсказуемые условия и сохранение привычного уклада",va:'Надежность и мастерство',vb:'Самостоятельность и созидание'},
{n:'Любовь и партнерство',q:'Что для тебя важнее в близких отношениях?',a:'Надежность, верность и ощущение, что вы команда',b:'Свобода быть собой, говорить честно и сохранять личное пространство',c:"Сохранить привычный формат отношений и сложившееся распределение повседневных ролей",vc:"Привычный формат и устойчивость отношений",va:'Верность и опора',vb:'Подлинность и свобода'},
{n:'Семья и родительство',q:'Что ты считаешь более важным в семейной жизни?',a:'Быть рядом, поддерживать и сохранять чувство общности',b:'Уважать самостоятельность каждого и не подменять заботу контролем',c:"Поддерживать сложившийся семейный порядок и привычное распределение обязанностей",vc:"Сохранение семейного порядка",va:'Принадлежность и забота',vb:'Самостоятельность и уважение'},
{n:'Дружба и окружение',q:'Что делает дружбу по-настоящему ценной для тебя?',a:'Постоянство: знать, что человек не исчезнет в трудный момент',b:'Искренность: возможность говорить прямо и оставаться собой',c:"Оставить круг общения таким, каким он сложился, без поиска новых знакомств",vc:"Привычный круг и постоянство",va:'Надежность',vb:'Честность и подлинность'},
{n:'Здоровье и тело',q:'Какой подход к заботе о теле ближе твоим представлениям?',a:'Сохранять стабильность, беречь силы и поддерживать привычный ритм',b:'Исследовать возможности тела, развивать его и пробовать новое',c:"Придерживаться знакомого режима заботы о здоровье без резких изменений",vc:"Привычный ритм без резких перемен",va:'Сохранение и устойчивость',vb:'Развитие и исследование'},
{n:'Свобода и личная жизнь',q:'Если обстоятельства позволяют выбрать, что для тебя важнее?',a:'Самому распоряжаться временем и принимать решения',b:'Чувствовать, что рядом есть люди и общие обязательства',c:"Оставить распорядок и условия жизни такими, к которым уже привык",vc:"Сохранение привычного уклада",va:'Автономия',vb:'Связь и взаимность'},
{n:'Обучение и развитие',q:'Что сильнее притягивает тебя в обучении?',a:'Глубоко освоить то, что уже важно, и стать в этом компетентнее',b:'Открывать новые области и расширять представление о мире',c:"Опирайся на уже освоенные знания, не меняя привычного направления",vc:"Опора на освоенное и знакомое",va:'Мастерство',vb:'Любознательность и открытие'},
{n:'Творчество и самовыражение',q:'Что было бы для тебя более ценным результатом творчества?',a:'Создать вещь, которая точно выражает мой внутренний замысел',b:'Создать то, что откликнется другим и будет им полезно',c:"Оставить творчество личным занятием без планов на публикацию или результат",vc:"Личное пространство без обязательств",va:'Самовыражение',vb:'Вклад и связь с людьми'},
{n:'Отдых, удовольствие и впечатления',q:'Какой отдых ты скорее назовешь по-настоящему удачным?',a:'Тихое восстановление, комфорт и отсутствие требований',b:'Новые впечатления, движение и ощущение полноты жизни',c:"Проводить свободное время привычным способом, выбирая знакомые занятия",vc:"Знакомый отдых и предсказуемость",va:'Покой и восстановление',vb:'Радость и новизна'},
{n:'Признание, статус и влияние',q:'Что для тебя важнее, когда ты достигаешь заметного результата?',a:'Знать самому, что сделал качественно и в соответствии со своими принципами',b:'Получить признание и увидеть, что результат заметили другие',c:"Сосредоточиться на своей работе, не стремясь расширять публичность или влияние",vc:"Спокойная работа без публичности",va:'Внутренние стандарты',vb:'Признание и влияние'},
{n:'Смысл, вклад и общество',q:'Что придает твоей жизни более глубокий смысл?',a:'Создать что-то, что останется после меня',b:'Помогать конкретным людям и видеть изменения в их жизни',c:"Сосредоточиться на повседневных делах и близком круге, не ставя дальних задач",vc:"Повседневные обязанности и близкий круг",va:'Наследие и созидание',vb:'Забота и непосредственный вклад'}
];

const SPHERES=domains.map((d,i)=>({id:i,name:d.n}));
const COLLAPSES=[
 {id:'start',name:'Трудно начать',rule:['Если я начну, придется отказаться от привычного уклада','Пока нет полной уверенности, начинать опасно','Сначала нужно подготовиться идеально, и только потом действовать']},
 {id:'visibility',name:'Трудно проявиться и заявить о себе',rule:['Если меня заметят, меня начнут оценивать и критиковать','Не стоит показывать свои желания и амбиции, чтобы не вызывать напряжение','Чтобы меня приняли, лучше не выделяться']},
 {id:'uncertainty',name:'Трудно выдерживать неопределенность и риск',rule:['Если я не смогу заранее гарантировать результат, лучше не пробовать','Потерять привычную опору ради возможности слишком опасно','Ошибка будет означать, что я не справился и не имею права продолжать']},
 {id:'responsibility',name:'Трудно брать на себя новый уровень ответственности',rule:['Если у меня получится, от меня начнут требовать еще больше','Лучше не становиться тем, от кого многое зависит','Большой результат означает, что я больше не смогу распоряжаться собой']},
 {id:'sustain',name:'Трудно удерживать результат и продолжать',rule:['Чтобы сохранить результат, придется постоянно работать на пределе','Если я начну меняться, близким придется подстраиваться под меня','Когда становится трудно, это знак, что выбранный путь мне не подходит']},
 {id:'permission',name:'Трудно разрешить себе хотеть большего',rule:['Мне не стоит хотеть больше, чем есть сейчас','Сначала нужно заслужить право на хороший результат','Если я выберу себя и свои желания, это будет эгоистично']}
];
const STRATEGIES={
 start:['Откладываю первый шаг, собираю информацию и жду подходящего момента','Начинаю, но выбираю настолько маленький шаг, что он почти не приближает к результату','Переключаюсь на срочные дела и обязательства, оставляя цель на потом'],
 visibility:['Не рассказываю о своих планах и не показываю результат','Занижаю цену, запрос или масштаб того, что предлагаю','Жду, пока меня заметят и предложат возможность сами'],
 uncertainty:['Выбираю только варианты с гарантированным результатом','Долго сравниваю варианты и не принимаю решение','Пробую, но быстро отступаю при первых признаках риска'],
 responsibility:['Не беру на себя решение, которое выведет меня на новый уровень','Оставляю себе слишком много задач и не делегирую','Соглашаюсь на результат, но затем уменьшаю темп и обязательства'],
 sustain:['Рывком делаю много, затем истощаюсь и прекращаю','Постоянно меняю план и начинаю заново','Возвращаюсь к привычным делам, как только появляется напряжение'],
 permission:['Объясняю себе, почему сейчас не время','Ставлю желания других выше своей цели','Обесцениваю желаемый результат и убеждаю себя, что он мне не так уж нужен']
};
const PROTECTS={
 start:['Сохраняю привычный порядок и предсказуемость','Не сталкиваюсь с возможностью ошибки или отказа','Остаюсь в роли, к которой привыкли окружающие'],
 visibility:['Избегаю критики, зависти или чужих ожиданий','Сохраняю привычное место в отношениях и окружении','Не рискую столкнуться с отказом или сравнением'],
 uncertainty:['Сохраняю материальную или эмоциональную опору','Не беру на себя последствия непредсказуемого решения','Не приходится проверять себя в ситуации, где могу ошибиться'],
 responsibility:['Сохраняю свободу распоряжаться временем и силами','Не становлюсь ответственным за ожидания других','Не приходится менять привычный образ себя'],
 sustain:['Не нужно постоянно поддерживать высокую нагрузку','Можно сохранить прежние отношения и договоренности','Не приходится встречаться с тем, что старый способ уже не работает'],
 permission:['Не сталкиваюсь с чувством вины перед близкими','Не нужно пересматривать привычные представления о себе','Не рискую разочароваться, если желаемое не получится']
};
const LABELS=['деньги и материальная устойчивость','работа и профессиональная реализация','любовь и партнерство','семья и родительство','дружба и окружение','здоровье и тело','свобода и личная жизнь','обучение и развитие','творчество и самовыражение','отдых и удовольствие','признание и влияние','смысл и вклад'];
let state=load();
function load(){try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&saved.version===5)return saved;return {version:5,step:'sphere',goalSphere:0,goal:'',answers:[],otherSphere:null,collapse:null,belief:null,strategy:null,protection:null,history:saved&&Array.isArray(saved.history)?saved.history:[]};}catch(e){return {version:5,step:'sphere',goalSphere:0,goal:'',answers:[],otherSphere:null,collapse:null,belief:null,strategy:null,protection:null,history:[]};}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){}}
function node(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function btn(txt,fn,cls){const b=node('button',cls||'vl-primary',txt);b.type='button';b.addEventListener('click',fn);return b;}
function panel(){const p=node('section','vl-panel');app.append(p);return p;}
function reset(){state={version:5,step:'sphere',goalSphere:0,goal:'',answers:[],otherSphere:null,collapse:null,belief:null,strategy:null,protection:null,history:state.history||[]};save();}
function renderIntro(){
 if(GAME_ROUTE){document.body.classList.add('game-route-lab');app.innerHTML='<section class="game-scroll"><span class="game-scroll-mark">ПУТЬ АЛХИМИКА · ТОЧКА А</span><h1>Свиток ценностей</h1><p>У каждого желания есть своя опора. Выбери сферу, в которой хочешь получить конкретный результат. Затем посмотрим, что для тебя действительно важно.</p><button type="button" class="vl-primary game-open" id="openValuesScroll">Открыть свиток</button></section>';document.getElementById('openValuesScroll').onclick=function(){state.step='sphere';save();renderSphere()};return;}
 document.body.classList.remove('game-route-lab');document.body.classList.remove('vl-question-mode');app.innerHTML='';
 app.append(node('h1','','Почему я хочу одного, а выбираю другое?'));
 app.append(node('p','vl-intro','Исследование не ограничивается одной сферой. Мы ищем, как желаемый результат может сталкиваться с тем, что для тебя важно в других частях жизни.'));
 const p=panel();
 const points=[
 ['1. Желание не существует отдельно от жизни.','Можно хотеть роста дохода, но внутренний конфликт может быть связан с отношениями, свободой, безопасностью, здоровьем или привычным образом жизни. Поэтому мы посмотрим на все 12 сфер.'],
 ['2. Ценность — не то же самое, что внутреннее правило.','Ценность показывает, что важно. Установка задает правило о том, что якобы придется сделать, потерять или пережить ради желаемого. Например: «Чтобы зарабатывать больше, придется меньше быть с семьей». Это предположение, а не установленный факт.'],
 ['3. Поведение может защищать важное.','Откладывание, отказ от риска или отказ проявляться могут сохранять привычную опору. Но одна и та же стратегия бывает связана с разными причинами. Мы будем проверять версии, а не назначать тебе скрытый мотив.']
 ];
 points.forEach(([h,t])=>{const d=node('div','vl-principle');d.append(node('strong','',h),node('p','',t));p.append(d);});
 p.append(node('p','','В конце ты увидишь возможную цепочку: желаемый результат → ценности в разных сферах → внутреннее правило → стратегия → точка остановки. Это карта для самопроверки, а не диагноз.'));
 p.append(node('div','vl-caution','Отвечай про свою нынешнюю жизнь, а не про идеальный образ себя. Ни одна ценность не считается лучше другой. Если предложенная версия тебе не подходит, ее можно не принимать.'));
 p.append(btn(state.goal?'Продолжить исследование':'Начать исследование',()=>{if(!state.goal){state.step='sphere';save();renderSphere();}else renderNext();}));
 if(state.goal||state.answers.length)p.append(btn('Начать заново',()=>{if(confirm('Сбросить текущий проход? Завершенные исследования останутся в истории.')){reset();renderSphere();}},'vl-secondary'));
 if(state.history.length){const ar=node('div','vl-archive');ar.append(node('h2','','Предыдущие исследования'));state.history.slice().reverse().forEach(x=>ar.append(node('p','vl-muted',new Date(x.date).toLocaleDateString('ru-RU')+' · '+x.goal)));p.append(ar);}
}
function renderSphere(){
 document.body.classList.remove('vl-question-mode');app.innerHTML='';
 if(GAME_ROUTE){
  const stage=node('section','vl-game-stage');
  stage.append(node('div','vl-game-kicker','ПЕРВЫЙ ВЫБОР · ТОЧКА ОПОРЫ'));
  stage.append(node('h1','vl-game-title','Выбери сферу'));
  stage.append(node('p','vl-game-intro','В какой части жизни ты хочешь получить конкретный результат?'));
  const grid=node('div','vl-game-grid');
  SPHERES.forEach((s,i)=>{const b=btn(s.name,()=>{state.goalSphere=s.id;state.step='goal';save();renderGoal();},'vl-game-card');b.prepend(node('span','vl-game-index',String(i+1).padStart(2,'0')));grid.append(b);});
  stage.append(grid);app.append(stage);return;
 }
 app.append(node('h1','','С чего начнем?'));app.append(node('p','vl-intro','Выбери сферу, в которой хочешь получить конкретный результат. Позже мы проверим, не находится ли препятствие в другой части жизни.'));
 const p=panel();SPHERES.forEach(s=>p.append(btn(s.name,()=>{state.goalSphere=s.id;state.step='goal';save();renderGoal();},'vl-option')));
}
const GOALS=[
 ['Увеличить регулярный доход','Создать финансовый запас и устойчивость','Получить больше финансовой самостоятельности'],
 ['Перейти на более интересную и подходящую работу','Вырасти в профессии и увеличить уровень ответственности','Запустить собственный проект или работать на себя'],
 ['Построить близкие партнерские отношения','Улучшить отношения в существующей паре','Перестать повторять неудовлетворяющий сценарий в отношениях'],
 ['Наладить более теплые отношения с семьей','Научиться сохранять личные границы с близкими','Создать желаемый формат семейной жизни'],
 ['Найти близкий по духу круг общения','Укрепить существующие дружеские отношения','Перестать поддерживать односторонние отношения'],
 ['Выстроить устойчивый режим заботы о теле','Улучшить физическое состояние и самочувствие','Вернуть в жизнь регулярное движение и активность'],
 ['Получить больше свободы в распоряжении временем','Стать самостоятельнее в решениях и образе жизни','Изменить условия жизни так, чтобы они больше мне подходили'],
 ['Освоить важный для меня навык','Завершить обучение или получить квалификацию','Освоить новое направление и перейти в другую сферу'],
 ['Начать или завершить собственную творческую работу','Регулярно заниматься творчеством и развивать мастерство','Показывать свои работы и получать на них отклик'],
 ['Наладить полноценный отдых и восстановление','Регулярно выделять время на удовольствие и впечатления','Организовать жизнь так, чтобы в ней было меньше постоянной перегрузки'],
 ['Стать заметнее в своей профессиональной или общественной сфере','Получить признание за свой вклад и результаты','Влиять на решения и вести за собой людей'],
 ['Заниматься делом, которое ощущается осмысленным','Приносить пользу людям через конкретную деятельность','Создать долгосрочный проект или вклад, который переживет отдельные задачи']
];
function renderGoal(){
 document.body.classList.remove('vl-question-mode');app.innerHTML='';
 const goals=GOALS[state.goalSphere]||GOALS[0];
 if(GAME_ROUTE){
  const stage=node('section','vl-game-stage');
  stage.append(node('div','vl-game-kicker','ВТОРОЙ ВЫБОР · ЖЕЛАЕМЫЙ РЕЗУЛЬТАТ'));
  stage.append(node('h1','vl-game-title','Какого результата ты хочешь?'));
  stage.append(node('p','vl-game-intro','Выбери один ориентир. Дальше посмотрим, какие жизненные приоритеты могут поддерживать его или вступать с ним в противоречие.'));
  const grid=node('div','vl-game-grid vl-game-goals');
  goals.forEach((g,i)=>{const b=btn(g,()=>{state.goal=g;state.goalBranch=i;state.step='domains';state.domainIndex=0;state.answers=[];save();renderDomain();},'vl-game-card');b.prepend(node('span','vl-game-index',String(i+1).padStart(2,'0')));grid.append(b);});
  stage.append(grid);app.append(stage);return;
 }
 app.append(node('h1','','Какого результата ты хочешь?'));
 app.append(node('p','vl-intro','Выбери конкретное направление. Мы подготовили варианты для каждой сферы, чтобы дальше исследование могло проверять именно эту цель, а не произвольную формулировку.'));
 const p=panel();goals.forEach((g,i)=>p.append(btn(g,()=>{state.goal=g;state.goalBranch=i;state.step='domains';state.domainIndex=0;state.answers=[];save();renderDomain();},'vl-option')));
 p.append(btn('Назад к выбору сферы',()=>renderSphere(),'vl-secondary'));
}
function renderQuestion(title,question,sub,choices,onPick,progress){
 document.body.classList.add('vl-question-mode');app.innerHTML='';
 const screen=node('section',GAME_ROUTE?'vl-game-stage vl-game-question':'vl-screen');
 screen.append(node('div',GAME_ROUTE?'vl-game-kicker':'vl-kicker',title.toUpperCase()));
 if(progress!==undefined){
  if(GAME_ROUTE){const wrap=node('div','vl-game-progress'),fill=node('i');fill.style.width=progress+'%';wrap.append(fill);screen.append(wrap);}
  else{const m=node('div','vl-meter'),f=node('i');f.style.width=progress+'%';m.append(f);screen.append(m);}
 }
 screen.append(node('h2',GAME_ROUTE?'vl-game-question-title':'vl-question',question));
 if(sub)screen.append(node('p',GAME_ROUTE?'vl-game-intro':'vl-context',sub));
 const opts=node('div',GAME_ROUTE?'vl-game-grid vl-game-answers':'vl-options');
 choices.forEach((c,i)=>{const b=btn(c,()=>onPick(i),GAME_ROUTE?'vl-game-card vl-game-answer':'vl-option');if(GAME_ROUTE)b.prepend(node('span','vl-game-index',String(i+1).padStart(2,'0')));opts.append(b);});
 screen.append(opts);app.append(screen);
}

const VALUE_NAMES={
 achievement:'достижение и результат',autonomy:'свобода и самостоятельность',
 connection:'близость и принадлежность',security:'предсказуемость и сохранение привычного уклада',
 mastery:'мастерство и компетентность',novelty:'новизна и исследование',
 authenticity:'подлинность и самовыражение',contribution:'польза и вклад',
 recovery:'покой и восстановление',recognition:'признание и влияние',
 integrity:'внутренние принципы',legacy:'долгосрочный смысл'
};
const CHOICE_TAGS=[
 ['achievement','autonomy','security'],['mastery','autonomy','security'],
 ['connection','autonomy','security'],['connection','autonomy','security'],
 ['connection','authenticity','security'],['security','novelty','security'],
 ['autonomy','connection','security'],['mastery','novelty','security'],
 ['authenticity','contribution','recovery'],['recovery','novelty','security'],
 ['integrity','recognition','security'],['legacy','contribution','security']
];
const GOAL_TAGS=[
 [['achievement'],['security'],['autonomy']],
 [['mastery'],['achievement'],['autonomy']],
 [['connection'],['connection','security'],['autonomy']],
 [['connection'],['autonomy'],['connection']],
 [['connection'],['connection'],['authenticity']],
 [['security'],['mastery'],['recovery']],
 [['autonomy'],['autonomy'],['autonomy']],
 [['mastery'],['mastery'],['novelty']],
 [['authenticity'],['mastery'],['recognition']],
 [['recovery'],['novelty'],['recovery']],
 [['recognition'],['recognition'],['recognition']],
 [['legacy'],['contribution'],['legacy']]
];
function getOptionOrder(i){
 if(!Array.isArray(state.optionOrders))state.optionOrders=[];
 if(!Array.isArray(state.optionOrders[i])||state.optionOrders[i].length!==3){
  const order=[0,1,2];
  for(let j=order.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]];}
  state.optionOrders[i]=order;save();
 }
 return state.optionOrders[i];
}
function renderDomain(){
 const i=state.domainIndex||0,d=domains[i],answers=[d.a,d.b,d.c],values=[d.va,d.vb,d.vc],order=getOptionOrder(i);
 renderQuestion('Жизненные выборы',d.q,
 'Выбери вариант, который ближе твоему реальному укладу жизни.',
 order.map(k=>answers[k]),displayIndex=>{
  const choice=order[displayIndex];
  state.answers[i]={sphere:d.n,choice,answer:answers[choice],value:values[choice],tag:CHOICE_TAGS[i][choice]};
  state.domainIndex=i+1;save();
  if(state.domainIndex>=domains.length){state.step='result';renderResult();}else renderDomain();
 },Math.round(i/domains.length*100));
}
function tagCounts(excludeGoal){
 const counts={};
 state.answers.forEach((a,i)=>{if(!a||(excludeGoal&&i===state.goalSphere))return;counts[a.tag]=(counts[a.tag]||0)+1;});
 return Object.entries(counts).sort((a,b)=>b[1]-a[1]);
}
const CONFLICTS={
 'achievement|connection':'Стремление к результату может сталкиваться с потребностью сохранять близость, быть доступным для своих или не менять привычное распределение ролей.',
 'achievement|security':'Движение к большему результату может восприниматься как риск потерять устойчивость и предсказуемость.',
 'achievement|recovery':'Цель может незаметно связываться с постоянной нагрузкой, тогда как внутренний приоритет — сохранять силы и возможность восстанавливаться.',
 'autonomy|connection':'Самостоятельность может переживаться как угроза близости или принадлежности, хотя эти ценности не обязательно исключают друг друга.',
 'connection|recognition':'Проявленность и признание могут сталкиваться с желанием не выделяться и сохранять спокойствие в отношениях.',
 'recognition|security':'Выход на виду может восприниматься как риск критики, сравнения или потери привычной опоры.',
 'novelty|security':'Новое направление может притягивать, но привычная устойчивость получает больший вес в решениях.',
 'mastery|recovery':'Развитие и высокие стандарты могут вступать в противоречие с потребностью в отдыхе и бережном ритме.',
 'autonomy|contribution':'Желание быть полезным другим может перетягивать время и силы, необходимые для собственных планов.',
 'authenticity|connection':'Самовыражение может ограничиваться стремлением сохранить принятие и не создавать напряжение в отношениях.'
};
function conflictText(goalTags,inner){
 for(const g of goalTags){for(const [tag] of inner){const key=[g,tag].sort().join('|');if(CONFLICTS[key])return CONFLICTS[key];}}
 return 'Пока нет достаточно выраженного противоречия между целью и повторяющимися приоритетами в других сферах. Возможно, дело не в конфликте ценностей, а в условиях, навыках, ресурсах или выбранном способе движения.';
}
function renderResultFull(){
 document.body.classList.remove('vl-question-mode');app.innerHTML='';
 app.append(node('h1','','Карта твоей системы ценностей'));
 app.append(node('p','vl-intro','Здесь сопоставлены твой осознанный ориентир и повторяющиеся приоритеты, которые проявились в выборе между разными жизненными укладами.'));
 const p=panel();
 const own=state.answers[state.goalSphere];
 const goalTags=(GOAL_TAGS[state.goalSphere]||[])[state.goalBranch||0]||[];
 p.append(renderInsight('ТВОЯ ОСОЗНАННАЯ ЦЕЛЬ',state.goal+' · '+SPHERES[state.goalSphere].name,'vl-result vl-result-conscious'));
 p.append(renderInsight('С ЧЕМ ТЫ СВЯЗЫВАЕШЬ ЭТУ СФЕРУ',own?own.value:'Ответ не зафиксирован','vl-result vl-result-conscious'));
 const inner=tagCounts(true);
 const total=inner.reduce((n,x)=>n+x[1],0);
 p.append(node('h2','','Что проявилось в остальных сферах'));
 p.append(node('p','vl-context','Это не то, что ты назвал главным напрямую. Это приоритеты, которые повторялись в твоих выборах вне выбранной цели.'));
 if(inner.length){
  const max=inner[0][1];
  inner.forEach(([tag,count])=>{
   const row=node('div','vl-rank');
   const head=node('div','vl-rank-head');head.append(node('strong','',VALUE_NAMES[tag]||tag),node('span','',count+' из '+(domains.length-1)));
   const bar=node('div','vl-rank-bar'),fill=node('i');fill.style.width=(count/max*100)+'%';bar.append(fill);
   row.append(head,bar);p.append(row);
  });
  const leading=inner.filter(x=>x[1]===max).map(x=>VALUE_NAMES[x[0]]||x[0]);
  p.append(renderInsight('Внутренние приоритеты, которые чаще проявлялись',leading.join(' · '),'vl-result vl-result-inner'));
 } else p.append(renderInsight('Внутренние приоритеты','Пока недостаточно выборов для устойчивого рисунка.'));
 p.append(node('h2','','На каких ответах основан этот вывод'));
 const examples=inner.slice(0,3).map(([tag])=>{
  const found=state.answers.map((a,i)=>({a,i})).filter(x=>x.a&&x.a.tag===tag&&x.i!==state.goalSphere).slice(0,2);
  if(!found.length)return null;
  const box=node('div','vl-result vl-result-example');
  box.append(node('strong','',VALUE_NAMES[tag]||tag));
  found.forEach(({a})=>box.append(node('p','',a.sphere+': «'+a.answer+'»')));
  return box;
 }).filter(Boolean);
 if(examples.length)examples.forEach(x=>p.append(x));
 else p.append(node('p','vl-context','Пока нет повторяющихся выборов, на которых можно показать устойчивый пример.'));
 p.append(node('h2','','Где встречаются две системы'));
 const conflict=conflictText(goalTags,inner);
 p.append(renderInsight('Возможная точка напряжения',conflict,'vl-result vl-result-conflict'));
 const goalName=goalTags.map(t=>VALUE_NAMES[t]||t).join(' и ');
 const innerNames=inner.slice(0,3).map(x=>VALUE_NAMES[x[0]]||x[0]).join(', ');
 p.append(renderInsight('Как это может влиять на реализацию',
  'Для выбранной цели важны ориентиры: '+(goalName||'цель пока не имеет выделенного профиля')+'. В других сферах чаще проявлялись: '+(innerNames||'пока нет повторяющегося приоритета')+'. Если эти направления воспринимаются как взаимоисключающие, человек может снова и снова выбирать сохранение внутренней опоры вместо шага к цели — даже когда сознательно хочет перемен.'));
 p.append(node('h2','','Как использовать эту карту'));
 [
 'Проверь, не считаешь ли ты, что ради цели обязательно придется отказаться от того, что для тебя важно.',
 'Ищи не выбор «или — или», а другой формат, условия или последовательность действий, в которых обе ценности получают место.',
 'Если цель требует одного, а привычный уклад защищает другое, меняй конструкцию движения: нагрузку, сроки, способ проявляться, распределение времени или поддержку.',
 'Ценность не обязана исчезать, чтобы желание реализовалось. Часто нужно пересмотреть правило, которое сталкивает их между собой.'
 ].forEach((q,i)=>p.append(renderInsight('Подсказка '+(i+1),q)));
 if(MAIN_ROUTE)p.append(node('p','vl-context','Другие сферы можно дополнительно исследовать в разделе «Задания».'));
 p.append(node('div','vl-caution','Это карта вероятных закономерностей по твоим ответам, а не чтение мыслей и не диагноз. Повторяющийся выбор показывает значимый приоритет, но не доказывает его единственную причину. Реальные ограничения, обстоятельства и нехватка ресурсов тоже имеют значение.'));
 p.append(btn(MAIN_ROUTE?'Сохранить и продолжить':'Сохранить исследование',()=>{const raw={version:state.version,goalSphere:state.goalSphere,goal:state.goal,goalBranch:state.goalBranch,answers:state.answers,optionOrders:state.optionOrders};const result={inner:inner.map(x=>({value:x[0],count:x[1],name:VALUE_NAMES[x[0]]||x[0]})),goalTags:goalTags.slice(),conflict:conflict,goalName:goalName,innerNames:innerNames};if(MAIN_ROUTE&&window.GResearchLedger){GResearchLedger.recordLab('valuesMain',raw,result);location.href=GRoute.advance();return;}state.history.push({date:new Date().toISOString(),goal:state.goal,sphere:SPHERES[state.goalSphere].name,goalBranch:state.goalBranch,answers:state.answers,inner:inner});save();reset();renderIntro();}));
 p.append(btn('Пройти заново с другой целью',()=>{reset();renderSphere();},'vl-secondary'));
 app.append(p);
}
function finishGameStep(step,id,raw,result){
 try{
  if(!window.GResearchLedger||!GResearchLedger.recordLab(id,raw,result))throw new Error('Не удалось сохранить исследование');
  var p=GRoute.load();GRoute.complete(step,p);GRoute.save(p);
  var next=GRoute.resume();
  if(!next||next===step||next==='tasks.html')next=step==='values-main.html'?'benefit-main.html':'slot.html?id=three_mirrors';
  location.href=next;
 }catch(e){console.error(e);var old=app.querySelector('.game-save-error');if(!old){old=node('p','game-save-error','Не удалось сохранить результат. Попробуй еще раз.');app.append(old)}}
}
function renderResult(){
 if(!GAME_ROUTE){renderResultFull();return;}
 document.body.classList.remove('vl-question-mode');app.innerHTML='';
 var own=state.answers[state.goalSphere],inner=tagCounts(true),goalTags=(GOAL_TAGS[state.goalSphere]||[])[state.goalBranch||0]||[];
 var leading=inner.slice(0,3).map(x=>VALUE_NAMES[x[0]]||x[0]);
 var goalName=goalTags.map(t=>VALUE_NAMES[t]||t).join(' и ');
 var conflict=conflictText(goalTags,inner);
 var p;
 if(GAME_ROUTE){
  p=node('section','vl-game-stage vl-game-result');
  p.append(node('div','vl-game-kicker','ФРАГМЕНТ КАРТЫ СОБРАН'));
  p.append(node('h1','vl-game-title','Твои ценностные ориентиры'));
  app.append(p);
 }else{p=panel();app.append(p);}
 p.append(node('div','game-result-mark','ФРАГМЕНТ КАРТЫ СОБРАН'));
 p.append(node('h1','','Твои ценностные ориентиры'));
 p.append(renderInsight('ТВОЯ ЦЕЛЬ',state.goal+' · '+SPHERES[state.goalSphere].name,'vl-result vl-result-conscious'));
 p.append(renderInsight('ЧТО ВАЖНО В ВЫБРАННОЙ СФЕРЕ',own?own.value:'Ответ не зафиксирован','vl-result vl-result-conscious'));
 if(leading.length)p.append(renderInsight('ЧТО ПОВТОРЯЛОСЬ В ДРУГИХ СФЕРАХ',leading.join(' · '),'vl-result vl-result-inner'));
 const raw={version:state.version,goalSphere:state.goalSphere,goal:state.goal,goalBranch:state.goalBranch,answers:state.answers,optionOrders:state.optionOrders};
 const result={inner:inner.map(x=>({value:x[0],count:x[1],name:VALUE_NAMES[x[0]]||x[0]})),goalTags:goalTags.slice(),conflict:conflict,goalName:goalName,innerNames:leading.join(', ')};
 p.append(btn('Сохранить и продолжить',()=>finishGameStep('values-main.html','valuesMain',raw,result)));
 if(!GAME_ROUTE)app.append(p);
}
function renderNext(){
 const map={sphere:renderSphere,goal:renderGoal,domains:renderDomain,result:renderResult};
 if(state.step==='domains'&&(state.domainIndex||0)>=domains.length)state.step='result';
 try{(map[state.step]||renderSphere)();}catch(e){console.error(e);if(state.step==='domains'){state.domainIndex=Math.min(state.domainIndex||0,domains.length-1);try{renderDomain();return}catch(e2){}}state.step='sphere';save();renderSphere();}
}
function renderInsight(title,body,kind='vl-result'){const el=node('div',kind);el.append(node('strong','',title));el.append(node('p','',body));return el;}
function renderHistory(){return (state.history||[]).slice().reverse();}
if(V_RETAKE){reset();renderSphere();}
else if(V_REVIEW&&state.step==='result'){renderResult();const pn=app.querySelectorAll('button');pn.forEach(b=>b.remove());const bk=document.createElement('a');bk.href='tasks.html?review='+encodeURIComponent('values-main.html');bk.className='vl-review-back';bk.textContent='Вернуться';bk.style.cssText='display:flex;align-items:center;justify-content:center;min-height:52px;margin:22px 0;border-radius:999px;background:linear-gradient(180deg,#f6c768,#d98a2b);color:#241405;font:700 17px Manrope,system-ui,sans-serif;text-decoration:none';app.append(bk);}
else if(state.step==='result')renderResult();else if(state.goal)renderIntro();else renderIntro();
})();