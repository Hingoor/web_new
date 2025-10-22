// 3_uniqueElements.js - простая реализация
function uniqueElements(arr){
  if (!Array.isArray(arr)){
    console.error('Ошибка: ожидается массив');
    return {};
  }
  var map = {};
  for (var i = 0; i < arr.length; i++){
    var key = String(arr[i]);
    if (map[key]) map[key] = map[key] + 1;
    else map[key] = 1;
  }
  return map;
}

module.exports = { uniqueElements: uniqueElements };

if (require.main === module){
  console.log(uniqueElements(['привет','hello',1,'1']));
}
