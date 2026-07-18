import z from "zod";

export const createCollectionSchema = z.object({
    name : z.string()
})

export const updateDeleteCollectionSchema = z.object({
    id : z.number(),
    name: z.string()
})