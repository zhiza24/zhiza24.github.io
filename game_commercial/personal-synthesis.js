/* Единая накопительная карта смысловых категорий игрока. Не ставит диагноз и не выводит причины без подтверждающих ответов. */
(function(root){'use strict';
function arr(x){return Array.isArray(x)?x:[]} function obj(x){return x&&typeof x==='object'?x:{}}
function topFamilies(group,profiles,limit,fallback,expected){var all=arr(group&&group.families);if(!all.length){var source=arr(fallback),profiled=source.filter(function(x){return x&&obj(profiles[x.id]).group===expected});if(profiled.length)all=profiled;else{var ids=arr(group&&group.leaders);all=ids.map(function(id){return source.filter(function(x){return x&&x.id===id})[0]}).filter(Boolean)}}all=all.filter(function(x){return x&&Number(x.points||0)>0});var maxPoints=all.reduce(function(n,x){return Math.max(n,Number(x.points||0))},0);all.sort(function(a,b){return Number(b.points||0)-Number(a.points||0)||Number(b.picks||0)-Number(a.picks||0)||arr(b.spheres).length-arr(a.spheres).length||String(a.id).localeCompare(String(b.id))});return all.slice(0,limit||3).map(function(f){var p=obj(profiles[f.id]),pct=expected==='protective'?(f.sharePercent!=null?Number(f.sharePercent):(maxPoints?Math.round(Number(f.points||0)/maxPoints*100):0)):(f.intensity!=null?Number(f.intensity):(Number(f.maxPoints)>0?Math.round(Number(f.points||0)/Number(f.maxPoints)*100):0));return {id:f.id,name:p.title||f.title||f.name||f.id,points:Number(f.points||0),percent:Math.max(0,Math.min(100,Math.round(pct||0))),spheres:arr(f.spheres),summary:p.summary||p.description||'',manifestations:arr(p.manifestations),cost:p.cost||'',direction:p.direction||'',group:p.group||''}})}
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
 var rows=ledgerRows,bp=obj(P.backgroundProfile),bg=obj(bp.backgroundState),bgProfiles=obj(root.GBGS16&&root.GBGS16.PROFILES);
 var protective=topFamilies(obj(obj(bg.groups).protective),bgProfiles,3,bg.families,'protective'),resources=topFamilies(obj(obj(bg.groups).resource),bgProfiles,3,bg.families,'resource');
 var interact=obj(P.interact),axes=obj(interact.axes),axisRows=Object.keys(axes).map(function(k){var a=obj(axes[k]);return {name:k,label:a.label||a.status||'Пока не определено',status:a.status||'unknown',answered:Number(a.answered||0),directional:Number(a.directionalAnswers||0),contextual:Number(a.contextualAnswers||0)}});
 var fs=obj(P.firstSet),outcome=obj(fs.outcome),leading=arr(fs.leading||fs.lead||outcome.leading);
 var assessmentRows=[{label:'Ответственность',data:obj(P.respTest)},{label:'Критическое мышление',data:obj(P.ctTest)},{label:'Самоценность',data:obj(P.selfWorth)}].filter(function(x){return Object.keys(x.data).length>0;});
 var im=obj(obj(P.innerMechanism).result),imFamilies=arr(im.families).filter(function(x){return x&&x.answered>=3&&Number(x.score||0)>0});
 var vr=obj(rows.valuesMain),vraw=obj(vr.raw),vres=obj(vr.result);if(vraw.calculationVersion!=null&&Number(vraw.calculationVersion)!==3){vraw={};vres={}}var valueNames={achievement:'достижение и результат',autonomy:'свобода и самостоятельность',connection:'близость и принадлежность',security:'предсказуемость и сохранение привычного уклада',mastery:'мастерство и компетентность',novelty:'новизна и исследование',authenticity:'подлинность и самовыражение',contribution:'польза и вклад',recovery:'покой и восстановление',recognition:'признание и влияние',integrity:'внутренние принципы',legacy:'долгосрочный смысл'},innerRows=arr(vres.inner).slice().sort(function(a,b){return Number(b.count||0)-Number(a.count||0)}).slice(0,5).map(function(x){return {id:x.value||x.id||'',name:x.name||valueNames[x.value||x.id]||x.value||x.id||'',count:Number(x.count||0)}}),vprior=innerRows.map(function(x){return x.name}).filter(Boolean),goalTags=arr(vres.goalTags),goalAnswer=arr(vraw.answers).filter(function(x,i){return i===Number(vraw.goalSphere)} )[0]||null,goalValueNames=goalTags.map(function(x){return valueNames[x]||x}),vEvidence=obj(vraw.evidence),vDecision=obj(vEvidence.realDecision),vAllocation=obj(vEvidence.resourceAllocation),vPattern=obj(vEvidence.currentPattern),vPrice=obj(vEvidence.choicePrice);
 var valueExamples=innerRows.map(function(v){return {name:v.name,count:v.count,answers:arr(vraw.answers).filter(function(a,i){return a&&a.tag===v.id&&i!==Number(vraw.goalSphere)}).slice(0,2).map(function(a){return {sphere:a.sphere||'',answer:a.answer||'',value:a.value||''}})}}).filter(function(x){return x.answers.length});

 var br=obj(rows.benefitMain),braw=obj(br.raw),bres=obj(br.result),ba=obj(bres.analysis),brep=arr(ba.convergences),bbranches=arr(ba.branches),bcontext=arr(ba.contextSpecific);
 var reality=arr(braw.answers).filter(function(x){return x&&x.id==='reality'})[0]||ba.reality||null;
 var external=!!(ba.externalLimits||(reality&&(reality.signal==='external_limits'||/external|outside|limit/i.test(String(reality.signal||'')))));
 var blockerSignals={achievement:['certainty','certainty_first','predictability','preserve_order','perfection','proof_first','wait_for_capacity','all_or_nothing','prepare','defer'],autonomy:['preserve_role','approval','avoid_conflict','avoid_disapproval','coordination_first','avoid_obligation','preserve_order'],connection:['self_reliance','withdraw','avoid_conflict','avoid_disapproval','preserve_role','protect_connection','family_harmony'],security:['certainty','certainty_first','predictability','preserve_order','security_margin','transition_safety','reversible','defer'],mastery:['perfection','proof_first','prepare','wait_for_capacity'],novelty:['certainty','predictability','preserve_order','transition_safety','defer'],authenticity:['adapt_to_audience','approval','preserve_role','stay','proof_first'],contribution:['duty','wait_for_capacity','all_or_nothing','recovery_first'],recovery:['duty','perfection','all_or_nothing','wait_for_capacity','sustainable_effort'],recognition:['stay','approval','avoid_disapproval','proof_first','tolerate_evaluation'],integrity:['avoid_conflict','approval','adapt_to_audience'],legacy:['preserve_order','identity_continuity','certainty']};
 var benefitLinks=[];goalTags.forEach(function(tag){brep.forEach(function(sig){if(arr(blockerSignals[tag]).indexOf(sig.key)>=0)benefitLinks.push({goalTag:tag,goalName:valueNames[tag]||tag,signal:sig})})});
 var hasAxisEvidence=axisRows.some(function(x){return x.status!=='insufficient'&&x.status!=='unknown'});
 var categories={
 profile:{label:'Профиль реагирования',status:hasAxisEvidence||leading.length||imFamilies.length||assessmentRows.length?'emerging':'insufficient',summary:hasAxisEvidence?'В ответах проявились особенности того, как ты выбираешь, взаимодействуешь и реагируешь в разных обстоятельствах.':leading.length||assessmentRows.length||imFamilies.length?'В карте есть результаты о способах реагирования, ответственности, рассуждения и самоценности.':'Пока недостаточно результатов для этого раздела.',axes:axisRows,assessments:assessmentRows.map(function(x){return {label:x.label,status:x.data.status||'saved',leading:x.data.leadingScales||[],answered:x.data.answeredCount||0}}),firstSettings:leading,innerMechanisms:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:['Профиль взаимодействия','Первые настройки','Зазеркалье'].filter(function(n){return n==='Профиль взаимодействия'&&hasAxisEvidence||n==='Первые настройки'&&leading.length||n==='Зазеркалье'&&imFamilies.length}).concat(assessmentRows.map(function(x){return x.label}))},
 background:{label:'Три ведущих фоновых состояния',status:protective.length?'supported':'insufficient',summary:protective.length?'Фоновое состояние часто становится причиной того, с каким финальным ощущением ты выходишь из любой жизненной ситуации. События могут быть разными, но внутренний фон влияет на то, как ты их воспринимаешь, чего ожидаешь и к какому ощущению приходишь. Твои три ведущих состояния по убыванию выраженности: '+protective.map(function(x,i){return (i+1)+'. '+x.name}).join('; ')+'.':'',leading:protective,resources:resources,evidence:protective.length?['Ведущее фоновое состояние']:[]},
 values:{label:'Ценностные ориентиры и реальные решения',status:innerRows.length||Object.keys(vEvidence).length?'supported':'insufficient',summary:(vraw.goal?'Ты выбрал(а) цель «'+vraw.goal+'»'+(goalValueNames.length?' и связал(а) ее с ориентирами: '+goalValueNames.join(', '):'')+'. ':'')+(innerRows.length?'В ответах по другим сферам проявились повторяющиеся приоритеты: '+innerRows.slice(0,3).map(function(x){return x.name+' ('+x.count+' из 11 сфер)' }).join(', ')+'. ':'')+(vDecision.label?'В реальном решении за последние 6–12 месяцев: '+vDecision.label+(vDecision.details?' — '+vDecision.details:'')+'. ':'')+(vAllocation.label?'Регулярное распределение ресурсов: '+vAllocation.label+'. ':'')+(vPattern.label?'Текущие действия: '+vPattern.label+'. ':'')+(vPrice.label?(vPrice.code==='no_loss_required'?'Ты не считаешь, что ради цели обязательно нужно что-то терять: '+vPrice.label+'. ':'Труднее всего было бы потерять: '+vPrice.label+'. '):'') ,goal:vraw.goal||'',goalSphere:vraw.goalSphere,goalTags:goalTags,goalNames:goalValueNames,goalAnswer:goalAnswer?{sphere:goalAnswer.sphere||'',answer:goalAnswer.answer||'',value:goalAnswer.value||''}:null,priorities:vprior,inner:innerRows,examples:valueExamples,conflict:vres.conflict||'',realDecision:vDecision,resourceAllocation:vAllocation,currentPattern:vPattern,choicePrice:vPrice,evidence:(innerRows.length?['Система ценностей']:[]).concat(Object.keys(vEvidence).length?['Реальные решения и цена выбора']:[])},
 benefits:{label:'Вторичные выгоды — что удерживает прежний сценарий',status:br.raw&&Object.keys(br.raw).length?'supported':'insufficient',summary:!(br.raw&&Object.keys(br.raw).length)?'':brep.length?'Ты хочешь: «'+(braw.goal||ba.goal||'')+'». В исследовании вторичных выгод в нескольких выбранных тобой потребностях повторились функции: '+brep.map(function(x){return x.name||x.key}).join(', ')+'. Это то, что привычный способ выбора может помогать сохранить или не допустить. Внутри может одновременно звучать желание получить новый результат и необходимость не потерять то, что дает прежняя ситуация.':'Ты хочешь: «'+(braw.goal||ba.goal||'')+'». В ответах проявились отдельные функции и потребности, которые важно учитывать на пути к этому результату. Пока они не повторились в нескольких ветвях, поэтому показываем их отдельно, не превращая единичный ответ в общую причину.',goal:braw.goal||ba.goal||'',needs:arr(bres.needs),primaryNeeds:arr(ba.primaryNeeds),branches:bbranches,repeated:brep,contextSpecific:bcontext,externalLimits:external,reality:reality?{signal:reality.signal,answer:reality.answer||''}:null,alternative:ba.alternative||null,cost:ba.cost||null,behavior:ba.behavior||null,evidence:br.raw?['Вторичные выгоды']:[]}
 };
 categories.mechanism={label:'Внутренний механизм и автоматические реакции',status:imFamilies.length?'supported':'insufficient',summary:imFamilies.length?'В исследовании внутреннего механизма повторились темы: '+imFamilies.map(function(x){return x.name}).join(', ')+'. Их важно рассматривать вместе с конкретными ситуациями: что запускает реакцию, как ты ее объясняешь себе, что чувствуешь и что делаешь дальше.':'',families:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:imFamilies.length?['Зазеркалье']:[]};
 categories.selfRelation={label:'Самоценность и границы ответственности',status:assessmentRows.length?'emerging':'insufficient',summary:assessmentRows.length?'В собранных исследованиях есть отдельные результаты по темам: '+assessmentRows.map(function(x){return x.label}).join(', ')+'. Они помогают увидеть, как ты относишься к себе и распределяешь ответственность в конкретных ситуациях, но не определяют твою ценность.':'',assessments:assessmentRows.map(function(x){return {label:x.label,status:x.data.status||'saved',leading:x.data.leadingScales||[],answered:x.data.answeredCount||0}}),evidence:assessmentRows.map(function(x){return x.label})};
 categories.tensions={label:'Главное противоречие',status:(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?'supported':'insufficient',summary:benefitLinks.length?'Ты сознательно стремишься к результату «'+(vraw.goal||braw.goal||'')+'» и связываешь его с ценностью «'+benefitLinks[0].goalName+'». Но в исследовании вторичных выгод повторилась функция «'+benefitLinks[0].signal.name+'»: '+(benefitLinks[0].signal.protection||benefitLinks[0].signal.detail||'она помогает сохранить привычные условия')+'. Получается столкновение: одна часть тебя направлена к новому результату, а привычный сценарий продолжает сохранять условие, которое мешает сделать следующий шаг.':(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?'Твои повторяющиеся ценностные приоритеты: '+vprior.slice(0,3).join(', ')+'. Вторичные выгоды, выявленные в исследовании: '+(brep.map(function(x){return x.name||x.key}).join(', ')||'отдельные защитные функции')+'. Это две стороны одного выбора: что для тебя действительно важно и что привычная ситуация помогает сохранить.':'',evidence:(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')?['Система ценностей','Вторичные выгоды']:[]};
 var cross=[];
 if(categories.background.status==='supported'&&(categories.profile.status!=='insufficient'||imFamilies.length)){var sameBgIm=protective.filter(function(x){return imFamilies.some(function(y){return String(y.name||'').toLowerCase()===String(x.name||'').toLowerCase()})});cross.push({label:'Фон и реакции',status:sameBgIm.length?'matched':'compared',text:sameBgIm.length?'Состояние «'+sameBgIm.map(function(x){return x.name}).join('», «')+'» проявилось и в фоновой карте, и в исследовании внутренних механизмов.':'Три ведущих фоновых состояния показывают, какое финальное ощущение часто формируется в разных ситуациях. Другие исследования раскрывают, какие реакции и способы выбора могут включаться под влиянием этого фона.'})}
 if(categories.values.status==='supported'&&categories.benefits.status!=='insufficient'){
  if(benefitLinks.length){cross.push({label:'Ценности и вторичные выгоды',status:'matched',text:'Ты сознательно выбрал(а) направление «'+(vraw.goal||'')+'» и связанные с ним ценности: '+goalValueNames.join(', ')+'. Одновременно исследование вторичных выгод выявило повторяющуюся функцию «'+benefitLinks[0].signal.name+'»: '+(benefitLinks[0].signal.protection||benefitLinks[0].signal.detail||'она помогает сохранить привычные условия')+'. Это конкретное место столкновения: желаемый результат требует движения к '+benefitLinks[0].goalName+', а привычный сценарий продолжает защищать то, что мешает этому движению.'})}
  else{cross.push({label:'Ценности и вторичные выгоды',status:'compared',text:'В системе ценностей повторялись приоритеты: '+vprior.slice(0,3).join(', ')+'. В исследовании вторичных выгод отдельно проявились функции: '+(brep.map(function(x){return x.name||x.key}).join(', ')||'потребности в отдельных ситуациях')+'. Они показывают, что для тебя важно не только получить желаемое, но и что привычный сценарий помогает сохранить. В этой паре пока нет прямого совпадения, поэтому не приписываем одному результату роль причины другого.'})}
 }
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
 if(vprior.length||Object.keys(vEvidence).length){
  recommend('values','Твои ценностные ориентиры',
   'Система ценностей'+(vr.raw?' · сохраненная карта':' · ранее сохраненные ориентиры'),
   'В ответах по разным сферам выделяются: '+vprior.join(', ')+'. Реальные решения и распределение ресурсов показывают, насколько эти приоритеты поддерживаются поступками. Используй это сопоставление как критерий следующего выбора.',
   'Перед важным решением спроси себя: какой вариант лучше согласуется с этими ориентирами и какую небольшую проверку можно сделать без необратимых обязательств?');
 }
 if(brep.length){
  recommend('benefits','Что привычный сценарий может для тебя сохранять',
   'Вторичные выгоды · повторяющиеся темы: '+brep.map(function(x){return x.name||x.key}).join(', '),
   'В нескольких группах ответов повторились возможные защитные функции. Это гипотезы о том, что привычный способ может сохранять; они не доказывают причину поведения.',
   'Возьми один недавний эпизод и проверь: что этот способ помог сохранить, какая потребность за ним стояла и каким безопасным другим способом можно удовлетворить эту потребность?');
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
  var sameBgIm=overlap(protective,imFamilies);
  var count=[protective.length,resources.length,imFamilies.length,innerRows.length,brep.length,hasAxisEvidence?1:0,assessmentRows.length].filter(function(x){return x>0}).length;
  var hero={summary:'',pattern:'',support:'',tension:'',confidence:count>=3?'Вывод собран из сохраненных результатов нескольких исследований.':'Вывод показывает только те результаты, которые действительно сохранены в учетной таблице.'};
  if(protective.length)hero.pattern='Три ведущих фоновых состояния по убыванию: '+protective.map(function(x,i){return (i+1)+'. '+x.name+' — '+x.percent+'%'}).join('; ')+'.';
  if(resources.length)hero.support='Ресурсные состояния, на которые можно опереться: '+resources.map(function(x){return x.name}).join(', ')+'.';
  if(innerRows.length)hero.tension='Повторяющиеся ценностные приоритеты в ответах по разным сферам: '+innerRows.slice(0,3).map(function(x){return x.name+' ('+x.count+')'}).join(', ')+'.';
  if(benefitLinks.length)hero.tension+=' При этом вторичная выгода «'+benefitLinks[0].signal.name+'» может удерживать привычный сценарий и гасить движение к осознанной цели «'+(vraw.goal||'')+'».';
  else if(brep.length)hero.tension+=' В исследовании вторичных выгод повторились: '+brep.map(function(x){return x.name||x.key}).join(', ')+'. Это показывает, что привычная ситуация может сохранять для тебя важные условия, даже когда ты хочешь перемен.';
  var pieces=[];
  if(protective.length)pieces.push('Фоновое состояние часто определяет финальное ощущение, с которым ты выходишь из жизненной ситуации. Три ведущих фона: '+protective.map(function(x){return x.name}).join(', '));
  if(innerRows.length)pieces.push('выборы вне цели показали повторяющиеся приоритеты: '+innerRows.slice(0,3).map(function(x){return x.name}).join(', '));
  if(brep.length)pieces.push('вторичные выгоды показывают, что привычный сценарий помогает сохранять: '+brep.map(function(x){return x.name||x.key}).join(', '));
  if(vraw.goal||braw.goal)pieces.push('исследуемая цель: «'+(braw.goal||vraw.goal)+'»');
  if(vDecision.label)pieces.push('реальное решение за последние 6–12 месяцев: '+vDecision.label);
  if(vAllocation.label)pieces.push('куда регулярно направляются ресурсы: '+vAllocation.label);
  if(vPattern.label)pieces.push('что поддерживают текущие действия: '+vPattern.label);
  if(vPrice.label)pieces.push('цена другого выбора: '+vPrice.label);
  hero.summary=pieces.length?'Собранные исследования показывают, как заявленные цели, повторяющиеся приоритеты, реальные действия и защитные функции соотносятся между собой: '+pieces.join('; ')+'. Вместе эти результаты помогают увидеть, почему желание может не переходить в результат и какое внутреннее условие продолжает удерживать прежний ход событий.':'Здесь появятся персональные выводы после сохранения результатов исследований.';
  var firstMove=null;
  if(benefitLinks.length)firstMove={title:'Измени условие, которое удерживает прежний сценарий',action:'Твоя цель — «'+(vraw.goal||braw.goal||'')+'». В исследовании повторилась функция «'+benefitLinks[0].signal.name+'». Найди способ учесть эту потребность или защиту, не отказываясь от самой цели: '+(benefitLinks[0].signal.way||benefitLinks[0].signal.protection||'определи безопасный небольшой шаг к результату')+'.',basis:'Система ценностей + Вторичные выгоды · '+benefitLinks[0].goalName+' / '+benefitLinks[0].signal.name};
  else if(protective.length&&resources.length)firstMove={title:'Используй ресурс в момент включения фонового состояния',action:'Когда узнаешь знакомое финальное ощущение, назови состояние, которое сейчас включилось: '+protective[0].name+'. Затем сознательно обратись к своей ресурсной опоре: '+resources[0].name+'. Сделай один поступок из этого ресурсного состояния.',basis:'Три ведущих фоновых состояния и ресурсные результаты'};
  else if(protective.length&&innerRows.length)firstMove={title:'Сверь реакцию с тем, что для тебя действительно важно',action:'Когда включается «'+protective[0].name+'», проверь, не уводит ли эта реакция от ценностных ориентиров, проявившихся в ответах: '+innerRows.slice(0,2).map(function(x){return x.name}).join(', ')+'. Выбери один поступок, который поддерживает эти приоритеты.',basis:'Фоновое состояние + Система ценностей'};
  else if(innerRows.length)firstMove={title:'Начни выбирать из своих выявленных приоритетов',action:'Используй повторяющиеся ценностные приоритеты — '+innerRows.slice(0,2).map(function(x){return x.name}).join(', ')+' — как критерий ближайшего решения.',basis:'Система ценностей'};



  /* Художественный разбор: три опорных результата игры —
     фоновые состояния, ценности и вторичные выгоды. Без пересказа ответов и гендерных окончаний. */
  var story={opening:'',background:[],values:[],brakes:[],connections:[],supports:[],attention:[],closing:''};
  var lead=protective[0],goalText=String(vraw.goal||braw.goal||'').trim();
  var bgGroups=obj(bg.groups),protectiveFamilies=arr(obj(bgGroups.protective).families),resourceFamilies=arr(obj(bgGroups.resource).families);
  var protectivePoints=protectiveFamilies.reduce(function(n,x){return n+Number(x&&x.points||0)},0);
  var resourcePoints=resourceFamilies.reduce(function(n,x){return n+Number(x&&x.points||0)},0);
  var resourceDominant=resources.length>0&&resourcePoints>protectivePoints;
  var balancedOrPositive=resources.length>0&&resourcePoints>=protectivePoints;

  if(protective.length){
   protective.slice(0,3).forEach(function(x,i){
    var label=['Ведущее состояние','Второе по выраженности состояние','Третье состояние'][i];
    var cleanName=String(x.name||'').replace(/[.!?…]+$/,'').trim();
    var text=label+': «'+cleanName+'».';

    if(x.summary)text+=' '+String(x.summary).replace(/[.!?]+$/,'')+'.';
    if(x.manifestations.length)text+=' В повседневности это может проявляться через '+x.manifestations.slice(0,2).join(' и ').toLowerCase()+'.';
    if(x.cost)text+=' Возможная цена такого фона: '+String(x.cost).replace(/[.!?]+$/,'').toLowerCase()+'.';
    story.background.push(text);
   });
  }
  if(goalText)story.values.push('Желаемый результат: «'+goalText+'».');
  if(goalValueNames.length)story.values.push('Смысловую опору этому желанию дают ценности: '+goalValueNames.join(', ').toLowerCase()+'.');
  if(vprior.length)story.values.push('В других жизненных сферах особенно заметны ориентиры: '+vprior.slice(0,4).join(', ').toLowerCase()+'. Именно через такие критерии оцениваются решения и желаемое качество жизни.');
  brep.slice(0,3).forEach(function(x){
   var line='Вторичная выгода: «'+(x.name||x.key)+'».';
   if(x.protection)line+=' Она помогает сохранить '+String(x.protection).replace(/[.!?]+$/,'').toLowerCase()+'.';
   else if(x.detail)line+=' '+String(x.detail).replace(/[.!?]+$/,'')+'.';
   story.brakes.push(line);
  });
  var supportKeys={
   achievement:['sustainable_effort','small_steps','commitment','self_direction','visibility','tolerate_evaluation'],
   autonomy:['self_direction','assert_boundaries','flexibility','adaptability','reversible'],
   connection:['receive_support','negotiated_support','stay_in_dialogue','renegotiate','tolerate_disagreement'],
   security:['reversible','transition','measured_commitment','sustainable_effort'],
   mastery:['exploration','small_steps','sustainable_effort','tolerate_evaluation'],
   novelty:['exploration','adaptability','flexibility','reversible'],
   authenticity:['self_direction','assert_boundaries','tolerate_disagreement','visibility'],
   contribution:['receive_support','sustainable_effort','small_steps','commitment'],
   recovery:['boundaries','sustainable_effort','measured_commitment'],
   recognition:['visibility','tolerate_evaluation','self_direction'],
   integrity:['self_direction','assert_boundaries','tolerate_disagreement'],
   legacy:['commitment','sustainable_effort','small_steps']
  };
  var supportSignals=[];
  bbranches.forEach(function(branch){arr(branch.signals).forEach(function(sig){if(sig&&sig.key&&supportSignals.every(function(x){return x.key!==sig.key}))supportSignals.push(sig)})});
  benefitLinks.forEach(function(link){
   var sig=link.signal;
   var sentence='Ценность «'+link.goalName+'» задает направление к желаемому результату. Но рядом с ней обнаружен защитный механизм «'+(sig.name||sig.key)+'»'+(sig.protection||sig.detail?' — он помогает сохранить '+(sig.protection||sig.detail).replace(/[.!?]+$/,'').toLowerCase():'')+'. Если эта защита становится обязательным условием, она может незаметно тормозить движение именно к той ценности, которая важна.';
   if(story.connections.indexOf(sentence)<0)story.connections.push(sentence);
  });
  if(!story.connections.length&&brep.length){
   story.connections.push('Вторичные выгоды показывают повторяющиеся функции привычного сценария: '+brep.slice(0,3).map(function(x){return (x.name||x.key)+(x.protection?' — '+x.protection:'')}).join('; ')+'. Пока эти функции остаются единственным способом сохранить важное, они могут удерживать от перемен, даже когда направление уже выбрано.');
  }
  if(story.connections.length&&lead){
   story.connections.unshift('Здесь встречаются два уровня одной схемы: фоновое состояние «'+lead.name+'» задает эмоциональный тон, а вторичная выгода показывает, какую важную функцию может сохранять привычный сценарий. Вместе они могут поддерживать знакомый способ жить, даже если ценности ведут в другую сторону.');
  }
  supportSignals.forEach(function(sig){
   var tags=goalTags.filter(function(tag){return arr(supportKeys[tag]).indexOf(sig.key)>=0});
   if(tags.length)story.supports.push('Ценность «'+(valueNames[tags[0]]||tags[0])+'» получает поддержку через «'+sig.name+'»: '+String(sig.detail||'этот способ действия помогает двигаться к выбранному ориентиру').replace(/[.!?]+$/,'').toLowerCase()+'.');
  });
  resources.slice(0,3).forEach(function(x){
   var t='Ресурс «'+x.name+'»';
   if(x.summary)t+=' — '+String(x.summary).replace(/[.!?]+$/,'').toLowerCase();
   story.supports.push(t+'.');
  });
  if(!story.supports.length&&supportSignals.length)story.supports=supportSignals.slice(0,2).map(function(x){return 'В ответах проявилась возможная опора «'+x.name+'»: '+String(x.detail||'ее можно использовать как ресурс движения').replace(/[.!?]+$/,'').toLowerCase()+'.'});
  if(external)story.attention.push('Отдельно отмечены внешние ограничения. Их нельзя смешивать с внутренними механизмами: если препятствие находится в обстоятельствах, одной внутренней перенастройки недостаточно.');
  if(resourceDominant){
   story.title='Как твои сильные стороны помогают складываться желаемому';
   story.opening='В этой карте заметна важная опора: ресурсные состояния выражены сильнее защитных. Это не обещание, что все будет складываться само собой. Но у тебя уже есть внутренние способы встречать ситуации и действовать так, чтобы поддерживать важное, а не только удерживать привычное.';
   story.closing='Главная задача — чаще опираться на эти качества в конкретных решениях. Когда ресурс становится не случайным состоянием, а выбранным способом действовать, желаемое получает больше пространства для воплощения.';
  }else if(balancedOrPositive){
   story.title='На что уже можно опереться';
   story.opening='В твоей карте заметны и защитные реакции, и ресурсные состояния. Это означает, что привычный сценарий — не единственный доступный способ действовать: рядом с ним уже есть качества, которые помогают выбирать иначе и поддерживать важное.';
   story.closing='Обрати внимание, какие ресурсные качества помогают тебе не застревать в привычной реакции. Чем чаще ты сознательно включаешь эту опору, тем больше решений начинает работать на желаемый результат.';
  }else if(benefitLinks.length){
   story.title='Почему желаемое может не складываться';
   story.opening='Главное здесь не в том, что желания недостаточно или не хватает силы воли. Карта показывает возможное столкновение: ценности направляют к одному, а привычный сценарий одновременно защищает то, что может мешать этому движению. Именно в этой точке желание рискует снова уступить место знакомому способу действовать.';
   story.closing='Обрати внимание не только на то, чего хочется достичь, но и на то, что привычный сценарий старается сохранить. Когда для этой потребности находится новый, более подходящий способ, ценности и действия перестают тянуть в разные стороны.';
  }else if(brep.length){
   story.title='Что привычный сценарий старается сохранить';
   story.opening='Твоя карта показывает, что фоновые состояния влияют на то, как переживаются ситуации, ценности обозначают важное направление, а повторяющиеся вторичные выгоды подсвечивают потребности, которые привычный сценарий помогает сохранить.';
   story.closing='Обрати внимание, можно ли удовлетворить эти важные потребности новым способом — без необходимости возвращаться к прежнему сценарию. Так перемены перестают выглядеть как отказ от того, что для тебя ценно.';
  }else if(protective.length&&goalValueNames.length){
   story.title='Как твой внутренний фон встречается с тем, что важно';
   story.opening='Фоновая карта показывает, из какого внутреннего состояния чаще проживаются ситуации. Ценности показывают, в какую сторону хочется направлять жизнь. Следующий ключ — увидеть, не защищает ли привычный сценарий условия, которые расходятся с этим направлением.';
   story.closing='Сопоставь ведущий фон с тем, что действительно важно. Это поможет заметить момент, когда привычная реакция начинает подменять собственный выбор.';
  }else{
   story.title='Твоя внутренняя карта';
   story.opening='Твоя внутренняя карта соединяет способы переживать ситуации, то, что для тебя важно, и качества, на которые можно опереться. Самое полезное здесь — замечать, какой из этих элементов сейчас влияет на выбор.';
   story.closing='Возвращайся к этой карте в моменты важных решений: она поможет увидеть не только привычную реакцию, но и другие доступные способы действовать.';
  }
  if(!story.connections.length&&!story.brakes.length){
   if(lead&&vprior.length){
    story.attention.push('Обрати внимание на момент, когда включается знакомый фон «'+lead.name+'». Именно в такие моменты особенно важно сверяться с тем, что для тебя по-настоящему ценно: '+vprior.slice(0,2).join(' и ').toLowerCase()+'. Не позволяй привычному ощущению автоматически решать за тебя, каким будет следующий шаг.');
   }else if(lead&&goalText){
    story.attention.push('Когда проявляется знакомый фон «'+lead.name+'», возвращай внимание к желаемому результату: «'+goalText+'». Проверь, помогает ли привычная реакция приблизиться к нему или незаметно возвращает к знакомому сценарию.');
   }else if(vprior.length){
    story.attention.push('Обрати внимание, остаются ли твои главные ориентиры — '+vprior.slice(0,3).join(', ').toLowerCase()+' — критерием повседневных решений. Именно в небольших выборах становится заметно, поддерживает ли привычный сценарий то, что для тебя действительно важно.');
   }else if(resources.length){
    story.attention.push('Обрати внимание, в каких ситуациях ты опираешься на ресурс «'+resources[0].name+'», а в каких возвращаешься к привычной реакции. Это поможет заметить, что именно меняет ход ситуации и дает больше свободы выбора.');
   }else{
    story.attention.push('Обрати внимание на повторяющийся момент между внутренней реакцией и следующим действием. Именно там появляется возможность не идти автоматически по знакомому сценарию, а выбрать то, что действительно поддерживает тебя.');
   }
  }
  return {version:4,updatedAt:Date.now(),categories:categories,crossChecks:cross,recommendations:recommendations,coverage:coverage,hero:hero,firstMove:firstMove,benefitLinks:benefitLinks,story:story};
}
function refresh(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});P.personalSynthesis=build(P);return P.personalSynthesis}
root.GPersonalSynthesis={build:build,refresh:refresh};
})(window);