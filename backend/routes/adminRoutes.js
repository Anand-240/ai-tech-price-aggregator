import { Router } from 'express'
import auth from '../middleware/authMiddleware.js'
import { listUsers, deleteUser, getAIConfig, updateAIConfig } from '../controllers/adminController.js'

const router = Router()
router.get('/users', auth, listUsers)
router.delete('/users/:id', auth, deleteUser)
router.get('/ai-config', auth, getAIConfig)
router.put('/ai-config', auth, updateAIConfig)
export default router
