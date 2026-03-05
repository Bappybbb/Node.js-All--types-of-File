 const express =require('express');
 const app = express();
const path = require("path"); //just export

 app.use(express.json());
 app.set("view engine ", "ejs")
 app.use(express.urlencoded({extended:true}));
 app.use(express.static(path.join(__dirname , "public")));





 app.get("/" , function(req,res){
          res.send("welcome");
 })
 app.listen(3001);