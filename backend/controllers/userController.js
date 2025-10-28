import PriceAlert from '../models/PriceAlert.js'
import SearchRecord from '../models/SearchRecord.js'
import Deal from '../models/Deal.js'
import axios from 'axios'

export async function saveAlert(req, res){
  try{
    const { productName, targetPrice } = req.body
    if(!productName || targetPrice == null) return res.status(400).json({ message: 'Missing fields' })
    const alert = await PriceAlert.create({ userId: req.user._id, productName, targetPrice })
    return res.status(201).json(alert)
  }catch(err){
    return res.status(500).json({ message: 'Could not save alert' })
  }
}

export async function rerunAlert(req, res){
  try{
    const { id } = req.params
    const alert = await PriceAlert.findOne({ _id: id, userId: req.user._id })
    if(!alert) return res.status(404).json({ message: 'Alert not found' })
    const base = process.env.SELF_BASE || `http://localhost:${process.env.PORT || 5001}/api/v1`
    const { data } = await axios.post(`${base}/search/compare`, { query: alert.productName }, {
      headers: { Authorization: req.headers.authorization || '' }
    })
    const bestPriceNum = typeof data.bestPrice === 'string' ? Number(String(data.bestPrice).replace(/[^0-9.]/g,'')) : null
    alert.lastBestPrice = bestPriceNum || null
    alert.lastBestLink = data.bestLink || null
    alert.lastCheckedAt = new Date()
    await alert.save()
    return res.json(alert)
  }catch(err){
    return res.status(500).json({ message: 'Failed to re-run alert' })
  }
}

export async function updateAlertStatus(req, res){
  try{
    const { id } = req.params
    const { status } = req.body
    if(!['Active','Paused'].includes(status)) return res.status(400).json({ message: 'Invalid status' })
    const alert = await PriceAlert.findOneAndUpdate({ _id: id, userId: req.user._id }, { status }, { new: true })
    if(!alert) return res.status(404).json({ message: 'Alert not found' })
    return res.json(alert)
  }catch(err){
    return res.status(500).json({ message: 'Failed to update status' })
  }
}

export async function deleteAlert(req, res){
  try{
    const { id } = req.params
    const out = await PriceAlert.deleteOne({ _id: id, userId: req.user._id })
    if(out.deletedCount === 0) return res.status(404).json({ message: 'Alert not found' })
    return res.json({ ok: true })
  }catch(err){
    return res.status(500).json({ message: 'Failed to delete alert' })
  }
}

export async function createDeal(req, res){
  try{
    const { productName, savedPrice, bestPrice, bestLink, tags } = req.body
    if(!productName || savedPrice == null) return res.status(400).json({ message: 'Missing fields' })
    const deal = await Deal.create({ userId: req.user._id, productName, savedPrice, bestPrice, bestLink, tags })
    return res.status(201).json(deal)
  }catch(err){
    return res.status(500).json({ message: 'Failed to save deal' })
  }
}

export async function listDeals(req, res){
  try{
    const items = await Deal.find({ userId: req.user._id }).sort('-createdAt')
    return res.json(items)
  }catch(err){
    return res.status(500).json({ message: 'Failed to load deals' })
  }
}

export async function deleteDeal(req, res){
  try{
    const { id } = req.params
    const out = await Deal.deleteOne({ _id: id, userId: req.user._id })
    if(out.deletedCount === 0) return res.status(404).json({ message: 'Deal not found' })
    return res.json({ ok: true })
  }catch(err){
    return res.status(500).json({ message: 'Failed to delete deal' })
  }
}

export async function recentSearches(req, res){
  try{
    const items = await SearchRecord.find({ userId: req.user._id }).sort('-createdAt').limit(50)
    return res.json(items)
  }catch(err){
    return res.status(500).json({ message: 'Failed to load recent searches' })
  }
}

export async function dashboardData(req, res){
  try{
    const alerts = await PriceAlert.find({ userId: req.user._id }).sort('-createdAt')
    const suggestions = [
      { product: 'iPhone 15', bestPrice: '₹74,999', site: 'Amazon' },
      { product: 'Galaxy S24', bestPrice: '₹69,999', site: 'Flipkart' }
    ]
    return res.json({ alerts, suggestions })
  }catch(err){
    return res.status(500).json({ message: 'Failed to load dashboard' })
  }
}
