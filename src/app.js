const express=require('express');

const app=express();

//This will prints only "this is dev tinder application" statement for every page
app.use((req,res)=>
{
  res.end("I am at home");
})

//This will only prints the statement at 3000/test path at remaining paths it does not print anything 
app.use("/test",(req,res)=>
{
  res.end("This is dev tinder application ");
})

app.listen(3000);