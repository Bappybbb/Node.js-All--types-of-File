const express=require('express');
const app = express();
const path = require('path');
const userModel = require('./models/user')
app.set("view engine" , "ejs");
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname , 'public')));

app.get('/', (req, res) => {
          res.render("index");  // "index.ejs" file ta render korbe
});

app.get('/read', (req, res) => {
          res.render("read");  // "index.ejs" file ta render korbe
});

app.post('/create',async (req, res) => {
          //destructuring 
          let{name ,email,image } = req.body 
 let createUser = await userModel.create({
           name,
           email,
           image
    })
      res.send(createUser);
});

app.listen(3000);