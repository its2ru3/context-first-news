import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { pool, connectRedis, testDatabaseConnection } from './db'
import rateLimit from 'express-rate-limit'
import morgan from 'morgan'
import dotenv from 'dotenv'
import swaggerUi from 'swagger-ui-express'
import swaggerJsdoc from 'swagger-jsdoc'

// Load environment variables
dotenv.config()

const app: Express = express()
const PORT = process.env.PORT || 3001

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Context-First News API',
      version: '1.0.0',
      description: 'API for Context-First News platform',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
}

const swaggerSpec = swaggerJsdoc(swaggerOptions)

// Middleware
app.use(helmet())
app.use(cors())
app.use(morgan('combined'))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP',
})
app.use('/api/', limiter)

// Routes
app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'healthy' })
})

// API Routes (to be added)
app.get('/api', (req: Request, res: Response) => {
  res.json({
    message: 'Context-First News API',
    version: '1.0.0',
    docs: '/api/docs',
  })
})

app.get('/api/sectors', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await pool.query(
      `SELECT id, label, name, description, sort_order
       FROM sectors
       ORDER BY sort_order ASC`,
    )
    res.json({ sectors: result.rows })
  } catch (error) {
    next(error)
  }
})

app.get('/api/stories', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const sector = req.query.sector
    const params: string[] = []
    const where = typeof sector === 'string' ? 'WHERE s.sector_id = $1' : ''
    if (typeof sector === 'string') params.push(sector)

    const result = await pool.query(
      `SELECT
        s.id,
        s.sector_id,
        sec.label AS sector_label,
        sec.name AS sector_name,
        s.title,
        s.slug,
        s.summary,
        s.simple_version,
        s.why_it_matters,
        s.featured_image_url,
        s.featured_image_alt,
        s.published_at,
        s.editor_name,
        s.read_time_minutes,
        s.is_story_of_day,
        s.top_story_score
       FROM stories s
       JOIN sectors sec ON sec.id = s.sector_id
       ${where}
       ORDER BY s.is_story_of_day DESC, s.top_story_score DESC, s.published_at DESC`,
      params,
    )

    res.json({ stories: result.rows })
  } catch (error) {
    next(error)
  }
})

app.get('/api/stories/:slug', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const storyResult = await pool.query(
      `SELECT
        s.*,
        sec.label AS sector_label,
        sec.name AS sector_name,
        sec.description AS sector_description
       FROM stories s
       JOIN sectors sec ON sec.id = s.sector_id
       WHERE s.slug = $1`,
      [req.params.slug],
    )

    if (storyResult.rowCount === 0) {
      res.status(404).json({ error: 'Story not found' })
      return
    }

    const contextResult = await pool.query(
      `SELECT context_type, title, content, source, display_order
       FROM story_context
       WHERE story_id = $1
       ORDER BY display_order ASC, id ASC`,
      [storyResult.rows[0].id],
    )

    res.json({
      story: storyResult.rows[0],
      context: contextResult.rows,
    })
  } catch (error) {
    next(error)
  }
})

// Error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err)
  res.status(err?.status ?? 500).json({
    error: err.message || 'Internal server error',
  })
})

// Start server
async function startServer() {
  try {
    const databaseReady = await testDatabaseConnection()
    if (!databaseReady) {
      throw new Error('PostgreSQL is unavailable')
    }
    await connectRedis()
    
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
      console.log(`API docs at http://localhost:${PORT}/api/docs`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

startServer()
