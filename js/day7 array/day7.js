
const a =[1,2,3,4,5,5];

console.log(a[0]); 

console.log(a.sort());
const sortAsc=a.sort((a,b)=>a-b);

console.log(sortAsc);

const sortDesc =a.sort((a,b)=>b-a);
console.log(sortDesc);


const arr=[2,3,4,5,6,77,88,11,22];

// //of value
// for (let a of arr){
//     console.log(arr);
// }

// //in  key
// for(let a in arr){
//     console.log(arr);
// }


// arr.forEach((arr)=>{
//     console.log(arr);
// })


// const obj = {
// name: "MEOW",
// roll: 2 ,
// subject: english

// }

// for (let a in obj){
//     console.log(obj[a]);
// }


//without using map
let doubleNumber=[]
arr.forEach((a)=>{
    arr.push(a*2)

})
console.log(doubleNumber)

 //using map
const dobNum =arr.map(el=>el*2)
    console.log(dobNum) //map only sollow copy f]= it didnot change the original array



    const ages =[4,5,4,4,6,87,8,66,88,44,99,44,77];
        
        const filterAge =[]

    
        const a = [2,1, 3, 4, 5, 22, 11 , 100];

// console.log(a[0])


// const poppedArray = a.pop();
// console.log(poppedArray);
// console.log(a);

// const shiftedArray = a.shift();
// console.log(shiftedArray);
// console.log(a);

// const unshiftedArray = a.unshift(0);
// console.log(unshiftedArray);
// console.log(a); 

// const pushedArray = a.push(6);      
// console.log(pushedArray);
// console.log(a);

// const reveresedArr = a.reverse();
// console.log(reveresedArr);

const sortedArr = a.sort();
console.log(sortedArr);

//sort in ascending order
const sortedArrAsc = a.sort((a, b) => a - b);
console.log(sortedArrAsc);

//sort in descending order
const sortedArrDesc = a.sort((a, b) => b - a);
console.log(sortedArrDesc);
// const a = [2,1, 3, 4, 5, 22, 11 , 100];



// console.log(a[0])


// const poppedArray = a.pop();
// console.log(poppedArray);
// console.log(a);

// const shiftedArray = a.shift();
// console.log(shiftedArray);
// console.log(a);

// const unshiftedArray = a.unshift(0);
// console.log(unshiftedArray);
// console.log(a); 

// const pushedArray = a.push(6);      
// console.log(pushedArray);
// console.log(a);

// const reveresedArr = a.reverse();
// console.log(reveresedArr);

// const sortedArr = a.sort();
// console.log(sortedArr);

// //sort in ascending order
// const sortedArrAsc = a.sort((a, b) => a - b);
// console.log(sortedArrAsc);

// //sort in descending order
// const sortedArrDesc = a.sort((a, b) => b - a);
// console.log(sortedArrDesc);


const arr = [1,2,3,4]

// for (let a of arr){
//     console.log(a);
//     }


const obj = {
    name: "Meow",
    roll: 2
}
for (let a in obj){
    console.log(obj[a]);
    }



// arr.forEach((el, i , arr) => {
// console.log(`${el} is in index: ${i} of ${arr}`)
// }) 

// const a = [2,1, 3, 4, 5, 22, 11 , 100];



// console.log(a[0])


// const poppedArray = a.pop();
// console.log(poppedArray);
// console.log(a);

// const shiftedArray = a.shift();
// console.log(shiftedArray);
// console.log(a);

// const unshiftedArray = a.unshift(0);
// console.log(unshiftedArray);
// console.log(a); 

// const pushedArray = a.push(6);      
// console.log(pushedArray);
// console.log(a);

// const reveresedArr = a.reverse();
// console.log(reveresedArr);

// const sortedArr = a.sort();
// console.log(sortedArr);

// //sort in ascending order
// const sortedArrAsc = a.sort((a, b) => a - b);
// console.log(sortedArrAsc);

// //sort in descending order
// const sortedArrDesc = a.sort((a, b) => b - a);
// console.log(sortedArrDesc);


const arr = [1,2,3,4]

// for (let a of arr){
//     console.log(a);
//     }


const obj = {
    name: "Meow",
    roll: 2
}
for (let a in obj){
    console.log(obj[a]);
    }



// arr.forEach((el, i , arr) => {
// console.log(`${el} is in index: ${i} of ${arr}`)
// })

// let doubleNumber = []

// arr.forEach((el) => {
    
//     doubleNumber.push(el * 2)
// })

// console.log(doubleNumber)

const dobNum = arr.map(el => el > 2)
console.log(dobNum)

const ages = [2,4, 18, 22, 17, 23, 100, 1]
 

const filteredAge = []
ages.forEach((el) => {
    if(el > 18){
filteredAge.push(el)
    }
})

console.log(filteredAge)


const filt = ages.filter( el => el > 18)
console.log(filt); 
