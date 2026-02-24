const express = require('express');

const app= express();


app.use("/test",(req,res) => {

    res.send("hello test");

});

app.use("/hello", (req, res) =>{

});

app.listen(3000, () =>{
console.log("yes running");
});

/* first 
 npm init 
 npm i express
 npm install -g nodemon ( nodemon filename.js)



*/