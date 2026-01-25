 const express = require('express');

 const app = express();


 app.get("/user",(req,res)=>{
   res.send({firstName: "John", lastName: "Doe"});
 });

 app.post("/user",(req,res)=>{
   console.log("User created successfully");
   res.send({message: "User created successfully"});
 });

 app.put("/user",(req,res)=>{ 
   console.log("User updated successfully");
   res.send({message: "User updated successfully"});
 });
 
 app.patch("/user", (req,res)=>{
   console.log("User patched successfully");
   res.send({message: "User patched successfully"});
 }) 

 app.delete("/user",(req,res)=>{
   console.log("User deleted successfully");
   res.send({message: "User deleted successfully"});
 });

 app.listen(3001,()=>{
    console.log("Server is running on port 3001");
 });
 
