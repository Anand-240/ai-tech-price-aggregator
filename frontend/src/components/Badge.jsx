export default function Badge({children, color='slate', className=''}){
  const colors = {
    slate: 'bg-slate-800 text-slate-200 border border-slate-700',
    brand: 'bg-brand-500 text-slate-900',
    green: 'bg-emerald-600 text-white',
    amber: 'bg-amber-500 text-black',
    red: 'bg-rose-600 text-white',
    outline: 'bg-transparent border border-slate-700 text-slate-200'
  }
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs ${colors[color]} ${className}`}>{children}</span>
  )
}
