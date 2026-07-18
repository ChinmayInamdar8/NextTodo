import {z} from 'zod'
import type { updateDeleteCollectionSchema } from './collection.validation.js'


export type UpdateCollection = z.infer<typeof updateDeleteCollectionSchema>