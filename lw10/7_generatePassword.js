// 7_generatePassword.js - простая реализация
function generatePassword(len){
  if (typeof len !== 'number' || len < 4) len = 12;
  var lower = 'abcdefghijklmnopqrstuvwxyz';
  var upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var digits = '0123456789';
  var special = '!@#$%^&*()_-+=';
  var all = lower + upper + digits + special;

  function pick(s){
    return s[Math.floor(Math.random() * s.length)];
  }

  var pwd = '';
  // гарантия наличия типов
  pwd += pick(lower);
  pwd += pick(upper);
  pwd += pick(digits);
  pwd += pick(special);
  for (var i = 4; i < len; i++){
    pwd += pick(all);
  }
  // простая перемешка
  pwd = pwd.split('').sort(function(){ return Math.random() - 0.5; }).join('');
  return pwd;
}

module.exports = { generatePassword: generatePassword };

if (require.main === module){
  console.log(generatePassword(12));
}
