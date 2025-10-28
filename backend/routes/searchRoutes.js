import { Router } from 'express'
import { compareSearch } from '../controllers/searchController.js'

const router = Router()
router.post('/compare', compareSearch)
export default router
