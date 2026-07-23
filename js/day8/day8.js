const arr1 = [1,2,3,4]
const arr2 = [5,6,7]

const arr3 = [...arr1 , ...arr2]

console.log(arr3)


// let total = 0
// arr1.forEach((el) => {
//     total += el
// })
// console.log('total', total)

// == REDUCE METHOD ARRAY ==

const sum = arr1.reduce((total ,current) => total + current, 0)
console.log('sum0', sum)



//object literals
const obj = {
    name : "john",
    "favSong" : "Balle Balle",
    age: 21,
    isSingle: true,
    wife: null 
    
}

const newStd = {
    name: "Tejs"
}

obj.age = 22;
obj.pet = 'Madara'

console.log(obj.age)

console.log(obj.pet)


// object destructuring
const  {name} = obj
const {name : name2} = newStd
console.log('name', name2)