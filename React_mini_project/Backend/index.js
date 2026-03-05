// const express = require('express');  //File common.js hole eivabe import korbo
import express from 'express';
const app = express();
const port = 3007
 //import cors from 'cors';
app.use(express.json())


//server allowed all origin by this 
//inside th cors ,we will declar the origin,here origin means that where is coming the request
// app.use(cors({
//        origin:"http://localhost:5173"
// })); 




//ame "http://localhost:3007/" ei ta Frontend a connect korace ,tai backend er result frontend a  show hocce console a dako

app.get("/" , (req,res)=>{
      //res.set("username" ,"Bappy"); //  create response header ,where username = headername , Bappy =value   means key value pairs
       //or  
       res.header("x-username" ,"Bappy");  //where "x-username"  is custom headername
       res.removeHeader("x-powered-by")  //remove custom header name where "x-powered-by" is header name
       // console.log(req.headers) //custom header  create
       res.json({name:"Bappy" , age:"22" ,city:"Dhaka"})
// res.send("Backend server is running")
}) 



 




// let password = "123abcd"    //function er barie rakai global variable  hisabe j kno jaiga theke axes kora jabe

// //custom middelware 
// app.use("/", (req,res,next)=>{
// if(req.body.pass  !== password){
//        res.send("Password doesn't match")
// }

// next();
// })





 










app.listen(port);
