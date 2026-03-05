const express = require('express');
 const app = express();
const path = require('path');

//under 2 line  setting up parsers for from
 app.use(express.json());
 app.use(express.urlencoded({extended:true}))
 app.use(express.static(path.join(__dirname , 'public')));
 app.set('view engine' , 'ejs');


  app.get("/", function(req,res){
            res.render("index.ejs")
  });


  

app.listen(3000 , function(){
          console.log("it running on localhost 3000 ")
});