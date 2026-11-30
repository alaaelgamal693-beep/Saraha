import mongoose from "mongoose"
import {z} from "zod"
import getErrorMessage , {keys} from "./getErrorMessage.js"


export default {
    password: (lang) => z.string().min(5, {
        error: getErrorMessage("shortPassword", lang)
    }).max(20),
    id :(lang)=>z.string().length(24).refine((data)=> mongoose.Types.ObjectId.isValid(data)),
    file : (lang)=> z.strictObject({
        fieldname: z.string(),
        originalname: z.string(),
        encoding: z.string(),
        mimetype: z.string(),
        size :z.number(),
        buffer : z.instanceof(Buffer).optional(),
        path : z.string(),
        destination : z.string().optional(),
        filename : z.string().optional()
    }),
    
        limit : (lang)=>z.coerce.number().default(10),
        page : (lang)=>z.coerce.number().default(1)

}