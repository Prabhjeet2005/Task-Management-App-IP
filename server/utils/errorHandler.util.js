const errorHandler = async(err,req,res,next)=>{
  const errCode = err.status || 501;
  
  res.status(errCode);
  
  return res.send({success:false,message:err.message});
}

module.exports = errorHandler;