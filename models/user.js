const mongoose=require("mongoose");


// making the structure 
const userSchema= new mongoose.Schema({ 
    name:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },

    role:{
        type:String,
        required:true,
        default:"NORMAL",
    },

    password:{
        type:String,
        required:true,
    },
},{timestamps : true})


// making the model 

const User = mongoose.model("user",userSchema)

module.exports=User;

 
