function confess(name) {
    console.log("Hey, " + name + " you are kinda.... " + "smart!")
    console.log("Hey, " + name + " you are kinda.... " + "cool!")
    console.log("Hey, " + name + " you are kinda.... " + "awesome!")
    console.log("Hey, " + name + " you are kinda.... " + "sexy!")
}
// confess("Megatron")
// confess("GPU")

function sum(a, b, c = 3) {
    return (a + b + c);
}
result1 = sum(5)
result2 = sum(13, 44)
result3 = sum(45, 75, 9) 

console.log("The sum of these numbers is:", result1)
console.log("The sum of these numbers is:", result2)
console.log("The sum of these numbers is:", result3)


const funcArrow = x => {
    console.log("I am a arrow function", x)
}
funcArrow(34);
funcArrow(67);
funcArrow(99);