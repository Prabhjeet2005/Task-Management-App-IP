const {sign,verify} = require("jsonwebtoken");
const { errorCreator } = require("./responseCreaator.util");
const errorHandler = require("./errorHandler.util");

const JWT_SECRET = process.env.JWT_SECRET
const signToken = (userdata,time="1d")=>{
    const {email} = userdata;
    const token = sign({email},JWT_SECRET,{expiresIn:time})
    if(!token)errorCreator("Error Creating Token",404);
    return token;
}

const verifyToken = (token)=>{
  const isTokenValid = verify(token,JWT_SECRET);
  if(!isTokenValid){
    errorCreator("Token Invalid");
  }
  return isTokenValid;
}

module.exports = {signToken,verifyToken};