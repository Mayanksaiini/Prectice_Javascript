//  3. Promises in JavaScript
// A Promise is an object that represents the eventual result of an asynchronous operation.

// In simple words:

// A Promise says: I will give you a result in the future, either success or failure.

// A Promise has three states:
// Pending
// Fulfilled
// Rejected

// A. Creating a Promise

// let promise = new Promise(function(resolve, reject) {

//     let success = true;

//     if(success) {
//         resolve("Task completed!");
//     } else {
//         reject("Something went wrong!");
//     }

// });

// console.log(promise);

// Understand these two important functions:
// - resolve() = Promise successful.
// - reject() = Promise failed.

// B. then()
// We use .then() when a Promise is successfully fulfilled.

let promises = new Promise(function (resolve, reject) {
  resolve("Data received!");
});

promises.then(function (result) {
  console.log(result);
});

// Output:
// Data received!

// Here, .then() receives the value passed by resolve().

// C. catch()

// We use .catch() to handle a rejected Promise.
let promisess = new Promise(function(resolve, reject) {

    reject("Network error!");

});

promisess.catch(function(error) {
    console.log(error);
});

// Output:
// Network error!

// D. then() and catch() together

let Then_catch = new Promise(function(resolve, reject) {

    let age = 15;

    if(age >= 18) {
        resolve("You can vote");
    } else {
        reject("You cannot vote");
    }

});

Then_catch
.then(function(result) {
    console.log(result);
})
.catch(function(error) {
    console.log(error);
});

// Output:
// You cannot vote

// Remember:
// Method	Purpose
// resolve()	Marks Promise successful
// reject()	Marks Promise failed
// .then()	Handles successful result
// .catch()	Handles errors
