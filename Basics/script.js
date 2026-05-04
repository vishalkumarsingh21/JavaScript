alert("Hello World!");

console.log("Code is running...")
console.log("Code is again running...")

var a = prompt("Enter your number")
var isTrue = confirm("Are you sure you want to blast this world?")

if (isTrue) {
    console.log("Computer is blasting")
} else {
    console.log("Computer is not blasting")
}

console.log("The number you entered is " + a)

document.title = "New Title Set by JS"
document.body.style.backgroundColor = "lightblue"