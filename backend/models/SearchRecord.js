import mongoose from 'mongoose'

const SourceSchema = new mongoose.Schema({
  site: String,
  url: String,
  price: { type: Number, required: false }
}, { _id: false })

const SearchRecordSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true },
  query: { type: String, required: true, index: true },
  bestPrice: { type: Number },
  bestSite: { type: String },
  bestLink: { type: String },
  sources: [SourceSchema]
}, { timestamps: true })

export default mongoose.model('SearchRecord', SearchRecordSchema)
