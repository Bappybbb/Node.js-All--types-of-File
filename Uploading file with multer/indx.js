const path = require('path') //coming from nodejs library
const express = require('express');
const app = express();

app.set("view engine" , "ejs");
app.set("views" , path.resolve("./views"))

app.get("/" , (req,res)=>{
          return res.render("Homepage")
}).listen(3000);