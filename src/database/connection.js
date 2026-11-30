import mongoose from "mongoose"
import configService from "../config/config.service.js"
import { client } from "../database/redis.connection.js"


export const dbconnect = async ()=>{
    try{
        await mongoose.connect(configService.DB_URI)
        await mongoose.syncIndexes()
        console.info("DB connected")
        await client.connect()
        console.info("redis connected")
    } catch (e) {
        console.error(e.message)
        process.exit(1)
    }
}