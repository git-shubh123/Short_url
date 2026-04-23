const URL=require("../models/url");
const shortid= require("shortid");

async function handleGenerateNewShortURL(req,res){
       const body =req.body;
       if(!body.url) return res.status(404).json({error : "user not found"})
       const shortID=shortid();

       await URL.create({
        shortId:shortID,
        redirectURL:body.url,
        visitHistory:[],
        createdBy : req.user._id,
       })

       return res.render("home",{id:shortID});

}


async function handleGetAnalytics(req,res){
       const shortid=req.params.shortId;
       const result=await URL.findOne({shortid})

       return res.json({
        totalClicks :result.visitHistory.length,
        analytics  :result.visitHistory
       });

}

module.exports={
    handleGenerateNewShortURL,
    handleGetAnalytics,
}