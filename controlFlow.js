console.log("Control Flow");

// if, else, else if, 
// switch-case, 
// early return pattern

// switch (1) {
//     case 1:
//         console.log("how")
//         break;
//     case 2:
//         console.log("is");
//         break;
//     case 3:
//         console.log("Your")
//         break;
//     case 4:
//         console.log("name");
//         break;
//     default:
// }


// switch (1) {
//     case 1:
//         console.log("How")
//         break;
//     case 2:
//         console.log("was");
//         break;
//     case 3:
//         console.log("Your");
//         break;
//     case 4:
//         console.log("Day");
//         break;
//     default:
// }


// early return pattern

function getVal(val) {
    if (val < 25) return "A";
    else if (val < 50) return "B";
    else if (val < 75) return "C";
    else return "D";
}
console.log(getVal(666))

function getGrade(score) {
    if (score >= 90 && score <= 100) return "A+";
    if (score >= 80 && score <= 89) return "A";
    if (score >= 70 && score <= 79) return "B";
    if (score >= 60 && score <= 69) return "C";
    if (score >= 33 && score <= 59) return "D";
    if (score >= 0 && score <= 32) return "Fail";
    return "Inavlid Marks";
}

console.log(getGrade(819))

function rps(user, computer) {
    if (user === computer) return "Draw";
    if (user === "rock" && computer == "scissor") return "user";
    if (user === "scissor" && computer === "paper") return "computer";
    if (user === "paper" && computer === "rock") return "user";

    return "computer";
}

console.log(rps("paper", "rock"));