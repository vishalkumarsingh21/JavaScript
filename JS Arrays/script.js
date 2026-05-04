let arr = [1,2,4,5,7]
// index-->0 1 2 3 4
console.log(arr, typeof arr)
console.log(arr.length)

arr[0] = 5425;
// console.log(arr[0])
// console.log(arr[1])
// console.log(arr[2])
// console.log(arr[3])
// console.log(arr[4])

console.log(arr.toString())
console.log(arr.join(" and "))
console.log(arr.pop())
console.log(arr)
console.log(arr.push(100))
console.log(arr)
console.log(arr.push("Vishal"))
console.log(arr)
console.log(arr.shift())
console.log(arr)
console.log(arr.unshift("bruh"))
console.log(arr)
delete arr[5];
console.log(arr)
console.log(arr.length)
console.log(arr[6])


let a1 = [1,2,3]
let a2 = [4,5,6]
let a3 = [7,9,8]
let a4 = a1.concat(a2,a3);
console.log(a4)
console.log(a3.sort())

let num = [1,2,3,4,5,6,7,8,9]
// console.log(num.splice(1,4))
// console.log(num.splice(1,3,22,33))
// console.log(num)
console.log(num.slice(2))
console.log(num)
// console.log(num.slice(2,5))
// console.log(num)
console.log(num.reverse())