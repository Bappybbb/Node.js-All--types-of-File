// const express = require('express')
// const app = express();


// const userModel = require('./userModel');

// app.get("/", (req, res) => {
//           res.send("Hey")
// })

// app.get("/create", async (req, res) => {
//           try {
//                     let createduser = await userModel.create({
//                               name: "Bappy",
//                               username: "Bapi",
//                               email: "bapib20@gmail.com"
//                     })
//                     res.send(createduser);
//           } catch (error) {
//                     res.status(500).send("Error creating user");
//           }
// })

// app.listen(3000);







const express  =require('express');
const app = express();

app.set("view engine" , "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname , 'public')))




app.use("/" , (req,res)=>{
          res.send("Hey");
})

app.listen(3002);