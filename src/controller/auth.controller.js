export async function registerUser(req,res,next){
   try{
      res.status(201).json({
          message: "user registered successfully"
      })
   }
   catch(err){
    err.status = 400
    next(err)
   }
}