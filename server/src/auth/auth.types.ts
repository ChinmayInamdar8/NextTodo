import {z} from "zod"
import type { LoginSchema } from "./auth.validation.js"

export type User = z.infer<typeof LoginSchema>