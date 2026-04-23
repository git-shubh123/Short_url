// const { getUser } = require("../service/auth");

// async function restrictToLoggedinUserOnly(req, res, next) {
//   // const userUid = req.cookies?.uid; 


//   const userUid=req.headers['authorization']
//   const token=userUid.split('Bearer ')[1]


//   if (!userUid) return res.redirect("/login");

//   const user = getUser(token);
 
//   // const user = getUser(userUid);

//   if (!user) return res.redirect("/login");
//   req.user = user;
//   console.log(user)
//   next();
// }

// async function checkAuth(req,res,next) {
//   // const userUid = req.cookies?.uid;

//   // const user = getUser(userUid);

//   const userUid=req.headers['authorization']
//   const token=userUid.split('Bearer ')[1]

//     const user = getUser(token);

//   req.user = user;
//   next();
// }
// module.exports={
//     restrictToLoggedinUserOnly,
//     checkAuth
// }/






// const { getUser } = require("../service/auth");

// async function restrictToLoggedinUserOnly(req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return res.redirect("/login");
//   }

//   const token = authHeader.split("Bearer ")[1];
//   const user = getUser(token);

//   if (!user) return res.redirect("/login");

//   req.user = user;
//   console.log(user);
//   next();
// }

// async function checkAuth(req, res, next) {
//   const authHeader = req.headers.authorization;

//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     req.user = null;
//     return next();
//   }

//   const token = authHeader.split("Bearer ")[1];
//   const user = getUser(token);

//   req.user = user;
//   next();
// }

// module.exports = {
//   restrictToLoggedinUserOnly,
//   checkAuth,
// };



// AUTHENTICATION 

const { getUser } = require("../service/auth");

function checkForAuthentication(req, res, next) {
    const tokenCookie = req.cookies?.token;
    req.user = null;

    if (!tokenCookie) return next();

    const token = tokenCookie;
    const user = getUser(token);

    req.user = user;
    return next();
}


//AUTHORIZATION 

function restrictTo(roles = []) {
    return function (req, res, next) {
        if (!req.user) return res.redirect("/login");

        if (!roles.includes(req.user.role)) 
            return res.end("UnAuthorized");

        return next();
    };
}
 

module.exports = {
  checkForAuthentication,
  restrictTo,
};