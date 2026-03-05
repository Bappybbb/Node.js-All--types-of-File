const express = require('express');

const app = express();

//  app.get(route, resquestHandler)
app.get("/", function (req, res) {
          res.send("This is routes process")
})
app.get("/profile", function (req, res) {
          res.send("This   Profile")
})
app.get("/Home", function (req, res) {
          res.send("This   is Home page")
})


//Port
app.listen(3000);