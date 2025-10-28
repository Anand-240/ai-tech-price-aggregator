import User from '../models/User.js'
import AdminConfig from '../models/AdminConfig.js'

export async function listUsers(_req, res){
  try{
    const users = await User.find({}, { password: 0 }).sort('-createdAt').limit(200)
    return res.json(users)
  }catch(err){
    return res.status(500).json({ message: 'Failed to list users' })
  }
}

export async function deleteUser(req, res){
  try{
    const { id } = req.params
    const out = await User.deleteOne({ _id: id })
    if(out.deletedCount === 0) return res.status(404).json({ message: 'User not found' })
    return res.json({ ok: true })
  }catch(err){
    return res.status(500).json({ message: 'Failed to delete user' })
  }
}

export async function getAIConfig(_req, res){
  try{
    let cfg = await AdminConfig.findOne()
    if(!cfg){ cfg = await AdminConfig.create({}) }
    return res.json(cfg)
  }catch(err){
    return res.status(500).json({ message: 'Failed to get AI config' })
  }
}

export async function updateAIConfig(req, res){
  try{
    const { recommendationsEnabled, geminiModel } = req.body || {}
    let cfg = await AdminConfig.findOne()
    if(!cfg){ cfg = await AdminConfig.create({}) }
    if(typeof recommendationsEnabled === 'boolean') cfg.recommendationsEnabled = recommendationsEnabled
    if(typeof geminiModel === 'string' && geminiModel) cfg.geminiModel = geminiModel
    await cfg.save()
    return res.json(cfg)
  }catch(err){
    return res.status(500).json({ message: 'Failed to update AI config' })
  }
}
