import axios from 'axios'
import { load } from 'cheerio'
import SearchRecord from '../models/SearchRecord.js'

const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36'
const client = axios.create({
  timeout: 10000,
  headers: { 'User-Agent': UA, 'Accept-Language': 'en-IN,en;q=0.9' }
})

async function withRetry(fn, retries = 2) {
  let lastErr
  for (let i = 0; i <= retries; i++) {
    try { return await fn() } catch (e) {
      lastErr = e
      if (i < retries) await new Promise(r => setTimeout(r, 400 * (i + 1)))
    }
  }
  throw lastErr
}

async function fetchTataCliq(q){
  const url = `https://www.tatacliq.com/search/?searchCategory=all&text=${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    // Select first product card; try to avoid sponsored labels if any
    const first = $('[data-test="productItem"], .ProductModule__base').first()
    const priceText = first.find('[data-test="price"], .ProductPrice__price, .price').first().text().trim()
    const price = parseINR(priceText)
    const rel = first.find('a').attr('href') || ''
    const link = new URL(rel, 'https://www.tatacliq.com').toString()
    const title = first.find('[data-test="productName"], .ProductModule__title, h3, a[title]').first().text().trim()
    const img = first.find('img').attr('src') || first.find('img').attr('data-src') || null
    return { site: 'Tata CLiQ', url, productUrl: link, price, raw: priceText, title, image: img }
  }catch{ return { site: 'Tata CLiQ', url } }
}

async function fetchVijaySales(q){
  const url = `https://www.vijaysales.com/search/${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    const first = $('.product-list, .vs-product, .product').first()
    const priceText = first.find('.price, .vs-price, [id*="Price"], .lsprice').first().text().trim()
    const price = parseINR(priceText)
    const rel = first.find('a').attr('href') || ''
    const link = rel.startsWith('http') ? rel : new URL(rel, 'https://www.vijaysales.com').toString()
    const title = first.find('.product-title, .vs-product__name, a[title], h3, h2').first().text().trim()
    const img = first.find('img').attr('src') || first.find('img').attr('data-src') || null
    return { site: 'Vijay Sales', url, productUrl: link, price, raw: priceText, title, image: img }
  }catch{ return { site: 'Vijay Sales', url } }
}

function parseINR(str){
  if(!str) return null
  const m = String(str).replace(/[,\s₹]/g,'').match(/(\d+(?:\.\d+)?)/)
  return m ? Number(m[1]) : null
}

async function fetchAmazon(q){
  const url = `https://www.amazon.in/s?k=${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    const first = $('div[data-component-type="s-search-result"]').first()
    const priceWhole = first.find('.a-price .a-offscreen').first().text().trim()
    const price = parseINR(priceWhole)
    const link = new URL(first.find('h2 a').attr('href') || '', 'https://www.amazon.in').toString()
    const title = first.find('h2 a span').first().text().trim()
    const img = first.find('img.s-image').attr('src') || null
    return { site: 'Amazon', url, productUrl: link, price, raw: priceWhole, title, image: img }
  }catch{ return { site: 'Amazon', url } }
}

async function fetchFlipkart(q){
  const url = `https://www.flipkart.com/search?q=${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    const card = $('div._2kHMtA, div._1AtVbE').has('a.IRpwTa, a.s1Q9rs, a._1fQZEK, a._1fQZEK').first()
    const priceText = card.find('div._30jeq3, div._30jeq3._16Jk6d').first().text().trim()
    const price = parseINR(priceText)
    const rel = card.find('a.IRpwTa, a.s1Q9rs, a._1fQZEK').attr('href') || ''
    const link = new URL(rel, 'https://www.flipkart.com').toString()
    const title = card.find('a.s1Q9rs, a.IRpwTa, ._4rR01T').first().text().trim()
    const img = card.find('img').attr('src') || card.find('img').attr('data-src') || null
    return { site: 'Flipkart', url, productUrl: link, price, raw: priceText, title, image: img }
  }catch{ return { site: 'Flipkart', url } }
}

async function fetchCroma(q){
  const url = `https://www.croma.com/searchB?q=${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    const first = $('[data-testid="productBox"], .product-card, .product').first()
    const priceText = first.find('[data-testid="new-price"], .new-price, .pdpPrice, .price').first().text().trim()
    const price = parseINR(priceText)
    const rel = first.find('a').attr('href') || ''
    const link = new URL(rel, 'https://www.croma.com').toString()
    const title = first.find('[data-testid="product-title"], h3, a[title]').first().text().trim()
    const img = first.find('img').attr('src') || first.find('img').attr('data-src') || null
    return { site: 'Croma', url, productUrl: link, price, raw: priceText, title, image: img }
  }catch{ return { site: 'Croma', url } }
}

async function fetchReliance(q){
  const url = `https://www.reliancedigital.in/search?q=${encodeURIComponent(q)}`
  try{
    const { data } = await withRetry(() => client.get(url))
    const $ = load(data)
    const first = $('.each-grid, .pl__container, .sp__product').first()
    const priceText = first.find('.pdp__offerPrice, .price, .sp__price').first().text().trim()
    const price = parseINR(priceText)
    const rel = first.find('a').attr('href') || ''
    const link = new URL(rel, 'https://www.reliancedigital.in').toString()
    const title = first.find('.sp__name, .pdp__title, a[title], h3, h2').first().text().trim()
    const img = first.find('img').attr('src') || first.find('img').attr('data-src') || null
    return { site: 'Reliance Digital', url, productUrl: link, price, raw: priceText, title, image: img }
  }catch{ return { site: 'Reliance Digital', url } }
}

export async function compareSearch(req, res){
  try{
    const { query } = req.body || {}
    if(!query) return res.status(400).json({ message: 'query is required' })

    const [a, f, c, r, t, v] = await Promise.allSettled([
      fetchAmazon(query), fetchFlipkart(query), fetchCroma(query), fetchReliance(query), fetchTataCliq(query), fetchVijaySales(query)
    ])
    const sources = [a, f, c, r, t, v].map(x => x.status === 'fulfilled' ? x.value : null).filter(Boolean)

    const priced = sources.filter(s => typeof s.price === 'number' && isFinite(s.price))
    const best = priced.length ? priced.reduce((min, s) => s.price < min.price ? s : min) : null

    const payload = {
      product: query,
      bestPrice: best ? `₹${best.price.toLocaleString('en-IN')}` : null,
      bestSite: best ? best.site : null,
      bestLink: best ? (best.productUrl || best.url) : null,
      sources: sources.map(s => ({ site: s.site, url: s.productUrl || s.url, price: s.price ?? null, title: s.title || null, image: s.image || null, raw: s.raw || null }))
    }

    try{
      if(req.user){
        await SearchRecord.create({
          userId: req.user._id,
          query,
          bestPrice: best?.price ?? null,
          bestSite: best?.site ?? null,
          bestLink: best ? (best.productUrl || best.url) : null,
          sources: payload.sources
        })
      }
    }catch{}

    return res.json(payload)
  }catch(err){
    return res.status(500).json({ message: 'compare search failed' })
  }
}
