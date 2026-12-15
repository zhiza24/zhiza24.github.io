/* Единая накопительная карта смысловых категорий игрока. Не ставит диагноз и не выводит причины без подтверждающих ответов. */
(function(root){'use strict';
function arr(x){return Array.isArray(x)?x:[]} function obj(x){return x&&typeof x==='object'?x:{}}
function topFamilies(group,families){var ids=arr(group&&group.leaders),all=arr(families),out=[];ids.slice(0,3).forEach(function(id){var f=all.filter(function(x){return x&&x.id===id})[0];if(f)out.push({id:id,name:f.title||f.name||id,points:Number(f.points||0)})});return out}
function build(P){
 P=obj(P);
 /* Для разбора используем именно снимки, попавшие в реестр. Личные желания
    и данные трекера сюда намеренно не переносятся. */
 var ledgerRows=obj(obj(P.researchLedger).rows),evidenceProfile={};
 try{evidenceProfile=JSON.parse(JSON.stringify(P))}catch(e){evidenceProfile={researchLedger:P.researchLedger||{}}}
 var fieldSources={childhood:['kmTest'],lifeWheel:['wheel'],realityWheel:['wheelTest'],choiceDialog:['dialog'],firstSettings:['firstSet'],profileInteraction:['interact'],responsibility:['respTest'],criticalThinking:['ctTest'],selfWorth:['selfWorth'],threeOrienters:['valuesCore'],background:['backgroundProfile'],selfBetrayal:['betray','betrayWheel'],innerMirror:['im','innerMechanism'],threeMirrors:['threeMirrors','mirror_exercise'],finalRetest:['retest']};
 Object.keys(fieldSources).forEach(function(id){fieldSources[id].forEach(function(k){if(k!=='interact')delete evidenceProfile[k]})});
 Object.keys(fieldSources).forEach(function(id){var row=ledgerRows[id],profile=row&&row.raw&&row.raw.profile;if(!profile)return;fieldSources[id].forEach(function(k){if(profile[k]!==undefined)evidenceProfile[k]=profile[k]})});
 P=evidenceProfile;
 var rows=ledgerRows,bp=obj(P.backgroundProfile),bg=obj(bp.backgroundState);
 var protective=topFamilies(obj(obj(bg.groups).protective),bg.families),resources=topFamilies(obj(obj(bg.groups).resource),bg.families);
 var interact=obj(P.interact),axes=obj(interact.axes),axisRows=Object.keys(axes).map(function(k){var a=obj(axes[k]);return {name:k,label:a.label||a.status||'Пока не определено',status:a.status||'unknown',answered:Number(a.answered||0),directional:Number(a.directionalAnswers||0),contextual:Number(a.contextualAnswers||0)}});
 var fs=obj(P.firstSet),outcome=obj(fs.outcome),leading=arr(fs.leading||fs.lead||outcome.leading);
 var assessmentRows=[{label:'Ответственность',data:obj(P.respTest)},{label:'Критическое мышление',data:obj(P.ctTest)},{label:'Самоценность',data:obj(P.selfWorth)}].filter(function(x){return Object.keys(x.data).length>0;});
 var im=obj(obj(P.innerMechanism).result),imFamilies=arr(im.families).filter(function(x){return x&&x.answered>=3&&Number(x.score||0)>0});
 var vr=obj(rows.valuesMain),vraw=obj(vr.raw),vres=obj(vr.result),vprior=arr(vres.inner).map(function(x){return x.name||x.value}).filter(Boolean).slice(0,5);

 var br=obj(rows.benefitMain),braw=obj(br.raw),bres=obj(br.result),ba=obj(bres.analysis),brep=arr(ba.convergences),bbranches=arr(ba.branches);
 var reality=arr(braw.answers).filter(function(x){return x&&x.id==='reality'})[0]||null;
 var external=!!(reality&&(reality.signal==='external_limits'||/external|outside|limit/i.test(String(reality.signal||''))));
 var hasAxisEvidence=axisRows.some(function(x){return x.status!=='insufficient'&&x.status!=='unknown'});
 var categories={
 profile:{label:'Профиль реагирования',status:hasAxisEvidence||leading.length||imFamilies.length||assessmentRows.length?'emerging':'insufficient',summary:hasAxisEvidence?'В ответах проявились особенности того, как ты выбираешь, взаимодействуешь и реагируешь. Это не постоянный тип личности: в разных обстоятельствах твой способ действовать может меняться.':leading.length||assessmentRows.length||imFamilies.length?'Есть отдельные карты реакций, ответственности, рассуждения и самоценности. Их нужно сопоставлять по конкретным ситуациям, не сводя к одному ярлыку.':'Пока недостаточно результатов для сводного профиля.',axes:axisRows,assessments:assessmentRows.map(function(x){return {label:x.label,status:x.data.status||'saved',leading:x.data.leadingScales||[],answered:x.data.answeredCount||0}}),firstSettings:leading,innerMechanisms:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:['Профиль взаимодействия','Первые настройки','Зазеркалье'].filter(function(n){return n==='Профиль взаимодействия'&&hasAxisEvidence||n==='Первые настройки'&&leading.length||n==='Зазеркалье'&&imFamilies.length}).concat(assessmentRows.map(function(x){return x.label}))},
 background:{label:'Ведущее фоновое состояние',status:protective.length?'supported':'insufficient',summary:protective.length?'В твоих ответах чаще других повторились темы: '+protective.map(function(x){return x.name}).join(', ')+'. '+(resources.length?'Рядом с ними есть ресурсные опоры: '+resources.map(function(x){return x.name}).join(', ')+'. ':'')+'Это рисунок реакций, который помогает замечать свои привычные способы отвечать на события.':'',leading:protective,resources:resources,evidence:protective.length?['Ведущее фоновое состояние']:[]},
 values:{label:'Приоритеты ценностей',status:(vr.raw&&Object.keys(vr.raw).length)||vprior.length?'supported':'insufficient',summary:vr.raw&&Object.keys(vr.raw).length?((vraw.goal?'Твой ориентир: '+vraw.goal+'. ':'')+(vprior.length?'Среди важных для тебя тем повторяются: '+vprior.join(', ')+'. ':'')+'Эти ориентиры помогают выбирать то, что действительно имеет для тебя значение.'):vprior.length?'Твои ориентиры: '+vprior.join(', ')+'. Они помогают выбирать то, что действительно имеет для тебя значение.':'',goal:vraw.goal||'',sphere:vraw.goalSphere==null?'':vraw.goalSphere,goalTags:arr(vres.goalTags),priorities:vprior,evidence:vr.raw?['Система ценностей']:[]},
 benefits:{label:'Вторичные выгоды и защитные функции',status:br.raw&&Object.keys(br.raw).length?'emerging':'insufficient',summary:!(br.raw&&Object.keys(br.raw).length)?'':brep.length?'В нескольких группах ответов повторились темы: '+brep.map(function(x){return x.name||x.key}).join(', ')+'. Возможно, привычный сценарий помогает тебе что-то сохранить или избежать. Это гипотеза для бережной проверки, не установленная причина.':'В этом исследовании ты отметил(а) потребности, которые важно учитывать в сложных ситуациях. Они могут подсказать, чего именно тебе не хватает в момент привычной реакции.',needs:arr(bres.needs),branches:bbranches,repeated:brep,externalLimits:external,reality:reality?{signal:reality.signal,answer:reality.answer||''}:null,evidence:br.raw?['Вторичные выгоды']:[]}
 };
 categories.mechanism={label:'Внутренний механизм и автоматические реакции',status:imFamilies.length?'supported':'insufficient',summary:imFamilies.length?'В исследовании внутреннего механизма повторились темы: '+imFamilies.map(function(x){return x.name}).join(', ')+'. Их важно рассматривать вместе с конкретными ситуациями: что запускает реакцию, как ты ее объясняешь себе, что чувствуешь и что делаешь дальше.':'',families:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:imFamilies.length?['Зазеркалье']:[]};
 categories.selfRelation={label:'Самоценность и границы ответственности',status:assessmentRows.length?'emerging':'insufficient',summary:assessmentRows.length?'В собранных исследованиях есть отдельные результаты по темам: '+assessmentRows.map(function(x){return x.label}).join(', ')+'. Они помогают увидеть, как ты относишься к себе и распределяешь ответственность в конкретных ситуациях, но не определяют твою ценность.':'',assessments:assessmentRows.map(function(x){return {label:x.label,status:x.data.status||'saved',leading:x.data.leadingScales||[],answered:x.data.answeredCount||0}}),evidence:assessmentRows.map(function(x){return x.label})};
 categories.tensions={label:'Возможные внутренние противоречия',status:(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?'emerging':'insufficient',summary:(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?'Сопоставлены твои осознанные ориентиры и потребности, проявившиеся при выборе цели. Это помогает найти места для дальнейшей проверки: где желаемое направление встречается с тем, что важно сохранить или учесть. Само по себе такое сопоставление еще не доказывает внутренний конфликт.':'',evidence:(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?['Система ценностей','Вторичные выгоды']:[]};
 var cross=[];if(categories.background.status==='supported'&&(categories.profile.status!=='insufficient'||axisRows.some(function(x){return x.status!=='insufficient'&&x.status!=='unknown'})))cross.push({label:'Фон и реакции',status:'compared',text:'Фоновое состояние сопоставлено с ответами о способах выбора и взаимодействия. Это помогает увидеть, в каких ситуациях привычная реакция может включаться чаще; совпадение не доказывает причину.'});
 if(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')cross.push({label:'Ценности и потребности',status:'compared',text:'Осознанные ориентиры сопоставлены с потребностями, которые проявились при выборе цели. Это показывает, что важно учитывать при движении к желаемому, но не объявляет конфликт без прямого смыслового соответствия.'});
  /* Персональный РАЗБОР: каждый вывод связан с конкретной строкой реестра.
     Не использует формулировки желаний и не превращает гипотезы в факты. */
 var recommendations=[];
 function recommend(id,title,basis,meaning,action,confidence){
  recommendations.push({id:id,title:title,basis:basis,meaning:meaning,action:action,confidence:confidence||'по ответам исследования'});
 }
 if(protective.length){
  recommend('background-pattern','Прерви автоматический сценарий',
   'Ведущее фоновое состояние · '+protective.map(function(x){return x.name}).join(', '),
   'Эти способы реагирования чаще других проявились в ответах. Это повторяющийся рисунок реакций, а не характеристика личности и не объяснение всех ситуаций.',
   'В ближайшей ситуации, где обычно включается привычная реакция, не продолжай действовать на автомате. Сделай паузу и назови себе два варианта: как я поступаю обычно и как я хочу поступить сейчас. Выбери один небольшой поступок из второго варианта и выполни его.');
 }
 if(resources.length){
  recommend('resources','Твои уже существующие опоры',
   'Ведущее фоновое состояние · ресурсные опоры: '+resources.map(function(x){return x.name}).join(', '),
   'В ответах есть повторяющиеся ресурсные темы. Их можно использовать как доступные способы поддержать себя, а не ждать, пока появится идеальное состояние.',
   'Выбери одну ресурсную тему и запланируй на ближайшие три дня по одному небольшому действию, в котором она проявляется.');
 }
 if(vprior.length){
  recommend('values','Твои настоящие ориентиры',
   'Система ценностей'+(vr.raw?' · сохраненная карта':' · ранее сохраненные ориентиры'),
   'В приоритетах выделяются: '+vprior.join(', ')+'. Эти ориентиры могут служить критерием выбора, когда несколько вариантов кажутся одинаково привлекательными.',
   'Перед важным решением спроси себя: какой вариант лучше согласуется с этими ориентирами и какую небольшую проверку можно сделать без необратимых обязательств?');
 }
 if(brep.length){
  recommend('benefits','Что привычный сценарий может для тебя сохранять',
   'Вторичные выгоды · повторяющиеся темы: '+brep.map(function(x){return x.name||x.key}).join(', '),
   'В нескольких группах ответов повторились возможные защитные функции. Это гипотезы о том, что привычный способ может сохранять; они не доказывают причину поведения.',
   'Возьми один недавний эпизод и проверь: что этот способ помог сохранить, какая потребность за ним стояла и каким безопасным другим способом можно удовлетворить эту потребность?');
 }
 if(external){
  recommend('external-limits','Какие реальные условия важно учитывать',
   'Вторичные выгоды · в ответах отмечены внешние ограничения',
   'Часть препятствий может быть связана с обстоятельствами, ресурсами или обязательствами, а не только с внутренними реакциями.',
   'Раздели ситуацию на две части: что сейчас объективно ограничено и на что у тебя есть влияние. Планируй действия только внутри реальной зоны влияния.');
 }
 if(axisRows.some(function(x){return x.status!=='unknown'&&x.status!=='insufficient'})){
  recommend('choice-context','Не своди себя к одному способу выбора',
   'Профиль взаимодействия · ответы по отдельным осям и ситуациям',
   'Способ выбора может меняться в зависимости от контекста. Здесь полезнее замечать, что помогает именно в конкретной ситуации, чем закреплять за собой один тип.',
   'Перед следующим непростым выбором запиши два доступных варианта, факты в пользу каждого и то, какая поддержка или информация тебе нужна.');
 }
 if(assessmentRows.length){
  recommend('self-boundaries','Где стоит точнее распределять ответственность и беречь себя',
   assessmentRows.map(function(x){return x.label}).join(', '),
   'В реестре есть отдельные результаты по самоценности, ответственности и/или критическому мышлению. Их следует читать по конкретным шкалам, а не как общий вердикт о тебе.',
   'Выбери одну недавнюю ситуацию и письменно раздели: моя ответственность, ответственность другого человека, внешние обстоятельства. Затем выбери один небольшой шаг в своей зоне влияния.');
 }
 /* Дополнительные сопоставления из реестра. Все основания берутся из снимков
    конкретных основных исследований; личные желания и задания не читаются. */
 function profileOf(id){var r=rows[id];return obj(obj(r&&r.raw).profile)}
 function hasRow(id){var r=rows[id];return !!(r&&((r.raw&&Object.keys(r.raw).length)||(r.result&&Object.keys(r.result).length)))}
 function scaleSignals(data){var s=arr(obj(data).scales);return s.filter(function(x){return x&&x.status!=='insufficient'&&x.level!=null}).sort(function(a,b){return Number(b.level)-Number(a.level)});}
 var life=arr(profileOf('lifeWheel').wheel),real=profileOf('realityWheel').wheelTest||{},realAnswers=arr(real.answers),finalWheel=arr(profileOf('finalRetest').retest&&profileOf('finalRetest').retest.wheel);
 var wheelNames=['Здоровье и энергия','Финансы','Работа и дело','Отношения','Семья','Друзья и окружение','Развитие','Отдых'];
 if(life.length===8&&realAnswers.length){
  var changed=realAnswers.filter(function(a){return a&&((a.changed===true)||(a.change&&a.change!=='нет')||(a.status==='changed'))});
  recommend('reality-gap','Где важно сверить ощущение с реальностью',
   'Колесо жизненного баланса + «Как на самом деле»',
   'Ты отдельно оценил(а) сферы жизни и рассмотрел(а) реальные ситуации. Важны не только цифры, но и конкретные эпизоды: они помогают отличить общее впечатление от того, что действительно происходит.',
   'Выбери одну сферу с низкой оценкой или отмеченным изменением. Запиши один факт, который подтверждает оценку, один факт, который ее уточняет, и действие, которое находится в твоей зоне влияния.');
 }
 if(life.length===8&&finalWheel.length===8){
  var deltas=life.map(function(v,i){return {name:wheelNames[i],before:Number(v)||0,after:Number(finalWheel[i])||0,delta:(Number(finalWheel[i])||0)-(Number(v)||0)}}).filter(function(x){return isFinite(x.delta)});
  var moved=deltas.filter(function(x){return x.delta!==0}).sort(function(a,b){return Math.abs(b.delta)-Math.abs(a.delta)});
  if(moved.length)recommend('change-map','Что изменилось относительно исходной точки',
   'Исходное колесо + финальный замер · '+moved.slice(0,3).map(function(x){return x.name+': '+(x.delta>0?'+':'')+x.delta}).join('; '),
   'Повторный замер позволяет увидеть динамику, но сам по себе не объясняет, почему она произошла. Смотри на изменения вместе с событиями и действиями за период.',
   'Для каждой изменившейся сферы запиши, что конкретно стало иначе в повседневной жизни и какое действие или обстоятельство могло повлиять. Отдельно отметь, что хочешь сохранить.');
 }
 var betrayal=profileOf('selfBetrayal'),betray= obj(betrayal.betray||betrayal.betrayWheel);
 var picked=arr(betray.picked),betrayItems=arr(betray.items||betray.answers);
 if(picked.length||betrayItems.length){
  recommend('self-alignment','В каких ситуациях ты отодвигаешь свои желания на второй план',
   'Круг тени и опоры · отмеченные ситуации: '+(picked.length?picked.join(', '):betrayItems.length+' ответов'),
   'Это отмеченные тобой ситуации, а не вывод о характере. Они показывают места, где полезно проверить, совпадает ли твое действие с тем, что для тебя важно.',
   'Выбери один недавний эпизод. Что ты хотел(а), что в итоге сделал(а), чего пытался(ась) избежать и какой небольшой вариант позволил бы учесть и себя, и реальные обстоятельства?');
 }
 var ct=profileOf('criticalThinking').ctTest||{},ctScales=scaleSignals(ct);
 if(ctScales.length){
  var ctop=ctScales.slice(0,2);
  recommend('thinking-check','Как проверять свои выводы перед действием',
   'Критическое мышление · '+ctop.map(function(x){return (x.name||x.id)+' · уровень '+x.level}).join('; '),
   'В результатах выделились темы, по которым стоит внимательнее проверять интерпретации. Это не оценка интеллекта, а подсказка, где полезна дополнительная проверка фактов.',
   'Перед важным решением раздели запись на четыре строки: ситуация, моя интерпретация, факты за и против, альтернативное объяснение. После этого выбери небольшой проверяемый шаг.');
 }
 var sw=profileOf('selfWorth').selfWorth||{},swScales=scaleSignals(sw);
 if(swScales.length){
  recommend('self-worth','Как поддерживать собственную ценность в выборе',
   'Самоценность · '+swScales.slice(0,2).map(function(x){return (x.name||x.id)+' · уровень '+x.level}).join('; '),
   'Эти шкалы отражают твои ответы в конкретных формулировках. Они не определяют твою ценность, а показывают темы, к которым можно отнестись внимательнее.',
   'В одной ситуации, где ты обычно обесцениваешь свой выбор, сформулируй: чего я хочу, что для меня допустимо и какой ответ я могу дать без оправданий.');
 }
 var resp=profileOf('responsibility').respTest||{},respScales=scaleSignals(resp);
 if(respScales.length){
  recommend('responsibility-boundary','Разделять свою ответственность и чужую',
   'Исследование ответственности · '+respScales.slice(0,2).map(function(x){return (x.name||x.id)+' · уровень '+x.level}).join('; '),
   'Ответы выделяют темы распределения ответственности. Важно не брать на себя чужое и не отказываться от своей части там, где ты действительно можешь влиять.',
   'Разбери одну текущую задачу на три части: что зависит от меня, что зависит от другого человека, что определяется внешними условиями. Выбери только свой следующий шаг.');
 }
 if(imFamilies.length&&protective.length){
  cross.push({label:'Фоновое состояние и внутренние механизмы',status:'compared',text:'Обе карты содержат повторяющиеся темы. Совпадение помогает выбрать вопрос для самопроверки, но не доказывает причинно-следственную связь.'});
 }
 var activeDefs=arr(root.GResearchLedger&&root.GResearchLedger.definitions?root.GResearchLedger.definitions():[]).filter(function(d){return d.active!==false});
 var completedRows=activeDefs.filter(function(d){var r=rows[d.id];return !!(r&&r.raw&&((r.raw.profile&&Object.keys(r.raw.profile).length)||(r.raw.modules&&Object.keys(r.raw.modules).length)||Object.keys(r.raw).length))||!!(r&&r.result&&Object.keys(r.result).length)});
 var coverage={completed:completedRows.length,total:activeDefs.length};
  function names(a){return arr(a).map(function(x){return String(x&&(x.name||x.title||x.value)||x||'').trim()}).filter(Boolean)}
  function overlap(a,b){var aa=names(a),bb=names(b);return aa.filter(function(x){return bb.some(function(y){return x.toLowerCase()===y.toLowerCase()})})}
  var sameBgIm=overlap(protective,imFamilies),sameValuesNeeds=overlap(vprior,brep);
  var count=[protective.length,resources.length,imFamilies.length,vprior.length,brep.length,hasAxisEvidence?1:0,assessmentRows.length].filter(function(x){return x>0}).length;
  var hero={summary:'В разборе соединены сохраненные результаты разных исследований. Важны повторяющиеся темы и то, как разные стороны твоих ответов дополняют друг друга.',pattern:'',support:'',tension:'',confidence:count>=3?'Вывод опирается на несколько разных исследований.':'Картина пока точечная: показано только то, для чего уже есть данные.'};
  var patterns=[];if(protective.length)patterns.push('В разных жизненных сферах чаще повторяются темы «'+names(protective).join('», «')+'»');if(imFamilies.length)patterns.push('во внутреннем механизме отдельно проявились «'+names(imFamilies).join('», «')+'»');if(patterns.length)hero.pattern=patterns.join('; ')+'. Это повторяющиеся ответы, а не установленная причина поведения.';
  var supports=[];if(resources.length)supports.push('ресурсные опоры: '+names(resources).join(', '));if(vprior.length)supports.push('важные ориентиры: '+names(vprior).join(', '));if(supports.length)hero.support='В этой же карте есть то, на что можно опереться: '+supports.join('; ')+'.';
  if(sameBgIm.length)cross.push({label:'Совпадение фоновых реакций и внутреннего механизма',status:'matched',text:'В обоих независимых исследованиях буквально повторилась тема «'+sameBgIm.join('», «')+'». Это подтверждает повторяемость темы, но не доказывает причинную связь.'});else if(protective.length&&imFamilies.length)cross.push({label:'Фоновое состояние и внутренние механизмы',status:'compared',text:'Оба исследования заполнены, но ведущие темы не совпали по названию. Это две отдельные стороны ответов, их нельзя выдавать за одно и то же.'});
  if(sameValuesNeeds.length)cross.push({label:'Совпадение ориентиров и потребностей',status:'matched',text:'В карте ценностей и исследовании вторичных выгод повторилась тема «'+sameValuesNeeds.join('», «')+'». Это значимость темы в двух исследованиях, но не доказательство внутреннего конфликта.'});else if(vprior.length&&brep.length)cross.push({label:'Ориентиры и потребности',status:'compared',text:'Осознанные приоритеты и повторившиеся потребности представлены в обоих исследованиях. Прямого совпадения названий нет, поэтому нельзя объявлять конфликт или скрытую причину.'});
  hero.tension=sameValuesNeeds.length?'Одна тема повторилась среди ориентиров и потребностей. Это может быть точкой опоры, а не обязательно противоречием.':(vprior.length&&brep.length?'Ориентиры и потребности дают разные срезы. Их различие важно учитывать, но оно не доказывает внутренний конфликт.':'');
  if(protective.length&&resources.length&&vprior.length)hero.summary='В твоих ответах одновременно видны повторяющиеся способы реагирования, ресурсные опоры и собственные ориентиры. Задача не в том, чтобы «исправить себя», а в том, чтобы использовать доступные ресурсы и выбирать действия, которые согласуются с важным для тебя.';else if(patterns.length)hero.summary='В нескольких ответах проявляется повторяющийся рисунок реакций. Он описывает привычный способ встречать события, но не определяет тебя целиком. Ниже отдельно показаны механизм, опоры и направления выбора — только там, где для них есть данные.';else if(vprior.length)hero.summary='Пока наиболее отчетливо проявились твои ориентиры. Это основа для выбора, но данных недостаточно, чтобы уверенно описывать весь привычный сценарий.';else if(!count)hero.summary='Пока недостаточно сохраненных результатов для цельной персональной картины. Пустые места не заполняются догадками.';
  var firstMove=null;if(protective.length&&resources.length)firstMove={title:'Соедини опору с новым выбором',action:'Когда заметишь знакомую реакцию, выбери одну ресурсную опору ('+names(resources).slice(0,2).join(', ')+') и используй ее до привычного ответа. Затем выбери небольшой поступок, который соответствует твоему намерению.',basis:'Фоновое состояние и ресурсные опоры'};else if(protective.length&&vprior.length)firstMove={title:'Проверь выбор через свои ориентиры',action:'В ситуации, где обычно включается знакомая реакция, назови два возможных действия. Выбери то, которое лучше согласуется с важными ориентирами ('+names(vprior).slice(0,2).join(', ')+'), и сделай первый небольшой шаг.',basis:'Фоновое состояние и система ценностей'};else if(resources.length)firstMove={title:'Используй уже найденную опору',action:'Выбери ресурсную тему ('+names(resources).slice(0,2).join(', ')+') и в ближайшие сутки переведи ее в конкретное действие. Отметь, что изменилось.',basis:'Ресурсные проявления фонового состояния'};else if(vprior.length)firstMove={title:'Сделай ориентир критерием выбора',action:'Перед ближайшим решением выбери один приоритет ('+names(vprior).slice(0,2).join(', ')+') и проверь, какой вариант ему соответствует. Начни с небольшого обратимого шага.',basis:'Система ценностей'};

  return {version:3,updatedAt:Date.now(),categories:categories,crossChecks:cross,recommendations:recommendations,coverage:coverage,hero:hero,firstMove:firstMove,note:'Разбор строится только по сохраненным ответам основного маршрута. Каждый вывод показывает основание и следующий проверяемый шаг. Это карта самоисследования, не диагноз и не окончательное объяснение личности.'};
}
function refresh(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});P.personalSynthesis=build(P);return P.personalSynthesis}
root.GPersonalSynthesis={build:build,refresh:refresh};
})(window);