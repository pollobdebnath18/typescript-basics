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
//    let arr : number[] = [1,2,3,4,5];
// console.log(arr);
// console.log(arr[0]);
// console.log(arr.length);

// let arr2 : Array<string> = ["a","b","c","d","e"];
// console.log(arr2);
// console.log(arr2[4]);
// console.log(arr2.length);

// // let multitypeArr : Array<number|string> = [1,"a",2,"b",3,"c"];
// let multitypeArr : (number|string)[] = [1,"a",2,"b",3,"c"];

// console.log(multitypeArr);


// ================================  tuple data types  ====================================
// let tuple : [number,string] = [10,"pollob"];
// console.log(tuple);
// console.log(tuple[0]);
// console.log(tuple[1]);
// console.log(tuple.length);

// let tuple2 : [number,string,boolean] = [10,"pollob",true];
// console.log(tuple2);
// console.log(tuple2[0]);
// console.log(tuple2[1]);
// console.log(tuple2[2]);
// console.log(tuple2.length);


// ================================  enum data types  ====================================
// number enum
// enum requestStatus{
//     pending=1,
//     success,
//     error
// }
// console.log(requestStatus);
// console.log(requestStatus.pending);

// // enum string
// enum requestStatus2{
//     pending="pending",
//     success="success",
//     error="error"
// }
// console.log(requestStatus2);
// console.log(requestStatus2.pending);

// // enum heterogeneous
// enum requestStatus3{
//     pending=1,
//     success="success",
//     error=10
// }
// console.log(requestStatus3);
// console.log(requestStatus3.pending);

// ================================  object data types  ====================================
// let obj : {
//     id : number,
//     firstName : string,
//     lastName : string,
//     age : number
// } = {
//     id : 10,
//     firstName : "pollob",
//     lastName : "debnath",
//     age : 20
// }

// console.log(obj);
// console.log(obj.id);
// console.log(obj.firstName);
// console.log(obj.lastName);
// console.log(obj.age);

// obj.age = 21;
// console.log(obj.age);

