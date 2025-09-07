console.log("Loops")

// kch bh repeat karne ko loop kahtay ha

// FOr, while, do-while
// Break, continue
// For-of, forEach for arrays
// for-in, Object.entries for objects


//  for loop
// kaha se jana h -> kaha tak jana ha -> kaise jana ha
// for loop lagatay ha is case m

// 1 - 49 for
// 20 - 29 for

// 1 - 100
// for (let i = 1; i < 101; i++) {
//     console.log(i)
// }

//  kaha se ajana ha  -> kab rukna ha ->  kaise jana ha
// while loop lagatay ha is case m

// hello na ajaay  while
// laal color ka ped   while
// bhalu milay jab jiska uper heran batha ho  while

// let i = 1;
// while (i < 32) {
//     // code
//     console.log(i)
//     i++
// }


// do 
// let i = 12;
// do {
//     console.log(i);
//     i++;
// } while (i<20);


// Break, continue
// for(let i = 1; i<201; i++){
//     console.log(i);
//     if(i === 82){
//         break;
//     }
// }


// continue 
// for(let i = 1; i <201; i++){
//     if(i === 32){
//         continue;
//     }
//     console.log(i);
// }


// 1 : print numbers from 1 to 10 using a for loop

// for(let i = 1; i<11; i++){
//     console.log(i)
// }

// 2: print even numbers from 10 to 1 using a while loop

// for(let i = 10; i>0; i++){   // important concept
// console.log(i)
// }

// let i = 10;
// while (i>0) {
//     console.log(i);
//     i--;
// }

// 3: print even numbers from 1 to 20 using a for loop

// for (let i = 1; i < 21; i++) {
//     if (i % 2 === 0) {
//         console.log(i)
//     }
// }

// 4 : Print odd numbers from 1 to 15 using a while loop.

// let i = 1
// while (i<16) {
//     if(i%2 === 1){
//         console.log(i);
//     }
//     i++;
// }

// 5 : print the multiplication table of 5 (i.e., 5 x 1 = 5 ... 5 x 5 10 =50)

// for (let i = 1; i < 11; i++) {
//     // console.log(5 * i);
//     console.log(`5 * ${i} = ${5 * i}`)
// }

// 6 : Find the sum of numbers from 1 to 100 using a loop.

// let sum = 0;
// for(let i = 1; i <  101; i++){
//     sum = sum + i;
// }
// console.log(sum)

// 7 : print all numbers between 1 to 50 that are divisible by 3.

// for (let i = 1; i < 51; i++) {
//     if (i % 3 === 0) {
//         console.log(i)
//     }
// }

//  8 : Ask the user for a number and print whether each number from 1 to that number is even or odd.
// (e.g., "1 is odd", "2 even", -)

// let val = prompt("give a number");
// for(let i = 1; i<=val; i++){
//     if(i % 2 === 0){
//         console.log(`${i} is even`);
//     }
//     else{
//         console.log(`${i} is odd`);
//     }
// }

// 9 : count how mannay numbers between 1 to 100 are divisible by both 3 and 5;

// for (let i = 1; i < 101; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//         console.log(i)
//     }
// }


// Break and continue

// Q1: stop at first multiple of 7

// write a loop from 1 to 100 that:
//      *    Prints each number
//      *    Stops completely when it finds the first number divisible by 7

// for (let i = 1; i < 101; i++) {
//     console.log(i);
//     if (i % 7 === 0) {
//         break;
//     }
// }

// Q2: skip  multiples of 3

// write a loop from 1 to 20 that:
//     *   skips numbers divisible by 3
//     *   prints  all others

//    use continue

//  Expected output:
//  12 4 5 7 8 10 11 ... (no 3,6, 9, etc..)

// for (let i = 1; i < 21; i++) {
//     if (i % 3 === 0) continue;
//     console.log(i)
// }

//  Q3: print first 5 odd numbers only 

//  write a loop from 1 to 100 that:
//     * prints only 5 odd nuumbers 
//     * then stops the loop 

//    use both if, continue, and a counter + break

// Expected output:
// 1 . 3 . 5 . 7. 9

// let count = 0;
// for(let i = 1; i<101; i++){
//     if(i % 2 === 1){
//         count ++;
//         console.log(i);
//     }

//     if(count === 5) break;
// }

