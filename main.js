/*
  Number Challenge
*/
let x = "100.56456";

console.log(isNaN(x)) 
// false  لي في ال string رجعلي => false
//<<< لان IsNaN بتحاول تحول ال string ل integer وهو قابل للتحويل>>>
// round()  &  toFixed()  ??????? 
// toFixed() → بتقرب لعدد معين من الأرقام العشرية وترجع نص (string)
// · Math.round() → بتقرب لأقرب عدد صحيح وترجع رقم (number)
//---------------------------
let a = 100;
let b = 2_00.5;
let c = 1e2; 
let d = 2.4;

// Find Smallest Number In All Variables And Return Integer
console.log(Math.floor(Math.min(a,b,c,d)));

// Use Variables a + d One Time To Get The Needed Output
console.log(Math.pow(a,Math.trunc(d))); // 10000

// Get Integer "2" From d Variable With 4 Methods
console.log(parseInt(d));
console.log(Math.round(d));
console.log(Math.floor(d));
console.log(Math.trunc(d));

// Use Variables b + d To Get This Valus
console.log(((b+d)/3.043).toFixed(2)); // 66.67 => String
console.log(Math.round((b+d)/3.043)); // 67 => Number

let name = "Bahaa Tarek Shaheen";

// Include This Method In Your Solution [slice, charAt]
console.log(name.slice(6,11)); // Tarek

// 8 H
console.log(name.charAt(2).toUpperCase().repeat(8)); // HHHHHHHH

// Return Array
console.log([name.slice(12)]); // ["Shahien"]
//-----------------------------------------------------------------------------------------