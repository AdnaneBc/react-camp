async function loadUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/userss");
  if (!response.ok) throw new Error(`unable to get data : ${response.status}`);
  const data = await response.json();
  return data;
}

try {
  const data = await loadUsers();
  data.forEach((el) => console.log(el.name));
} catch (e) {
  console.log(`Impossible de charger les utilisateurs : ${e.message}`);
}
