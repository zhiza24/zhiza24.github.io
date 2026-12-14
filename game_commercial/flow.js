/* Commercial edition: compact route. Full research modules remain in this isolated copy. */
/* Storage is namespaced because /game_v5 and /game_commercial share the same browser origin. */
/* ?reset=1: clean start of the commercial edition only */
(function(w){try{if(!/[?&]reset=1/.test(w.location.search))return;w.__alchCommercialReset=true;var ls=w.localStorage,ks=[];for(var i=0;i<ls.length;i++){var k=ls.key(i);if(k&&k.indexOf('alch_commercial_')===0)ks.push(k)}ks.forEach(function(k){ls.removeItem(k)});try{w.sessionStorage.clear()}catch(e){}var q=w.location.search.replace(/[?&]reset=1/,'').replace(/^&/,'?');w.history.replaceState(null,'',w.location.pathname+q+w.location.hash)}catch(e){}})(window);
/* One-time, non-destructive migration: keep each device's earlier local answers visible after storage namespacing. */
(function(w){
  try{
    if(w.__alchCommercialReset)return;
    var ls=w.localStorage,proto=w.Storage&&w.Storage.prototype;
    if(!ls||!proto)return;
    var nativeGet=proto.getItem,nativeSet=proto.setItem,nativeKey=proto.key;
    var marker='alch_commercial_legacy_migration_v2';
    if(nativeGet.call(ls,marker))return;
    /* Never import alch_v5_*: those keys belong to the separate main game.
       Only migrate the two explicitly shared standalone tools. */
    var special={'alch_samost':'alch_commercial_samost','alch_pattern_map_v1':'alch_commercial_pattern_map_v1'};
    function target(k){return special[k]||null}
    function merge(oldValue,newValue){
      if(Array.isArray(oldValue)||Array.isArray(newValue)){
        if(!Array.isArray(newValue)||newValue.length===0)return oldValue;
        return newValue;
      }
      var oldObj=oldValue&&typeof oldValue==='object',newObj=newValue&&typeof newValue==='object';
      if(oldObj&&newObj){
        var out={};
        Object.keys(oldValue).forEach(function(k){out[k]=oldValue[k]});
        Object.keys(newValue).forEach(function(k){
          if(Object.prototype.hasOwnProperty.call(oldValue,k))out[k]=merge(oldValue[k],newValue[k]);
          else out[k]=newValue[k];
        });
        return out;
      }
      return (newValue===null||newValue===undefined||newValue==='')?oldValue:newValue;
    }
    var keys=[],n=ls.length;
    for(var i=0;i<n;i++){var k=nativeKey.call(ls,i);if(k&&target(k))keys.push(k)}
    keys.forEach(function(k){
      var dest=target(k),oldRaw=nativeGet.call(ls,k),newRaw=nativeGet.call(ls,dest);
      if(k==='alch_v5_profile'&&oldRaw){
        try{
          var oldProfile=JSON.parse(oldRaw)||{},newProfile=newRaw?JSON.parse(newRaw)||{}:{};
          var combined=merge(oldProfile,newProfile);
          nativeSet.call(ls,dest,JSON.stringify(combined));
          nativeSet.call(ls,'alch_commercial_legacy_profile_backup_v1',oldRaw);
        }catch(e){if(newRaw===null)nativeSet.call(ls,dest,oldRaw)}
      }else if(newRaw===null&&oldRaw!==null){
        nativeSet.call(ls,dest,oldRaw);
      }
    });
    nativeSet.call(ls,marker,String(Date.now()));
  }catch(e){if(w.console&&console.warn)console.warn('Legacy local profile migration deferred',e)}
})(window);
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
{u:'slot.html?id=km',pt:'0',t:'Истории одного детства'},
{u:'breath.html?at=p0&v=breath1',pt:'0',t:'Дыхание'},
{u:'cutscene.html',pt:'0',t:'Заставка: Право выбора'},
{u:'scene.html?k=pa',pt:'А',t:'Зодчий'},
{u:'wheel8.html',pt:'А',t:'Колесо жизненного баланса'},
{u:'scene.html?k=pa_test',pt:'А',t:'Как на самом деле',sub:1},
{u:'wheel-test.html',pt:'А',t:'Колесо: как на самом деле',sub:1},
{u:'slot.html?id=dialog',pt:'А',t:'Кто сейчас выбирает'},
{u:'slot.html?id=bg16',pt:'А',t:'Ведущее фоновое состояние'},
{u:'betray.html',pt:'А',t:'Круг тени и опоры'},
{u:'values-main.html',pt:'А',t:'Система ценностей'},
{u:'benefit-main.html',pt:'А',t:'Вторичные выгоды'},
{u:'slot.html?id=pa_end',pt:'А',t:'Карта исходного положения'},
{u:'slot.html?id=pb_intro',pt:'Б',t:'Вход в Точку Б'},
{u:'wish.html',pt:'Б',t:'Небо желаний'},
{u:'after-sky.html',pt:'Б',t:'Твоя карта пути'},
{u:'reactor.html',pt:'С',t:'Трекер 28 дней'},
{u:'slot.html?id=retest',pt:'Финал',t:'Финальный замер'},
{u:'slot.html?id=compare',pt:'Финал',t:'Было и стало: личная карта пути'},
{u:'slot.html?id=end',pt:'Финал',t:'Личная карта пути',sub:1}
];
