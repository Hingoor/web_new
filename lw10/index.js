// Главный тестовый скрипт для LW10 — вызывает каждый модуль по пунктам
console.log('LW10 tests\n');

const primes = require('./1_primes');
const vowels = require('./2_countVowels');
const unique = require('./3_uniqueElements');
const merge = require('./4_mergeObjects');
const mapUsers = require('./5_mapUserNames');
const mapObject = require('./6_mapObject');
const genPass = require('./7_generatePassword');
const mapFilter = require('./8_mapAndFilter');

console.log('1) Простейшие проверки для isPrimeNumber:');
primes.isPrimeNumber(3);
primes.isPrimeNumber(4);
primes.isPrimeNumber([3,4,5]);
console.log('\n2) countVowels:');
console.log(vowels.countVowels('Привет, мир!'));
console.log('\n3) uniqueElements:');
console.log(unique.uniqueElements(['привет','hello',1,'1']));
console.log('\n4) mergeObjects:');
console.log(merge.mergeObjects({ a:1, b:2 }, { b:3, c:4 }));
console.log('\n5) mapUserNames:');
console.log(mapUsers.mapUserNames([ { id:1, name: 'Alice' }, { id:2, name: 'Bob' }, { id:3, name: 'Charlie' } ]));
console.log('\n6) mapObject:');
console.log(mapObject.mapObject({ a:1, b:2, c:3 }, x => x * 2));
console.log('\n7) generatePassword:');
console.log(genPass.generatePassword(12));
console.log('\n8) mapAndFilter:');
console.log(mapFilter.mapAndFilter([2,5,8,10,3]));

console.log('\nDone.');
