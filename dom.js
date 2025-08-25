const heading = document.getElementById('title');


heading.innerHTML = `<p>This is my paragraph</p>`
heading.style.color = 'red'
heading.style.textAlign = 'center'

const button = document.querySelector('#clickable')

const container = document.createElement("div")
container.style.width = "100px"
container.style.height = "100px"
container.style.backgroundColor = "blue"

document.body.appendChild(container)

button.addEventListener('click', () => {
    alert('button clicked!')
})

const form = document.getElementById('userForm')
const output = document.getElementById('output')

form.addEventListener('submit',(event) => {
    event.preventDefault()
    const name = document.getElementById('name').value;
    const age = Number(document.getElementById('age').value);

    let message;
    
    switch(true) {
        case age >= 18:
            message = `Hello ${name}, you are an adult.`
            break;
        case age <= 13:
            message = `Hello ${name}, you are a child.`
            break;
        default:
             message = `Hello ${name}, you are a baby.`
            break;
    }
  output.textContent = message    
  output.style.color = "blue"
  output.style.textAlign = "center"     
})

const button2 = document.getElementById('toggle')
button2.addEventListener('click', () => {
    button2.classList.toggle('highlight')
})

new Promise((resolve, reject) => {
    const (success){
        resolve(`Operation was successful`)
    }
    

})

