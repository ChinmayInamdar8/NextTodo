declare namespace Express{
    export interface Request{
        user? :{
            email:string,
            user_id: number
        } 
    }
}