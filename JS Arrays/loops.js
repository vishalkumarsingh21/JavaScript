let a = [13,5,61,90,23]

for (const iterator of a) {
    console.log(iterator);
}

for (let index = 0; index < a.length; index++) {
    const element = a[index];
    console.log(element);
    
}

a.forEach((value,index,arr)=>{
    console.log(value,index,arr);
})

let obj = {
    a:1,
    b:2,
    c:3,
}

for (const key in obj) {
    if (obj.hasOwnProperty.call(obj,key)) {
        const element = obj[key];
        console.log(element)
    }
}

