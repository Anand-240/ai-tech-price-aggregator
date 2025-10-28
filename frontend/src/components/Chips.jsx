export default function Chips(){
  const items = ['All', 'New', 'Open Box', 'Refurb', 'Used', 'Under $500', 'Under $1000']
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((i)=> (
        <button key={i} className="chip hover:bg-slate-700">{i}</button>
      ))}
    </div>
  )
}
