export async function registerUser(req,res,next){
   try{
     throw new Error("encountering an error while registering user")
   }
   catch(err){
    err.status = 400
    next(err)
   }
}