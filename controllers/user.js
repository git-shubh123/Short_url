const User=require("../models/user");
const {v4:uuidv4}=require("uuid");
const {setUser}=require("../service/auth")
async function handleUserSignUp(req,res){

       const {name,email,password} =req.body; // extract the data from user 
       await User.create({                    // updated the data on the databases
        name,
        email,
        password,
       })

     return res.redirect("/");               // redirect the user to the root routes 

}


async function handleUserLogin(req,res){
       const {email,password}=req.body;
       const user=await User.findOne({ email, password})
       if(!user){
        return res.render("login",{
            error :"invalid Username or password",
        })
       }
    

    // in case of state authentication 

    //    const sessionId=uuidv4(); 
    //    setUser(sessionId,user);
    //    res.cookie("uid",sessionId);  

    // in case of stateless authentication (jwt)

          const token=setUser(user); 
          res.cookie("token",token);  
    

       return res.redirect("/");  //redirect the user to root route


       // now if we  are using response (not using cookies to send the token)
    //   res.json({token})

    //    return res.json({token});





}


module.exports={
    handleUserSignUp,
    handleUserLogin
}