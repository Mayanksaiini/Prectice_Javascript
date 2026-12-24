// 4. async/await and try-catch
// JavaScript provides async and await to make asynchronous code easier to read.

// Instead of writing multiple .then() methods, we can write code that looks almost synchronous.
// A. async keyword
// When you put async before a function, that function always returns a Promise.

// Example:

// async function greet() {
//   return "Hello Mayank";
// }

// greet().then(function (result) {
//   console.log(result);
// });

// Output:
// Hello Mayank

// Even though we returned a normal string, JavaScript wrapped it in a fulfilled Promise.
// B. await keyword
// await waits for a Promise to settle before continuing inside the async function.

// Example:

function getData() {
  return new Promise(function (resolve, reject) {
    setTimeout(function () {
      resolve("Data received!");
    }, 2000);
  });
}

async function showData() {
  console.log("Start");

  let result = await getData();

  console.log(result);
  setTimeout(function () {
    console.log("End");
  }, 2000);
}

showData();

// Output:
// Start
// Data received!
// End

// The await waits for getData() to resolve before moving to the next line.

// Important: await pauses the execution of that async function, not the entire JavaScript program.
// C. Error handling using try-catch
// What happens if a Promise gets rejected?

// We use try-catch.
// function getData() {

//     return new Promise(function(resolve, reject) {

//         reject("Server error!");

//     });

// }

// async function showData() {

//     try {

//         let result = await getData();

//         console.log(result);

//     } catch(error) {

//         console.log(error);

//     }

// }

// showData();

// Output:
// Server error!

// How does it work?
// - try contains code that might produce an error.
// - If the awaited Promise rejects, execution jumps to catch.
// - catch handles the error.
// 5. Chaining Async Operations
// This is one of the most important concepts.

// Chaining means executing multiple asynchronous operations one after another, where the next operation depends on the previous result.

// Let's understand with a real-world example.

// Imagine an online shopping website.
// 1. Get user.
// 2. Get user's orders.
// 3. Get order details.
// A. Using Promise chaining
// function getUser() {

//     return Promise.resolve({ id: 1, name: "Mayank" });

// }

// function getOrders(userId) {

//     return Promise.resolve(["Order 101", "Order 102"]);

// }

// function getOrderDetails(order) {

//     return Promise.resolve({
//         order: order,
//         price: 500
//     });

// }

// getUser()
// .then(function(user) {

//     console.log(user);

//     return getOrders(user.id);

// })
// .then(function(orders) {

//     console.log(orders);

//     return getOrderDetails(orders[0]);

// })
// .then(function(details) {

//     console.log(details);

// })
// .catch(function(error) {

//     console.log(error);

// });

// Output:
// { id: 1, name: "Mayank" }

// ["Order 101", "Order 102"]

// { order: "Order 101", price: 500 }

// Notice something important:

// We return a Promise inside each .then().

// That allows the next .then() to receive the result of the previous asynchronous operation.
// B. Same example using async/await
// async function shopping() {

//     try {

//         let user = await getUser();

//         console.log(user);

//         let orders = await getOrders(user.id);

//         console.log(orders);

//         let details = await getOrderDetails(orders[0]);

//         console.log(details);

//     } catch(error) {

//         console.log(error);

//     }

// }

// shopping();

// Both examples do the same work.

// But async/await is often easier to read.
// 6. Quick revision: All concepts together
// Concept	Meaning
// Synchronous	Executes one task at a time, in order
// Asynchronous	Allows other code to continue while waiting
// Callback	Function passed as an argument
// Callback Hell	Too many nested callbacks
// Promise	Represents a future result
// resolve	Successful Promise
// reject	Failed Promise
// then	Handles fulfilled Promise
// catch	Handles rejected Promise
// async	Makes a function return a Promise
// await	Waits for a Promise inside an async function
// try-catch	Handles errors
// Chaining	Executes asynchronous operations sequentially
