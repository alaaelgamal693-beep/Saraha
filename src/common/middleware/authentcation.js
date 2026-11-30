import ur from "../../database/repo/user.repo.js"
import { BadRequestException, NotFoundException, UnauthorizedException } from "../utils/exceptions.js"
import { verifyToken } from "../security/jwt.js"
import { tokenTypeEnum } from "../enums/tokenType.enum.js"
import { authEnum } from "../enums/auth.enum.js"
import { myCompare } from "../security/hash.js"
import { HashEnum } from "../enums/hash.enum.js"


export const auth = ({tokenType = tokenTypeEnum.ACCESS})=>{
    return async (req,res,next)=>{
        if(!req?.headers?.authorization)UnauthorizedException("not allowed")
    let [prefix, token]= req.headers.authorization.split(" ")
    if(!token){
        BadRequestException("token not provided")
    }

    let {user,payload} = await authLogic(prefix, token ,tokenType)
    req.user = user
    req.payload = payload
    next()
    }
}


export const authLogic = async(prefix ,token ,tokenType)=>{

    switch (prefix){
        case authEnum.basic:
            let data = Buffer.from(token , "base64").toString()
            console.log({data})
            let [email , password] = data.split(":")
            let user = await ur.findOne({filter : {email}})
            if(!user) NotFoundException("user not found")
                
            let correctPasssword = await myCompare({plainText: password , encrypted : user.password })

            if(!correctPasssword)NotFoundException("user not found")
            return {user}

        break

        case authEnum.Bearer:

            let payload = await verifyToken({
                token,
                tokenType
            })
            let userExists = await ur.findById({id : payload.sub})
            if(!userExists)NotFoundException("user not exists")

            return{ user:userExists, payload}
            break

        default:
            BadRequestException("Invalid auth method")
            break;
    }
}
