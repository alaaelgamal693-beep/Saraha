import express from 'express';
import configService from "./config/config.service.js"
import {dbconnect} from "./database/connection.js"
import {errorHandler, UnauthorizedException} from "./common/index.js"
import {authController ,messageController ,userController} from "./module/index.js"
import cors from "cors"
import helmet from 'helmet';
import geoip from 'geoip-lite'
import morgan from 'morgan';

if(process.env.NODE_ENV == "production"){
    console.log = ()=>{}
    console.error = ()=>{}
}



const app = express()
const port = configService.port

await dbconnect()


app.use(morgan("dev"))

app.use(express.json())
app.use(async(req,res,next)=>{
    console.log(req.ip)
    console.log(req.ips)
    let ip = req.headers["x-forward-for"]
    let data = geoip.lookup(ip)
    console.log(data)
    next()

})
app.use(helmet())
// app.use(rateLimit({
//     windowMs : 60*1000,
//     limit : async function(req){
//         let ip = req.headers["x-forward-for"]
//         let data = geoip.lookup(ip)
//         let country = data?.country ?? "EG"
//         return country == "EG" ? 3 : 0
//     },
//     legacyHeaders : false,
//     skipSuccessfulRequests : true,
//     keyGenerator : function(req, res){
//         let ip = req.headers["x-forward-for"]
//         let url = req.url
//         console.log(`${ip}-${url}`)
//         return `${ip}-${url}`
//     },
//     store :{
//         async incr(key,cb){
//             const count = await incrBy({key})

//             if( count == 1){
//                 await expire ({
//                     key, ttl: 60
//                 })
//             }
//             cb(null , count)
//         },
//         decrement : async(key)=>{
//             let count = await incrBy({
//                 key ,incr :-1
//             })
//         }
//     }
// }))
app.use(cors({
    origin :function(origin ,cb){
        if(!configService.ORIGINS.includes(origin) && origin != undefined) {throw UnauthorizedException()}
            cb(null ,origin)
    }
}))






app.use("/auth", authController)
app.use("/user", userController)
app.use("/message", messageController)


app.get("/",(req, res) =>{
    res.status(200).json({
        message: "i'm good"
    })
})

app.use(errorHandler)

app.listen(port, () =>{
    console.info(`server is running on port ${port}`)
})

