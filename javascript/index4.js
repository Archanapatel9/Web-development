// Array
// let marks =[20,50,70,40,90];
// console.log(marks);
// console.log(marks.length);
// let arr =[10,"archana",true];
// console.log(arr);
// console.log(arr[0]);
// console.log(typeof arr);

// object muntable hota hai mean change kr sakte hai
// arr[0]=90;
// console.log(arr);

// add krna hai to push ka use krte hai last value
//push
// arr.push(80);
// arr.push("strike");

// console.log(arr);

// delelte krne ke liye pop ka use krte hai last value
//pop opeartion
// arr.pop();
// console.log(arr);

//starting add kar sakte hai, delete the element at frist place

// arr.unshift(10);
// console.log(arr);

// starting element or delete krna
// arr.shift();
// console.log(arr);

// unshift and shift ko use ni krna chahiye

//et arr = [10,50,80,40,60];
// for(let i=0;i<arr.length;i++){
//     console.log(arr[i]);
// }

// for(let num of arr){
//     console.log(num);
// }

// let arr = [10,50,80,40,60];
// let arr2=arr;
// arr2.push(60);
// console.log(arr2);
// console.log(arr);

// const arr =[10,20,30,40];
// arr=[30,80,60];
// object(non primitive): copy by reference hote hai 
//primitive :copy by value hote hai

// slice

// let arr = [10,50,80,40,60];
// console.log(arr.slice(1,3));

// // splice 
// console.log(arr.splice(1,3));
// console.log(arr);
// const arr2 =arr.splice(1,3,"Rohit",19);
// console.log(arr);

// slice me original array me kuch change ni hota hai but splice me original
//  array me change hota hai

// The spread opearator (...)
// const arr = [10,20,30,40,50];
// const arr1=["Rohit",11,true];
// const arr3=[23,57,9];
// // // arr.push(arr1);
// // // console.log(arr)

// // const arr3=arr.concat(arr1);
// // console.log(arr3);

// // const arr4 =(arr,arr1,arr3);
// // console.log(arr4);
// // spread 
// const arr4=[...arr,...arr1,...arr3];
// console.log(arr4);

//join
//apke pss array hai or apko string me convert krna hai 
//const names =["archana","patel","rohit"];
// console.log(names.toString());
// console.log(names.join(" "));
// console.log(names.indexOf("patel"));
// console.log(names.lastIndexOf("patel"));
// console.log(names.includes("patel"));

// sort mean asscending order me set hona
// const names =["archana","rinky","patel","arru"];
// names.sort();
// console.log(names);
// names.reverse();
// console.log(names);

//
// const a =[10,50,90,40,30,20,60];
// // ascending order
// a.sort((a,b)=> a-b);
// console.log(a);
// // -ve : agr negative aata hai to phle a aayega b aayae
// // +ve: agr postive aata hai to phle b aaye gya gir a aaye
// // desending order
// a.sort((a,b)=> b-a);
// console.log(a);
const arr =[ 10,30,20,[50,90,22]];
console.log(arr[3] [1]);
arr.flat();
console.log(arr);

// why array is not array in javascript

