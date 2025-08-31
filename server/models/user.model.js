const {Schema,model} = require("mongoose");
const { errorCreator } = require("../utils/responseCreaator.util");

const userSchema = new Schema({
  username:{
    type:String,
    required:[true,"Username Missing"]
  },
  email:{
    type:String,
    required:[true,"Username Missing"]
  },
  password:{
    type:String,
    required:[true,"Username Missing"]
  },
  tasks:[
    {
      title:{type:String,required:[true,"Title Required"]},
      status:{type:String,enum:["Pending","Completed"]},
    }
  ]
})

const sanitizedUserData = (userData)=>{
  const {password,_id,__v,...data} = userData;
  return data;
}

userSchema.statics.createUser = async (userData) => {
	const { email } = userData;

	const user = (await UserModel.findOne({ email }))?.toObject();
	if (user) {
		errorCreator("User Already Exists");
	}
	const newUser = (await UserModel.create(userData))?.toObject();
	console.log("🚀 ~ newUser:", newUser);
	if (!newUser) {
		errorCreator("Error While Creating User");
	}

	return sanitizedUserData(newUser);
};

userSchema.statics.findUser = async(userData)=>{
  const {email} = userData;
  const user = await UserModel.findOne({email});
  if(!user)errorCreator("User Doesn't Exist");
  return user;
}

const UserModel = model("users",userSchema);

module.exports = UserModel;