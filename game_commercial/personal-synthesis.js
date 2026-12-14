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
 Object.keys(fieldSources).forEach(function(id){fieldSources[id].forEach(function(k){delete evidenceProfile[k]})});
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
 profile:{label:'Профиль реагирования',status:hasAxisEvidence||leading.length||imFamilies.length||assessmentRows.length?'emerging':'insufficient',summary:hasAxisEvidence?'Собраны предпочтения по четырем осям взаимодействия. Это рабочий профиль способов выбора, не фиксированный психотип.':leading.length||assessmentRows.length||imFamilies.length?'Есть отдельные карты реакций, ответственности, рассуждения и самоценности. Их нужно сопоставлять по конкретным ситуациям, не сводя к одному ярлыку.':'Пока недостаточно результатов для сводного профиля.',axes:axisRows,assessments:assessmentRows.map(function(x){return {label:x.label,status:x.data.status||'saved',leading:x.data.leadingScales||[],answered:x.data.answeredCount||0}}),firstSettings:leading,innerMechanisms:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:['Профиль взаимодействия','Первые настройки','Зазеркалье'].filter(function(n){return n==='Профиль взаимодействия'&&hasAxisEvidence||n==='Первые настройки'&&leading.length||n==='Зазеркалье'&&imFamilies.length}).concat(assessmentRows.map(function(x){return x.label}))},
 background:{label:'Ведущее фоновое состояние',status:protective.length?'supported':'insufficient',summary:protective.length?'Чаще проявлялись: '+protective.map(function(x){return x.name}).join(', ')+'. Ресурсные опоры: '+(resources.map(function(x){return x.name}).join(', ')||'пока не выделены')+'.':'Исследование фоновых состояний пока не собрано или не содержит достаточных данных.',leading:protective,resources:resources,evidence:protective.length?['Ведущее фоновое состояние']:[]},
 values:{label:'Приоритеты ценностей',status:vr.raw||vprior.length?'supported':'insufficient',summary:vr.raw?'Осознанный ориентир: '+(vraw.goal||'не указан')+'. Повторяющиеся приоритеты вне выбранной сферы: '+(vprior.join(', ')||'пока не выделены')+'.':vprior.length?'Ранее сохраненные ориентиры: '+vprior.join(', ')+'. Новая карта ценностей еще не собрана.':'Исследование системы ценностей пока не сохранено.',goal:vraw.goal||'',sphere:vraw.goalSphere==null?'':vraw.goalSphere,goalTags:arr(vres.goalTags),priorities:vprior,evidence:vr.raw?['Система ценностей']:[]},
 benefits:{label:'Вторичные выгоды и защитные функции',status:br.raw?'emerging':'insufficient',summary:!br.raw?'Исследование вторичных выгод пока не сохранено.':brep.length?'В нескольких группах потребностей повторились возможные защитные функции: '+brep.map(function(x){return x.name||x.key}).join(', ')+'. Это гипотезы для проверки, а не доказанные причины поведения.':'Ответы собраны, но устойчивого повторения одной защитной функции в разных группах потребностей пока не выявлено.',needs:arr(bres.needs),branches:bbranches,repeated:brep,externalLimits:external,reality:reality?{signal:reality.signal,answer:reality.answer||''}:null,evidence:br.raw?['Вторичные выгоды']:[]}
 };
 var cross=[];if(categories.background.status==='supported'&&categories.profile.status!=='insufficient')cross.push({label:'Фон и реакции',status:'compared',text:'Обе карты доступны для сопоставления. Совпадение не трактуется как доказательство причины.'});
 if(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')cross.push({label:'Ценности и потребности',status:'compared',text:'Осознанные ориентиры и потребности цели собраны отдельно; конфликт не объявляется без прямого смыслового соответствия.'});
  /* Персональный РАЗБОР: каждый вывод связан с конкретной строкой реестра.
     Не использует формулировки желаний и не превращает гипотезы в факты. */
 var recommendations=[];
 function recommend(id,title,basis,meaning,action,confidence){
  recommendations.push({id:id,title:title,basis:basis,meaning:meaning,action:action,confidence:confidence||'по ответам исследования'});
 }
 if(protective.length){
  recommend('background-pattern','Что повторяется в твоих реакциях',
   'Ведущее фоновое состояние · '+protective.map(function(x){return x.name}).join(', '),
   'Эти способы реагирования чаще других проявились в ответах. Это описание повторяющегося рисунка, а не характеристика личности и не объяснение всех ситуаций.',
   'В течение недели отмечай один конкретный эпизод: что произошло, что ты почувствовал(а), как отреагировал(а) и какие факты были вокруг. Отдельно замечай ситуации, где привычная реакция не включилась.');
 }
 if(resources.length){
  recommend('resources','На что ты уже можешь опираться',
   'Ведущее фоновое состояние · ресурсные опоры: '+resources.map(function(x){return x.name}).join(', '),
   'В ответах есть повторяющиеся ресурсные темы. Их можно использовать как доступные способы поддержать себя, а не ждать, пока появится идеальное состояние.',
   'Выбери одну ресурсную тему и запланируй на ближайшие три дня по одному небольшому действию, в котором она проявляется.');
 }
 if(vprior.length){
  recommend('values','Что для тебя действительно важно',
   'Система ценностей'+(vr.raw?' · сохраненная карта':' · ранее сохраненные ориентиры'),
   'В приоритетах выделяются: '+vprior.join(', ')+'. Эти ориентиры могут служить критерием выбора, когда несколько вариантов кажутся одинаково привлекательными.',
   'Перед важным решением спроси себя: какой вариант лучше согласуется с этими ориентирами и какую небольшую проверку можно сделать без необратимых обязательств?');
 }
 if(brep.length){
  recommend('benefits','Что может удерживать привычный способ действий',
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
 var coverage={completed:Object.keys(rows).filter(function(k){return rows[k]&&rows[k].raw&&Object.keys(rows[k].raw).length}).length,total:Object.keys(rows).length};
  return {version:2,updatedAt:Date.now(),categories:categories,crossChecks:cross,recommendations:recommendations,coverage:coverage,note:'Разбор строится только по сохраненным ответам основного маршрута. Каждый вывод показывает основание и следующий проверяемый шаг. Это карта самоисследования, не диагноз и не окончательное объяснение личности.'};
}
function refresh(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});P.personalSynthesis=build(P);return P.personalSynthesis}
root.GPersonalSynthesis={build:build,refresh:refresh};
})(window);