export default function Signup(){
  return (
    <main className="container-page py-10">
      <div className="max-w-md mx-auto card p-6">
        <h2 className="text-xl font-semibold">Create your account</h2>
        <form className="mt-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">First Name</label>
              <input className="input mt-1" />
            </div>
            <div>
              <label className="text-xs text-slate-400">Last Name</label>
              <input className="input mt-1" />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400">Email</label>
            <input type="email" className="input mt-1" />
          </div>
          <div>
            <label className="text-xs text-slate-400">Password</label>
            <input type="password" className="input mt-1" />
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-slate-400">
            <input type="checkbox" className="rounded border-slate-700 bg-slate-900" />
            I agree to the Terms & Privacy.
          </label>
          <button className="btn-primary w-full">Sign up</button>
        </form>
      </div>
    </main>
  )
}
