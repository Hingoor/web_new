// 1. Простые числа — упрощённая версия в стиле новичка

function isNumber(n){
  return typeof n === 'number' && isFinite(n);
}

function checkPrime(n){
  if (n <= 1) return false;
  if (n === 2) return true;
  if (n % 2 === 0) return false;
  var limit = Math.floor(Math.sqrt(n));
  for (var i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function isPrimeNumber(input){
  // простая проверка типов
  if (isNumber(input)){
    var res = checkPrime(input);
    if (res) console.log(input + ' простое число');
    else console.log(input + ' не простое число');
    return res;
  }
  if (Array.isArray(input)){
    for (var j = 0; j < input.length; j++){
      var v = input[j];
      if (!isNumber(v)){
        console.error('Ошибка: элемент массива не число: ' + v);
        continue;
      }
      isPrimeNumber(v); // рекурсивно выводим для каждого
    }
    return null;
  }
  console.error('Ошибка: ожидается число или массив чисел');
  return null;
}

module.exports = { isPrimeNumber, checkPrime };

// Пример запуска из командной строки
if (require.main === module){
  isPrimeNumber(3);
  isPrimeNumber(4);
  isPrimeNumber([3,4,5]);
}
