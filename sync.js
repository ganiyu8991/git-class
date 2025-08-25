

// new Promise((resolve, reject) => {
//     const success = true

//     if(success){
//         resolve('Operation was successful!');
//     }else{
//         reject('Operation failed!');
//     }
// })

// console.log("start")
// setTimeout(() => {
//     console.log('I will waste time')
// }, 5000)
// const interval = setInterval(() => {
//     console.log('I will waste time')
// }, 2000)
// clearInterval(interval)
// console.log("running....")
// console.log("end")


// const myPromise = new Promise((resolve, reject) => {
//     let success = true

//     if(success === true){
//         resolve('Operation was successful');
//     }else{
//         reject('Operation failed');
//     }
// })

// myPromise.then((result) => {
//     return SVGComponentTransferFunctionElement.log(result)
// }).catch((error) => console.log(error))

const button = document.getElementById('btn')
const output = document.getElementById('output')

button.addEventListener('click', () => {
    setTimeout(() => {
        const random = Math.floor(Math.random() * 10) + 1;
        const myPromise = new Promise((resolve, reject) => {
            if(random > 5){
                resolve('Mission accomplished')
            }else{
                reject('Mission failed')
            }
        })
    myPromise.then((result) => {
    return output.textContent = result
}).catch((error) => output.textContent = error)
    }, 3000);
    
})


const fetchData = async () => {
    const response =  await fetch('https://jsonplaceholder.typicode.com/users')
    if(!response.ok) throw new Error('Api Failed')
        const data = (await response).json()
    console.log(data)
    data.then((results) => {
        return results.map((result) => {
            console.log(result.name)
        })
    })
}
fetchData()



