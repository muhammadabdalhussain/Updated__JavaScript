// // console.log("Functions");

// // function declarations, expressions, and arrow functions
// // parameters vs Arguments
// // Default, rest and spreaad parameters
// // Retun values and earely return 
// // first-class functions(assign to variables,pass as arguments, return from other functions)
// // Higher-order functions
// // Pure vs impure functions
// // // Closures and lexical scoping 
// // IIFE (immediately invoked function Expressions)
// // Hoisting diffrences between declarationand expression 



// // what why how
// // what function

// // function declaration / statement
// function call() {
//     console.log("");
// };
// call();

// // function expression
// let fff = function () {
//     console.log();
// };
// fff();

// // fat arrow function
// let fss = () => {
//     console.log();
// };
// fss();


// // Parameters vs Arguments

// function dance(value) {
//     console.log(`${value} naach raha ha`);
// }
// dance("ghoda");
// dance("ghada");
// dance("chil");

// function add(value1, value2) {
//     console.log(value1 + value2);
// }
// add(1, 4);
// add(54, 6)

// // Default, rest and spreaad parameters

// // default
// function adds(va = 1, vb = 1) {
//     console.log(va + vb);
// }
// adds(3)

// // rest 

// // jab arguments boht saray ho to hamay itny he parameters bananay parayga, issey bache ka liya, hum rest ka use karte hai ... agar ... function ke parameters ka space ma lagay to wo rest operators hai and wo arrays and objects mai lagay to wo spread operators ha
// function abcd(...val) {
//     console.log(val)
// }
// abcd(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

// function abd(a, b, c, ...val) {
//     console.log(a, b, c, val)
// }
// abd(1, 2, 3, 4, 5, 6, 7, 8, 9, 10)

// // Retun values and earely return
// // return jaha sa ay ho wahi dhal daga

// function abcc(v) {
//     return 12 + v;
// }
// let val = abcc(35);
// console.log(val);

// // first-class functions(assign to variables,pass as arguments, return from other functions)
// // what is first class functions ---> functions ko values ki trha treat kar  skte ha

// function abcdd(val) {
//     val();
// }
// abcdd(function () {
//     console.log("How are you")
// });

// // Higher-order functions ---> wo function hota ha jo return karay ak function ya phr accept karay ak function apany parameter ma

// function aaaa(val) {
//     val()
// }
// aaaa(function () {

// })


// function bbbb() {
//     return function () {
//         console.log("Abdal Hussain");
//     }
// }

// bbbb()();

// // Pure vs impure functions

// // asa function jo bahir ki value ko na badlay wo ha pure function

// let a = 12;
// function aa() {
//     console.log("Abdal")
// }

// // asa function jo bahir ki value ko badal da wo ha impure function
// function hi() {
//     a++;
// }


// // Closures and lexical scoping 
// // closures --> ek function jo return karay ek aur function or return hone wala function hamesha use karay ga parent function ka koi variable 

// function genius() {
//     let a = 12;
//     return function () {
//         console.log(a)
//     }
// }

// // lexical scoping ---> jo variable jis function ma declare hoga ham osay os function ma ya os function ka kisi bh child m kahi bh use kar skty ha but os variable ko parent function or oska apnay function ka bahir use and declare nahi kar skty osay lexical scoping function kahty ha.

// function abcde() {
//     let a = 12;
//     function ash() {
//         let b = 13;
//         function ashh() {
//             let c = 14;
//         }
//     }
// }

// // IIFE (immediately invoked function Expressions)

// (function () {
//     console.log("ajs")
// })();

// // Hoisting diffrences between declarationand expression 
// // hoisting ---> ya wo functions hotay ha jisay hm bananay sa pehly or bananay ka kch line bad use kar skty ha is called a hoisting functions. or function expression ma ham hoisting use nahi kar patay becuse browser error show karta ha 

// function abcss() {
//     console.log("Asss")
// }
// abcss()


// // Practice session
// // Q1 : What is the difference between function declaration and expression in terms of hoisting?
// // Q2: ka ya kya log karay ga 
// great();

// function great() {
//     console.log("Hello");
// }

// // Q3: convert this function in an arrow function 

// // function multiply (a, b){
// //     return a * b
// // }

// // convert 

// let multiply = (a, b) => {
//     return a * b
// }

// // Q4: identify parameters and argument
// function welcome(name) {
//     console.log(name);
// }
// welcome("Abdal");

// // Q5: how many parameters does this function have and how many arguments are passed

// function demo(a, b, c) { }
// demo(1, 2)

// // Q6 : predict output

// function sayHi(name = "Guest") {
//     console.log("Hi", name);
// }
// sayHi();

// // Q7: what does the ... operator mean in parameters?

// function abbbss(...val) {
//     console.log(val)
// }

// abbbss(1, 2, 3, 4, 5)

// // Q8: Use rest parameter to accept any number of scores and return the total.

// function getScore(...scores) {
//     let total = 0
//     scores.forEach(function (val) {
//         total = total + val
//     })
//     return total;
// }

// console.log(getScore(30, 10, 40, 20));

// // Q9: fixed the function use the early return 

// function checkAge(age) {
//     if (age < 18) return "Too Young";
//     return "Allowed";
// }
// console.log(checkAge(2));

// // Q10: was the retunrn value of this fuunction

// function f() {
//     return;
// }
// console.log(f());

// // Q11 what does it mean when we say "functions are first-class citizens"? show how.

// let aaaaaa = function () {

// }
// aaaaaa();

// // Q12 pass a function int another function and execuute it inside.

// function soniya(val) {
//     val();
// }

// soniya(function () {
//     console.log("Ahssn");
// })

// // Q13 what is a higher-order function?

// function soni() {
//     return function () {

//     }
// };
// // this is another example high order function
// function soniya(val) {
//     val();
// }

// soniya(function () {
//     console.log("Ahssn");
// })

// // Q14 identify higher order function

// // [1, 2, 3].map(function (X) {
// //     return X * 2;
// // });
// //  map is a higher order function

// // Q15: pure vs impure function

// // let total = 0;
// // function addToTotal(num) {
// //     total += num;
// // }

// // convert the above function into a pure function 
// // impure function 
// let total = 0;
// function addToTotal(num) {
//     total += num;
// }

// // convert pure function 

// // let total = 0;
// // function addToTotal(num) {
// //     let newTotal = total;
// //     newTotal += num;
// // }

// // Q18: what is a closure? when is it created?

// function asssss() {
//     let val = o
//     return function () {
//         console.log(val);
//     }
// }

// // Q19: kya lock karay ga 

// function outer() {
//     let count = 0;
//     return function () {
//         count++;
//         console.log(count);
//     }
// }

// const counter = outer();
// counter();
// counter(); // this is a closure

// // Q20: convert this normal function into an IIFE:

// function init() {
//     console.log("Initialized");
// };

// // convert IIFE 
// (function init() {
//     console.log("Initialized");
// })();

// Q 21: what is the use of IIFE? Name one real-world use case.

// let abdal = (function () {
//     let score = 0;
//     return {
//         getScore: function(){
//             console.log(score)
//         },
//         setScore: function(val){
//             score = val;
//         },
//     };
// }) ();

// Q22: what will be the output here and why? 
// greet();
// function greet (){
//     console.log("HI!")
// };



// PRACTICESSS


// Write a BMI calculator
function bmi(weight, height) {
    return weight / (height * height);
}
console.log(bmi(44, 1.65).toFixed(2));

// create a reusable discount calculator(HOF) higher order function

function discountCalculator(discount) {
    return function (price) {
        return price - price * (discount / 100);
    }
}

let discounter = discountCalculator(10)
console.log(discounter(200));


function discountCalculate(discount) {
    return function (price) {
        return price - price * (discount / 100);
    }
}

let ten = discountCalculate(10);
let tewnty = discountCalculate(20);
console.log(ten(1000));
console.log(tewnty(1000));


function counterr() {
    let count = 0;
    return function () {
        count++;
        return count;
    };
}

let c = counterr();
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());
console.log(c());

let d = counterr();
console.log(d())
console.log(d())
console.log(d())
console.log(d())

//  create a pure function to transform a value

function double(val) {
    return val * 2;
}
console.log(double(6));


// use IIFE to isolate variables 

(function(){
    const password = "Secret Password";
    console.log(password);
})();