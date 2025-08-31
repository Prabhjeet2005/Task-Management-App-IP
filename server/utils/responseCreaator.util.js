const responseCreator = (message,data={})=>{
  return {success:true,message,data};
}

const errorCreator = (status=501,message)=>{
  const err = new Error(message);
  err.status = status;
  throw err;
}

module.exports = {responseCreator,errorCreator};
