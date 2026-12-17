import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'

import authRouter from './routes/auth'
import usersRouter from './routes/users'
import { AuthMiddleware } from './middlewares/authMiddleware'
import errorHandler from './middlewares/errorHandler'
import cookieParser from 'cookie-parser'
import placesRouter from './routes/places'
import journeysRouter from './routes/journeys'

const app = express()
const port = Number(process.env.PORT) || 8000

const isProduction = process.env.NODE_ENV === 'production'

const mongoUri = isProduction
  ? process.env.MONGO_URI
  : process.env.MONGO_URI_LOCAL

async function connectToMongoDB() {

  if (!mongoUri) {
    throw new Error('MongoDB connection string is missing')
  }
    await mongoose.connect(mongoUri)
}


app.use(cors(
  {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  }
))
app.use(express.json())
app.use(cookieParser())

app.use('/auth', authRouter)
app.use("/places", placesRouter)
app.use("/journey", journeysRouter)
app.use('/users', usersRouter)
app.use('/', AuthMiddleware)

app.use(errorHandler)

async function startServer() {
  try {
    await connectToMongoDB()

    console.log('Connected to MongoDB')

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start server:', error)
    process.exit(1)
  }
}

void startServer()
