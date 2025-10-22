// Реализации задач LW10 (Node.js)

// 1. Простые числа
function isNumber(n){
  return typeof n === 'number' && Number.isFinite(n);
}

function checkPrime(n){
  if (n <= 1) return false;
  if (n <= 3) return true;
  if (n % 2 === 0) return false;
  const limit = Math.floor(Math.sqrt(n));
  for (let i = 3; i <= limit; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function isPrimeNumber(input){
  if (isNumber(input)){
    console.log(`${input} ${checkPrime(input) ? 'простое число' : 'не простое число'}`);
    return checkPrime(input);
  }
  if (Array.isArray(input)){
    const notNumbers = input.filter(x => !isNumber(x));
    if (notNumbers.length) {
      console.error('Ошибка: массив должен содержать только числа');
      return null;
    }
    const results = input.map(n => ({n, prime: checkPrime(n)}));
    const primes = results.filter(r => r.prime).map(r => r.n);
    const notPrimes = results.filter(r => !r.prime).map(r => r.n);
    const parts = [];
    if (primes.length) parts.push(`${primes.join(', ')} прост${primes.length>1? 'ые':'ое'} число${primes.length>1? 'а':''}`);
    if (notPrimes.length) parts.push(`${notPrimes.join(', ')} не прост${notPrimes.length>1? 'ые':'ое'} число${notPrimes.length>1? 'а':''}`);
    console.log(parts.join(', '));
    return results;
  }
  console.error('Ошибка: ожидается число или массив чисел');
  return null;
}

// 2. Подсчет гласных
function countVowels(str){
  if (typeof str !== 'string') {
    console.error('Ошибка: ожидается строка');
    return 0;
  }
  const vowels = 'аеёиоуыэюяAEЁИОУЫЭЮЯaeiouAEIOU'; // англий included but main is russian
  // Use russian vowels set explicitly
  const ru = /[аеёиоуыэюя]/giu;
  const matches = str.match(ru);
  return matches ? matches.length : 0;
}

// 3. Уникальные элементы в массиве
function uniqueElements(arr){
  if (!Array.isArray(arr)){
    console.error('Ошибка: ожидается массив');
    return {};
  }
  const map = {};
  for (const el of arr){
    const key = String(el);
    map[key] = (map[key] || 0) + 1;
  }
  return map;
}

// 4. Объединение объектов
function mergeObjects(obj1, obj2){
  if (typeof obj1 !== 'object' || obj1 === null || typeof obj2 !== 'object' || obj2 === null){
    console.error('Ошибка: ожидаются два объекта');
    return {};
  }
  return Object.assign({}, obj1, obj2);
}

// 5. Преобразование массива объектов
function mapUserNames(users){
  if (!Array.isArray(users)) return [];
  return users.map(u => u && u.name ? u.name : undefined).filter(Boolean);
}

// 6. mapObject
function mapObject(obj, callback){
  if (typeof obj !== 'object' || obj === null) return {};
  const out = {};
  for (const key of Object.keys(obj)){
    out[key] = callback(obj[key], key, obj);
  }
  return out;
}

// 7. Пароль генератор
function generatePassword(len = 12){
  if (typeof len !== 'number' || len < 4) len = 12;
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const upper = lower.toUpperCase();
  const digits = '0123456789';
  const special = '!@#$%^&*()-_=+[]{};:,.<>?';
  const all = lower + upper + digits + special;

  // Ensure at least one of each
  const pick = (s) => s[Math.floor(Math.random() * s.length)];
  let pwd = '';
  pwd += pick(lower);
  pwd += pick(upper);
  pwd += pick(digits);
  pwd += pick(special);
  for (let i = 4; i < len; i++){
    pwd += pick(all);
  }
  // Shuffle
  pwd = pwd.split('').sort(() => Math.random() - 0.5).join('');
  return pwd;
}

// 8. map + filter
function mapAndFilter(numbers){
  if (!Array.isArray(numbers)) return [];
  return numbers.map(n => n * 3).filter(n => n > 10);
}

module.exports = {
  isPrimeNumber,
  countVowels,
  uniqueElements,
  mergeObjects,
  mapUserNames,
  mapObject,
  generatePassword,
  mapAndFilter
};
