import Badge from '../components/Badge'
import { Card, Title } from '../components/Section'

const rows = [
  {q:'iPhone 15 Pro 256GB', price:'₹1,049', source:'Apple Store', trend:'Drop'},
  {q:'Samsung Galaxy S24 Ultra', price:'₹1,199', source:'Amazon', trend:'Rise'},
  {q:'MacBook Air M3', price:'₹949', source:'BestBuy', trend:'Drop'},
  {q:'Sony WH-1000XM5', price:'₹299', source:'Walmart', trend:'Drop'},
]

export default function RecentSearches(){
  return (
    <>
      <Card className="overflow-hidden">
        <Title right={<div className="flex gap-2"><Badge color="outline">Newest</Badge><Badge color="outline">Last 30 days</Badge></div>}>Recent Searches</Title>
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
                <div className="col-span-3"><Badge color="brand">{r.source}</Badge></div>
                <div className="col-span-3 flex justify-end gap-2 whitespace-nowrap">
                  <Badge color="amber">{r.trend}</Badge>
                  <button className="btn-ghost text-xs shrink-0">Re-run</button>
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
