 const express = require('express');

 const app = express();



 app.use("/hello",(req,res)=>{
    res.send("Hello Hello World");
 })

 app.use("/test",(req,res)=>{
    res.send("Hello from the server");
 })

  app.use("/", (req,res)=>{
    res.send("Hello from the dashboard!")
 })



 app.listen(3001, ()=>{
    console.log("server is running on port 3001");
 });

