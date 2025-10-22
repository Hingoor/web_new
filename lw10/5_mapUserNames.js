// 5_mapUserNames.js - простая реализация
function mapUserNames(users){
  if (!Array.isArray(users)){
    console.error('Ошибка: ожидается массив пользователей');
    return [];
  }
  var out = [];
  for (var i = 0; i < users.length; i++){
    if (users[i] && users[i].name) out.push(users[i].name);
  }
  return out;
}

module.exports = { mapUserNames: mapUserNames };

if (require.main === module){
  var users = [ { id:1, name: 'Alice' }, { id:2, name: 'Bob' }, { id:3, name: 'Charlie' } ];
  console.log(mapUserNames(users));
}
