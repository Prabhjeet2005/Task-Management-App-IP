const responseCreator = (message,data={})=>{
  return {success:true,message,data};
}

const errorCreator = (message,status)=>{
  const err = new Error(message);
  err.status = status || 501;
  throw err;
}

module.exports = {responseCreator,errorCreator};
