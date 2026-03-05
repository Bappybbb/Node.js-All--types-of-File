// index.js

 console.log("Hi");

// ./utils ফাইল থেকে ফাংশনগুলো ইমপোর্ট করা হলো
//const { Sum, Sub, Mul, Div } = require('./utils');

 import { Sum, Sub, Mul, Div } from './utils.js'
console.log(  Sum(2, 3));   
console.log( Sub(5, 4));    
console.log(  Mul(5, 6));  
console.log(  Div(10, 5));  