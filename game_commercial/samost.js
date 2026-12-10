(function(){
'use strict';
var KEY='alch_samost',FIELDS=['likes','good','dreams','achievements'],data={};
try{data=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){data={}}
data.selfWorth=data.selfWorth||{};
FIELDS.forEach(function(id){document.getElementById(id).value=String(data.selfWorth[id]||'')});
function save(id){
 data.selfWorth[id]=document.getElementById(id).value;data.updatedAt=Date.now();
 try{localStorage.setItem(KEY,JSON.stringify(data));var s=document.querySelector('[data-state="'+id+'"]');if(s)s.textContent='Сохранено';document.getElementById('samostSaveStatus').textContent='Все изменения сохранены на этом устройстве'}
 catch(e){document.getElementById('samostSaveStatus').textContent='Не удалось сохранить. Освободи место в памяти браузера.'}
}
FIELDS.forEach(function(id){document.getElementById(id).addEventListener('input',function(){var s=document.querySelector('[data-state="'+id+'"]');if(s)s.textContent='Сохраняю…';save(id)})});
})();