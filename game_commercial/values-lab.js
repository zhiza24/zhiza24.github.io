(function(){
'use strict';
const MAIN_ROUTE=/values-main\.html$/.test(location.pathname);
const KEY=MAIN_ROUTE?'alch_commercial_values_main_route_v1':'alch_values_lab_v1';
const app=document.getElementById('valuesApp');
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
function btn(txt,fn,cls){const b=node('button',cls||'vl-primary',txt);b.type='button';b.style.touchAction='manipulation';b.onclick=function(event){if(event){event.preventDefault();event.stopPropagation();}fn();};return b;}
function panel(){const p=node('section','vl-panel');app.append(p);return p;}
function reset(){state={version:5,step:'sphere',goalSphere:0,goal:'',answers:[],otherSphere:null,collapse:null,belief:null,strategy:null,protection:null,history:state.history||[]};save();}
function renderIntro(){
 document.body.classList.remove('vl-question-mode');app.innerHTML='';
 app.append(node('h1','','Почему твои желания и выбор не совпадают?'));
 app.append(node('p','vl-intro','Иногда цель по-настоящему важна, но решения снова уводят в сторону. Это не обязательно значит, что ты недостаточно хочешь результата. Возможно, одновременно важны и другие вещи: безопасность, свобода, близость, признание или привычный уклад. Это исследование поможет увидеть, как они влияют на твой выбор.'));
 const p=panel();
 const points=[
 ['1. Причина может быть не в той сфере, где находится цель.','Например, ты хочешь увеличить доход, а сомнения связаны не с деньгами, а со свободным временем, отношениями, здоровьем или страхом потерять устойчивость. Поэтому мы посмотрим на разные сферы жизни.'],
 ['2. Важные ценности иногда вступают в противоречие.','Можно одновременно стремиться к развитию и нуждаться в безопасности, хотеть близости и ценить независимость. Внутреннее правило вроде «если я добьюсь этого, то обязательно потеряю другое» может влиять на решение.'],
 ['3. Привычный выбор может помогать сохранить что-то важное.','Откладывая шаг или отказываясь от перемен, человек иногда сохраняет предсказуемость, спокойствие или привычные отношения. Мы не будем заранее решать, что именно происходит у тебя: будем разбирать возможные объяснения по твоим ответам.']
 ];
 points.forEach(([h,t])=>{const d=node('div','vl-principle');d.append(node('strong','',h),node('p','',t));p.append(d);});
 p.append(node('p','','В результате ты увидишь возможную связь: желаемый результат → важные для тебя ценности → внутренние правила → привычный способ выбора → место, где движение останавливается.'));
 p.append(node('div','vl-caution','Это не диагноз и не готовое объяснение твоих мотивов. Выводы будут опираться на твои ответы, а окончательную оценку ты оставишь за собой.'));
 p.append(btn(state.goal?'Продолжить исследование':'Начать исследование',()=>{state.step='sphere';save();renderSphere();}));
 if(!MAIN_ROUTE&&(state.goal||state.answers.length))p.append(btn('Начать заново',()=>{if(confirm('Сбросить текущий проход? Завершенные исследования останутся в истории.')){reset();renderSphere();}},'vl-secondary'));
 if(!MAIN_ROUTE&&state.history.length){const ar=node('div','vl-archive');ar.append(node('h2','','Предыдущие исследования'));state.history.slice().reverse().forEach(x=>ar.append(node('p','vl-muted',new Date(x.date).toLocaleDateString('ru-RU')+' · '+x.goal)));p.append(ar);}
}
function renderSphere(){
 document.body.classList.remove('vl-question-mode');app.innerHTML='';app.append(node('h1','','С чего начнем?'));app.append(node('p','vl-intro','Выбери сферу, в которой хочешь получить конкретный результат. Позже мы проверим, не находится ли препятствие в другой части жизни.'));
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
 app.append(node('h1','','Какого результата ты хочешь?'));
 app.append(node('p','vl-intro','Выбери конкретное направление. Мы подготовили варианты для каждой сферы, чтобы дальше исследование могло проверять именно эту цель, а не произвольную формулировку.'));
 const p=panel(),goals=GOALS[state.goalSphere]||GOALS[0];
 goals.forEach((g,i)=>p.append(btn(g,()=>{state.goal=g;state.goalBranch=i;state.step='domains';state.domainIndex=0;state.answers=[];state.evidence={};state.evidenceIndex=0;save();renderDomain();},'vl-option')));
 p.append(btn('Назад к выбору сферы',()=>renderSphere(),'vl-secondary'));
}
function renderQuestion(title,question,sub,choices,onPick,progress){
 document.body.classList.add('vl-question-mode');app.innerHTML='';const screen=node('section','vl-screen');
 screen.append(node('div','vl-kicker',title.toUpperCase()));
 if(progress!==undefined){const m=node('div','vl-meter'),f=node('i');f.style.width=progress+'%';m.append(f);screen.append(m);}
 screen.append(node('h2','vl-question',question));if(sub)screen.append(node('p','vl-context',sub));
 const opts=node('div','vl-options');choices.forEach((c,i)=>opts.append(btn(c,()=>onPick(i),'vl-option')));screen.append(opts);const questionNode=screen.querySelector('.vl-question');if(questionNode)questionNode.id='activeQuestion';app.append(screen);requestAnimationFrame(()=>{const q=document.getElementById('activeQuestion');if(q)q.scrollIntoView({block:'start',behavior:'auto'});});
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
  if(state.domainIndex>=domains.length){state.step='evidence';state.evidenceIndex=0;save();renderEvidence();}else renderDomain();
 },Math.round(i/(domains.length+4)*100));
}
function evidenceQuestions(){
 const sphere=SPHERES[state.goalSphere].name.toLowerCase();
 return [
  {id:'realDecision',title:'Реальное решение',question:'Какое решение ты действительно принял(а) за последние 6–12 месяцев в сфере «'+sphere+'»?',sub:'Вспомни поступок или решение, а не то, что собирался(ась) сделать.',choices:[
   {label:'Сделал(а) конкретный шаг к выбранному результату',code:'step_toward_goal',agency:'voluntary'},
   {label:'Сохранил(а) прежние условия или привычный порядок',code:'kept_current',agency:'voluntary'},
   {label:'Отказался(ась) от возможности или отложил(а) решение',code:'declined_or_postponed',agency:'voluntary'},
   {label:'Решение в основном определили обстоятельства или другие люди',code:'circumstances',agency:'constrained'},
   {label:'За этот период не было подходящего случая или значимого решения',code:'no_episode',agency:'no_example'}
  ]},
  {id:'resourceAllocation',title:'Куда уходят ресурсы',question:'На что ты регулярно направляешь время, силы или деньги, даже если из-за этого выбранный результат отодвигается?',sub:'Выбери то, что точнее описывает реальное распределение ресурсов.',choices:[
   {label:'На обязательства и задачи, которые нельзя отложить',code:'obligations'},
   {label:'На сохранение финансовой или бытовой устойчивости',code:'security'},
   {label:'На помощь и заботу о других людях',code:'care_for_others'},
   {label:'На восстановление, отдых и поддержание сил',code:'recovery'},
   {label:'На обучение, подготовку и развитие навыков',code:'preparation'},
   {label:'На конкретные действия в сторону выбранной цели',code:'goal_actions'},
   {label:'Ресурсы уходят на срочные дела и непредвиденные обстоятельства',code:'urgent_external'}
  ]},
  {id:'currentPattern',title:'Что поддерживают действия',question:'Если смотреть не на намерения, а на твои действия за последние недели, что они сейчас поддерживают?',sub:'Соотнеси ответ с выбранной целью: «'+state.goal+'».',choices:[
   {label:'Постепенное движение к этому результату',code:'supports_goal'},
   {label:'Подготовку и сбор условий, но пока без заметного шага',code:'preparation_without_step'},
   {label:'Прежний уклад, в котором цель остается на потом',code:'supports_old_pattern'},
   {label:'Попытки двигаться, которые останавливаются при напряжении или препятствиях',code:'starts_then_stops'},
   {label:'Внешние обстоятельства сейчас не оставляют реальной возможности действовать',code:'external_constraint'},
   {label:'Пока не могу оценить, куда ведут мои действия',code:'unclear'}
  ]},
  {id:'choicePrice',title:'Цена другого выбора',question:'Что тебе было бы труднее всего потерять, если ради выбранного результата пришлось бы изменить привычный способ жизни?',sub:'Выбери не самое правильное, а то, что действительно ощущается ценным или уязвимым.',choices:[
   {label:'Безопасность, устойчивость и предсказуемость',code:'security'},
   {label:'Близость, отношения и чувство принадлежности',code:'connection'},
   {label:'Свободу, самостоятельность и право распоряжаться собой',code:'autonomy'},
   {label:'Отдых, здоровье и возможность сохранять силы',code:'recovery'},
   {label:'Признание, уважение и привычное положение',code:'recognition'},
   {label:'Контроль над ситуацией и уверенность, что все под контролем',code:'control'},
   {label:'Свой привычный образ жизни или представление о себе',code:'identity'},
   {label:'Не считаю, что ради этой цели обязательно нужно что-то терять: можно найти формат, где важное сочетается',code:'no_loss_required'},
   {label:'Пока не понимаю, что именно было бы труднее отпустить',code:'unclear'}
  ]}
 ];
}
function renderEvidence(){
 const qs=evidenceQuestions(),i=state.evidenceIndex||0,q=qs[i];let detailField=null;
 if(!q){state.step='result';save();renderResult();return;}
 renderQuestion(q.title,q.question,q.sub,q.choices.map(x=>x.label),function(index){
  if(!state.evidence)state.evidence={};
  state.evidence[q.id]={code:q.choices[index].code,label:q.choices[index].label,agency:q.choices[index].agency||null,question:q.question,details:detailField?detailField.value.trim():''};
  state.evidenceIndex=i+1;save();
  if(state.evidenceIndex>=qs.length){state.step='result';renderResult();}else renderEvidence();
 },Math.round((domains.length+i)/(domains.length+qs.length)*100));
 if(q.id==='realDecision'){
  const screen=app.querySelector('.vl-screen'),opts=screen&&screen.querySelector('.vl-options');
  detailField=node('textarea','vl-goal-input');detailField.rows=2;detailField.maxLength=280;
  detailField.placeholder='Необязательно: какое именно решение ты принял(а) или отложил(а)?';
  if(screen&&opts)screen.insertBefore(detailField,opts);
 }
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
 const repeated=inner.filter(x=>x[1]>=2);
 for(const g of goalTags){for(const [tag] of repeated){const key=[g,tag].sort().join('|');if(CONFLICTS[key])return CONFLICTS[key];}}
 return 'По ответам пока не проявилось повторяющегося противоречия между выбранной целью и приоритетами в других сферах. Стоит отдельно учитывать реальные условия, доступные ресурсы и возможности для действий.';
}
function renderResult(){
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
   const level=count>=3?'устойчиво повторяется':count===2?'повторяется':'единичный сигнал';
   const head=node('div','vl-rank-head');head.append(node('strong','',VALUE_NAMES[tag]||tag),node('span','',count+' из '+(domains.length-1)+' · '+level));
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
 p.append(node('h2','','Что подтверждают реальные решения'));
 const evidence=state.evidence||{};
 const evidenceLabels=[
  ['realDecision','Решение за последние 6–12 месяцев'],
  ['resourceAllocation','Куда регулярно направляются ресурсы'],
  ['currentPattern','Что поддерживают текущие действия'],
  ['choicePrice',evidence.choicePrice&&evidence.choicePrice.code==='no_loss_required'?'Твоя позиция о цене перемен':'Что труднее всего потерять при другом выборе']
 ];
 evidenceLabels.forEach(([key,label])=>{
  const item=evidence[key];
  if(item)p.append(renderInsight(label,item.label+(item.details?' — '+item.details:''),'vl-result vl-result-example'));
 });
 const actionAlignment=evidence.currentPattern&&evidence.currentPattern.code==='supports_goal';
 const actionMismatch=evidence.currentPattern&&['supports_old_pattern','starts_then_stops','preparation_without_step'].includes(evidence.currentPattern.code);
 if(actionAlignment)p.append(renderInsight('Связь цели и действий','По твоему ответу, текущие действия уже поддерживают движение к выбранному результату. Это важное подтверждение: цель присутствует не только в намерениях, но и в поступках.'));
 else if(actionMismatch)p.append(renderInsight('Где расходятся желание и действия','Ты обозначил(а), что текущие действия пока сохраняют прежний уклад, остаются на этапе подготовки или прерываются при напряжении. Это конкретная точка для дальнейшего разбора: что именно действия помогают сохранить и какую цену перемен ты отметил(а).'));
 else if(evidence.currentPattern)p.append(renderInsight('Связь цели и действий','Пока не хватает ясного сигнала о направлении действий. Важно отдельно учитывать ограничения и обстоятельства, которые ты отметил(а).'));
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
 p.append(node('div','vl-caution','Это карта вероятных закономерностей по твоим ответам, а не чтение мыслей и не диагноз. Повторяющийся выбор показывает значимый приоритет, но не доказывает его единственную причину. Реальные ограничения, обстоятельства и нехватка ресурсов тоже имеют значение.'));
 p.append(btn(MAIN_ROUTE?'Сохранить и продолжить':'Сохранить исследование',()=>{const raw={version:state.version,goalSphere:state.goalSphere,goal:state.goal,goalBranch:state.goalBranch,answers:state.answers,optionOrders:state.optionOrders,evidenceQuestions:evidenceQuestions(),evidence:state.evidence||{}};const result={inner:inner.map(x=>({value:x[0],count:x[1],name:VALUE_NAMES[x[0]]||x[0],level:x[1]>=3?'устойчиво повторяется':x[1]===2?'повторяется':'единичный сигнал'})),goalTags:goalTags.slice(),conflict:conflict,goalName:goalName,innerNames:innerNames,evidence:state.evidence||{}};if(MAIN_ROUTE){try{if(window.GResearchLedger){GResearchLedger.recordLab('valuesMain',raw,result);}var profile=JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')||{};profile.researchLedger=profile.researchLedger||{version:1,rows:{}};profile.researchLedger.rows=profile.researchLedger.rows||{};if(!profile.researchLedger.rows.valuesMain){profile.researchLedger.rows.valuesMain={id:'valuesMain',source:'values-main.html',raw:raw,result:result,updatedAt:Date.now()};localStorage.setItem('alch_v5_profile',JSON.stringify(profile));}var check=JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')||{};if(!check.researchLedger||!check.researchLedger.rows||!check.researchLedger.rows.valuesMain)throw new Error('ledger-write-failed');var profile2=JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')||{};profile2.flow=profile2.flow||{};profile2.flow.completed=profile2.flow.completed||{};profile2.flow.completed['values-main.html']=profile2.flow.completed['values-main.html']||Date.now();profile2.flow.current='benefit-main.html';profile2.flow.last='benefit-main.html';profile2.flow.version=2;if(window.GProfile&&typeof GProfile.save==='function')GProfile.save(profile2);else localStorage.setItem('alch_v5_profile',JSON.stringify(profile2));var verify=JSON.parse(localStorage.getItem('alch_v5_profile')||'{}')||{};if(!verify.flow||!verify.flow.completed||!verify.flow.completed['values-main.html'])throw new Error('route-save-failed');location.href='benefit-main.html?menu=1';return;}catch(err){var msg=node('p','vl-caution','Не удалось сохранить результат на этом устройстве. Освободи место в памяти браузера и попробуй еще раз. Ответы пока остаются на этом экране.');p.append(msg);return;}}state.history.push({date:new Date().toISOString(),goal:state.goal,sphere:SPHERES[state.goalSphere].name,goalBranch:state.goalBranch,answers:state.answers,inner:inner});save();reset();renderIntro();}));
 if(!MAIN_ROUTE)p.append(btn('Пройти заново с другой целью',()=>{reset();renderSphere();},'vl-secondary'));
 app.append(p);
}
function renderNext(){
 const map={sphere:renderSphere,goal:renderGoal,domains:renderDomain,evidence:renderEvidence,result:renderResult};
 (map[state.step]||renderSphere)();
}
function renderInsight(title,body,kind='vl-result'){const el=node('div',kind);el.append(node('strong','',title));el.append(node('p','',body));return el;}
function renderHistory(){return (state.history||[]).slice().reverse();}
if(state.step==='result'&&!state.evidence){state.step='evidence';state.evidenceIndex=0;save();renderEvidence();}else if(state.step==='result')renderResult();else if(state.step==='evidence')renderEvidence();else if(state.goal)renderIntro();else renderIntro();
})();