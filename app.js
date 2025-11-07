const express = require("express");
const app = express();

const studentRouter = require("./routes/students");
const courseRouter = require("./routes/courses");
 app.use("/students",studentRouter);
 app.use("/courses",courseRouter);

 app.use("/",(req,res)=>{
    res.send("Welcome to the Student & Course Portal API!");
 });

  app.listen(3000,()=>{
    console.log("Server is running at port 3000");
 });