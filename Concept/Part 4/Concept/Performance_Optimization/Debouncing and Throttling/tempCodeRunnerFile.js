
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