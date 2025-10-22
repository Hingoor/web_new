// 2_countVowels.js - новичковая реализация
function countVowels(str) {
  if (typeof str !== 'string') {
    console.error('Ошибка: ожидается строка');
    return 0;
  }
  var vowels = 'аеёиоуыэюя';
  var lower = str.toLowerCase();
  var count = 0;
  for (var i = 0; i < lower.length; i++) {
    if (vowels.indexOf(lower[i]) !== -1) {
      count++;
    }
  }
  return count;
}

module.exports = { countVowels: countVowels };

if (require.main === module) {
  console.log(countVowels('Привет, мир!'));
}
