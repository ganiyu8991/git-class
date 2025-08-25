// Iteration methods

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const each = numbers.forEach((num, index) => (
    console.log(`${index + 1}. The number is ${num * 2}`)
))
console.log(each)

const mapped = numbers.map((num) => num ** 2)

console.log(mapped);

const filtered = numbers.filter((num) => num >= 5)
console.log(filtered);

const reduced = numbers.reduce((acc,num) => acc + num, 0)
console.log(reduced);

const found = numbers.find((num) => num >= 3)
console.log(found);

// Logical Statements

// let digit = '100'
// if(digit === '100') {
//     console.log(`The digit is equal to 100`);
// }else{
//     console.log(`The digit is not equal to 100`)
// }

let digit = 1
if(digit >= 5) {
    console.log(`The digit is equal to 10`);
}else if(digit ===5){
     console.log(`The digit is equal to 5`);
}else{
    console.log(`The digit is not equal to 10`);
}

const choice = "E"
switch(choice) {
    case "A":
        console.log('You chose A');
        break;
    case "B":
        console.log('You chose B');
         break;
    case "C":
        console.log('You chose C');
         break;
    case "D":
        console.log('You chose D');
         break;
    case "E":
        console.log('Invalid choice');
         break;
}


// const choice = 90
// switch(true) {
//     case score >= 90:
//         console.log('You chose A');
//         break;
//     case score >= 80:
//         console.log('You chose B');
//          break;
//     case score >= 70:
//         console.log('You chose C');
//          break;
//     case score >= 60:
//         console.log('You chose D');
//          break;
//     case "E":
//         console.log('Invalid choice');
//          break;
// }

// const day = "Sunday";

// switch (day) {
//     case "Monday":
//     case "Tuesday":
//     case "Wednesday":


// }

for(let i = 0; i <= 10; i++ ){
    console.log(`The number is ${i}`)
}
