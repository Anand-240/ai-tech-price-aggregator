import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export default async function authMiddleware(req, res, next){
  const auth = req.headers.authorization || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null
  if(!token) return res.status(401).json({ message: 'No token provided' })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const user = await User.findById(payload.id).select('-password')
    if(!user) return res.status(401).json({ message: 'Invalid token' })
    req.user = user
    next()
  } catch (e) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}
