import compression from 'compression'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import express, { NextFunction, Request, Response } from 'express'
import helmet from 'helmet'
import morgan from 'morgan'

import { apiLimiter, notFound } from './middlewares'
import routes from './routes'

const app = express()

app.use(helmet())
app.use(cors({ origin: true, credentials: true }))
app.use(morgan('dev'))
app.use(express.json())
app.use(cookieParser())
app.use(compression())
app.use('/api/v1', apiLimiter, routes)
app.use(notFound)
app.use((err: unknown, req: Request, res: Response, _next: NextFunction) => {
  console.error((err as Error).stack)
  const statusCode = (err as { statusCode?: number }).statusCode ?? 500
  res.status(statusCode).json({
    error: (err as Error).message || 'Something went wrong!',
  })
})

export default app
