import SearchBar from '../components/SearchBar'
import Filters from '../components/Filters'
import Chips from '../components/Chips'

export default function Home(){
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
      <Filters />
      <section className="card p-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">Query based refinements</h3>
          <button className="btn-ghost">Advanced</button>
        </div>
        <div className="mt-3">
          <Chips />
        </div>
      </section>
    </main>
  )
}
