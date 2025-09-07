// words vs keywords
// js m asay words jinsa kch hoskta ha osay key words kahtty ha

// Phase 1 fundamentals
// 1 variables and CSSNestedDeclarations


// 1: Var let const - line-by-line comparison

// a = 12; // bug
// var a;
// var a = 13;
// let a = 12;
// let a;
// const a = 12;
// console.log(a);


// // Declaration and initialization 

// var a; // declare karna
// var a = 12; // declare and initializ

// var a = 12;

// let aq = 12
// let aq = 12;
// ya variable jb var sa banatay ha to variable window m add karta ha.
// ya variable always function scoped hota hai mean that variable ak function ka andar use hota ha.
// var sa varible again declare kar saktay ha or code m error nahi ayaga.

// 2: Scope (global, block, functional)

// global scope variable

// var ad = 13;
// isy globaly pory code m kahi bh use kar skty ha

// block scope variable

// {
//     var ad = 13;
//     let ad = 312;
// }
// block ko var respect nahi karta so ya bh pory code m kahi bh use ho skta ha because var functional scope hota ha.
// agar let sa banay ga to ya specific block m braces m use hoga because let block element ko repect karta h


// functional scope variable

// function shhh() {
//     if (true) {
//         var ad = 13;
//     }
// }

// isy just funtions ka andar use kar saky ha

// 3:  Reassignment, redeclaration

// Reassignment again value dana 

// var a = 12;
// a = 34;

// Redeclaration var sa possible ha 
// var a = 54;

// Redeclaration let sa possible ha nahi ha because let error show karay ga 
// let b = 34;
// b = 54;

// let b = 45;

// variable bana mean that variable declare karna just like that "let a = "
// variable ko pehli value dana mean that variable initialize karna just like that let a = "23 ya value ha isy initialize karna kahty"

// 4: Temporal Dead Zone (TDZ)
// itna area jitny ma js ko pata ha ki variable exist karta ha but wo apko value nahi da sakta is called (TDZ)

// console.log(saa)
// let saa = 34;

//  5 : Hoisting impact per type

// HOisting --> ek variable ko jab JS m banaty ha to wo variable do hisso mein toot jata ha and uska declare part upar chala jata ha and uska intialization part neeche reh jata ha

// var h = 23;

// two parts of variables

// var h = undefined;
// h = 12;

// undefined show q karta ha according to TDZ becuse declaration part opar chala jata ha jbhi vaiable var sa console m undefined show karta ha 

// code  

// let aj = undefined;
// console.log(aj)
// aj = 43;


// var -> hoist -> undefined
// let -> hoist ->  error
// const -> hoist -> error 


// practice

// var x = 1  // global
// {
//     var x = 2 // global
// }

// console.log(x)

// let a = 10; // block scope // global
// {
//     let a = 20;
//     console.log("Inside:", a);
// }
// console.log("outside:", a);

// if (true) {
//     var r = 1;
//     let g = 2;
// }

// console.log(r) // var braces ki respect nahi karta. this code is execute in console 1
// console.log(g)  // let braces ki respect karta ha. this answer is refrence error

// const person = {name: "Abdal Hussain"}
// person.name = "Ahsan";  // Allowed
// // prson = {ashghe}  // Not Allowed
// console.log(person)

// const person = {name: "Ahsan Ali"};
// person.name = "Abdal Hussain";
// console.log(person)

