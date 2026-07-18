import type { Request, Response } from "express";
import { createCollectionSchema, updateDeleteCollectionSchema } from "./collection.validation.js";
import { createCollection, deleteCollection, getAllCollections, updateCollection } from "./collection.service.js";

export async function  createCollectionController(req:Request, res:Response){
    const user_id = req.user?.user_id!;
    const payload = createCollectionSchema.safeParse(req.body);
    if(!payload.success){
        return res.status(400).json({
            status:false,
            message:"Please provide the collection name",
            data:{}
        })
    }
    try{
        const collection = await createCollection(payload.data.name, user_id);
        return res.status(201).json({
            status:true,
            message:"Collection Created Successfuly!",
            data:collection
        })
    }catch(e){
        return res.status(500).json({
            status:false,
            message:e,
            data:{}
        })
    }
    
}

export async function updateCollectionController(req:Request, res:Response){
    const user_id = req.user?.user_id!;
    const payload = updateDeleteCollectionSchema.safeParse(req.body);
    if(!payload.success){
        return res.status(400).json({
            status:false,
            message:"Please provide the required information",
            data:{}
        })
    }
    try{
        const collection = await updateCollection(payload.data, user_id);
        return res.status(200).json({
            status:true,
            message:"Collection Updated successfuly",
            data:collection
        })
    }catch(e){
        return res.status(500).json({
            status:false,
            message:e,
            data:{}
        })
    }
}

export async function deleteCollectionController(req:Request, res:Response){
    const user_id = req.user?.user_id!;
    const payload = updateDeleteCollectionSchema.safeParse(req.body);
    if(!payload.success){
        return res.status(400).json({
            status:false,
            message:"Please provide the required information",
            data:{}
        })
    }
    try{
        const collection = await deleteCollection(payload.data, user_id);
        return res.status(200).json({
            status:true,
            message:"Collection Deleted successfuly",
            data:collection
        })
    }catch(e){
        return res.status(500).json({
            status:false,
            message:e,
            data:{}
        })
    }
}

export async function getAllCollectionController(req:Request, res:Response){
    const user_id = req.user?.user_id!;
    const {page, size} = req.query;
    
    try{
        const collections = await getAllCollections(user_id, Number(page), Number(size));
        return res.status(200).json({
            status:true,
            message:"Collection retrived successfuly",
            data:collections
        })
    }catch(e){
        return res.status(500).json({
            status:false,
            message:e,
            data:{}
        })
    }
}