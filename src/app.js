const express = require('express');

const app= express();

app.use("/", (req, res)=>{
res.send("hello from/");
});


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

     git init
     git add .
     git commit "message"

     git push 
       git config --global user.name "Vishal Prasad"
           git config --global user.email "yourgithubemail@gmail.com"
*/