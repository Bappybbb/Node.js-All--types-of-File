const express = require('express');

const app = express();

// //  app.get(route, resquestHandler)
// app.get("/", function (req, res) {
//           res.send("This is routes process")
// })
// app.get("/profile", function (req, res) {
//           res.send("This   Profile")
// })
// app.get("/Home", function (req, res) {
//           res.send("This   is Home page")
// })

// //JSON FORMAT
// app.get("/json", function (req, res) {
//           res.json({name:"Bappy"  , class:"12"})
// })



// //by default .get() method count hobe
// app.get("/default", function (req, res) {
//           res.send("This   is  get method")
// }) 
// app.post("/default", function (req, res) {
//           res.send("This   is post method")
// })
















let users = [
          {
                    id: 1,
                    name: "Rahim Ahmed",
                    role: "Software Engineer",
                    department: "Engineering",
                    email: "rahim.ahmed@company.com"
          },
          {
                    id: 2,
                    name: "Karim Hasan",
                    role: "Blockchain Developer",
                    department: "R&D",
                    email: "karim.hasan@company.com"
          },
          {
                    id: 3,
                    name: "Nusrat Jahan",
                    role: "UI/UX Designer",
                    department: "Design",
                    email: "nusrat.jahan@company.com"
          },
          {
                    id: 4,
                    name: "Tanvir Hossain",
                    role: "DevOps Engineer",
                    department: "Infrastructure",
                    email: "tanvir.hossain@company.com"
          }
];

app.get("/default", function (req, res) {
          res.json(users);
});


//req.params
app.get("/default/:id" , (req,res)=>{
          let id  = req.params.id;

          let existingUser = users.find((user)=>(user.id == id))

          if(!existingUser){
                    return res.send("404 not found")
          }

      res.json(existingUser)    
})













//req.query   params
//req.query is an object that stores query parameters from the URL , and sent as key-value-pairs in the URL after the ? SYMBOL and are typically used for filtering , searching,etc
//frontend search value access to backend
//connect query for get data from search
//its look like 
 //http://localhost:3000/search?name=Bappy&age=22&nickname=Hasan&county=BD
 
// app.get("/search", function (req, res) {
// //         console.log(req.query);          
// //           res.send("Hello")

// //or
// //fonrtend search router a ja lekbo backend and webpage a same dakabe
// let query = req.query
//    res.json(query)
// });


 

 





















//Port
app.listen(3000);