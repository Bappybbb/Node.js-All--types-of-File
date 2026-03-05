const http = require('http');

http.createServer((req,resp)=>{
          //content kon type er hobe seta define kora holo nicher line a
          resp.writeHead(200, {"content-type" : 'text/html'})
  resp.write(` 
              <form action='/submit' method= 'post'>
                  <input type='text'  placeholder ='enter name'  name='name'>
                  <input type='text'  placeholder ='enter email'  name='email'>
                  <button>Submit</button>

              </form>
          `)
  resp.end();
}).listen(3000);