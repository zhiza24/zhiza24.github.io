const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
let profile={flow:{completed:{}},interact:{axes:{'Логика / Этика':{label:'Логика',status:'pole1',answered:8}}},backgroundProfile:{backgroundState:{version:6,completedAt:10,groups:{protective:{leaders:['S2','S3','S4'],families:[{id:'S2',points:12,spheres:['Работа']},{id:'S3',points:9,spheres:['Отношения']},{id:'S4',points:6,spheres:['Финансы']}]},resource:{leaders:['R1'],families:[{id:'R1',points:8,spheres:['Развитие']}]} }}}};
const window={GProfile:{load:()=>profile,save:p=>{profile=p}},GBGS16:{PROFILES:{S2:{group:'protective',title:'Ожидание оценки',summary:'Жду чужой оценки.'},S3:{group:'protective',title:'Разочарование',summary:'Заранее жду, что не получится.'},S4:{group:'protective',title:'Страх',summary:'Ожидаю угрозу.'},R1:{group:'resource',title:'Внутренняя опора',summary:'Могу опереться на себя.'}}}};
const context={window,GProfile:window.GProfile,Date,JSON,Object,Array,String,Number,Math,RegExp};
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(root,'game_commercial/personal-synthesis.js'),'utf8'),context);
vm.runInContext(fs.readFileSync(path.join(root,'game_commercial/research-ledger.js'),'utf8'),context);
const ledger=window.GResearchLedger;
ledger.captureStep('slot.html?id=bg16',profile);
assert.equal(profile.personalSynthesis.categories.background.status,'supported');
assert.equal(profile.personalSynthesis.categories.background.leading.length,3,'all three leading background states are shown');
assert.deepEqual(Array.from(profile.personalSynthesis.categories.background.leading.map(x=>x.name)),['Ожидание оценки','Разочарование','Страх']);
assert.deepEqual(Array.from(profile.personalSynthesis.categories.background.leading.map(x=>x.points)),[12,9,6]);
assert.match(profile.personalSynthesis.categories.background.summary,/финальным ощущением/);

ledger.recordLab('valuesMain',
 {goal:'Своя мастерская',goalSphere:2,answers:[{tag:'autonomy'}],evidence:{
  realDecision:{code:'kept_current',label:'Сохранил(а) прежние условия',details:'Отложил(а) запуск проекта'},
  resourceAllocation:{code:'obligations',label:'На обязательства и задачи'},
  currentPattern:{code:'supports_old_pattern',label:'Прежний уклад остается на потом'},
  choicePrice:{code:'security',label:'Безопасность и предсказуемость'}
 }},
 {inner:[{value:'autonomy',name:'Самостоятельность',count:4}],goalTags:['achievement'],goalName:'достижение и результат',innerNames:'Самостоятельность'});
assert.equal(profile.personalSynthesis.categories.values.realDecision.code,'kept_current');
assert.match(profile.personalSynthesis.categories.values.summary,/Отложил\(а\) запуск проекта/);
assert.equal(profile.personalSynthesis.categories.values.currentPattern.code,'supports_old_pattern');
assert.match(profile.personalSynthesis.categories.values.summary,/Безопасность и предсказуемость/);

assert.equal(profile.personalSynthesis.categories.values.status,'supported');
assert.match(profile.personalSynthesis.categories.values.summary,/Своя мастерская/);
assert.match(profile.personalSynthesis.categories.values.summary,/повторяющиеся/);

const analysis={branches:[
 {id:'security',name:'Безопасность',signals:[{key:'certainty_first',name:'Сначала нужна определенность',protection:'предсказуемость'}]},
 {id:'freedom',name:'Свобода',signals:[{key:'certainty_first',name:'Сначала нужна определенность',protection:'предсказуемость'}]}
],convergences:[{key:'certainty_first',name:'Сначала нужна определенность',protection:'предсказуемость',branchCount:2}],
 contextSpecific:[],externalLimits:true};
ledger.recordLab('benefitMain',
 {goal:'Своя мастерская',primary:['security','freedom'],answers:[{id:'reality',signal:'external_limits',answer:'Не хватает средств и времени'}]},
 {needs:['Безопасность','Свобода'],analysis:analysis});
const synthesis=profile.personalSynthesis;
assert.equal(synthesis.categories.benefits.status,'supported');
assert.equal(synthesis.categories.benefits.repeated[0].branchCount,2);
assert.equal(synthesis.categories.benefits.externalLimits,true);
assert.equal(synthesis.benefitLinks.length,1,'the repeated secondary-benefit signal is cross-checked against the conscious goal value');
assert.equal(synthesis.benefitLinks[0].signal.key,'certainty_first');
assert.match(synthesis.categories.tensions.summary,/столкновение/);
assert.ok(synthesis.crossChecks.some(x=>x.label==='Фон и реакции'));
assert.ok(synthesis.crossChecks.some(x=>x.label==='Ценности и вторичные выгоды'));
assert.ok(!synthesis.crossChecks.some(x=>x.label==='Внешние обстоятельства'));
assert.match(synthesis.hero.tension,/Повторяющиеся ценностные приоритеты/);

ledger.recordLab('benefitMain',
 {goal:'Своя мастерская',primary:['security'],answers:[{id:'reality',signal:'external_limits',answer:'Не хватает средств и времени'}]},
 {needs:['Безопасность'],analysis:{branches:[],convergences:[],contextSpecific:[],externalLimits:true}});
assert.equal(profile.researchLedger.rows.benefitMain.history.length,1,'repeated research keeps the previous raw/result snapshot');
assert.equal(profile.personalSynthesis.categories.benefits.repeated.length,0,'one current context does not become a repeated protective pattern');

const insufficientOnly=window.GPersonalSynthesis.build({interact:{axes:{'Логика / Этика':{label:'Пока мало ответов',status:'insufficient',answered:2}}}});
assert.equal(insufficientOnly.categories.profile.status,'insufficient','an unfinished axis is not treated as a detected profile');
const definitionIds=ledger.definitions().map(x=>x.id);
for(const id of ['firstSettings','desireLab','profileInteraction','responsibility','criticalThinking','selfWorth','threeOrienters','valuesMain','benefitMain'])assert.ok(definitionIds.includes(id),'central table includes '+id);
const interaction=fs.readFileSync(path.join(root,'game_commercial/tests.js'),'utf8');
assert.match(interaction,/contextualAnswers:contextual/,'Profile Interaction stores valid non-pole choices');
assert.match(interaction,/directionalAnswers:p1\+p2/,'Profile Interaction separates pole choices from contextual choices');
assert.match(interaction,/Выбор зависит от ситуации/,'contextual choices receive their own interpretation');
const strategy=fs.readFileSync(path.join(root,'game_commercial/strategy.js'),'utf8');
assert.match(strategy,/modernValues/,'strategy reads the new values constructor before falling back to legacy values');
assert.match(strategy,/BC\.repeated/,'strategy uses cross-branch protective-function hypotheses');
const diary=fs.readFileSync(path.join(root,'game_commercial/diary.html'),'utf8');
assert.match(diary,/Сводная карта персонального анализа/,'diary renders the cumulative category table');
console.log('PASS: ledger-backed background, real-choice values evidence, secondary-benefit synthesis, external-limit separation, retest history, interaction accounting, strategy and diary wiring.');
