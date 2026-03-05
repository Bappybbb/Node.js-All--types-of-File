const http = require('http');

const server  = http.createServer();
 const requestHandler= require('./handler');
const PORT  =3000 ; 

server.listen(PORT  ,()=>{
          console.log(`server is running http://localhost:${3000}`);
})