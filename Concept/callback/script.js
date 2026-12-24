// 2. Callback Pattern
// First, understand what a callback is.

// A callback is a function passed as an argument to another function.

// Example:

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Mayank", sayBye);


// Here:
// - greet() is the main function.
// - sayBye() is passed as an argument.
// - callback() executes the function we passed.
// Notice that we write sayBye, not sayBye().

// We pass the function itself rather than immediately executing it.
// Callback in asynchronous JavaScript

console.log("Start");

setTimeout(function() {
    console.log("Download completed");
}, 2000);

console.log("End");


// Here, the function inside setTimeout() is a callback.

// It executes after 2 seconds.
// What is callback hell?
// Callback hell happens when we nest multiple callbacks inside each other.

// Imagine you want to:
// 1. Get user information.
// 2. Get the user's orders.
// 3. Get order details.
// 4. Make payment.
// Example:

// getUser(function(user) {

//     getOrders(user.id, function(orders) {

//         getOrderDetails(orders[0], function(details) {

//             makePayment(details, function(result) {

//                 console.log("Payment successful");

//             });

//         });

//     });

// });


// // This becomes difficult to read and maintain.

// This structure is called Callback Hell.
// makimo.com


// Problem with callback hell:
// - Difficult to read.
// - Difficult to debug.
// - Difficult to maintain.
// - Error handling becomes complicated.
// Promises were introduced to make asynchronous code easier to manage.