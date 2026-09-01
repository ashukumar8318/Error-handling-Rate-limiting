import { Router } from "express";
import { registerUser } from "../controller/auth.controller.js";
import { routesValidation } from "../validation/auth.validation.js";

const authRouter = Router();


authRouter.post("/register", routesValidation, registerUser);

export default authRouter;