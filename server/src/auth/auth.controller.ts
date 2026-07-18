import type { Request, Response } from "express";
import { LoginSchema } from "./auth.validation.js";
import { HandleUserSave } from "./auth.service.js";


export async function LoginController(req:Request, res:Response){
    const parsedBody = LoginSchema.safeParse(req.body);

    console.log(req.body);
    
    if(!parsedBody.success){
        return res.status(400).json({
            status:false,
            message:parsedBody.error,
            data:{}
        })
    }
    // save the user in the db
    const token = await HandleUserSave(parsedBody.data);
        console.log("token", token);
    return res.status(200).json({
        status:true,
        message:"User Logged in successfuly",
        data:{
            token:token
        }
    })
}