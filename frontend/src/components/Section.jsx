export function Card({children, className=''}){
  return <section className={`card p-4 ${className}`}>{children}</section>
}

export function Title({children, right}){
  return (
    <div className="flex items-center justify-between">
      <h3 className="font-semibold">{children}</h3>
      {right}
    </div>
  )
}

export function Purple({children, className=''}){
  return (
    <div className={`rounded-xl border border-slate-700 bg-[#6c48ff] text-white/90 ${className}`}>
      {children}
    </div>
  )
}
