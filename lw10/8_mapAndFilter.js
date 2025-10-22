// 8_mapAndFilter.js - простая реализация
function mapAndFilter(numbers){
  if (!Array.isArray(numbers)){
    console.error('Ошибка: ожидается массив чисел');
    return [];
  }
  var mapped = numbers.map(function(n){ return n * 3; });
  var filtered = mapped.filter(function(n){ return n > 10; });
  return filtered;
}

module.exports = { mapAndFilter: mapAndFilter };

if (require.main === module){
  console.log(mapAndFilter([2,5,8,10,3]));
}
