export default function Toggle({checked=false, className=''}){
  return (
    <span className={`relative inline-flex h-6 w-11 cursor-pointer rounded-full bg-slate-700 transition ${checked ? 'bg-brand-500/90' : ''} ${className}`}>
      <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-black/70 transition ${checked ? 'translate-x-5 bg-white' : ''}`}/>
    </span>
  )
}
