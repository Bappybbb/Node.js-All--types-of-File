import React, { useState } from 'react'
import axios from 'axios';
function App() {


  let [ name, setUsername] = useState("")
  let [age, setAge] = useState("")
  let [city, setCity] = useState("")

 

async  function getRes(){



//   //By Fetch through 
//   //fetch is by default get request kore
//fetch er maddhome backend connect
//  const res = await fetch("http://localhost:3007/") // frontend er url ,, js fetch er maddhome frontend er all data akhane asbe, then
// //res variable  a asa all data json a convert hoya jabe
//  let  data =  res.json()
//  data
//  .then((e)=>{                          //  .then    just promise e rjonno
//     console.log(e)
//    })
//  .catch((e)=>{
//   console.log(e)
//  })
 
//   //console.log(data);









//By Axios(react er throught install korbo frontend a ) through
//Axios er maddhome Backend connect korace
//by post method we will post data in server
  // axios.get("http://localhost:3007/") 
  axios.post("http://localhost:3007/" , {
     name , age , city
  }) 
 .then((e)=>{
  console.log(e.data)
 })
 .catch((e)=>{
  console.log(e)
 })


 
}
 

  return (
    <div>
     <input type="text"   placeholder="username" value={name} onChange={(e)=>setUsername(e.target.value)} />
     <input type="text"   placeholder="age" value={age} onChange={(e)=>setAge(e.target.value)} />
     <input type="text"   placeholder="city"  value={city} onChange={(e)=>setCity(e.target.value)}/>
     <button onClick={()=>getRes()}>send</button>
    </div>
  )
}

export default App
