const {compare,genSalt,hash} = require("bcrypt");
const { errorCreator } = require("./responseCreaator.util");

const generatePassword = async(userPassword)=>{
  const hashedPassword = await hash(userPassword,await genSalt(10));
  if(!hashedPassword)errorCreator("Error Hashing Password");
  return hashedPassword;
}

const verifyPassword = async(userPassword,hashedPassword)=>{
  const isPasswordValid = await compare(userPassword,hashedPassword);
  if(!isPasswordValid)errorCreator("Password Invalid",401)
  return isPasswordValid;
}

module.exports = {generatePassword,verifyPassword};