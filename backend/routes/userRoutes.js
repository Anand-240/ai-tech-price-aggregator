import { Router } from 'express'
import auth from '../middleware/authMiddleware.js'
import { saveAlert, dashboardData, recentSearches, rerunAlert, updateAlertStatus, deleteAlert, createDeal, listDeals, deleteDeal } from '../controllers/userController.js'

const router = Router()
router.post('/save-alert', auth, saveAlert)
router.get('/dashboard-data', auth, dashboardData)
router.get('/recent-searches', auth, recentSearches)
router.post('/alerts/:id/rerun', auth, rerunAlert)
router.patch('/alerts/:id/status', auth, updateAlertStatus)
router.delete('/alerts/:id', auth, deleteAlert)
router.post('/deals', auth, createDeal)
router.get('/deals', auth, listDeals)
router.delete('/deals/:id', auth, deleteDeal)
export default router
