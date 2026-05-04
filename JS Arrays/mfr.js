let arr = [24,53,18,91,9];

// let newArr = [];

// for (let index = 0; index < arr.length; index++) {
//     const element = arr[index];
//     newArr.push(element**2);
// }

let newArr = ((e,index,array) => {
    return e**2;   
})
console.log(arr.map(newArr))

const greaterThanFifty = (e) => {
    if(e>50) {
        return true
    }
    return false
}    
console.log(arr.filter(greaterThanFifty))

let arr2 = [1,2,3,4,5,6];
const red = (a,b) => {
    return a*b;
}
console.log(arr2.reduce(red))

let hui = Array.from("Vishal")
console.log(hui)