import fs from 'fs'
import path from 'path'
import { pool } from '../src/db'

async function runMigrations() {
  try {
    const schemaPath = path.join(__dirname, 'init.sql')
    const schema = fs.readFileSync(schemaPath, 'utf8')

    console.log('Running Context-First News schema migration...')
    await pool.query(schema)
    console.log('Schema migration completed')
  } catch (error) {
    console.error('Migration failed:', error)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}

runMigrations()
