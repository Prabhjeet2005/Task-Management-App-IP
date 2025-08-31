const express = require("express");
const { signupController, loginController, logoutController } = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

const userRouter = express.Router()

userRouter.post("/signup",signupController);
userRouter.post("/login",loginController)
userRouter.get("/logout", authMiddleware, logoutController);

module.exports = userRouter;
