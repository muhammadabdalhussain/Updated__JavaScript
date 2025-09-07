// operators

// Arthmetic, comparison, logic, assignment, unary, ternary 
// typeof, instanceof


// Arthmetic
// + - * / % **

// 12%2 = 0
// 13%2 = 1

// 2 ** 2 = 8  do ki power ten 



// comparison
// = == === != !== < > <= >= ! != !== !!

// let a = 12 ;  assignment equal

// 12 == 13 // false  not strict comparison
// 12 = "12" // true this is not a checking type 
// 12 === "12" // false triple equal type ko check karta ha 
// 11 ! 10 // false
// 11 != 10 // true 
// 11 !== 10 // false strict 
// 12>11 true
// 12>112 false
// 12<114 true
// 1122<122 false 


// assignment
//  =, +=, -=, *=, /=, %=
// let a = 12;
// a += 2;
// a -=2;
// a *=2;
// a /=4;
// a %=2; current value sa divide kar ka jo bh value bachy osay reminder m show kar do


// logical
// && || !

// AND operator
// true && true = true
// true && false = false
// false && false = False

// OR OPERATOR
// true || true = true
// true || false = true
// false || false = false

// NOT 
// !false
// !!12 is sign sa kisi bh value ka nature pata kar skty ha console m
// not ma koi bh ak value bh true hoi to answer true ayaga

// unary operator
// + - ! typeof ++ --

// ternary operator
// ? :

// condition ? true hoi ka code : false hoi ka code 
// 12>13 ? console.log("true") : console.log("false")  


// let x = 10;
// let y = 20;

// if (x > 5 && y < 25) {
//     console.log("A");
// } else {
//     console.log("B")
// }

// let asi = 76;
// let asig = 774;
// if(asi > 114 && asig < 745){
//     console.log("This is True statment");
// }else{
//     console.log("This is False Statment")
// }

// let isAdmin = true;
// let isloggedIn = false;

// if (isAdmin || isloggedIn) {
//     console.log("Access granted");
// }
// else {
//     console.log("Access denied");
// }

// let Admin = false;
// let unAdmin = false;
// if (Admin || unAdmin) {
//     console.log("Generate")
// }
// else {
//     console.log("Denied")
// }



// let temp = 35;

// if (!(temp < 30)) {        // not laga hoga to out put change hojay gi
//     console.log("HOt")
// }
// else {
//     console.log("Pleasent")
// }

// let tempe = 67;
// if (!(tempe > 56)) {
//     console.log("This is a true statment")
// }
// else {
//     console.log("this is not a true statement ")
// }

// let a = 0;

// if (a) {
//     console.log("Truthy")
// }
// else {
//     console.log("Falsy")
// }

// ternary operator
// let score = 78;

// let grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 60 ? "C" : "Fail";
// console.log(grade)

// let scores = 7;

// let grades = scores >= 90 ? "A" : scores >= 80 ? "B" : scores >= 70 ? "C" : "Fail";
// console.log(grades)

// let points = 120;
// let status = points > 100 ? "Gold" : points > 50 ? "Silver" : "Bronze";
// console.log(status)



// let loggedIn = true;
// let hasToken = false;

// let access = loggedIn && hasToken ? "Allow" : "Deny";
// console.log(access);

// let Abdal = true;
// let maham = true;
// let sibilings = Abdal && maham ? "Younger" : "Upper";
// console.log(sibilings)

// let as = 5;
// as++;
// console.log(as)

// let b = 7;
// ++b;
// console.log(b)

// let s = 3;
// let f = s++;
// console.log(s, f)

// let likes = 100
// function likePost() {
//     return ++likes;
// }
// console.log(likePost());
// console.log(likes);

// let like = 200;
// function likeP() {
//     return ++like;
// }
// console.log(likeP());
// console.log(like)


let count = 5;

if (count-- === 5) {
    console.log("Matched");
}
else {
    console.log("Not Matchedd")
}

let i = 1;
console.log(++i);
console.log(i++);
console.log(i)