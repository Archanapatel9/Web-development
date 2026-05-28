// operators
//1.Arithmatic operators
console.log(8+9);
console.log(8-9);
console.log(8*9);
console.log(8/9);
console.log(8%9);
console.log(8**9);

//2. Assignment opearator
let x =10;
let y = 20;
//x = x+y;
//x-=y
//x+=y
x**=y
console.log(x);

// 3. comparsion opeartors
let a = 80;
let c = 90;
console.log(x>y);
console.log(x>=y);
console.log(x<y);
console.log(x==y);
console.log(x===y);

//convert
let d="120";
let f =Number(d);
console.log(f);

// conver a string to number
let u = "1323ek"
let h=Number(u);
console.log(h);
// Nan = none of number
// conver a number to string
let k =78;
let n= String(y);
console.log( typeof n);
let g = true;
console.log(Number(true));
console.log(Number(false));

console.log(Number(null));
console.log(Number(undefined));
console.log( typeof String(true));

console.log(Boolean("hello word"));
console.log(Boolean());

// computer science challenge
// let w= 0.1;
// let r= 0.2;
// c = w+r;
// console.log(c==0.3);
// let w= "0.1";
// let r= "0.2";
// c = w+r;
// console.log(c=="0.3");

// 1. null is loosely equal to undefined only

console.log(null==undefined);
console.log(null===undefined);
console.log(null==0);
console.log(null=="");
console.log(null==false);
console.log(null==true);

// >,<,>=,<=(null --> Number)
console.log(null>=0);
console.log(null<=0);
console.log(null>=undefined);
console.log("Archana">"Rinky");
console.log("Archana"<"Rinky");
console.log(10>="10");
console.log(10>="true");
// ek koi bhi type hai , usko agar compare karna hai durse kisi type se 
// don number mein convert honge

console.log(null>="");
console.log(NaN==NaN);
// loop kaise kam krta hai
// for loop

// for(let i = 0; i<=10; i++){
//     console.log(i);
// }
//while loop
// let i=0;
// while(i<10){
//     console.log(i);
//     i++;
// }

// do while
// let i=0;
// do{
//     console.log(i);
//     i++;
// }while(i<10);

// if else condition
let age = 21;

if(age<=18){
    console.log("kid");
}
else if(age>=60){
    console.log("old")
}
else{
    console.log("young")
}

// logical opeartor
// && , ||
console.log(true&&true);
console.log(true&&false);

console.log(true||false);
console.log(true||false);

//&& : if frist value is false, it will return the first value itself
// || : if first value is true , it will return second

