import {body,validationResult} from "express-validator";
 
 const validation = (req,res,next)=>{
            const error = validationResult(req)
            if(error.isEmpty()){
                return next()
            
            }

            res.status(400).json({
                error:error.array()
            })
            
        }





export const routesValidation = [
        body("username").isString().withMessage("username should be string"),
        body("email").isEmail().withMessage("email should be valid email"),
        validation
    ]