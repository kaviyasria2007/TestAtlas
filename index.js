const express=require('express')
const mongoose=require('mongoose')
require('dotenv').config();


let app=express()
app.use(express.json())


let userSchema=mongoose.Schema({
   name:{
    type:String,
    required:[true,"Name is Mandatory"],
    minlength:[2,"Atleast 2 characters must be there"]
   },
   age:{
    type:Number,
    required:[true,"Age is Required"],
    min:[16,"Age should be atleast 16"]
   },
   email:{
    type:String,
    unique:[true,"Email is Required"]
   },
   password:{
    type:String,
    required:[true,"Password is Required"],
    minlength:[8,"Min 8 characters are required"]
   }
},{timestamps:true})
let userModel=mongoose.model("users",userSchema);


app.post("/register",(req,res)=>{
    let body=req.body;
    userModel.create()
    .then(()=>{
        console.log("User registered")
    })
    .catch((err)=>{
        console.log(err)
    })
})
app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>{
        console.log(data)
    })
    .catch((err)=>{
        console.log(err)
    })
})




mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})
app.listen(process.env.port||3000,()=>{
    console.log("Server is running on port 3000")
})