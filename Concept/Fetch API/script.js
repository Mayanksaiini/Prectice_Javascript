// // fetch("https://randomuser.me/api/?result=5")
// //   .then((rawdata) => {
// //     return rawdata.json();
// //   })
// //   .then((data) => {
// //     console.log(data.results[0].name.first);
// //   })
// //   .catch((error) => {
// //     console.log(error);
// //   });


// 🌐 5. Fetch API + HTTP Basics
// 1. Fetch API: GET and POST basics
// The Fetch API allows JavaScript to communicate with servers.

// For example:
// - You open a website.
// - The website needs user information.
// - JavaScript sends a request to a server.
// - The server sends back user information.
// - JavaScript displays that information.
// There are two common HTTP methods:
// A. GET – Retrieve data
// GET is used to fetch information from a server.

// Example: Get a list of users.
// fetch("https://jsonplaceholder.typicode.com/users")
//     .then(response => response.json())
//     .then(data => {
//         console.log(data);
//     })
//     .catch(error => {
//         console.log(error);
//     });


// What's happening?
// 1. fetch() sends a GET request by default.
// 2. The server processes the request.
// 3. response.json() converts the response body into JavaScript data.
// 4. .then(data) receives the converted data.
// 5. .catch() handles errors such as network failures.
// B. POST – Send data
// POST is used to send information to a server.

// Example: Create a new user.
// fetch("https://jsonplaceholder.typicode.com/users", {
//     method: "POST",

//     headers: {
//         "Content-Type": "application/json"
//     },

//     body: JSON.stringify({
//         name: "Mayank",
//         email: "mayank@gmail.com"
//     })
// })
// .then(response => response.json())
// .then(data => {
//     console.log(data);
// })
// .catch(error => {
//     console.log(error);
// });


// Understand these three important things:
// - method: Tells the server what type of request you're making.
// - headers: Provides additional information about your request.
// - body: Contains the data you're sending.
// Remember:
// Method	Purpose
// GET	Retrieve data
// POST	Create/send data
// PUT	Replace existing data
// PATCH	Update part of existing data
// DELETE	Delete data
// 2. Headers, Status Codes and JSON Parsing
// A. Headers
// Headers provide additional information about an HTTP request or response.

// For example:
// headers: {
//     "Content-Type": "application/json"
// }


// This tells the server that you're sending JSON data.

// Another example:
// headers: {
//     "Authorization": "Bearer YOUR_TOKEN"
// }


// This sends an authentication token to the server.

// Common headers:
// - Content-Type
// - Authorization
// - Accept
// B. Status Codes
// Whenever you send a request, the server responds with an HTTP status code.

// These codes tell you whether the request succeeded or failed.
// Status code	Meaning
// 200	OK
// 201	Created
// 204	No Content
// 400	Bad Request
// 401	Unauthorized
// 403	Forbidden
// 404	Not Found
// 500	Internal Server Error
// For SDET, status codes are important because you need to verify whether an API returns the correct response.

// Example:
// fetch("https://jsonplaceholder.typicode.com/users")
// .then(response => {

//     console.log(response.status);

// });


// C. JSON Parsing
// JSON stands for JavaScript Object Notation.

// It's a common format used by servers to exchange data.

// Example JSON:
// {
//     "name": "Mayank",
//     "age": 24,
//     "role": "SDET"
// }


// When you receive JSON through Fetch API, you generally use:
// response.json()


// Example:
// fetch("https://jsonplaceholder.typicode.com/users/1")
// .then(response => response.json())
// .then(data => {

//     console.log(data.name);
//     console.log(data.email);

// });


// Important distinction:
// - response.json() converts JSON response data into a JavaScript value.
// - JSON.stringify() converts a JavaScript value into a JSON string.
// 3. Form Submission via Fetch
// Normally, when you submit an HTML form, the browser can reload the page.

// But using Fetch API, you can submit the form without reloading the page.

// Example:

// HTML:
// <form id="userForm">

//     <input type="text" id="name" placeholder="Enter name">

//     <input type="email" id="email" placeholder="Enter email">

//     <button type="submit">Submit</button>

// </form>


// JavaScript:
// let form = document.querySelector("#userForm");

// form.addEventListener("submit", function(event) {

//     event.preventDefault();

//     let name = document.querySelector("#name").value;
//     let email = document.querySelector("#email").value;

//     fetch("https://jsonplaceholder.typicode.com/users", {

//         method: "POST",

//         headers: {
//             "Content-Type": "application/json"
//         },

//         body: JSON.stringify({
//             name: name,
//             email: email
//         })

//     })
//     .then(response => response.json())
//     .then(data => {
//         console.log("User created:", data);
//     });

// });


// Understand:
// - submit: Detects form submission.
// - event.preventDefault(): Prevents the default page reload.
// - .value: Gets input values.
// - fetch(): Sends information to the server.
// This is how frontend applications communicate with APIs.
// 4. Error Handling with response.ok and try-catch
// This is particularly important.

// There is something interesting about Fetch API:

// Fetch does not automatically throw an error when the server returns 400 or 500.

// For example, a request can successfully reach the server, but the server can respond with 404 Not Found.

// Fetch still resolves its Promise.

// That's why we use response.ok.
// A. Understanding response.ok
// fetch("https://jsonplaceholder.typicode.com/users/1")

// .then(response => {

//     if (!response.ok) {
//         throw new Error("Something went wrong");
//     }

//     return response.json();

// })

// .then(data => {
//     console.log(data);
// })

// .catch(error => {
//     console.log(error.message);
// });


// response.ok returns:
// - true for HTTP status codes 200–299.
// - false for other HTTP status codes.
// B. Understanding try-catch
// You can also write the same logic using async/await.
// async function getUsers() {

//     try {

//         let response = await fetch(
//             "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//             throw new Error("API request failed");
//         }

//         let data = await response.json();

//         console.log(data);

//     }

//     catch (error) {

//         console.log("Error:", error.message);

//     }

// }

// getUsers();


// Understand:
// - async: Allows you to use await inside a function.
// - await: Waits for a Promise to settle before continuing.
// - try: Contains code that might fail.
// - catch: Handles errors thrown inside the try block.
// SDET perspective: You should test both successful API responses and unsuccessful responses.
// 5. Basic REST Principles
// REST stands for Representational State Transfer.

// It's an architectural style used to design APIs.

// Imagine you're building a user management application.

// Your API might have these endpoints:
// Endpoint	Method	Purpose
// /users	GET	Get all users
// /users/1	GET	Get one user
// /users	POST	Create user
// /users/1	PUT	Replace user
// /users/1	PATCH	Update user
// /users/1	DELETE	Delete user
// Some basic REST principles:
// 1. Resource-based URLs: Use resources like /users, /products, /orders.
// 2. HTTP methods: Use GET, POST, PUT, PATCH and DELETE appropriately.
// 3. Statelessness: Each request should contain the information needed to process it; the server shouldn't depend on previous requests to understand it.
// 4. Standard responses: Return appropriate HTTP status codes and response data.
// For SDET, you need to understand how to verify these endpoints.