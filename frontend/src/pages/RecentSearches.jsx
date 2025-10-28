import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import Badge from '../components/Badge'
import { Card, Title } from '../components/Section'

export default function RecentSearches(){
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)

  async function load(){
    setLoading(true)
    try{
      const { data } = await api.get('/user/recent-searches')
      const mapped = data.map(r => ({
        id: r._id,
        q: r.query,
        price: typeof r.bestPrice === 'number' ? `₹${r.bestPrice.toLocaleString('en-IN')}` : '—',
        source: r.bestSite || '—',
        link: r.bestLink || null,
        trend: '—'
      }))
      setRows(mapped)
    }catch{
      setRows([])
    }finally{
      setLoading(false)
    }
  }

  useEffect(()=>{ load() }, [])

  async function rerun(q){
    try{
      await api.post('/search/compare', { query: q })
      await load()
    }catch{}
  }
  return (
    <>
      <Card className="overflow-hidden">
        <Title right={<div className="flex gap-2"><Badge color="outline">{loading?'Loading…':'Newest'}</Badge><Badge color="outline">Last 30 days</Badge></div>}>Recent Searches</Title>
        <div className="mt-4">
          <div className="grid grid-cols-12 items-center text-sm text-slate-300 px-3 py-2">
            <div className="col-span-4">Query</div>
            <div className="col-span-2">Best Price</div>
            <div className="col-span-3">Top Source</div>
            <div className="col-span-3 text-right">Actions</div>
          </div>
          <div className="divide-y divide-slate-800">
            {rows.map((r)=> (
              <div key={r.q} className="grid grid-cols-12 items-center px-3 py-3">
                <div className="col-span-4">
                  <Badge color="brand" className="mr-2">{r.q.split(' ')[0]}</Badge>
                  <Badge color="brand">{r.q}</Badge>
                </div>
                <div className="col-span-2"><Badge color="green">{r.price}</Badge></div>
                <div className="col-span-3">
                  {r.link ? <a href={r.link} target="_blank" rel="noreferrer" className="underline"><Badge color="brand">{r.source}</Badge></a> : <Badge color="brand">{r.source}</Badge>}
                </div>
                <div className="col-span-3 flex justify-end gap-2 whitespace-nowrap">
                  <Badge color="amber">{r.trend}</Badge>
                  <button className="btn-ghost text-xs shrink-0" onClick={()=>rerun(r.q)}>Re-run</button>
                  <button className="btn-ghost text-xs shrink-0">Alert</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card>
        <div className="font-semibold mb-2">Quick Re-run Result</div>
        <div className="text-xs text-slate-400">Static preview of the latest re-run summary</div>
        <div className="mt-3 flex flex-wrap gap-2">
          {['Apple','Amazon','BestBuy','Target'].map(s=> (
            <Badge key={s} color="brand" className="text-white">{s}</Badge>
          ))}
          <div className="ml-auto flex items-center gap-2">
            <Badge color="green">Best $1049</Badge>
            <Badge color="amber">Drop</Badge>
          </div>
        </div>
      </Card>

      <div className="flex items-center justify-end gap-2">
        <button className="btn-ghost">Prev</button>
        <Badge color="outline">Page 1 of 3</Badge>
        <button className="btn-ghost">Next</button>
      </div>
    </>
  )
}
