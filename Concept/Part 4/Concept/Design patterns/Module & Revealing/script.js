
// // // Module Pattern
// // // IIFE (Immediately Invoked Function Expression)

// // let Bank = (function () {

// //     // Private variable
// //     let bankbalance = 12000;

// //     // Private function
// //     function checkBalance() {
// //         console.log(bankbalance);
// //     }

// //     // Public method
// //     function setBalance(val) {
// //         bankbalance = val;
// //     }

// //     // Public method
// //     function withdraw(val) {
// //         if (val <= bankbalance) {
// //             bankbalance -= val;
// //             console.log(bankbalance);
// //         } else {
// //             console.log("Insufficient balance");
// //         }
// //     }

// //     // Return public methods
// //     return {
// //         checkBalance,
// //         setBalance,
// //         withdraw
// //     };

// // })();

// // // Using the module
// // Bank.checkBalance();  // 12000

// // Bank.withdraw(11000); // 1000

// // Bank.setBalance(5000);

// // Bank.checkBalance();  // 5000

// // // Cannot access private variable directly
// // console.log(Bank.bankbalance); // undefined

// // Revealing Module Pattern
// let RevealingBank = (function () {

//     // Private variable
//     let bankbalance = 12000;

//     // Private function
//     function checkBalance() {
//         console.log(bankbalance);
//     }s

//     // Private function
//     function setBalance(val) {
//         bankbalance = val;
//     }

//     // Private function
//     function withdraw(val) {
//         if (val <= bankbalance) {
//             bankbalance -= val;
//             console.log(bankbalance);
//         } else {
//             console.log("Insufficient balance");
//         }
//     }

//     // Return public methods
//     return {
//         checkBalance: checkBalance,
//         setBalance: setBalance,
//         withdraw: withdraw
//     };

// })();


// RevealingBank.checkBalance();  // 12000

// Factory Pattern

