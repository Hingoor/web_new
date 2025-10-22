// 6_mapObject.js - простая версия
function mapObject(obj, callback){
  if (typeof obj !== 'object' || obj === null){
    console.error('Ошибка: ожидается объект');
    return {};
  }
  if (typeof callback !== 'function'){
    console.error('Ошибка: ожидается функция');
    return {};
  }
  var out = {};
  for (var key in obj){
    if (Object.prototype.hasOwnProperty.call(obj, key)){
      out[key] = callback(obj[key], key, obj);
    }
  }
  return out;
}

module.exports = { mapObject: mapObject };

if (require.main === module){
  var nums = { a:1, b:2, c:3 };
  console.log(mapObject(nums, function(x){ return x * 2; }));
}
