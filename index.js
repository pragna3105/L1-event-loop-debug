console.log("Begin");

setTimeout(() => {
  console.log("Timeout Task");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise Task");
});

console.log("End");

/*
Explanation:

JavaScript executes code in this order:

1️⃣ **Synchronous code (Call Stack)**
   - console.log("Begin")
   - console.log("End")

2️⃣ **Microtasks (Promise callbacks)**
   - Promise.then(...)

3️⃣ **Macrotasks (setTimeout, setInterval)**
   - setTimeout callback

Therefore, the output becomes:

Begin
End
Promise Task
Timeout Task

This happens because microtasks always run BEFORE macrotasks in the event loop.
*/
