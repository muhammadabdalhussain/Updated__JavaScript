// Data types

// data ka type:  just like that 12 harsh [] {} () null undefined NaN Symbol BigInt

// primitives --> aisi sari values jinko copy karny pr tmhay ak real copy mil jay gi
//  string, number , boolean, null undefined, symbol, bigint. is called primitives.

// refrence --> inko copy karny pr real copy nahi milay gi but apko refrence milay ga parent ka
// arrays [], objects {}, functions (). is called refrence

// number
// 12, 12.34 integer

//  null ka matlab ha apna jaan kar koii value nahi di
// undefined ka matlb ki apna ek variable banaya aur usey value nahi di to jo value by default mili wo hai undefined
 
// symbol --> unique immutable value create karta ha

//  future ma hum koi laibraries use karega ab is case ma un laibraries m kai bar kch fields hoti ha jinse similar ham bh banna datay ha aur galti s humari banai hui fields us libarary ki original fields ko change kar data ha

// let u1 = Symbol("uid")
// let u2 = Symbol("uid")


// let obj = {
//     uid : 1,
//     name : "Abdal Hussain",
//     age : 21,
//     email : "abdalhusssain0317@gamil.com",
// }

// let u3 = Symbol("uid");
// obj[u3] = "001";

// BigInt ka end ma n lagta ha
// let a = 9007199254740991n;


// Dynamic typing --> js mein static typing nahi ha and yaha par hai dynamic typing jiska matlb ha app data ko change kr ste ho kyu ki yaha par dynamic data types hai

// this is dynamic typing
// let a = 12;
// a = true;
// a = "Abdal";
// a = null;
// a = [];

// typeof quirks (e.g. , typeof null === "object")

// Type coercion (== vs ==)

// Type coercion --> concept jismein apka ak type automatically convert hojayga

// "4" + 1  concatienation kahty ha do cheezo ko jorna
// "4" - 1

// Truthy vs falsy values

// this type values is false for example: 0, "", null, undefined, NaN, document.all
// rest all true


// practice session

// predict the result: true + false, null + 1, 5 + "5", !!undefined


