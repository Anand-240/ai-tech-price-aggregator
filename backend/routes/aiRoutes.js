import { Router } from 'express'
import auth from '../middleware/authMiddleware.js'
import { aiSearch, aiRecommendations, aiFilters, aiRefinements } from '../controllers/aiController.js'

const router = Router()
router.post('/search', aiSearch)
router.get('/recommendations', auth, aiRecommendations)
router.get('/filters', auth, aiFilters)
router.post('/refinements', auth, aiRefinements)
export default router
