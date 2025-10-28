import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import authRoutes from './routes/authRoutes.js'
import aiRoutes from './routes/aiRoutes.js'
import userRoutes from './routes/userRoutes.js'
import brandRoutes from './routes/brandRoutes.js'
import adminRoutes from './routes/adminRoutes.js'
import searchRoutes from './routes/searchRoutes.js'

dotenv.config()
const app = express()

app.use(cors())
app.use(express.json())

await connectDB()

app.get('/api/v1/health', (_req, res) => res.json({ ok: true }))

app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/ai', aiRoutes)
app.use('/api/v1/user', userRoutes)
app.use('/api/v1/brands', brandRoutes)
app.use('/api/v1/search', searchRoutes)
app.use('/api/v1/admin', adminRoutes)

const PORT = process.env.PORT || 5001
app.listen(PORT, () => console.log(`Server running on :${PORT}`))
