import { Pool } from 'pg'
import * as redis from 'redis'
import dotenv from 'dotenv'

dotenv.config()

// PostgreSQL Connection
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

const redisUrl = process.env.REDIS_URL || 'redis://localhost:6379'
const redisEnabled = process.env.REDIS_ENABLED !== 'false'
let redisErrorLogged = false

// Redis Connection
export const redisClient = redis.createClient({
  url: redisUrl,
  socket: {
    connectTimeout: 1500,
    reconnectStrategy: () => false,
  },
})

redisClient.on('error', (err) => {
  if (!redisErrorLogged) {
    console.warn(`Redis unavailable at ${redisUrl}. Continuing without cache.`)
    console.warn(err)
    redisErrorLogged = true
  }
})
redisClient.on('connect', () => console.log('Connected to Redis'))

// Connect to Redis
export async function connectRedis() {
  if (!redisEnabled) {
    console.log('Redis disabled by REDIS_ENABLED=false')
    return
  }

  try {
    await redisClient.connect()
  } catch (error) {
    if (!redisErrorLogged) {
      console.warn(`Failed to connect to Redis at ${redisUrl}. Continuing without cache.`)
      redisErrorLogged = true
    }
  }
}

// Test database connection
export async function testDatabaseConnection() {
  try {
    const res = await pool.query('SELECT NOW()')
    console.log('Connected to PostgreSQL')
    return true
  } catch (error) {
    console.error('Failed to connect to PostgreSQL:', error)
    return false
  }
}
