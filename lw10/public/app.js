// Пример использования API с fetch
async function ping(){
  const res = await fetch('/api/ping');
  const json = await res.json();
  console.log('ping', json);
}

ping();
