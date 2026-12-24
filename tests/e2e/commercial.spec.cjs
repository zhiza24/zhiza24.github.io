const {test,expect}=require('@playwright/test');
test('commercial edition exposes 26-step route and does not read main profile',async({page})=>{
 await page.addInitScript(()=>localStorage.setItem('alch_v5_profile',JSON.stringify({name:'MAIN_ONLY_SENTINEL'})));
 await page.goto('/map.html');
 await expect(page).toHaveTitle(/Путь современного Алхимика/);
 const result=await page.evaluate(()=>({count:window.GFLOW.length,current:window.GRoute.state().url,profileName:window.GRoute.load().name}));
 expect(result.count).toBe(26);
 expect(result.current).toBe('form.html');
 expect(result.profileName).toBeUndefined();
});

test('strategy choice completes ten scenes and keeps score details internal',async({page})=>{
 const profile={
  name:'Проверка',birth:'10.02.2000',gender:'f',
  points:{personality:10,intuition:2,challenge:15,key:5},
  flow:{version:2,current:'bridge.html',visited:{},completed:{'index.html':1,'form.html':1,'elder.html':1,'hero.html':1,'choose.html':1}}
 };
 await page.goto('/map.html');
 await page.evaluate(p=>window.GRoute.save(p),profile);
 const route=await page.evaluate(()=>window.GRoute.state().url);
 expect(route).toBe('bridge.html');
 await page.goto('/bridge.html');
 await expect(page.locator('#gsc-close')).toBeVisible();
 await page.locator('#gsc-close').click();
 for(let i=0;i<10;i++){
  await expect(page.locator('#opts .op')).toHaveCount(4);
  const previousQuestion=await page.locator('#qt').textContent();
  await page.locator('#opts .op[data-k="'+(i<5?'0':'1')+'"]').click();
  if(i===2||i===6){
   await expect(page.locator('#gsc-close')).toBeVisible({timeout:15000});
   await page.locator('#gsc-close').click();
  }
  if(i<9)await expect(page.locator('#qt')).not.toHaveText(previousQuestion,{timeout:15000});
 }
 await expect(page.locator('#cutGo')).toBeVisible({timeout:15000});
 await page.locator('#cutGo').click();
 await expect(page.locator('.grc')).toBeVisible();
 await expect(page.locator('.grc')).toContainText('Твоя стратегия выбора');
 await expect(page.locator('.grc')).toContainText('Кристалл опоры');
 await expect(page.locator('.grc')).not.toContainText('Распределение');
 await expect(page.locator('.grc')).not.toContainText('одинаковое число выборов');
 await expect(page.locator('.grc')).not.toContainText('Всего выборов');
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('alch_v5_profile')));
 expect(saved.pocherk.answers).toHaveLength(10);
 expect(saved.pocherk.mixed).toBe(true);
 expect(saved.handTop).toBeNull();
});

test('every commercial route screen opens in sequence without runtime errors',async({page})=>{
 test.setTimeout(180000);
 const pageErrors=[];
 page.on('pageerror',error=>pageErrors.push({url:page.url(),message:error.message}));
 await page.goto('/map.html');
 const steps=await page.evaluate(()=>window.GFLOW.map(x=>x.u));
 expect(steps).toHaveLength(26);
 const fixture={
  name:'Проверка',birth:'10.02.2000',gender:'f',points:{personality:10,intuition:2,challenge:15,key:5},
  mapStyle:'amber',handTop:'act',pocherk:{doneAt:1,answers:[]},dialog:{answers:[]},
  backgroundProfile:{backgroundState:{version:2,completedAt:1,families:[],groups:{resource:{leaders:[],families:[],status:'no_clear_leader'},protective:{leaders:[],families:[],status:'no_clear_leader'}},coverage:{answered:16}}},
  ego:{v:2,schema:'df',mode:'ha',sc:{},md:{}},betray:{done:true},im:{v:3,sources:[],fragments:[],links:[],tensions:[],unknown:[]},
  dq:{accepted:80},portrait:{done:true,zones:[]},wheel:[5,5,5,5,5,5,5,5],wheelTest:{completed:true,spheres:[]},
  valuesStage:'done',values:{picked:['Свобода','Безопасность','Смысл','Развитие','Любовь'],score:{'Свобода':5,'Безопасность':4,'Смысл':3,'Развитие':2,'Любовь':1},pairs:[],pi:10,order:['Свобода','Смысл','Развитие','Безопасность','Любовь']},egoSelf:{i:10,ans:Array(10).fill('mixed')},focuses:['Здоровье','Финансы','Смысл'],valuesCore:{v:1,top3:['Свобода','Смысл','Развитие']},
  fractal:{evidence:[{sphere:'money'}],lever:{id:'lever',status:'chosen'}},
  lab:{lead:'err',queue:['deval','resp'],weak:false,cycle:1,sort:['yes','part','no','unknown','yes','part'],newRule:'Новая формулировка'},
  desireLab:{v:1,desire:'Свое дело'},tracker:{declared:{text:'Главное желание'},directions:[{id:'a',text:'Первое'},{id:'b',text:'Второе'}],start:Date.now()-27*86400000,strategySeen:true,finale:{done:true},days:{},strategy:{v:1,wish:'Главное желание',result:'Первый результат',focus:[],days:[]}},
  archD:{v:1,top:'Выбор состояния'},pathPlan:{done:true},retest:{wheel:[6,6,6,6,6,6,6,6],beh:[1,1,1]},
  pathFinal:{wish:'дом'},res:[],body:'',nature:{primary:'architect'},flow:{version:2,current:'form.html',completed:{},visited:{}}
 };
 for(let i=0;i<steps.length;i++){
  const u=steps[i],completed={};
  for(let j=0;j<i;j++)completed[steps[j]]=Date.now()-((i-j)*1000);
  const profile={...fixture,flow:{version:2,current:u,completed,visited:{}}};
  await page.evaluate(p=>window.GRoute.save(p),profile);
  const target='/'+u+(u.includes('?')?'&':'?')+'u=ROUTEQA';
  await page.goto(target,{waitUntil:'domcontentloaded'});
  const errors=pageErrors.splice(0);
  expect(errors, 'runtime errors at '+u).toEqual([]);
  await expect(page.locator('body')).toContainText(/\S/);
  await expect(page).not.toHaveURL(/tasks\.html\?locked=1/);
 }
});


test('Point B shows an explicit wish choice when old stars are already saved',async({page})=>{
 await page.goto('/');
 const steps=await page.evaluate(()=>window.GFLOW.map(x=>x.u));
 const index=steps.indexOf('wish.html');
 const completed={};for(let j=0;j<index;j++)completed[steps[j]]=Date.now()-(index-j)*1000;
 const profile={flow:{version:2,current:'wish.html',last:'wish.html',completed,visited:{}},
  tracker:{declared:{text:'Старое главное желание'},directions:[{id:'old1',text:'Старое желание 1'},{id:'old2',text:'Старое желание 2'},{id:'old3',text:'Старое желание 3'}]},
  wishMod:{v:2,scene:'map',routeStepSeen:false,wishes:[
   {id:'old1',text:'Старое желание 1',raw:'Старое желание 1',cid:'health'},
   {id:'old2',text:'Старое желание 2',raw:'Старое желание 2',cid:'money'},
   {id:'old3',text:'Старое желание 3',raw:'Старое желание 3',cid:'career'}
  ],confirmed:['old1','old2','old3'],pick:['old1','old2','old3']}};
 await page.evaluate(p=>window.GRoute.save(p),profile);
 await page.goto('/wish.html');
 await expect(page.locator('body')).toHaveAttribute('data-ws','invite');
 await expect(page.getByRole('heading',{name:'Твои желания уже сохранены'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Выбрать желания'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Продолжить с выбранными'})).toBeVisible();
});

test('Point A -> Point B -> wish entry transition works in browser',async({page})=>{
 const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/map.html');
 const steps=await page.evaluate(()=>window.GFLOW.map(x=>x.u));
 const pointA='slot.html?id=pa_end',pointB='slot.html?id=pb_intro',wish='wish.html';
 const index=steps.indexOf(pointA);
 expect(index).toBeGreaterThan(0);
 const completed={};
 for(let i=0;i<index;i++)completed[steps[i]]=Date.now()-(index-i)*1000;
 const profile={name:'Проверка',birth:'10.02.2000',gender:'f',points:{personality:10,intuition:2,challenge:15,key:5},flow:{version:2,current:pointA,last:pointA,completed,visited:{}}};
 await page.evaluate(p=>window.GRoute.save(p),profile);
 await page.goto('/'+pointA+'&menu=1');
 await expect(page.locator('#nx')).toContainText('Перейти к Точке Б');
 await page.locator('#nx').click();
 await expect(page).toHaveURL(/slot\.html\?id=pb_intro/);
 await expect(page.locator('#nx')).toContainText('Начать исследование');
 await page.locator('#nx').click();
 await expect(page).toHaveURL(/wish\.html/);
 await expect(page.locator('body')).toContainText(/желан|звезд|небо/i);
 const state=await page.evaluate(()=>({url:window.GRoute.state().url,status:window.GRoute.status('wish.html')}));
 expect(state.url).toBe(wish);
 expect(state.status).toBe('current');
 expect(errors).toEqual([]);
});


test('daily and weekly planner opens, adds a main action and stays inside a mobile viewport',async({page})=>{
 await page.setViewportSize({width:375,height:812});
 await page.goto('/proto-circle.html?planner-check=1');
 await expect(page.locator('[data-plan]')).toBeVisible();
 await page.locator('[data-plan]').click();
 await expect(page.locator('.planner-shell')).toBeVisible();
 await expect(page.locator('.planner-tabs [data-pmode="day"]')).toHaveClass(/on/);
 await expect(page.locator('.planner-row').first()).toBeVisible();
 await page.locator('[data-padd-kind="main"]').click();
 await page.locator('#planner-task-input').fill('Проверочное главное действие');
 await page.locator('[data-padd-add]').click();
 await expect(page.locator('.planner-row.main')).toContainText('Проверочное главное действие');
 await page.locator('.planner-row.main [data-ptime]').selectOption('11');
 await expect(page.locator('.planner-row.main [data-ptime]')).toHaveValue('11');
 await page.locator('[data-pmode="week"]').click();
 await expect(page.locator('.planner-day')).toHaveCount(7);
 const size=await page.evaluate(()=>({width:innerWidth,document:document.documentElement.scrollWidth}));
 expect(size.document).toBeLessThanOrEqual(size.width+1);
 await page.locator('.planner-day').first().click();
 await expect(page.locator('.planner-date')).toBeVisible();
 await page.locator('.planner-close .sx').click();
 await expect(page.locator('.planner-shell')).toHaveCount(0);
});


test('Point B: review three wishes, edit the quantum wish and confirm the complete selection',async({page})=>{
 await page.goto('/map.html');
 const steps=await page.evaluate(()=>window.GFLOW.map(x=>x.u));
 const index=steps.indexOf('wish.html');
 expect(index).toBeGreaterThan(0);
 const completed={};
 for(let i=0;i<index;i++)completed[steps[i]]=Date.now()-(index-i)*1000;
 const wishes=[
  {id:'w1',text:'Желание первое',raw:'Желание первое',cid:'health'},
  {id:'w2',text:'Желание второе',raw:'Желание второе',cid:'money'},
  {id:'w3',text:'Желание третье',raw:'Желание третье',cid:'career'}
 ];
 const profile={flow:{version:2,current:'wish.html',last:'wish.html',completed,visited:{}},
  wheel:[5,5,5,5,5,5,5,5],
  wishMod:{v:2,scene:'pick3',wishes,pick:['w1','w2','w3'],confirmed:[]}};
 await page.evaluate(p=>window.GRoute.save(p),profile);
 await page.goto('/wish.html?pick=1');
 await expect(page.locator('body')).toHaveAttribute('data-ws','pick3');
 const next=page.getByRole('button',{name:'Продолжить'});
 await expect(next).toBeEnabled();
 await next.click();
 await expect(page.locator('body')).toHaveAttribute('data-ws','review');
 await expect(page.locator('.choice-list')).toContainText('Желание первое');
 await expect(page.getByRole('button',{name:'Изменить целевое желание 1'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Изменить целевое желание 2'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Изменить целевое желание 3'})).toBeVisible();
 await page.getByRole('button',{name:'Дальше: квантовое желание'}).click();
 await expect(page.locator('body')).toHaveAttribute('data-ws','quantum');
 await expect(page.getByRole('heading',{name:'Квантовое желание'})).toBeVisible();
 await page.locator('#btx').fill('Мое большое квантовое желание');
 await page.locator('#ignite').click();
 await expect(page.locator('body')).toHaveAttribute('data-ws','center');
 await expect(page.getByRole('heading',{name:'Проверь свои желания'})).toBeVisible();
 await expect(page.locator('.quantum-final .choice-list')).toContainText('Желание первое');
 await expect(page.locator('.choice-list')).toContainText('Желание второе');
 await expect(page.locator('.choice-list')).toContainText('Желание третье');
 await expect(page.locator('.quantum-hero')).toContainText('Мое большое квантовое желание');
 await expect(page.getByRole('button',{name:'Изменить квантовое желание'})).toBeVisible();
 await page.getByRole('button',{name:'Изменить квантовое желание'}).click();
 await page.locator('#wishEditInput').fill('Исправленное квантовое желание');
 await page.locator('#wishEditSave').click();
 await expect(page.locator('.quantum-hero')).toContainText('Исправленное квантовое желание');
 await page.getByRole('button',{name:'Изменить целевое желание 2'}).click();
 await page.locator('#wishEditInput').fill('Исправленное целевое желание');
 await page.locator('#wishEditSave').click();
 await expect(page.locator('.quantum-final .choice-list')).toContainText('Исправленное целевое желание');
 await page.getByRole('button',{name:'Подтвердить выбор'}).click();
 await expect(page).toHaveURL(/reactor\.html/);
 const saved=await page.evaluate(()=>window.GRoute.load());
 expect(saved.tracker.directions.map(x=>x.text)).toEqual(['Желание первое','Исправленное целевое желание','Желание третье']);
 expect(saved.tracker.declared.text).toBe('Исправленное квантовое желание');
 expect(saved.flow.completed['wish.html']).toBeTruthy();
 expect(saved.flow.completed['after-sky.html']).toBeTruthy();
 expect(saved.flow.current).toBe('reactor.html');
});


test('global menu stays clickable above every wish screen',async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto('/wish.html?sky=1');
 const scenes=['invite','sky','compare','pick3','review','quantum','check','center','accepted','map'];
 for(const scene of scenes){
  await page.evaluate(value=>document.body.setAttribute('data-ws',value),scene);
  const layers=await page.evaluate(()=>({
   app:getComputedStyle(document.querySelector('#wapp')).zIndex,
   screen:getComputedStyle(document.querySelector('.wsc')).zIndex,
   nav:getComputedStyle(document.querySelector('.gnav')).zIndex,
   menu:getComputedStyle(document.querySelector('.gdraw')).zIndex
  }));
  expect(Number(layers.app),scene+' app layer').toBeLessThan(Number(layers.nav));
  expect(Number(layers.screen),scene+' screen layer').toBeLessThan(Number(layers.nav));
  await page.locator('.gnav [data-menu]').click();
  await expect(page.locator('.gdraw.open .pn')).toBeVisible();
  await expect(page.locator('.gdraw.open .pn')).toContainText('Небо желаний');
  await page.locator('.gdraw .sh').click({position:{x:10,y:10}});
  await expect(page.locator('.gdraw')).not.toHaveClass(/open/);
 }
});
