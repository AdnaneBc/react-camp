fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => {
    if (!response.ok) throw new Error(response.status);
    return response.json();
  })
  .then((data) => data.forEach((el) => console.log(el.name)))
  .catch((error) =>
    console.log("Impossible de charger les utilisateurs :", error.message),
  );
