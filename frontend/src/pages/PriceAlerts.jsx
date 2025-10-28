import { useEffect, useState } from 'react'
import { api } from '../lib/api'
import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

export default function PriceAlerts(){
  const [list, setList] = useState([])
  const [loadingList, setLoadingList] = useState(true)
  const [product, setProduct] = useState('')
  const [target, setTarget] = useState('')
  const [saving, setSaving] = useState(false)
  const [msg, setMsg] = useState('')

  async function loadAlerts(){
    setLoadingList(true)
    try{
      const { data } = await api.get('/user/dashboard-data')
      const alerts = (data.alerts || []).map(a => ({
        id: a._id,
        p: a.productName,
        target: `₹${Number(a.targetPrice).toLocaleString('en-IN')}`,
        best: typeof a.lastBestPrice === 'number' ? `₹${a.lastBestPrice.toLocaleString('en-IN')}` : '—',
        trend: (a.trend||'stable').replace(/^./, c=>c.toUpperCase()),
        status: a.status || 'Active',
        lastLink: a.lastBestLink || null
      }))
      setList(alerts)
    }catch(e){
      setList([])
    }finally{
      setLoadingList(false)
    }
  }

  useEffect(() => { loadAlerts() }, [])

  async function rerun(id){
    await api.post(`/user/alerts/${id}/rerun`)
    await loadAlerts()
  }

  async function toggleStatus(id, current){
    const next = current === 'Active' ? 'Paused' : 'Active'
    await api.patch(`/user/alerts/${id}/status`, { status: next })
    await loadAlerts()
  }

  async function removeAlert(id){
    await api.delete(`/user/alerts/${id}`)
    await loadAlerts()
  }

  async function createAlert(){
    setMsg('')
    if(!product || !target) { setMsg('Enter product and target price'); return }
    setSaving(true)
    try{
      const targetPrice = Number(String(target).replace(/[^0-9.]/g,''))
      await api.post('/user/save-alert', { productName: product, targetPrice })
      setMsg('Alert created')
      setProduct('')
      setTarget('')
    }catch(err){
      setMsg('Login required or server error')
    }finally{
      setSaving(false)
    }
  }
  return (
    <>
      <Card>
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold">Price Alerts</div>
          <Badge color="outline">3 Active</Badge>
          <div className="ml-auto flex gap-2">
            <div className="input w-64">Search alerts</div>
            <Badge color="outline">Newest</Badge>
            <Badge color="outline">Active only</Badge>
          </div>
        </div>
      </Card>

      <Card>
        <Title>Create New Alert</Title>
        <div className="text-xs text-slate-400">Define a product, a target price, and how you want to be notified.</div>
        <Purple className="p-4 mt-3 space-y-4">
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <div className="text-xs">Product</div>
              <input className="input mt-1" placeholder="e.g., iPhone 15 Pro 256GB" value={product} onChange={e=>setProduct(e.target.value)} />
            </div>
            <div>
              <div className="text-xs">Target Price</div>
              <input className="input mt-1" placeholder="Enter amount" value={target} onChange={e=>setTarget(e.target.value)} />
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <div className="text-xs mb-1">Notify Via</div>
              <div className="flex gap-2 flex-wrap">
                {['Email','Push','SMS'].map(x=> <Badge key={x} color="brand" className="text-white">{x}</Badge>)}
              </div>
            </div>
            <div>
              <div className="text-xs mb-1">Frequency</div>
              <div className="flex gap-2 flex-wrap">
                {['Instant','Daily','Weekly'].map(x=> <Badge key={x} color="outline">{x}</Badge>)}
              </div>
            </div>
          </div>
          <div className="flex items-center justify-end gap-2">
            <div className="text-xs text-slate-400 mr-auto">{msg}</div>
            <button className="btn-ghost" onClick={()=>{ setProduct(''); setTarget(''); setMsg('') }}>Reset</button>
            <button className="btn-primary" onClick={createAlert} disabled={saving}>{saving ? 'Creating…' : 'Create Alert'}</button>
          </div>
        </Purple>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">Your Alerts</div>
          <div className="text-xs text-slate-400">{loadingList ? 'Loading…' : `Showing ${list.length}`}</div>
        </div>
        <div className="grid grid-cols-12 text-sm text-slate-300 px-3 py-2">
          <div className="col-span-3">Product</div>
          <div className="col-span-2">Target</div>
          <div className="col-span-2">Current Best</div>
          <div className="col-span-1">Trend</div>
          <div className="col-span-1">Status</div>
          <div className="col-span-3 text-right">Actions</div>
        </div>
        <div className="divide-y divide-slate-800">
          {list.map(a => (
            <div key={a.id} className="grid grid-cols-12 items-center px-3 py-3">
              <div className="col-span-3">
                <Badge color="brand" className="text-white">{a.p}</Badge>
              </div>
              <div className="col-span-2"><Badge color="brand" className="text-white">{a.target}</Badge></div>
              <div className="col-span-2">
                {a.lastLink ? <a href={a.lastLink} target="_blank" rel="noreferrer"><Badge color="brand" className="text-white">{a.best}</Badge></a> : <Badge color="brand" className="text-white">{a.best}</Badge>}
              </div>
              <div className="col-span-1"><Badge color={a.trend==='Drop'?'amber':a.trend==='Rise'?'amber':'outline'}>{a.trend}</Badge></div>
              <div className="col-span-1"><Badge color={a.status==='Active'?'green':'outline'}>{a.status}</Badge></div>
              <div className="col-span-3 flex justify-end gap-2 whitespace-nowrap">
                {a.status==='Active' ? <button className="btn-ghost text-xs shrink-0" onClick={()=>toggleStatus(a.id, a.status)}>Pause</button> : <button className="btn-ghost text-xs shrink-0" onClick={()=>toggleStatus(a.id, a.status)}>Resume</button>}
                <button className="btn-ghost text-xs shrink-0" onClick={()=>rerun(a.id)}>Re-run</button>
                <button className="btn-ghost text-xs shrink-0" onClick={()=>removeAlert(a.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-end gap-2 mt-3">
          <button className="btn-ghost">Prev</button>
          <Badge color="outline">Page 1 of 2</Badge>
          <button className="btn-ghost">Next</button>
        </div>
      </Card>
    </>
  )
}
