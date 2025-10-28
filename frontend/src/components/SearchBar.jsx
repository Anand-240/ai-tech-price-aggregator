import { Search, SlidersHorizontal, Upload } from 'lucide-react'

export default function SearchBar(){
  return (
    <div className="card p-3 sm:p-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="text-xs sm:text-sm text-slate-300">8,240 retailers • 3.2M+ SKUs • Live</div>
          <div className="flex gap-2">
            <button className="chip">Instock</button>
            <button className="chip">Deals</button>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"/>
            <input className="input pl-9" placeholder="Laptops, GPUs, iPhone 15 Pro Max" />
          </div>
          <div className="flex gap-2">
            <button className="btn-ghost"><SlidersHorizontal className="h-4 w-4"/>Filters</button>
            <button className="btn-primary"><Upload className="h-4 w-4"/>Load PI</button>
          </div>
        </div>
      </div>
    </div>
  )
}
