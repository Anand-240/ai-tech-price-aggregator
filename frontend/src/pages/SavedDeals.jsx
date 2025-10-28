import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import Badge from '../components/Badge'
import { Card } from '../components/Section'

export default function SavedDeals(){
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [product, setProduct] = useState('')
  const [savedPrice, setSavedPrice] = useState('')
  const [msg, setMsg] = useState('')

  async function load(){
    setLoading(true)
    try{
      const { data } = await api.get('/user/deals')
      setItems(data || [])
    }catch{ setItems([]) }
    finally{ setLoading(false) }
  }

  useEffect(()=>{ load() }, [])

  async function addDeal(){
    setMsg('')
    if(!product || !savedPrice){ setMsg('Enter product and price'); return }
    const priceNum = Number(String(savedPrice).replace(/[^0-9.]/g,''))
    await api.post('/user/deals', { productName: product, savedPrice: priceNum })
    setProduct('')
    setSavedPrice('')
    await load()
  }

  async function removeDeal(id){
    await api.delete(`/user/deals/${id}`)
    await load()
  }

  return (
    <main className="container-page py-6 space-y-6">
      <Card>
        <div className="flex items-center gap-2 w-full">
          <div className="text-lg font-semibold">Wishlist</div>
          <div className="text-xs text-slate-400">{loading ? 'Loading…' : `${items.length} saved`}</div>
          <div className="ml-auto flex gap-2 items-center">
            <input className="input w-56" placeholder="Product name" value={product} onChange={e=>setProduct(e.target.value)} />
            <input className="input w-40" placeholder="Saved price (₹)" value={savedPrice} onChange={e=>setSavedPrice(e.target.value)} />
            <button className="btn-ghost" onClick={addDeal}>Add</button>
          </div>
        </div>
        {msg && <div className="text-xs text-amber-400 mt-2">{msg}</div>}
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">Your Wishlist</div>
          <div className="text-xs text-slate-400">{loading ? '—' : `${items.length} items`}</div>
        </div>
        <div className="grid grid-cols-12 text-sm text-slate-300 px-3 py-2">
          <div className="col-span-5">Product</div>
          <div className="col-span-3">Saved Price</div>
          <div className="col-span-2">Current Best</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        <div className="divide-y divide-slate-800">
          {items.map(d => (
            <div key={d._id} className="grid grid-cols-12 items-center px-3 py-3">
              <div className="col-span-5 min-w-0">
                <Badge color="brand" className="text-white max-w-[420px] truncate">{d.productName}</Badge>
              </div>
              <div className="col-span-3"><Badge color="brand" className="text-white">{typeof d.savedPrice==='number' ? `₹${d.savedPrice.toLocaleString('en-IN')}` : '—'}</Badge></div>
              <div className="col-span-2">
                {typeof d.bestPrice==='number' ? <a href={d.bestLink||'#'} target="_blank" rel="noreferrer"><Badge color="brand" className="text-white">₹{d.bestPrice.toLocaleString('en-IN')}</Badge></a> : <Badge color="outline">—</Badge>}
              </div>
              <div className="col-span-2 flex justify-end gap-2">
                <button className="btn-ghost text-xs" onClick={()=>removeDeal(d._id)}>Delete</button>
              </div>
            </div>
          ))}
          {!items.length && !loading && (
            <div className="px-3 py-6 text-sm text-slate-400">No items yet. Add products to your wishlist above.</div>
          )}
        </div>
      </Card>
    </main>
  )
}
