const http = require('http');
const userData= [
          {
                    name:"Bappy",
                    age:22,
                    email:"bapi@false.com"
          } ,
          {
                    name:"Ratul",
                    age:32,
                    email:"Raii@fde.com"
          } ,
          {
                    name:"Tamim",
                    age:52,
                    email:"bTami@fa.com"
          } 
]


//http.createServer().listen(6000) //this method we can follow
http.createServer((req,res)=>{
          res.setHeader("Content-Type", "application/json");  //Header define
     res.write(JSON.stringify(userData))  //request korce
 res.end();   //response korce
}).listen(3000)    










 