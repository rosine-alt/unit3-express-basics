// 
const express= require('express');
// create an app 
const app= express();
// CHOOSE A PORT
const PORT= 3000;
//CREATING A ROUTE
app.get('/',(req,res)=>{
    res.send(`<h1> welcome to my first express app</h1>`);});
app.listen(PORT,()=>{
    console.log(`the server is running at http://localhost:${PORT}`);
});
