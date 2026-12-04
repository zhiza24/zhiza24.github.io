/* Commercial edition: compact route. Full research modules remain in this isolated copy. */
/* Storage is namespaced because /game_v5 and /game_commercial share the same browser origin. */
(function(w){
  var p=w.Storage&&w.Storage.prototype;
  if(!p||p.__alchCommercialNamespace)return;
  var get=p.getItem,set=p.setItem,remove=p.removeItem,key=p.key,clear=p.clear;
  var length=Object.getOwnPropertyDescriptor(p,'length');
  var OLD='alch_v5_',NEW='alch_commercial_';
  var SPECIAL={'alch_samost':'samost','alch_pattern_map_v1':'pattern_map_v1'};
  function mapped(k){
    k=String(k);
    if(k.indexOf(OLD)===0)return NEW+k.slice(OLD.length);
    return SPECIAL[k]?NEW+SPECIAL[k]:k;
  }
  function viewed(k){
    if(!k||k.indexOf(NEW)!==0)return k;
    var suffix=k.slice(NEW.length);
    if(suffix==='samost')return 'alch_samost';
    if(suffix==='pattern_map_v1')return 'alch_pattern_map_v1';
    return OLD+suffix;
  }
  Object.defineProperty(p,'__alchCommercialNamespace',{value:true});
  p.getItem=function(k){return get.call(this,mapped(k))};
  p.setItem=function(k,v){return set.call(this,mapped(k),v)};
  p.removeItem=function(k){return remove.call(this,mapped(k))};
  function appStorage(store){return store===w.localStorage||store===w.sessionStorage}
  p.key=function(i){
    if(!appStorage(this))return key.call(this,i);
    var wanted=Number(i);
    if(!isFinite(wanted)||wanted<0||Math.floor(wanted)!==wanted)return null;
    var seen=0,total=length.get.call(this);
    for(var j=0;j<total;j++){
      var k=key.call(this,j);
      if(k&&k.indexOf(NEW)===0){if(seen===wanted)return viewed(k);seen++}
    }
    return null;
  };
  if(length&&length.get)Object.defineProperty(p,'length',{configurable:true,get:function(){
    if(!appStorage(this))return length.get.call(this);
    var n=0,total=length.get.call(this);
    for(var i=0;i<total;i++){var k=key.call(this,i);if(k&&k.indexOf(NEW)===0)n++}
    return n;
  }});
  p.clear=function(){
    if(!appStorage(this))return clear.call(this);
    for(var i=length.get.call(this)-1;i>=0;i--){var k=key.call(this,i);if(k&&k.indexOf(NEW)===0)remove.call(this,k)}
  };
})(window);

window.GFLOW=[
{u:'index.html',pt:'0',t:'Вход в игру'},
{u:'form.html',pt:'0',t:'Инициация: имя и дата рождения'},
{u:'elder.html',pt:'0',t:'Заставка: Старец'},
{u:'hero.html',pt:'0',t:'Герой'},
{u:'choose.html',pt:'0',t:'Выбор карты'},
{u:'bridge.html',pt:'0',t:'Твоя стратегия выбора'},
{u:'slot.html?id=km',pt:'0',t:'Идеальный Кривой Мир'},
{u:'breath.html?at=p0&v=breath1',pt:'0',t:'Дыхание'},
{u:'cutscene.html',pt:'0',t:'Заставка: Право выбора'},
{u:'scene.html?k=pa',pt:'А',t:'Зодчий'},
{u:'wheel8.html',pt:'А',t:'Колесо жизненного баланса'},
{u:'scene.html?k=pa_test',pt:'А',t:'Как на самом деле',sub:1},
{u:'wheel-test.html',pt:'А',t:'Колесо: как на самом деле',sub:1},
{u:'slot.html?id=dialog',pt:'А',t:'Кто сейчас выбирает'},
{u:'slot.html?id=bg16',pt:'А',t:'Ведущее фоновое состояние'},
{u:'betray.html',pt:'А',t:'Колесо самопредательства'},
{u:'slot.html?id=im',pt:'А',t:'Зал зеркал: синтез исследований'},
{u:'swipe.html',pt:'А',t:'Практика: свайп хорошего'},
{u:'fin.html',pt:'А',t:'Мой первый портрет'},
{u:'values.html',pt:'А',t:'Карта ценностей и три ориентира'},
{u:'slot.html?id=vsort',pt:'А',t:'Три ориентира моего выбора',sub:1},
{u:'slot.html?id=pa_end',pt:'А',t:'Карта исходного положения'},
{u:'slot.html?id=pb_intro',pt:'Б',t:'Заставка Точки Б'},
{u:'slot.html?id=evidence',pt:'Б',t:'Три хода: схема, правило, новая настройка'},
{u:'slot.html?id=sort',pt:'Б',t:'Ход 2: проверка внутреннего правила',sub:1},
{u:'slot.html?id=eraser',pt:'Б',t:'Ход 3: перенастройка правила',sub:1},
{u:'slot.html?id=lab_d',pt:'Б',t:'Лабиринт желаний'},
{u:'clearpath.html',pt:'Б',t:'Расчисти путь'},
{u:'wish.html',pt:'Б',t:'Звездное небо и карта желаний'},
{u:'slot.html?id=leverage',pt:'Б',t:'Точка влияния'},
{u:'slot.html?id=pb_end',pt:'Б',t:'Итог Точки Б'},
{u:'slot.html?id=pc_intro',pt:'С',t:'От понимания к действию'},
{u:'slot.html?id=arch_d',pt:'С',t:'Архитектор: выбор состояния'},
{u:'slot.html?id=builder',pt:'С',t:'Конструктор пути'},
{u:'reactor.html',pt:'С',t:'Реактор 28 дней'},
{u:'slot.html?id=retest',pt:'Финал',t:'Финальный замер'},
{u:'slot.html?id=compare',pt:'Финал',t:'Было и стало: личная карта пути'},
{u:'slot.html?id=end',pt:'Финал',t:'Личная карта пути',sub:1}
];
