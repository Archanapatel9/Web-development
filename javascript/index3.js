// string
// const str = "Archana";
// const str1='Archana patel';
// // this is the model way of creating string
// const str2 = `Rinky patel`;
// const str3=`rinky patel
// archna patel
// `
// console.log(str,str1,str2);
// console.log(str3); 
// const day=18;
// const str4=`strike is coming on ${day}`;
// console.log(str4);

// const str =`Archana patel`;
// console.log(str.length);
// console.log(str[4]);
// // string are immutable mean change ni hota hai
// console.log(str.toLowerCase());
// console.log(str.toUpperCase());

// const a = str.toLowerCase();
// console.log(a);

// const str1 =`Hello coder army coder`;
// console.log(str1.indexOf(`cod`));
// console.log(str1.indexOf(`hello`));

// // multiple index
// console.log(str1.lastIndexOf(`cod`));
// // string ke andar present hai ki nii ye check krnta hai
// console.log(str1.indexOf(`cod`));
// console.log(str1.indexOf(`arc`));

// // extracting substring
// // long string ke part se kuch string ko hatna hai
// //slice
// // last wale include nii hoga
// console.log(str1.slice(2,7));
// console.log(str1.slice(3));
// console.log(str1.slice(-5));

// // substring
// // substring ke andar negative ni kra sakte
// console.log(str1.substring(2,5));

// two string ko add krna
// const a =`archana`;
// const b =`patel`;
// const c = a+" "+b;
// console.log(c);
// console.log(25+"archana");

// replace 
//const str1 =`Hello coder army coder`;
// console.log(str1.replace("oder",`iam`));
// console.log(str1.replaceAll("oder",`iam`));

// trim
// starting and end
// const user =`  archana `;
//console.log(user.trim);

// split
// const name =` archana,anjali,adit,astha `;
// console.log(name.split(","));

// current date
//const now = new Date();
// console.log(now);

// // device ke andar ka time bataya
// console.log(now.toString());
// console.log(now.toISOString());
// console.log(now.toLocaleString());

// day
// console.log(now.getDay());
// console.log(now.getDate());
// console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getHours());
// console.log(now.getMinutes());
// console.log(now.getSeconds());

// day 1 start
// month 0 se start

// const now = new Date(2026,5,5,6,25,16,125);
// console.log(now);
// console.log(now.toString());

// one more way of creating 
// timestand
const now = Date.now();
const dates = new Date(1780725968778);
console.log(dates);
console.log(dates.toString());
console.log(now);
const date = new Date(0);
console.log(date);
console.log(date.toString());









