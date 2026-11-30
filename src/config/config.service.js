import {config} from "dotenv"
import {resolve} from "node:path"



const envFilePath = resolve (`.env.${process.env.NODE_ENV}`)
config({
    path : envFilePath
})


export default{
    port : Number(process.env.PORT),
    DB_URI : process.env.DB_URI,
    SALT : Number(process.env.SALT),
    ENC_KEY : process.env.ENC_KEY,
    ENC_IV_LENGTH : Number(process.env.ENC_IV_LENGTH),
    ENC_ALGO : process.env.ENC_ALGO,
    JWT_ACCESS_ADMIN_SECRET : process.env.JWT_ACCESS_ADMIN_SECRET,
    JWT_REFRESH_ADMIN_SECRET : process.env.JWT_REFRESH_ADMIN_SECRET,
    JWT_ACCESS_USER_SECRET : process.env.JWT_ACCESS_USER_SECRET,
    JWT_REFRESH_USER_SECRET : process.env.JWT_REFRESH_USER_SECRET,
    JWT_ACCESS_EXP : process.env.JWT_ACCESS_EXP,
    JWT_REFRESH_EXP : process.env.JWT_REFRESH_EXP,
    GOOGLE_CLIENT_ID : process.env.GOOGLE_CLIENT_ID.split(","),
    REDIS_URI : process.env.REDIS_URI,
    EMAIL_USER : process.env.EMAIL_USER,
    EMAIL_PASS : process.env.EMAIL_PASS,
    ORIGINS : process.env.ORIGINS.split(",")

}