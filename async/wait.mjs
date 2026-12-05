async function wait(ms) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

console.log("1");

await wait(1000);

console.log("2");

for (let i = 3; i > 0; i--) {
  console.log(i);
  await wait(1000);
}

console.log("🚀");
