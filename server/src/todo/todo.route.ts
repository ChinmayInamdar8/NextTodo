import express, {type Request, type Response} from "express"
import { createTodoController, deleteTodoController, getAllTodoController, updateTodoController } from "./todo.controller.js";

const router = express.Router();


router.post('/create', (req:Request, res:Response)=>{
    createTodoController();
})

router.put('/update', (req:Request, res:Response)=>{
    updateTodoController();
})

router.delete('/delete', (req:Request, res:Response)=>{
    deleteTodoController();         
})

router.get('/getAll', (req:Request, res:Response)=>{
    getAllTodoController();
})

export default router; 