export default function StatCard({title, value, subtitle}){
  return (
    <div className="card p-4">
      <div className="text-xs text-slate-400">{title}</div>
      <div className="mt-1 text-2xl font-semibold">{value}</div>
      {subtitle && <div className="mt-2 text-xs text-slate-400">{subtitle}</div>}
    </div>
  )
}
