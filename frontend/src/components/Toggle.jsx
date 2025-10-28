export default function Toggle({checked=false, onChange=()=>{}, className=''}){
  return (
    <span
      role="switch"
      aria-checked={checked}
      tabIndex={0}
      onClick={()=>onChange(!checked)}
      onKeyDown={(e)=>{ if(e.key==='Enter' || e.key===' ') { e.preventDefault(); onChange(!checked) } }}
      className={`relative inline-flex h-6 w-11 cursor-pointer rounded-full bg-slate-700 transition ${checked ? 'bg-brand-500/90' : ''} ${className}`}
    >
      <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-black/70 transition ${checked ? 'translate-x-5 bg-white' : ''}`}/>
    </span>
  )
}
