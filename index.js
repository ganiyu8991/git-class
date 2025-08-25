const names = 'Kenny'

const age = 100
console.log(`Hello, my name is ${names} and i am ${age} years old.`)
console.error('There is something wrong!')
console.warn('Fix this asap')

//Data type
console.log(typeof names)
let x = '10'
let y = '10'
// let result = x + y
// console.log(result)
console.log(typeof x)

//number
const digit1 = 2000
const digit2 = 3000
let result = digit1 / digit2
console.log(typeof digit1)
console.log(result)
//Boolean
const inclass = true

//exponent
const num = 2
const expo = 2 ** 4
console.log(expo)

//undefined
let customer;
console.log(expo)

//null
let price = null

//Bigint
const big = BigInt(52562627828227623636636)
console.log(big)

//Refrence
const student = {
    name: 'Ayo',
    age: 30,
    course:'web-dev'
}
console.table(student)
console.info(`My name is ${student.name}, i am ${student.age} years old and i belong to ${student.course} class.`)

//Array- collection of items

const myArray = ['Lanre', 40, 0.66, true, false, ['hello', 34],{
    fun: 'football'
}]
console.table(myArray)
console.log(myArray[0])
console.log(myArray.length)

//Function
function Greet(name) {
    console.log(`Hello ${name}`)
}
Greet('Kenny')

function addNumbers(a, b){
    return a + b
}
const added = addNumbers(1000, 6000)
console.log(added)

//Method
let myString1 = 'Ibrahim'
let myString2 = 'Kenny'

console.log(myString1.concat(myString2))
