// 4_mergeObjects.js - простая версия
function mergeObjects(obj1, obj2){
  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null){
    console.error('Ошибка: ожидаются два объекта');
    return {};
  }
  var out = {};
  // копируем obj1
  for (var k in obj1){
    if (Object.prototype.hasOwnProperty.call(obj1, k)){
      out[k] = obj1[k];
    }
  }
  // копируем obj2 с приоритетом
  for (var k2 in obj2){
    if (Object.prototype.hasOwnProperty.call(obj2, k2)){
      out[k2] = obj2[k2];
    }
  }
  return out;
}

module.exports = { mergeObjects: mergeObjects };

if (require.main === module){
  console.log(mergeObjects({ a:1, b:2 }, { b:3, c:4 }));
}
