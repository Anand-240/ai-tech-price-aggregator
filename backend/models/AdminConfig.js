import mongoose from 'mongoose'

const adminConfigSchema = new mongoose.Schema({
  recommendationsEnabled: { type: Boolean, default: true },
  geminiModel: { type: String, default: 'gemini-1.5-flash' }
}, { timestamps: true })

export default mongoose.model('AdminConfig', adminConfigSchema)
