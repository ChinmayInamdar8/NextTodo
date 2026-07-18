import type { Request, Response } from "express";
import type { User } from "./auth.types.js";
import { prisma } from "../lib/prisma.js";
import  jwt  from "jsonwebtoken";

export async function HandleUserSave(user:User){
    const dbUser = await prisma.user.upsert({
        where:{
            email:user.email!
        },
        update:{},
        create:{
            ...user
        }
    })
    const token = generateJwt(dbUser.email, dbUser.user_id);
    return token;
}

function generateJwt(email:string, user_id:number){

    const token = jwt.sign({email, user_id}, process.env["JWT_SECRET"]!)
    return token;
} 