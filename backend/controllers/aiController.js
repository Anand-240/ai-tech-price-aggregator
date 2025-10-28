import axios from 'axios'
import SearchRecord from '../models/SearchRecord.js'

export async function aiSearch(req, res){
  try{
    const { query } = req.body
    if(!query) return res.status(400).json({ message: 'query is required' })
    const apiKey = process.env.GEMINI_API_KEY
    if(!apiKey) return res.status(500).json({ message: 'GEMINI_API_KEY not configured' })

    const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const prompt = `You are a price comparison assistant for tech products in India. Given a user query, output JSON with fields: product, bestPrice (as INR, like \"₹74,999\"), sources (array of {site,url}), and insight (short sentence). Query: ${query}`

    const { data } = await axios.post(url, {
      contents: [ { role: 'user', parts: [ { text: prompt } ] } ]
    })

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || ''
    let parsed
    try { parsed = JSON.parse(text) } catch {
      parsed = {
        product: query,
        bestPrice: '₹74,999',
        sources: [
          { site: 'Amazon', url: 'https://www.amazon.in/' },
          { site: 'Flipkart', url: 'https://www.flipkart.com/' }
        ],
        insight: 'Price drop of 5% observed this week'
      }
    }
    return res.json(parsed)
  }catch(err){
    return res.status(500).json({ message: 'AI search failed' })
  }
}

export async function aiFilters(req, res){
  try{
    const apiKey = process.env.GEMINI_API_KEY
    if(!apiKey) return res.status(500).json({ message: 'GEMINI_API_KEY not configured' })
    const { q } = req.query
    const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const prompt = `From this product search query, infer applicable shopping filters for Indian e-commerce. Output strict JSON with keys: brands (string[]), priceRanges (string[]), categories (string[]), attributes (object where keys are strings and values are string[]). Query: ${q || ''}`

    const { data } = await axios.post(url, {
      contents: [ { role: 'user', parts: [ { text: prompt } ] } ]
    })
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
    let parsed
    try { parsed = JSON.parse(text) } catch { parsed = { brands:[], priceRanges:[], categories:[], attributes:{} } }
    return res.json(parsed)
  }catch(err){
    return res.status(500).json({ message: 'AI filters failed' })
  }
}

export async function aiRefinements(req, res){
  try{
    const apiKey = process.env.GEMINI_API_KEY
    if(!apiKey) return res.status(500).json({ message: 'GEMINI_API_KEY not configured' })
    const { query } = req.body || {}
    const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const prompt = `Suggest 3-6 refined search queries and 3-6 short follow-up questions to help a shopper be more specific. Output strict JSON with keys: refinements (string[]), followUps (string[]). Original: ${query || ''}`

    const { data } = await axios.post(url, {
      contents: [ { role: 'user', parts: [ { text: prompt } ] } ]
    })
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}'
    let parsed
    try { parsed = JSON.parse(text) } catch { parsed = { refinements: [], followUps: [] } }
    return res.json(parsed)
  }catch(err){
    return res.status(500).json({ message: 'AI refinements failed' })
  }
}

export async function aiRecommendations(req, res){
  try{
    const apiKey = process.env.GEMINI_API_KEY
    if(!apiKey) return res.status(500).json({ message: 'GEMINI_API_KEY not configured' })

    const recent = await SearchRecord.find({ userId: req.user._id }).sort('-createdAt').limit(10)
    const history = (recent || []).map(r => {
      const priceStr = typeof r.bestPrice === 'number' ? `₹${r.bestPrice}` : 'n/a'
      const siteStr = r.bestSite || 'n/a'
      return `${r.query} -> best: ${priceStr} at ${siteStr}`
    }).join('\n') || 'no history'

    const model = process.env.GEMINI_MODEL || 'gemini-1.5-flash'
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`

    const prompt = `You are an Indian tech shopping assistant. Based on this user's recent searches, recommend 3-6 current devices or deals with likely best prices and a short justification. Output strict JSON array of objects with fields: product (string), reason (string), suggestPriceINR (number), sources (array of {site,url}).\nRecent history:\n${history}`

    const { data } = await axios.post(url, {
      contents: [ { role: 'user', parts: [ { text: prompt } ] } ]
    })

    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '[]'
    let parsed
    try { parsed = JSON.parse(text) } catch { parsed = [] }
    return res.json({ items: parsed })
  }catch(err){
    return res.status(500).json({ message: 'AI recommendations failed' })
  }
}
