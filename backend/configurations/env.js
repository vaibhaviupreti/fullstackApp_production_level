import { config } from 'dotenv' // using "dotenv" to reach .env files
config()

// include all env i need
const requiredEnv = ['PORT', 'HOST']

// check wheather it exists or not
requiredEnv.forEach((key) => {
  if (!process.env[key]) {
    // if doesn't exists: Rais an Error
    throw new Error(`Missing required environment variable: ${key}`)
  }
})

// exporting the needed variables as one object
export const env = {
  PORT: Number(process.env.PORT), // Port Number (Cast it into number as env is giving us a string)
  HOST: process.env.HOST, // Host name (localhost, 192.168.1.1, mywebsite.com)
}
