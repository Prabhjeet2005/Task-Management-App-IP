const errorHandler = async(err,req,res,next)=>{
  if(!err.status){
    res.status(501);
  }
  res.status(err.status);
  
  return res.send({success:false,message:err.message});
}

module.exports = errorHandler;