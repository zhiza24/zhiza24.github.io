/* Единая накопительная карта смысловых категорий игрока. Не ставит диагноз и не выводит причины без подтверждающих ответов. */
(function(root){'use strict';
function arr(x){return Array.isArray(x)?x:[]} function obj(x){return x&&typeof x==='object'?x:{}}
function topFamilies(group,families){var ids=arr(group&&group.leaders),all=arr(families),out=[];ids.slice(0,3).forEach(function(id){var f=all.filter(function(x){return x&&x.id===id})[0];if(f)out.push({id:id,name:f.title||f.name||id,points:Number(f.points||0)})});return out}
function build(P){
 P=obj(P);var rows=obj(obj(P.researchLedger).rows),bp=obj(P.backgroundProfile),bg=obj(bp.backgroundState);
 var protective=topFamilies(obj(obj(bg.groups).protective),bg.families),resources=topFamilies(obj(obj(bg.groups).resource),bg.families);
 var interact=obj(P.interact),axes=obj(interact.axes),axisRows=Object.keys(axes).map(function(k){var a=obj(axes[k]);return {name:k,label:a.label||a.status||'Пока не определено',status:a.status||'unknown',answered:Number(a.answered||0),directional:Number(a.directionalAnswers||0),contextual:Number(a.contextualAnswers||0)}});
 var fs=obj(P.firstSet),outcome=obj(fs.outcome),leading=arr(fs.leading||fs.lead||outcome.leading);
 var im=obj(obj(P.innerMechanism).result),imFamilies=arr(im.families).filter(function(x){return x&&x.answered>=3&&Number(x.score||0)>0});
 var vr=obj(rows.valuesMain),vraw=obj(vr.raw),vres=obj(vr.result),vprior=arr(vres.inner).map(function(x){return x.name||x.value}).filter(Boolean).slice(0,5);
 var br=obj(rows.benefitMain),braw=obj(br.raw),bres=obj(br.result),ba=obj(bres.analysis),brep=arr(ba.convergences),bbranches=arr(ba.branches);
 var reality=arr(braw.answers).filter(function(x){return x&&x.id==='reality'})[0]||null;
 var external=!!(reality&&(reality.signal==='external_limits'||/external|outside|limit/i.test(String(reality.signal||''))));
 var hasAxisEvidence=axisRows.some(function(x){return x.status!=='insufficient'&&x.status!=='unknown'});
 var categories={
 profile:{label:'Профиль реагирования',status:hasAxisEvidence||leading.length||imFamilies.length?'emerging':'insufficient',summary:hasAxisEvidence?'Собраны предпочтения по четырем осям взаимодействия. Это рабочий профиль способов выбора, не фиксированный психотип.':leading.length?'Есть отдельные наблюдения по текущим реакциям; для устойчивого профиля нужны дополнительные сопоставления.':'Пока недостаточно результатов для сводного профиля.',axes:axisRows,firstSettings:leading,innerMechanisms:imFamilies.map(function(x){return {id:x.id,name:x.name,kind:x.kind,answered:x.answered,score:x.score}}),evidence:['Профиль взаимодействия','Первые настройки','Зазеркалье'].filter(function(n){return n==='Профиль взаимодействия'&&axisRows.length||n==='Первые настройки'&&leading.length||n==='Зазеркалье'&&imFamilies.length})},
 background:{label:'Ведущее фоновое состояние',status:protective.length?'supported':'insufficient',summary:protective.length?'Чаще проявлялись: '+protective.map(function(x){return x.name}).join(', ')+'. Ресурсные опоры: '+(resources.map(function(x){return x.name}).join(', ')||'пока не выделены')+'.':'Исследование фоновых состояний пока не собрано или не содержит достаточных данных.',leading:protective,resources:resources,evidence:protective.length?['Ведущее фоновое состояние']:[]},
 values:{label:'Приоритеты ценностей',status:vr.raw?'supported':'insufficient',summary:vr.raw?'Осознанный ориентир: '+(vraw.goal||'не указан')+'. Повторяющиеся приоритеты вне выбранной сферы: '+(vprior.join(', ')||'пока не выделены')+'.':'Исследование системы ценностей пока не сохранено.',goal:vraw.goal||'',sphere:vraw.goalSphere==null?'':vraw.goalSphere,goalTags:arr(vres.goalTags),priorities:vprior,evidence:vr.raw?['Система ценностей']:[]},
 benefits:{label:'Вторичные выгоды и защитные функции',status:br.raw?'emerging':'insufficient',summary:!br.raw?'Исследование вторичных выгод пока не сохранено.':brep.length?'В нескольких группах потребностей повторились возможные защитные функции: '+brep.map(function(x){return x.name||x.key}).join(', ')+'. Это гипотезы для проверки, а не доказанные причины поведения.':'Ответы собраны, но устойчивого повторения одной защитной функции в разных группах потребностей пока не выявлено.',needs:arr(bres.needs),branches:bbranches,repeated:brep,externalLimits:external,reality:reality?{signal:reality.signal,answer:reality.answer||''}:null,evidence:br.raw?['Вторичные выгоды']:[]}
 };
 var cross=[];if(categories.background.status==='supported'&&categories.profile.status!=='insufficient')cross.push({label:'Фон и реакции',status:'compared',text:'Обе карты доступны для сопоставления. Совпадение не трактуется как доказательство причины.'});
 if(categories.values.status==='supported'&&categories.benefits.status!=='insufficient')cross.push({label:'Ценности и потребности',status:'compared',text:'Осознанные ориентиры и потребности цели собраны отдельно; конфликт не объявляется без прямого смыслового соответствия.'});
 if(external)cross.push({label:'Внешние обстоятельства',status:'keep-separate',text:'Игрок отметил внешние ограничения. Они учитываются отдельно и не записываются во вторичные выгоды.'});
 return {version:1,updatedAt:Date.now(),categories:categories,crossChecks:cross,note:'Это накопительная карта самоотчетных ответов. Она описывает обнаруженные закономерности, а не диагноз или окончательное объяснение личности.'};
}
function refresh(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});P.personalSynthesis=build(P);return P.personalSynthesis}
root.GPersonalSynthesis={build:build,refresh:refresh};
})(window);