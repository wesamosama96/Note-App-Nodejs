//create mongoose
const mongoose=require ("mongoose");

//call mongoose
//create schema
const noteSchema= new mongoose.Schema({
content:{
    type:String,
    reqired:true,
} ,
isCompleted:{
    type:Boolean,
    default:false,
},
user:{
    type:mongoose.Schema.Types.objectId,
    ref:"User",
    required:true,

}
}, {timestamp:true})

//create model
const Note = mongoose.model("Note",noteSchema);

//export model
module.exports=Note;
