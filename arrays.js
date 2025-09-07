console.log("Arrays");

//creat , access, modify arrays
// Array methods: push, pop, shift, unshift, splice, slice, reverse, sort
// map, filter, reduce, find, some, every (intro level)
// Destructuring, speard operator


// modify arrays
let arr = [1, 2, 5, 6];
// console.log(arr)
// console.log(arr[2]= 45)

// let arrr = [1,2,3,4]
// arrr.push(34);  // push is method
// console.log(arrr);
// arrr.pop(1)
// console.log(arrr)
// arrr.shift(1)
// console.log(arrr)
// arrr.unshift(10)
// console.log(arrr)

// let a = [1, 3, 7, 2, 3, 9, 4]
// // console.log(a.unshift(1,1,1,1,1,12));
// // a.splice(2,1)  // 2 mean second index  and 1 mean kitni value hattani ha
// // let newA = a.slice(0,3)  //zero index sa second index tak ki value la ga 3 index sa sari value hatta da ga or ya ak new array return karta ha. bte main array same rahy ga or slice main element ko change nahi karta hm slice ko future ma kahi bh use kar skty ha
// // a.reverse() // ya main arrray ko change kar ka reverse chalay ga ya copy nahi banata
// let sr = a.sort(function (a, b) {
//     // return a - b
//     return b - a
// })  // sort always function lata ha or iska andar return karna ha a - b likhy ga to value assanding order ma milay ga or agar b-a likhy ga to desending order ma convert hojay ga

//jb bh array ma for each, map, filter, and reduce lagay ga to in sb ma ak cheez comman ha ya sb ak function accept karta ha yaha ak value milti ha
//  for each har bar ak ak bandy prjata ha phr jo dil karay wo kar skty ha,
// map, filter, reducee ya sb har bar ak ak bandy ma jata ha or kch return karta ha

// let abdal = [11, 43, 54, 65, 32,];
// abdal.forEach(function (val) {
//     // console.log(val);
//     console.log(val+5); // every value m 5 add hokar answer milay ga
// })

// map srf os waqt use karna ha jb apko ak new array banana ha pichay array ka data ke base par
// map dikhty sath dil ma ak blank array banao

let abdall = [11, 62, 3, 4, 25];
let newAbdall = abdall.map(function (val) {
    // return 7;
    if (val > 10) return val;
})
console.log(newAbdall);
// jab bh apko koi asa case dikh jay jaha par ak array sa naya array banay ga and wo naya array kch values ko rakhyga tab mapp lagay ga


let aarrw = [1, 2, 3, 4, 5, 6, 7, 8];
let newaarrw = aarrw.filter(function (val) {
    if (val > 4) return true;
})
console.log(newaarrw);  // filter m jo value return karay ga just wahi value ayagi 

// array ki sari value ko ak value ma convert karna is called reduce
// accumulator apni value yad rakhta ha abh value ha 0  
let ans = aarrw.reduce(function (accumulator, val) {
    return accumulator + val;
}, 0);


// find
let aa = [
    { id: 1, key: 1 },
    { id: 2, key: 2 },
    { id: 3, key: 1 },

]
let aj = aa.find(function (val) {
    return val.key === 1;
})
console.log(aj)

// some
let scoree = [10, 23, 54, 64]
let sc = scoree.some(function (val) {
    return val > 60
})
console.log(sc)

// every
let eve = scoree.every(function (val) {
    return val > 9
})
console.log(eve)

// Destructuring,
let soniya = [1, 2, 3, 4, 5, 6]
let [a, b, , c] = soniya;
console.log(a, b, c);

//  spread operator

let shah = [1, 2, 3, 4, 5, 6, 7, 8, 9]
let shah1 = [...shah]
console.log(shah)
shah1.pop(1)
console.log(shah1)


// solve this question 

// Q: create an array with 3 fruits and print the second fruit.
let fruites = ["Mango", "banana", "pinaple"];
console.log(fruites[1]);

// Q: Add "Mango" at the end and "Pineapple" at the beginning of this array:

let addFruit = ["Apple", "Peach", "Strawbery"];
addFruit.push("Mango");
addFruit.unshift("Pineapple");
console.log(addFruit);

// Q: Replace "Banana" with "Kiwi" in the array above.

let fruite = ["apple", "banana"]
fruite.pop()
fruite.push("Kiwi")
console.log(fruite)

// Q:  what is the diffrence between .push() and .unshift()?
// Answer: Push last m value add karta ha or unshift start ma value add karta ha 

// Q: Remove the last item from this array using a method:
let numbers = [1, 2, 3, 4];
numbers.pop()
console.log(numbers);

//Q:  Insert "Red" and "Blue" at index 1 in this array
let colo = ["Yellow", "Green"];
colo.splice(1, 0, "Red", "Blue");
console.log(colo);

// Q: Extract only the middle 3 elements from this array
let items = [1, 2, 3, 4, 5, 6];
newItem = items.slice(1, 4);
console.log(newItem);

// Q: sort this array alphabetically and the reverse it:
let names = ["Zara", "Talha", "Sadia", "Anum", "Abdal"];
names.sort().reverse();
console.log(names);

// Q: use .map() to square each number;
let ah = [1, 2, 3, 4, 5];
let newah = ah.map(function (val) {
    return val * val;
})
console.log(newah);

// Q: use .filter() to keep numbers greater than 10;
let fill = [4, 76, 15, 9, 18, 1];
let newFill = fill.filter(function (val) {
    return val > 10
})
console.log(newFill)

// Q : use .reduce() to find the sum of this array:

let accu = [10, 343, 532, 62, 23]
let newAccu = accu.reduce(function (accumulator, value) {
    return accumulator + value;
}, 0);

console.log(newAccu)

// Q: Use .find() to get the first number less than 10;
let finss = [12, 24, 76, 87, 43, 3, 6, 2];
let newfinss = finss.find(function (val) {
    return val < 10;
})

console.log(newfinss);

// Use .some() to check if any student has scored below 35;

let studentSco = [23, 65, 75, 24, 83, 64, 27];
let checkStudentSco = studentSco.some(function (val) {
    return val < 15
})
console.log(checkStudentSco);

// Use .every() to check if all numbers are even:
let evenn = [2, 4, 6, 8, 10]
let checEven = evenn.every(function (val) {
    return val % 2 === 0;
})

console.log(checEven);

// Destructure this array to get firstName and lastName:

let fullName = ["Abdal", "Talha"];
let [firstName, lastName] = fullName;
console.log(firstName)
console.log(lastName)
console.log(fullName)

//  Q: Merge two arrays using spread operator:

let a1= [1,2];
let a2 = [3,4];
let c1 = [...a1, ...a2];
console.log(c1)

// Q: Add "India" to the start of this array using spread 
let countries = ["USA", "UK"]
countries = ["Pakistan", ...countries]
console.log(countries)

// Q: Clone this array properly (not by reference);

let clone =[1,2,3,4,5]
let clone1 = [...clone]
console.log(clone)