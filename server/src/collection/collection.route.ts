import express, {type Request, type Response} from "express"
import { createCollectionController,
     deleteCollectionController, 
     getAllCollectionController, 
     updateCollectionController } from "./collection.controller.js";
import { authMiddleWare } from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(authMiddleWare);

router.post('/create', (req:Request, res:Response)=>{
    createCollectionController(req, res);
})

router.put('/update', (req:Request, res:Response)=>{
    updateCollectionController(req,res);
})

router.delete('/delete', (req:Request, res:Response)=>{
    deleteCollectionController(req,res);
})

router.put('/getAll', (req:Request, res:Response)=>{
    getAllCollectionController(req,res);
})

export default router; 