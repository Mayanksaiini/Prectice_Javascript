// // Debouncing and Throttling Example

// const searchInput = document.querySelector("#search");
// const result = document.querySelector("#result");

// function debounce(func, delay) {
//     let timer;

//     return function (...args) {
//         clearTimeout(timer);

//         timer = setTimeout(() => {
//             func.apply(this, args);
//         }, delay);
//     };
// }

// function search(value) {
//     result.textContent = "Searching for: " + value;
// }

// const optimizedSearch = debounce(search, 500);

// searchInput.addEventListener("input", function () {
//     optimizedSearch(this.value);
// });

// function throttle(func, delay) {
//     let shouldWait = false;

//     return function (...args) {
//         if (shouldWait) return;

//         func.apply(this, args);

//         shouldWait = true;

//         setTimeout(() => {
//             shouldWait = false;
//         }, delay);
//     };
// }

// function handleScroll() {
//     console.log("Scroll event executed!");
// }

// const optimizedScroll = throttle(handleScroll, 1000);

// window.addEventListener("scroll", optimizedScroll);