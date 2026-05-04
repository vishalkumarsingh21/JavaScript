console.log("I am tutorial on loops")

// let a = 1;
// console.log(a)
// console.log(a+1)
// console.log(a+2)

let a = 1;
for (let i = 0; i < 100; i++) {
    console.log(a+i);
}

let obj = {
    "Name":"Vishal",
    "Age":19,
    "Occupation":"Student",
};

for (const key in obj) {
    const element = obj[key];
    console.log(key, element)
}
for (const key in obj) {
    console.log(key)
}
for (const c of "Harry") {
    console.log(c)    
}

let b = 0;
while (b<6) {
    console.log(b)
    b++;
}

let c = 0;
do {
    console.log(c)
    c++;    
} while (c<6);