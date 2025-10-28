export default function Login(){
  return (
    <main className="container-page py-10">
      <div className="max-w-md mx-auto card p-6">
        <h2 className="text-xl font-semibold">Login</h2>
        <form className="mt-4 space-y-3">
          <div>
            <label className="text-xs text-slate-400">Email</label>
            <input type="email" className="input mt-1" placeholder="you@domain.com"/>
          </div>
          <div>
            <label className="text-xs text-slate-400">Password</label>
            <input type="password" className="input mt-1" placeholder="••••••••"/>
          </div>
          <button className="btn-primary w-full">Login</button>
        </form>
      </div>
    </main>
  )
}
