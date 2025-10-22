// 1_isPrimeNumber.js - простая версия, как для новичка
// Функция принимает число или массив чисел и пишет в консоль результат

function isPrimeNumber(input) {
  // если число
  if (typeof input === 'number') {
    var n = input;
    if (n <= 1) {
      console.log(n + ' не простое число');
      return false;
    }
    if (n === 2) {
      console.log(n + ' простое число');
      return true;
    }
    if (n % 2 === 0) {
      console.log(n + ' не простое число');
      return false;
    }
    var limit = Math.floor(Math.sqrt(n));
    for (var i = 3; i <= limit; i += 2) {
      if (n % i === 0) {
        console.log(n + ' не простое число');
        return false;
      }
    }
    console.log(n + ' простое число');
    return true;
  }

  // если массив
  if (Array.isArray(input)) {
    for (var j = 0; j < input.length; j++) {
      var value = input[j];
      if (typeof value !== 'number') {
        console.error('Ошибка: элемент массива не является числом: ' + value);
        continue;
      }
      isPrimeNumber(value); // рекурсивный вызов для числа
    }
    return null;
  }

  console.error('Ошибка: ожидается число или массив чисел');
  return null;
}

module.exports = isPrimeNumber;
