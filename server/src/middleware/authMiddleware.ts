import type { NextFunction, Request, Response } from "express";
import  jwt  from "jsonwebtoken";
import type { JwtPayload } from "./middleware.types.js";

export function authMiddleWare(req:Request, res:Response, next:NextFunction){
    console.log("It is coming inside the middleware")
    const headers = req.headers;
    const auth_header = headers.authorization;
    if(!auth_header || auth_header.split(" ")[0]!=="Bearer"){
        return res.status(401).json({
            status:false,
            message:"Unauthorized access!",
            data:{}
        })
    }
    // verify the jwt   
    const token = auth_header.split(" ")[1];
    try{
        if(!token){ 
            throw new Error("Token not present")
        }
        const decoded_token = jwt.verify(token, process.env["JWT_SECRET"]!) as JwtPayload;
        console.log("the decoded token is ", decoded_token);
        req.user = {email: decoded_token.email, user_id : decoded_token.user_id}
        next();
    }catch(e){
        console.log("the error is ", e);
        return res.status(401).json({
            status:false,
            message:"Unauthorized access, Invalid token",
            data:{}
        })
    }

}