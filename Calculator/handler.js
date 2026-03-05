const requestHandler = (req,res)=>{
 console.log(req.url , req.method);
  if(req.url=== '/'){
          res.setHeader('Content-Type' , 'text/html');
          res.write( 
                    `
                    <html>
                    <head><title>Practic</title></head>
                    <body>
                     <h1>welcome to calculator</h1>
                     <a href="/calculator">Go To Calculator</a>
                     </body>
                     </html>
                    `
           )
  }
}

exports.requestHandler = requestHandler;