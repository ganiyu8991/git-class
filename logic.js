
const num = '6'
const converted = Number(num)
console.log(typeof converted)

const point = 4.5
const convertedPoint = parseInt(point)
console.log(convertedPoint)

//Js math
const random = Math.random()
const wholeNumber = Math.floor(random * 100) + 1
console.log(wholeNumber)

let items = 10
let perPage = 3

const pages = Math.ceil(items / perPage)
console.log(pages)

const number1 = 4.5
const rounded = Math.round(number1)
console.log(rounded)

const numbers = [2,0,89,3,4,5,6,7,8,9]
const max = Math.min(...numbers)
console.log(max)

//Js Date format
const today = new Date().toLocaleDateString()
console.log(today);

const student = {
    name: 'Ibrahim',
    age:  30,
    hobbies: ['reading', 'sleeping', 'coding', 'jogging']
}

console.log(`This guy's name is ${student.name}, he is ${student.age} years old and he loves ${student.hobbies[0]}, ${student.hobbies[1]} and ${student.hobbies[2]}`)


const greet = (name) => {
    console.log(`Hello ${name}`);
}
greet('Kenny');

(function addNumbers(){
    console.log('Hello there')
})();

function Person(name, age) {
    this.name = name;
    this.age = age;
}

const Ibrahim = new Person('Ibrahim', 60)
console.log(Ibrahim.name);

//JS operators
const a = 10
const b = 15
console.log(a !== b)

//Array methods
//Mutating
const myArray = ['reading', 'sleeping', 'coding', 'jogging'];
myArray.push('clapping')
console.log(myArray)
myArray.pop()
console.log(myArray)
console.log(myArray.splice(0, 1, 'income'))
console.log(myArray.splice(0, 3,))
console.log(myArray)

const sorted = numbers.sort((a, b) => (
    b - a
))
console.log(sorted)

//non-mutating array methods
const newArray = numbers.concat(myArray)
console.log(newArray);

const sliced = myArray.slice(0, 2)
console.log(sliced);


