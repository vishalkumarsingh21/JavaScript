console.log("JavaScript is a Front end dev language")

let a = 15;
var b = 6;
let c = "Vishal"
let _d = 34
// let 33j = "incorrect"
// not allowed

// console.log(a+b);
// console.log(typeof(a),typeof(b),typeof(c));

{
    let a = 66;
    console.log(a)
}
console.log(a)

{
    var b = 66;
    console.log(b)
}
console.log(b)

// prefer let over var due to block level variable 

// const a1 = 6;
// a1 = a1 + 1; 
// not allowed

let x = "World"
let y = 22;
let z = 3.55;
const p = true;
let q = undefined;
let r = null;

console.log(x, y, z, p, q, r)
console.log(typeof x, typeof y, typeof z, typeof p, typeof q, typeof r)

let obj = {
    "Name": "Vishal",
    "Role": "Student",
    "is_good_in_bed": true,
};
console.log(obj)
obj.Aim = "FSD"
console.log(obj)
obj.Role = "Engineer"
console.log(obj)