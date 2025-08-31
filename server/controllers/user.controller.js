const UserModel = require("../models/user.model");
const { signToken } = require("../utils/jwt.util");
const { generatePassword, verifyPassword } = require("../utils/password.util");
const {
	errorCreator,
	responseCreator,
} = require("../utils/responseCreaator.util");

const signupController = async (req, res, next) => {
	try {
		const userData = req.body;
		const { password: userPassword } = userData;
		const hashedPassword = await generatePassword(userPassword);
		const createUser = await UserModel.createUser({...userData,password:hashedPassword});
		if (!createUser) errorCreator("Error While Signning Up");
		res.status(201).send(responseCreator("User Signned Up Successfully!!",createUser));
	} catch (error) {
		next(error);
	}
};
const loginController = async (req, res, next) => {
	try {
    const userData = req.body;
    const {password:userPassword} = userData
    const currentUser = await UserModel.findUser(userData);
    if(!currentUser)errorCreator("Email Or Password Invalid")
    const {password:hashedPassword} = currentUser;
    const isPasswordValid = await verifyPassword(userPassword,hashedPassword)
    if(!isPasswordValid)errorCreator("Email Or Password Invalid")
    
    const token = signToken(currentUser);
    res.cookie("authToken",token,{
      maxAge:24*60*60*1000,
      httpOnly:true,
      secure:true,
      sameSite:"none"
    })
    res.status(200).send(responseCreator("Logged In Successfully",currentUser));
	} catch (error) {
		next(error);
	}
};
const logoutController = async (req, res, next) => {
	try {
    res.clearCookie("authToken");
    res.status(200).send(responseCreator("Logged Out Successfully"));
	} catch (error) {
		next(error);
	}
};
module.exports = { signupController, loginController, logoutController };
