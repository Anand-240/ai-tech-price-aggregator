import mongoose from 'mongoose'

const dealSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  productName: { type: String, required: true },
  savedPrice: { type: Number, required: true },
  bestPrice: { type: Number },
  bestLink: { type: String },
  tags: [{ type: String }]
}, { timestamps: true })

export default mongoose.model('Deal', dealSchema)
