// // Private Counter (Closures)
// function countForMe() {
//   let c = 0;
//   return function () {
//     c++;
//     console.log(c);
//   };
// }

// let fnc = countForMe();
// fnc();
// fnc();
// fnc();


// let fnc1 = countForMe();
// fnc1();
// fnc1();
// fnc1();

//Encapsulation

function clickerLimiter(){
    let click = 0;
    return function(){
        if(click < 5){
            click++;
            console.log(`clicked : ${click} times`);
        }else{
            console.error("LIMIT EXCEEDED, TRY AFTER SOME TIME");
        }
    };

}

let CLK =  clickerLimiter();
CLK();
CLK();
CLK();
CLK();
CLK();
CLK();