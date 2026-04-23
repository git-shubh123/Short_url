const express=require("express");
const app=express();
const port=8001;

const path=require("path");

const cookieParser=require("cookie-parser")

// middleware imported
const {checkForAuthentication,restrictTo}=require("./middlewares/auth")

// connection file imported 
const {connectMongoDb} = require("./connection");

// model imported 
const URL=require("./models/url")

// routes importing
const urlRoute=require("./routes/url")
const staticRoute=require("./routes/staticRoutes")
const userRoute=require("./routes/user")

 

 
connectMongoDb("mongodb://localhost:27017/short-url").then(()=>
console.log("MongoDb connected!"))

// set the view engine 
app.set("view engine","ejs");
app.set("views",path.resolve("./xyz"));  


// middleware to decode
app.use(express.json()); 
app.use(express.urlencoded({extended:false})); 
app.use(cookieParser());
app.use(checkForAuthentication);






app.use("/url",restrictTo(["NORMAL","ADMIN"]),urlRoute)   // inline middleware is used 
app.use("/",staticRoute);
app.use("/user",userRoute);

  

app.get('/url/:shortId',async (req,res)=>{
    const shortId=req.params.shortId;
    const entry=await URL.findOneAndUpdate({
        shortId
    },
    {
        $push : {
            visitHistory: { timestamps :Date.now() ,},
        },
    }
);

    res.redirect(entry.redirectURL)
})


app.listen(port, ()=> console.log("server started"))