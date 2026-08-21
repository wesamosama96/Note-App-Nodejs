//create mongoose
const mongoose=require ("mongoose");

//call mongoose
//create schema
const userSchema = new mongoose.Schema({
 username:{
    type:String,
    require:true,
    trim:true,
 },
 email:{
    type:String,
    require:true,
    unique:true,
    lowercase:true,
 },
 password:{
    type:String,
    require:true,
 },

},
{timestamp:true});

//create model
const User = mongoose.model("User",userSchema);

//export model
module.exports=User;