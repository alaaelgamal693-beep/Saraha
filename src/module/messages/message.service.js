import { FilterTypeEnum, NotFoundException } from "../../common/index.js"
import { messageRepo ,userRepo } from "../../database/repo/index.js"



export const createMessage = async({receiverId ,content} , attachments ,user)=>{
    let receiver = await userRepo.findById({
        id : receiverId
    })
    if(!receiver){
        NotFoundException("receiver not found")
    }

    let message = await messageRepo.create({
        data : {
            receiverId,
            ...(content ? {content} : {}),
            ...(user?._id ? {senderId : user._id} : {}),
            ...( attachments.length > 0 ? {attachments :attachments.map((att)=>att.path)} : {} )
        }
    })
    return message
}


export const getAllMessages = async (user ,{limit ,page} ,filterType)=>{

    let filter ={}
    switch (filterType){
        case FilterTypeEnum.SEND:
            filter = {senderId :user._id}
            break


        case FilterTypeEnum.RECEIVE:
            filter = { receiverId :user._id}
            break


        case FilterTypeEnum.ALL:
            filter = { $or :[
                {senderId :user._id},
                {receiverId :user._id}
            ]}
            break
    }
    let messages =await messageRepo.pagination({
        filter,
        page,
        limit
    })
    return messages
}


export const deleteMessage = async(user ,{messageId})=>{
    let message = await messageRepo.findOneAndDelete({
        filter :{
            _id : messageId,
            receiverId : user._id
        }
    })
    if(!message) NotFoundException("message not founded")
    
    return message
}