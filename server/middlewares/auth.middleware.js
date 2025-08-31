const UserModel = require("../models/user.model");
const { verifyToken } = require("../utils/jwt.util");
const { errorCreator } = require("../utils/responseCreaator.util");

const authMiddleware = async(req,res,next)=>{
  try {
    const {authToken} = req.cookies;
    if(!authToken){
      errorCreator("Already Logged Out")
    }
    const data = verifyToken(authToken);
    if(!data){
      errorCreator("Invalid Token");
    }
    const {email} = data;
    
    console.log("Here");
    const {password,...userData} = await UserModel.findUser(data)
    res.locals.user = userData
    next();
    
  } catch (error) {
    next(error);
  }
}

module.exports = authMiddleware