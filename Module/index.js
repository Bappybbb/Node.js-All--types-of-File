const fs = require('fs');

fs.writeFileSync("dummy.txt" , "creating by module");
fs.writeFileSync("dummy.js" , "creating by module");







const os = require('os')

console.log(os.platform());
console.log(os,os.hostname());
console.log(os,os.cpus());


//here are node.js COre modules


//global object> console.log

console.log("abc")
//or
console.log(process.cwd());  //path get

console.log(process.pid);  //process's id
