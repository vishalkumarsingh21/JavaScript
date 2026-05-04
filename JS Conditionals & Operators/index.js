// console.log("Hello I m a conditional tutorial")

let age = 17;
let grace = 2;
console.log(age + grace)
console.log(age - grace)
console.log(age * grace)
console.log(age / grace)
console.log(age ** grace)
console.log(age % grace)

if ((age + grace) > 18) {
    console.log("You can drive")
} else {
    console.log("You cannot drive")
}

let newAge = 20;
newAge++
let fakeAge = 25;
fakeAge--
newAge += fakeAge
console.log(newAge)
newAge -= fakeAge
console.log(newAge)
newAge *= fakeAge
console.log(newAge)
newAge /= fakeAge
console.log(newAge)
newAge %= fakeAge
console.log(newAge)
newAge **= fakeAge
console.log(newAge)

if (newAge == 18) {
    console.log("You can ride")
}
if (newAge != 18) {
    console.log("You cannot ride")
}
if (newAge > 18) {
    console.log("You can also ride")
}
if (newAge < 18) {
    console.log("You cannot ride")
}
if (newAge >= 18) {
    console.log("You can also ride")
}
if (newAge <= 18) {
    console.log("You can also ride")
}

console.log("18" == 18)
console.log("18" === 18)

console.log("18" != 18)
console.log("18" !== 18)


let a = 5;
let b = 7;
console.log(a != b)
console.log(a != b && b != a)
console.log(a != b && b == a)
console.log(a != b || b == a)

// This is a single line comment

/* 
This is a 
multiline
comment
*/

let freshAge = 0;
if (freshAge >= 18) {
    console.log("You can drive");
} else if (freshAge <= 0) {
    console.log("Are you kidding me?");
} else {
    console.log("You canot drive");
}

let t1 = 5;
let t2 = 13;
let t3 = t1 > t2 ? (t1 - t2) : (t2 - t1)
console.log(t3)
/*
translates to:
if (t1>t2) {
    let t3 = t1-t2;
} else {
    let t3 = t2-t1;
}
console.log(t3)
*/