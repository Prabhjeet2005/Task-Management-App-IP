const UserModel = require("../models/user.model");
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
    res.status(200).send(responseCreator("Logged In Successfully",currentUser));
	} catch (error) {
		next(error);
	}
};
module.exports = { signupController, loginController };
