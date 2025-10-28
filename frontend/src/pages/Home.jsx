import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import SearchBar from '../components/SearchBar'
// Pruned: Filters and Chips demo components

export default function Home(){
  const [brands, setBrands] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/brands')
        setBrands(data)
      } catch {
        setBrands([])
      } finally {
        setLoading(false)
      }
    })()
  }, [])
  return (
    <main className="container-page py-6 space-y-6">
      <section className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 text-xs bg-slate-800 border border-slate-700 rounded-full px-3 py-1">
          <span className="h-2 w-2 rounded-full bg-green-500"></span>
          <span>Smart crawlers • Live • 24/7</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold">Find the best price for any tech product</h1>
        <p className="text-slate-400 text-sm">Search across top stores, filter details, and compare deals with transparency and trust.</p>
      </section>
      <SearchBar />
      {/* Query-based refinements removed for now */}
      <section className="card p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">Popular retailers & brands</h3>
          <div className="text-xs text-slate-400">{loading ? 'Loading…' : `${brands.length} sources`}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {brands.map(b => (
            <a key={b._id || b.name} href={b.url} target="_blank" rel="noreferrer" className="chip hover:border-slate-600">
              {b.name}
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
