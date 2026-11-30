import { model, Schema, Types } from "mongoose"
import { maxLength, minLength } from "zod"
import { required } from "zod/mini"




let messageSchema = new Schema({
    receiverId :{
        type : Types.ObjectId,
        required : true
    },
    senderId :{
        type :Types.ObjectId
    },
    content :{
        type : String,
        minLength :5,
        maxLength :5000,
        required :function (){
            return this.attachments.length < 1
        }
    },
    attachments:{
        type : [String]
    }
},{
    timestamps : true,
    strict : true,
    strictQuery : true,
    toJSON : {
        virtuals : true
    },
    toObject : {
        virtuals : true
    }
})

export const messageModel = model("Message", messageSchema)