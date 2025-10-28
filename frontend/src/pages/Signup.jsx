import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, setAuthToken } from '../lib/api'
import { setUser } from '../lib/auth'

export default function Signup(){
  const navigate = useNavigate()
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      const name = `${first} ${last}`.trim()
      await api.post('/auth/register', { name, email, password })
      const { data } = await api.post('/auth/login', { email, password })
      setAuthToken(data.token)
      setUser(data.user)
      navigate('/panel/alerts')
    }catch(err){
      setError('Signup failed. Try a different email or check your inputs.')
    }finally{
      setLoading(false)
    }
  }
  return (
    <main className="container-page py-10">
      <div className="max-w-md mx-auto card p-6">
        <h2 className="text-xl font-semibold">Create your account</h2>
        <form className="mt-4 space-y-3" onSubmit={onSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-400">First Name</label>
              <input className="input mt-1" value={first} onChange={e=>setFirst(e.target.value)} required />
            </div>
            <div>
              <label className="text-xs text-slate-400">Last Name</label>
              <input className="input mt-1" value={last} onChange={e=>setLast(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="text-xs text-slate-400">Email</label>
            <input type="email" className="input mt-1" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs text-slate-400">Password</label>
            <input type="password" className="input mt-1" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          <label className="inline-flex items-center gap-2 text-xs text-slate-400">
            <input type="checkbox" className="rounded border-slate-700 bg-slate-900" />
            I agree to the Terms & Privacy.
          </label>
          {error && <div className="text-xs text-red-400">{error}</div>}
          <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating…' : 'Sign up'}</button>
        </form>
      </div>
    </main>
  )
}
