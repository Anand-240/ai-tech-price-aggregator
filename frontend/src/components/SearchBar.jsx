import { useState } from 'react'
import { Search, ExternalLink } from 'lucide-react'
import { api } from '../lib/api'

export default function SearchBar(){
  const [q, setQ] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  async function runSearch(){
    if(!q.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try{
      const { data } = await api.post('/search/compare', { query: q.trim() })
      setResult(data)
    }catch(e){
      setError('Search failed. Try again in a moment.')
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className="card p-3 sm:p-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="text-xs sm:text-sm text-slate-300">Multi‑store comparison • India</div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
            <input
              className="input pl-9"
              placeholder="Laptops, GPUs, iPhone 15 Pro Max"
              value={q}
              onChange={e=>setQ(e.target.value)}
              onKeyDown={e=>{ if(e.key==='Enter') runSearch() }}
            />
          </div>
          <button className="btn-primary" onClick={runSearch} disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
        {(error || result) && (
          <div className="mt-1 text-xs">
            {error && <div className="text-red-400">{error}</div>}
            {result && (
              <div className="bg-black/30 border border-slate-800 rounded-lg p-3 space-y-3">
                <div className="font-medium text-slate-100 text-sm">{result.product || q}</div>
                {result.sources?.length > 0 && (
                  <div className="space-y-2">
                    {result.sources.map((s,i)=> (
                      <div key={i} className="flex items-center justify-between bg-slate-900/40 rounded-md px-3 py-2 border border-slate-800 hover:border-slate-700">
                        <div className="flex items-center gap-3 min-w-0">
                          {s.image ? (
                            <img src={s.image} alt={s.title || s.site} className="h-10 w-10 object-cover rounded border border-slate-800"/>
                          ) : (
                            <div className="h-10 w-10 rounded bg-slate-800 border border-slate-800" />
                          )}
                          <div className="min-w-0">
                            <div className="text-slate-200 truncate">{s.title || s.site}</div>
                            <div className="text-slate-400 text-[11px] truncate">{s.site}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-slate-100 font-medium">{typeof s.price==='number' ? `₹${s.price.toLocaleString('en-IN')}` : '—'}</div>
                          <a href={s.productUrl || s.url} target="_blank" rel="noreferrer" className="btn-ghost px-2 py-1 text-[11px] inline-flex items-center gap-1">
                            <ExternalLink className="h-3 w-3"/> Open
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="text-slate-300 text-[12px] border-t border-slate-800 pt-2">
                  {result.bestPrice && result.bestSite ? (
                    <>
                      Unbiased summary: Best current price is <span className="text-slate-100 font-semibold">{typeof result.bestPrice==='number' ? `₹${result.bestPrice.toLocaleString('en-IN')}` : result.bestPrice}</span> at <span className="text-slate-100 font-semibold">{result.bestSite}</span>. Compare others above.
                    </>
                  ) : (
                    <>Summary: Compare the listed options. Prices are shown as returned by each store.</>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
