/* Центральный реестр исследований основного маршрута + проверяемый перекрестный анализ.
   Хранит исходные ответы отдельно от интерпретаций. Дополнительные задания не смешиваются с основным маршрутом. */
(function(root){
'use strict';
var VERSION=2, VISIBLE_IN_DIARY=true;
var DEFINITIONS=[
{id:'bridge',step:'bridge.html',title:'Мост: стратегия выбора',paths:['pocherk','hand','handTop'],modules:['pocherk'],collect:'Ответы по ситуациям, расчет стратегии, ведущая и дополнительная стратегии.',compare:['choiceDialog','selfBetrayal','background'],use:'Контекст способа выбора; сопоставление с последующими решениями и реакциями.'},
{id:'childhood',step:'slot.html?id=km',title:'Истории одного детства',paths:['firstSet'],modules:['firstSet'],collect:'Сырые ответы на истории и итог исследования «Идеальный кривой мир».',compare:['background','selfBetrayal','innerMirror'],use:'Материал для Зазеркалья и карты исходного положения; не трактуется как доказательство причины.'},
{id:'lifeWheel',step:'wheel8.html',title:'Колесо жизненного баланса',paths:['wheel'],modules:[],collect:'Первичная самооценка восьми сфер жизни.',compare:['realityWheel'],use:'Базовая точка сравнения; контекст карты исходного положения.'},
{id:'realityWheel',step:'wheel-test.html',title:'Колесо: как на самом деле',paths:['wheelTest'],modules:[],collect:'Оценки показателей по восьми сферам, отношение к изменениям, сроки, дополнительные ответы и уточнения.',compare:['lifeWheel','background','selfBetrayal'],use:'Сопоставление с первичной оценкой; контекст карты исходного положения.'},
{id:'choiceDialog',step:'slot.html?id=dialog',title:'Кто сейчас выбирает',paths:['dialog'],modules:['dialog'],collect:'Ответы диалога, а также сохраненные показатели Эго и Самости.',compare:['bridge','background','selfBetrayal'],use:'Контекст для Зазеркалья и карты исходного положения; не ярлык личности.'},
{id:'background',step:'slot.html?id=bg16',title:'Ведущее фоновое состояние',paths:['backgroundProfile'],modules:['backgroundProfile'],collect:'Ответы BG16, уточнения, контрпримеры, ресурсные и защитные семейства, охват сфер.',compare:['childhood','choiceDialog','selfBetrayal','threeMirrors'],use:'Основа для трех зеркал; контекст при исследовании ценностей и возможных защитных функций.'},
{id:'selfBetrayal',step:'betray.html',title:'Круг тени и опоры',paths:['betray'],modules:['betrayWheel'],collect:'Ответы по конкретным ситуациям, карты тени и опоры, детализация по направлениям.',compare:['background','bridge','choiceDialog','valuesMain','benefitMain'],use:'Сопоставление повторяющихся способов реагирования с фоновыми сигналами, ценностями и потребностями.'},
{id:'innerMirror',step:'slot.html?id=im',title:'Зазеркалье',paths:['im'],modules:['im'],collect:'Синтез источников, связей, напряжений, неизвестного и отклика игрока.',compare:['childhood','background','choiceDialog','selfBetrayal','valuesMain','benefitMain'],use:'Контекст для двух конструкторов, трех зеркал и итоговой карты исходного положения.'},
{id:'valuesMain',step:'values-main.html',title:'Система ценностей',paths:[],modules:[],collect:'Выбранная цель и сфера, все ответы по вариантам, приоритеты и зафиксированные противоречия.',compare:['realityWheel','background','selfBetrayal','innerMirror','benefitMain'],use:'Проверка связи между выбранным направлением, ценностями и потребностями; материал для карты исходного положения.'},
{id:'benefitMain',step:'benefit-main.html',title:'Вторичные выгоды',paths:[],modules:[],collect:'Цель, сфера, выбранные потребности, приоритеты, ответы по сценариям, альтернативы, цена перемен, действие и внешние ограничения.',compare:['valuesMain','background','selfBetrayal','realityWheel','innerMirror'],use:'Различение внутренних стратегий и внешних условий; материал для трех зеркал и карты исходного положения.'},
{id:'threeMirrors',step:'slot.html?id=three_mirrors',title:'Три зеркала',paths:['threeMirrors'],modules:[],collect:'Состояния, выбранные для исследования, примеры, привычные правила, подтверждения, исключения и личная формулировка.',compare:['background','innerMirror','valuesMain','benefitMain'],use:'Уточнение и проверка автоматических гипотез личными примерами игрока.'},
{id:'paEnd',step:'slot.html?id=pa_end',title:'Карта исходного положения',paths:[],modules:[],collect:'Сводка исходных ответов и перекрестных наблюдений по всем пройденным модулям Точки А.',compare:['bridge','childhood','lifeWheel','realityWheel','choiceDialog','background','selfBetrayal','innerMirror','valuesMain','benefitMain','threeMirrors'],use:'Единая исследовательская база Точки А для следующих этапов игры. Небо желаний и трекер здесь не изменяются.'},
{id:'wishSky',step:'wish.html',live:true,title:'Небо желаний',paths:['wishMod.wishes','wishMod.big','wishMod.pick','wishMod.confirmed','wishMod.links','wishMod.check','wishMod.insights','wishMod.wantOther'],modules:[],collect:'Все загаданные желания, большое квантовое желание, выбранные три звезды, связи между ними и ответы проверки.',compare:['valuesMain','benefitMain','lifeWheel'],use:'Настройка пути, трекер 28 дней и итог «Было и стало».'},
{id:'pathSetup',step:'wish-fulfillment.html',live:true,title:'Настройка пути',paths:['wishMod.fulfillment','tracker.preparation','mt.goalPlan','mt.items'],modules:[],collect:'План по каждому из трех желаний, выбранные действия и привычки для трекера.',compare:['wishSky','benefitMain'],use:'Ежедневные пункты трекера 28 дней.'},
{id:'tracker',step:'reactor.html',live:true,title:'Трекер 28 дней',paths:['mt','gratitudeDiary'],modules:[],collect:'Отметки по дням, заметки, настроение, моменты радости, недельные итоги и дневник благодарности.',compare:['pathSetup','wishSky'],use:'Финальный замер и итог «Было и стало».'},
{id:'retest',step:'slot.html?id=retest',title:'Финальный замер',paths:['retest'],modules:[],collect:'Повторная оценка восьми сфер после цикла и ответы финального зеркала.',compare:['lifeWheel','realityWheel','tracker'],use:'Итог «Было и стало».'},
];
var MAP={NT:['perf','approval'],RZ:['numb','detach'],ZH:['please','over'],SR:['perf','ctrl'],ZS:['please','over'],TI:['ctrl']};
var NAMES={health:'Здоровье и энергия',money:'Финансы',career:'Работа и реализация',love:'Отношения',family:'Семья',friends:'Друзья и окружение',growth:'Развитие',rest:'Отдых'};
function clone(x){return x==null?x:JSON.parse(JSON.stringify(x))}
function hasData(x){if(x===undefined||x===null)return false;if(typeof x==='string')return x.length>0;if(Array.isArray(x))return x.length>0;if(typeof x==='object')return Object.keys(x).length>0;return true}
function getPath(o,path){return path.split('.').reduce(function(v,k){return v==null?undefined:v[k]},o)}
function setPath(o,path,value){var a=path.split('.'),last=a.pop(),t=o;a.forEach(function(k){t[k]=t[k]&&typeof t[k]==='object'?t[k]:{};t=t[k]});t[last]=clone(value)}
function ensure(P){P=P||{};P.researchLedger=P.researchLedger&&typeof P.researchLedger==='object'?P.researchLedger:{};var L=P.researchLedger;L.version=VERSION;L.rows=L.rows&&typeof L.rows==='object'?L.rows:{};Object.keys(L.rows).forEach(function(id){var r=L.rows[id];if(!r||typeof r!=='object')return;if(!r.status)r.status=hasData(r.raw)?'complete':'no_data';if(!r.schemaVersion)r.schemaVersion=1});return L}
function save(P){if(root.GProfile&&typeof root.GProfile.save==='function')root.GProfile.save(P);else localStorage.setItem('alch_v5_profile',JSON.stringify(P))}
function moduleSnapshot(P,id){var m=P.modules&&P.modules[id];return m?clone(m):null}
var POINT_B=['wishSky','pathSetup','tracker','retest'];
function rowsCopy(P,exclude){var src=ensure(P).rows,out={};Object.keys(src).forEach(function(k){if(k!==exclude&&POINT_B.indexOf(k)<0)out[k]=clone(src[k])});return out}
function put(P,id,raw,result,source,status){
 var L=ensure(P),old=L.rows[id],next={id:id,source:source||'',status:status||'complete',raw:clone(raw||{}),result:clone(result||{}),updatedAt:Date.now(),schemaVersion:VERSION};
 if(old&&old.status!=='in_progress'&&JSON.stringify(old.raw)!==JSON.stringify(next.raw)){var history=Array.isArray(old.history)?old.history.slice():[];history.push({raw:clone(old.raw),result:clone(old.result),status:old.status||'complete',updatedAt:old.updatedAt||null});next.history=history.slice(-20)}
 else if(old&&old.history)next.history=old.history;
 L.rows[id]=next;return next;
}
function wheelFinding(P){
 var base=P.wheel,detail=P.wheelTest&&P.wheelTest.spheres;
 if(!Array.isArray(base)||base.length!==8||!Array.isArray(detail)||detail.length!==8)return null;
 var rows=[];
 detail.forEach(function(s,i){var a=Number(base[i]),b=Number(s.average);if(!isFinite(a)||!isFinite(b))return;var d=+(b-a).toFixed(1);if(Math.abs(d)>=2)rows.push({sphere:s.name||NAMES[s.id]||s.id||String(i+1),first:a,detailed:b,difference:d})});
 return {id:'wheel-comparison',kind:'comparison',title:rows.length?'Различия между двумя оценками сфер':'Две оценки жизненной ситуации',text:rows.length?'В отдельных сферах подробная оценка отличается от первоначальной. Это повод сохранить обе оценки и посмотреть на конкретные показатели и отношение к изменениям, а не выбирать одну из них как единственно верную.':'Первичная оценка и подробное колесо не показывают крупных числовых расхождений (порог наблюдения — 2 пункта). Это не означает полного совпадения взглядов.',items:rows,evidence:[{step:'lifeWheel',field:'wheel'},{step:'realityWheel',field:'wheelTest.spheres'}],consumers:['paEnd']};
}
function bgBetrayFinding(P){
 var bg=P.backgroundProfile&&P.backgroundProfile.backgroundState,B=P.betray&&P.betray.start;
 if(!bg||!B||!Array.isArray(B.sectors))return null;
 var leaders=bg.groups&&bg.groups.protective&&bg.groups.protective.leaders||[];if(!leaders.length)return null;
 var found=[];
 leaders.forEach(function(id){(MAP[id]||[]).forEach(function(secId){
  var sec=B.sectors.filter(function(x){return x.id===secId})[0];if(!sec)return;
  var num=0,den=0,labels=[];
  (sec.forms||[]).forEach(function(f){var n=Number(f.answered)||0,s=f.shadow&&f.shadow.score;if(n>0&&typeof s==='number'){num+=s*n;den+=n;labels.push(f.shadow.title)}});
  if(den>=2){var score=+(num/den).toFixed(1);if(score>=50)found.push({state:id,sector:secId,shadow:score,answered:den,forms:labels})}
 })});
 return {id:'background-betrayal',kind:'comparison',title:'Фоновое состояние и круг тени/опоры',text:found.length?'В BG16 и в конкретных ситуациях «Круга тени и опоры» проявились близкие темы. Это сопоставление разных инструментов, а не независимое доказательство и не общий балл. Проверь, в каких обстоятельствах сходство действительно относится к твоему опыту.':'Оба исследования собраны, но по текущим ответам нет достаточно выраженного тематического пересечения по заранее заданным соответствиям. Результаты остаются самостоятельными; это не опровержение ни одного из них.',items:found,evidence:[{step:'background',field:'backgroundState.groups.protective'},{step:'selfBetrayal',field:'betray.start.sectors'}],consumers:['threeMirrors','paEnd']};
}
function valuesBenefitFinding(P){
 var V=ensure(P).rows.valuesMain,B=ensure(P).rows.benefitMain;if(!V||!B)return null;
 var vr=V.raw||{},br=B.raw||{};
 /* Номера сфер в двух конструкторах не совпадают: сравниваем только смысловые ключи. */
 var valueKeys=['money','work','love','family','friends','health','freedom','learning','creativity','rest','recognition','meaning'];
 var valueNames=['Деньги и материальная устойчивость','Работа и профессиональная реализация','Любовь и партнерство','Семья и родительство','Дружба и окружение','Здоровье и тело','Свобода и личная жизнь','Обучение и развитие','Творчество и самовыражение','Отдых, удовольствие и впечатления','Признание, статус и влияние','Смысл, вклад и общество'];
 var benefitKeys=['housing','money','work','work','love','family','creativity','freedom','recognition','health','learning'];
 var benefitNames=['Жилье','Деньги','Работа и профессия','Свое дело','Отношения','Семья и родные','Творчество','Свобода и путешествия','Признание','Здоровье и тело','Обучение и перемены'];
 var vi=Number(vr.goalSphere),bi=Number(br.sphere);
 var vKey=Number.isInteger(vi)&&vi>=0&&vi<valueKeys.length?valueKeys[vi]:null;
 var bKey=Number.isInteger(bi)&&bi>=0&&bi<benefitKeys.length?benefitKeys[bi]:null;
 var vName=vKey?valueNames[vi]:'Сфера не определена';
 var bName=br.sphereName||(bKey?benefitNames[bi]:'Сфера не определена');
 var comparable=!!(vKey&&bKey&&vKey!=='friends'&&vKey!=='rest'&&vKey!=='meaning'&&bKey!=='housing');
 var sameSphere=comparable&&vKey===bKey;
 var vNames=(V.result&&V.result.inner||[]).map(function(x){return x.name||x.value}).filter(Boolean);
 var needs=Array.isArray(B.result&&B.result.needs)?B.result.needs:(Array.isArray(br.primary)?br.primary:[]);
 var text;
 if(!comparable)text='Сферы выбраны в разных классификациях, и для этой пары нет надежного прямого соответствия. Поэтому мы не объявляем их совпадающими или противоречащими друг другу. Рядом сохранены оба результата для содержательного анализа.';
 else if(sameSphere)text='Оба конструктора исследовали близкое направление: «'+vName+'» и «'+bName+'». Рядом сохранены приоритеты ценностей и выбранные потребности. Это разные уровни описания, их не следует складывать в единый рейтинг.';
 else text='Конструкторы исследовали разные направления: «'+vName+'» и «'+bName+'». Это не противоречие: в таблице сохранены оба направления, чтобы не приписывать ценности одной сферы другой цели.';
 return {id:'values-benefit',kind:'comparison',title:'Ценности и потребности выбранной цели',text:text,sameSphere:sameSphere,comparableSpheres:comparable,valueSphere:vName,benefitSphere:bName,valueSphereKey:vKey,benefitSphereKey:bKey,goal:br.goal||vr.goal||'',values:vNames,needs:needs,evidence:[{step:'valuesMain',field:'raw.answers/result.inner'},{step:'benefitMain',field:'raw.primary/raw.answers'}],consumers:['threeMirrors','paEnd']};
}
function bridgeChoiceFinding(P){
 var B=P.pocherk,D=P.dialog;if(!B||!B.doneAt||!D)return null;
 var names={act:'Действие',obs:'Наблюдение',cre:'Созидание',sup:'Опора на других'};
 return {id:'bridge-choice',kind:'comparison',title:'Стратегия на Мосту и диалог выбора',text:'Мост фиксирует предпочтительный способ действовать в ситуациях, а диалог сохраняет отдельные ответы о выборе Эго и Самости. Это разные инструменты и шкалы: мы не складываем их в общий балл. Сопоставление помогает увидеть, как выбранная стратегия соотносится с ответами в диалоге.',bridgeLead:B.mixed?'Смешанный результат':names[B.lead]||B.lead||'Не выделена',bridgeSecond:names[B.second]||B.second||'',bridgeMixed:!!B.mixed,dialogEgo:D.ego==null?null:D.ego,dialogSelf:D.self==null?null:D.self,dialogAnswers:Array.isArray(D.answers)?D.answers.length:0,evidence:[{step:'bridge',field:'pocherk.lead/second/mixed'},{step:'choiceDialog',field:'dialog.ego/self/answers'}],consumers:['threeMirrors','paEnd']};
}
function wishValuesFinding(P){
 var W=P.wishMod||{},big=W.big&&String(W.big.text||'').trim();if(!big)return null;
 var V=ensure(P).rows.valuesMain,B=ensure(P).rows.benefitMain;
 var vNames=V&&V.result?((V.result.innerNames)||(V.result.inner||[]).map(function(x){return x.name||x.value})).filter(Boolean):[];
 var needs=B&&B.result&&Array.isArray(B.result.needs)?B.result.needs:[];
 if(!vNames.length&&!needs.length)return null;
 var picked=(Array.isArray(W.wishes)?W.wishes:[]).filter(function(w){return w&&(W.pick||[]).indexOf(w.id)>=0}).map(function(w){return w.text}).filter(Boolean);
 return {id:'wish-values',kind:'comparison',title:'Желания рядом с ценностями',text:'Большое желание «'+big+'» сохранено рядом с ценностями, которые проявились в твоих выборах'+(vNames.length?': '+vNames.join(', '):'')+(needs.length?', и потребностями из вторичных выгод: '+needs.join(', '):'')+'. Это не оценка: можно спокойно посмотреть, на какие из них опирается желание.',items:[{big:big,chosen:picked,values:vNames,needs:needs}],evidence:[{step:'wishSky',field:'wishMod.big'},{step:'valuesMain',field:'result.inner'},{step:'benefitMain',field:'result.needs'}],consumers:['pathSetup','tracker']};
}
function buildAnalysis(P){
 var L=ensure(P),rows=L.rows,findings=[];
 function has(id){return !!(rows[id]&&rows[id].status==='complete')}
 var f;
 if(has('bridge')&&has('choiceDialog')){f=bridgeChoiceFinding(P);if(f)findings.push(f)}
 if(has('lifeWheel')&&has('realityWheel')){f=wheelFinding(P);if(f)findings.push(f)}
 if(has('background')&&has('selfBetrayal')){f=bgBetrayFinding(P);if(f)findings.push(f)}
 if(has('valuesMain')&&has('benefitMain')){f=valuesBenefitFinding(P);if(f)findings.push(f)}
 if(rows.wishSky&&(has('valuesMain')||has('benefitMain'))){f=wishValuesFinding(P);if(f)findings.push(f)}
 if(has('innerMirror')){
  var im=P.im||{},links=Array.isArray(im.links)?im.links:[],tensions=Array.isArray(im.tensions)?im.tensions:[];
  if(links.length||tensions.length)findings.push({id:'inner-mirror-synthesis',kind:'existing-synthesis',title:'Связи, уже собранные в Зазеркалье',text:'Сохранен авторский синтез Зазеркалья. Он не пересчитывается и не переписывается этим реестром.',sources:(Array.isArray(im.sources)?im.sources:[]).map(function(x){return {id:x.id||'',name:x.name||'',detail:x.detail||''}}),links:links.map(function(x){return {title:x.title||'',detail:x.detail||''}}),tensions:tensions.map(function(x){return {title:x.title||'',detail:x.detail||''}}),evidence:[{step:'innerMirror',field:'im.links/im.tensions'}],consumers:['valuesMain','benefitMain','threeMirrors','paEnd']});
 }
 if(has('threeMirrors')){
  var tm=P.threeMirrors||{},states=tm.byState||{},written=[];
  Object.keys(states).forEach(function(id){var a=states[id]||{},keys=['example','rule','evidence','exception','alternative'],filled=keys.filter(function(k){return typeof a[k]==='string'&&a[k].trim()});if(filled.length)written.push({state:id,fields:filled})});
  if(written.length)findings.push({id:'player-reflection',kind:'player-validation',title:'Личные примеры и уточнения игрока',text:'В трех зеркалах добавлены собственные примеры или уточнения. Они сохраняются как самостоятельная проверка и не превращаются автоматически в подтверждение гипотезы.',items:written,evidence:[{step:'threeMirrors',field:'threeMirrors.byState'}],consumers:['paEnd']});
 }
 return {version:VERSION,updatedAt:Date.now(),findings:findings,coverage:DEFINITIONS.filter(function(d){return d.id!=='paEnd'&&POINT_B.indexOf(d.id)<0}).map(function(d){return {id:d.id,status:rows[d.id]&&rows[d.id].status||'pending'}})};
}
function captureStep(step,P,live){
 P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});var d=DEFINITIONS.filter(function(x){return x.step===step})[0];if(!d)return P;
 var raw={profile:{},modules:{}},found=false;
 d.paths.forEach(function(path){var v=getPath(P,path);if(hasData(v)){setPath(raw.profile,path,v);found=true}});
 d.modules.forEach(function(id){var m=moduleSnapshot(P,id);if(m){raw.modules[id]=m;found=true}});
 if(d.id==='paEnd'){
  var pointRows=rowsCopy(P,'paEnd'),L0=ensure(P),prior=L0.pointA;
  if(prior&&JSON.stringify(prior.rows)===JSON.stringify(pointRows)){L0.analysis=buildAnalysis(P);return P}
  var analysis=buildAnalysis(P);raw={rows:pointRows,analysis:analysis};put(P,d.id,raw,{analysis:analysis,summary:'Сводка собрана по '+Object.keys(pointRows).length+' исследовательским модулям.'},step,'complete');
  var L=ensure(P);L.pointA={version:VERSION,at:Date.now(),rows:pointRows,analysis:analysis};L.analysis=analysis;return P;
 }
 var result={};
 d.paths.forEach(function(path){var v=getPath(P,path);if(hasData(v))setPath(result,path,v)});
 d.modules.forEach(function(id){var m=P.modules&&P.modules[id];if(m&&m.result!=null)result[id]=clone(m.result)});
 if(d.id==='selfBetrayal'&&P.betray)result.start=clone(P.betray.start||null);
 if(d.id==='threeMirrors'&&P.threeMirrors)result=clone(P.threeMirrors);
 if(d.id==='valuesMain'||d.id==='benefitMain')return P;
 var rowStatus=live?'in_progress':found?'complete':'no_data';if(live&&!found)return P;
 if(d.id==='selfBetrayal'&&P.betray&&P.betray.skipped&&!P.betray.start)rowStatus='skipped';
 if(d.id==='threeMirrors'&&P.threeMirrors&&P.threeMirrors.noData)rowStatus='no_data';
 put(P,d.id,raw,result,step,rowStatus);
 ensure(P).analysis=buildAnalysis(P);return P;
}
function captureAll(P){
 P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});var done=P.flow&&P.flow.completed||{};
 DEFINITIONS.forEach(function(d){if(done[d.step])captureStep(d.step,P);else if(d.live)captureStep(d.step,P,true)});
 ensure(P).analysis=buildAnalysis(P);return P;
}
function recordLab(id,raw,result){
 var P=(root.GProfile&&root.GProfile.load&&root.GProfile.load())||{},def=DEFINITIONS.filter(function(x){return x.id===id})[0];if(!def)return false;
 put(P,id,raw,result,def.step,'complete');ensure(P).analysis=buildAnalysis(P);save(P);return true;
}
function definitions(){return DEFINITIONS.map(function(d){return clone(d)})}
function visible(){return VISIBLE_IN_DIARY}
function analysis(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});return buildAnalysis(P)}
function pointA(P){P=P||((root.GProfile&&root.GProfile.load&&root.GProfile.load())||{});return ensure(P).pointA||null}
root.GResearchLedger={definitions:definitions,captureStep:captureStep,captureAll:captureAll,recordLab:recordLab,visible:visible,ensure:ensure,analysis:analysis,pointA:pointA};
})(window);
