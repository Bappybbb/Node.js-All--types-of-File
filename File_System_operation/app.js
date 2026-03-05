const http = require('http');

 const server =  http.createServer(function(req,res) {
          res.end('Hello world')
}).listen(3000);