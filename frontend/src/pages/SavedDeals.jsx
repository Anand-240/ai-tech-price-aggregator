import Badge from '../components/Badge'
import { Card, Title, Purple } from '../components/Section'

const deals = [
  {p:'iPhone 15 Pro 256GB', tag:'Apple', saved:'₹1,099', best:'₹1,049 (Apple)', delta:'Better', diff:'₹50'},
  {p:'MacBook Air M3', tag:'BestBuy', saved:'₹999', best:'₹949 (BestBuy)', delta:'Drop', diff:'₹50'},
  {p:'Sony WH-1000XM5', tag:'Walmart', saved:'₹299', best:'₹299 (Walmart)', delta:'Stable', diff:'₹0'},
  {p:'iPad Air (M2)', tag:'Target', saved:'₹569', best:'₹549 (Target)', delta:'Better', diff:'₹20'},
  {p:'Samsung Galaxy S24 Ultra', tag:'Amazon', saved:'₹1,199', best:'₹1,199 (Amazon)', delta:'Stable', diff:'₹0'},
  {p:'NVIDIA RTX 4070', tag:'Newegg', saved:'₹549', best:'₹519 (Newegg)', delta:'Drop', diff:'₹30'},
]

export default function SavedDeals(){
  return (
    <>
      <Card>
        <div className="flex items-center gap-2">
          <div className="text-lg font-semibold">Saved Deals</div>
          <Badge color="outline">12 Saved</Badge>
          <div className="ml-auto flex gap-2">
            <div className="input w-64">Search saved deals</div>
            <Badge color="outline">Best price</Badge>
            <Badge color="outline">Only in stock</Badge>
          </div>
        </div>
      </Card>

      <Card className="space-y-4">
        <Title>Quick Filters</Title>
        <div className="grid md:grid-cols-2 gap-4">
          <Purple className="p-4">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="input">Under $500</div>
              {['Amazon','BestBuy','Walmart'].map(s=> <Badge key={s} color="brand" className="text-white">{s}</Badge>)}
            </div>
          </Purple>
          <Purple className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Link to Alerts</div>
                <div className="text-xs text-white/70">Turn any saved deal into a price alert when the offer changes.</div>
              </div>
              <Badge color="amber" className="text-black">AI recommends</Badge>
            </div>
            <button className="btn-ghost mt-3">Create alert from selection</button>
          </Purple>
        </div>
      </Card>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between mb-3">
          <div className="font-semibold">Your Saved Deals</div>
          <div className="text-xs text-slate-400">Showing 6</div>
        </div>
        <div className="grid grid-cols-12 text-sm text-slate-300 px-3 py-2">
          <div className="col-span-3">Product</div>
          <div className="col-span-2">Saved Price</div>
          <div className="col-span-3">Current Best</div>
          <div className="col-span-2">Savings</div>
          <div className="col-span-2 text-right">Actions</div>
        </div>
        <div className="divide-y divide-slate-800">
          {deals.map(d => (
            <div key={d.p} className="grid grid-cols-12 items-center px-3 py-3">
              <div className="col-span-3 flex items-center gap-2 min-w-0">
                <Badge color="brand" className="text-white max-w-[200px] sm:max-w-[300px] truncate">{d.p}</Badge>
                <Badge color="outline">{d.tag}</Badge>
              </div>
              <div className="col-span-2"><Badge color="brand" className="text-white">{d.saved}</Badge></div>
              <div className="col-span-3 min-w-0"><Badge color="brand" className="text-white max-w-[260px] sm:max-w-[380px] truncate">{d.best}</Badge></div>
              <div className="col-span-2 flex items-center gap-2">
                <Badge color={d.delta==='Drop' ? 'amber' : d.delta==='Better' ? 'green' : 'outline'}>
                  {d.delta}
                </Badge>
                <Badge color="outline">{d.diff}</Badge>
              </div>
              <div className="col-span-2 flex justify-end gap-1 whitespace-nowrap">
                <button className="btn-ghost text-xs shrink-0 px-3">Open</button>
                <button className="btn-ghost text-xs shrink-0 px-3">Create alert</button>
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
