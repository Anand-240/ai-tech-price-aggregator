import Brand from '../models/Brand.js'

export async function listBrands(_req, res){
  try{
    // Ensure required brands exist (idempotent upsert)
    const defaults = [
      { name: 'Amazon', category: 'Retailer', url: 'https://www.amazon.in/' },
      { name: 'Flipkart', category: 'Retailer', url: 'https://www.flipkart.com/' },
      { name: 'Croma', category: 'Retailer', url: 'https://www.croma.com/' },
      { name: 'Reliance Digital', category: 'Retailer', url: 'https://www.reliancedigital.in/' },
      { name: 'Tata CLiQ', category: 'Retailer', url: 'https://www.tatacliq.com/' },
      { name: 'Vijay Sales', category: 'Retailer', url: 'https://www.vijaysales.com/' },
      { name: 'Apple', category: 'Official', url: 'https://www.apple.com/in/' },
      { name: 'Samsung', category: 'Official', url: 'https://www.samsung.com/in/' }
    ]
    await Promise.all(defaults.map(b =>
      Brand.updateOne({ name: b.name }, { $set: b }, { upsert: true })
    ))
    const brands = await Brand.find().sort('category name')
    return res.json(brands)
  }catch(err){
    return res.status(500).json({ message: 'Failed to load brands' })
  }
}
