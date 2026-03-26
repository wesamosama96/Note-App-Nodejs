//dotenv
require ("dotenv").config();

//epress
const express= require ("express");   //framework 
const app= express();      //call express

const mongoose =require("mongoose");

//middleware json
app.use(express.json());   //restful api

//port
const port= process.env.PORT || 5000;   //to reach any enviro or variable 

//DB connection 
async function dbconnection() {
    try {
        await mongoose.connect(process.env.DB_URL);
         console.log('Connected!');

    } catch (error) {        
        console.log(error);
    }
    
    
}
dbconnection();    //cuz this is function have to write call

//run server
app.listen(port , ()=>{
  console.log(`server is running ${port}`);

});
