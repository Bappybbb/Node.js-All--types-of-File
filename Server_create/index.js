console.log("ffrteteeg")

const http = require('http');

http.createServer((request,response)=>{
          response.write("<h1>Hello this is creating server site</h1>")
          response.end("Hello")
}).listen(4000);