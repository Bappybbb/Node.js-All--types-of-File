const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const cookieParser = require("cookie-parser")
app.get("/" , function(req,res){
      let tokens  =    jwt.sign({email:"bapib@gmail.com"}, "secret")
      res.cookie("token" ,tokens)     
      res.send("done")
      console.log(tokens);
           
})






app.use(cookieParser());

app.get("/read",function(req,res){
         console.log(req.cookies)
})










// app.get("/next" , function(req,res){
//           // res.send("Hey")
//           // res.cookie("name", "Nextpage")
//           res.send("next")
// })
























app.listen(3000);

 