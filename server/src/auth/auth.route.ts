import express, {type Request, type Response} from "express";
import { LoginController } from "./auth.controller.js";

const router = express.Router();

router.post('/login', (req:Request, res:Response)=>{
    LoginController(req, res);    
})


export default router;