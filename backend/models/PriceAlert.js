import mongoose from 'mongoose'

const priceAlertSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productName: { type: String, required: true },
  targetPrice: { type: Number, required: true },
  lastNotified: { type: Date },
  trend: { type: String, enum: ['drop','rise','stable'], default: 'stable' },
  status: { type: String, enum: ['Active','Paused'], default: 'Active', index: true },
  lastBestPrice: { type: Number },
  lastBestLink: { type: String },
  lastCheckedAt: { type: Date }
}, { timestamps: true })

export default mongoose.model('PriceAlert', priceAlertSchema)
