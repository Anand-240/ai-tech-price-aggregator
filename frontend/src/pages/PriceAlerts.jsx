import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

const alerts = [
  {p:'iPhone 15 Pro 256GB', target:'$1,000', best:'$1,049 (Apple)', trend:'Drop', status:'Active'},
  {p:'Samsung Galaxy S24 Ultra', target:'$1,150', best:'$1,199 (Amazon)', trend:'Rise', status:'Active'},
  {p:'MacBook Air M3', target:'$899', best:'$949 (BestBuy)', trend:'Drop', status:'Paused'},
  {p:'Sony WH-1000XM5', target:'$279', best:'$299 (Walmart)', trend:'Drop', status:'Active'},
  {p:'iPad Air (M2)', target:'$529', best:'$549 (Target)', trend:'Stable', status:'Active'},
]

export default function PriceAlerts(){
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
              <div className="input mt-1">e.g., iPhone 15 Pro 256GB</div>
            </div>
            <div>
              <div className="text-xs">Target Price</div>
              <div className="input mt-1">Enter amount</div>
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
            <button className="btn-ghost">Reset</button>
            <button className="btn-primary">Create Alert</button>
          </div>
        </Purple>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">Your Alerts</div>
          <div className="text-xs text-slate-400">Showing 5</div>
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
          {alerts.map(a => (
            <div key={a.p} className="grid grid-cols-12 items-center px-3 py-3">
              <div className="col-span-3">
                <Badge color="brand" className="text-white">{a.p}</Badge>
              </div>
              <div className="col-span-2"><Badge color="brand" className="text-white">{a.target}</Badge></div>
              <div className="col-span-2"><Badge color="brand" className="text-white">{a.best}</Badge></div>
              <div className="col-span-1"><Badge color={a.trend==='Drop'?'amber':a.trend==='Rise'?'amber':'outline'}>{a.trend}</Badge></div>
              <div className="col-span-1"><Badge color={a.status==='Active'?'green':'outline'}>{a.status}</Badge></div>
              <div className="col-span-3 flex justify-end gap-2 whitespace-nowrap">
                {a.status==='Active' ? <button className="btn-ghost text-xs shrink-0">Pause</button> : <button className="btn-ghost text-xs shrink-0">Resume</button>}
                <button className="btn-ghost text-xs shrink-0">Re-run</button>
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
