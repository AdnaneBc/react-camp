console.log("Test");
setTimeout(() => {
  console.log("timeout");
}, 0);
const promise = new Promise((resolve, reject) => {
  resolve("resolved");
  reject(new Error("error"));
});

promise.then((result) => {
  console.log(result);
});
