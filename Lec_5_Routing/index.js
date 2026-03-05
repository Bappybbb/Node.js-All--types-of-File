   import http from 'http';

   const server = http.createServer((req,res)=>{
          console.log(req)
      res.end('<h1>your req has been accepted</h1>')
   })

   const port =1000;

   server.listen(port , ()=>console.log(`server is running on port ${port}`))