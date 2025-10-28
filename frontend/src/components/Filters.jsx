import { ChevronDown } from 'lucide-react'

function Select({label}){
  return (
    <div className="flex-1">
      <label className="text-xs text-slate-400">{label}</label>
      <div className="relative mt-1">
        <select className="input appearance-none pr-8">
          <option>Any</option>
        </select>
        <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none"/>
      </div>
    </div>
  )
}

export default function Filters(){
  return (
    <div className="card p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">AI Filters Bundle</h3>
        <button className="btn-primary">Apply</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Select label="Brand"/>
        <Select label="Model"/>
        <Select label="Condition"/>
        <Select label="Location"/>
      </div>
    </div>
  )
}
