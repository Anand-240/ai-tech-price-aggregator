import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'

export default function Dashboard(){
  return (
    <main className="container-page py-6 grid grid-cols-1 lg:grid-cols-4 gap-4">
      <div className="lg:col-span-1"><Sidebar /></div>
      <div className="lg:col-span-3 space-y-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatCard title="Search Sessions" value="12,480" subtitle="Past 7 days"/>
          <StatCard title="Price Alerts" value="238" subtitle="Active"/>
          <StatCard title="Saved Lists" value="18"/>
        </div>
        <div className="grid lg:grid-cols-2 gap-4">
          <div className="card p-4 min-h-[220px]">
            <div className="font-semibold">Saved Deals</div>
            <div className="mt-2 text-sm text-slate-400">Your recent saved deals will appear here.</div>
          </div>
          <div className="card p-4 min-h-[220px]">
            <div className="font-semibold">AI generated search recommendations</div>
            <div className="mt-2 text-sm text-slate-400">Get personalized suggestions based on your activity.</div>
          </div>
        </div>
      </div>
    </main>
  )
}
