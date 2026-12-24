// A. Synchronous JavaScript
// Synchronous means JavaScript executes code one line at a time, in order.

// The next line waits until the previous line finishes.

// Example:
console.log("First");

console.log("Second");

console.log("Third");

// B. Asynchronous JavaScript
// Asynchronous means JavaScript can start a task and continue executing other code without waiting for that task to finish.

// For example, imagine downloading a file. It might take 5 seconds.

// We don't want JavaScript to stop everything for those 5 seconds.

// Example:

console.log("First");

setTimeout(function () {
  console.log("Second");
}, 2000);

console.log("Third");
