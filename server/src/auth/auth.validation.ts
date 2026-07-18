import * as z from "zod"

export const LoginSchema = z.object({
    name : z.string(),
    email : z.email(),
    image: z.string()
})