// function add(a: number,b : number){
//     return a + b;
// }
// console.log(add(30,30));

// ================================  data types  ====================================
// let id : number  = 78;
// let firstName : string = "Pollob";
// let lastName : string = " Debnath";
// let age : number;

// const fullName = firstName.concat(lastName);

// age = 20;
// console.log(`My name is ${fullName} and I am ${age} years old.`);


// ================================ any data type      ===================================
// let num: any = true;
// num = 12;
// num = "pollob"
// console.log(num)



// ================================  union data types  ====================================
// let id : (number | string );
// id = 10;
// id = "20"
// console.log(id);

// function unionCheck( num:number|string){
//     console.log(num);
// }
// unionCheck(100);
// unionCheck("200");

// let apiRequest : 'pending'| 'success' | 'error' = 'pending';
// apiRequest = "success"



// ================================  array data types  ====================================
// let arr : Array<number> = [1,2,3,4,5];
   let arr : number[] = [1,2,3,4,5];
console.log(arr);
console.log(arr[0]);
console.log(arr.length);

let arr2 : Array<string> = ["a","b","c","d","e"];
console.log(arr2);
console.log(arr2[4]);
console.log(arr2.length);

// let multitypeArr : Array<number|string> = [1,"a",2,"b",3,"c"];
let multitypeArr : (number|string)[] = [1,"a",2,"b",3,"c"];

console.log(multitypeArr);