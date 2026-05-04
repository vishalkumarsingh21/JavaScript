let random = Math.random()
console.log(random)
let a = 14;
let c = "-";
let b = 11;

let obj = {
    "+": "-",
    "*": "+",
    "-": "/",
    "/": "**",
}



if (random > 0.1) {
    // Perform correct calculation
    console.log(`The result is ${eval(`${a} ${c} ${b}`)}`)
    // alert(`The result is ${eval(`${a} ${c} ${b}`)}`)
    
}

else {
    // Perform wrong calculation
    c = obj[c]
    console.log(`The result is ${eval(`${a} ${c} ${b}`)}`)
}