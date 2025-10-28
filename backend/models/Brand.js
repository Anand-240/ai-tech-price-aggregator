import mongoose from 'mongoose'

const brandSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  url: { type: String, required: true }
}, { timestamps: true })

export default mongoose.model('Brand', brandSchema)
