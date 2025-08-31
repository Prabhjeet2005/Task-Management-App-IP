require("dotenv").config()
const express = require("express")
require("./utils/dbConnection.util")
const cors = require("cors")
const cookieParser = require("cookie-parser")
const errorHandler = require("./utils/errorHandler.util")
const userRouter = require("./routes/user.routes")
const app = express()

app.use(cors({
  origin:process.env.CLIENT_URL,
  credentials:true
}))

app.use(express.json());
app.use(cookieParser());

app.use("/api/users",userRouter);
// app.use("/api/tasks",tasksRouter);

app.use(errorHandler)

const PORT = process.env.PORT || 8080
app.listen(PORT,()=>{
  console.log(`Server Listening on ${PORT}`);
})
