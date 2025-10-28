import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { api, setAuthToken } from '../lib/api'
import { setUser } from '../lib/auth'

export default function Login(){
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(e){
    e.preventDefault()
    setError('')
    setLoading(true)
    try{
      const { data } = await api.post('/auth/login', { email, password })
      setAuthToken(data.token)
      setUser(data.user)
      navigate('/panel/alerts')
    }catch(err){
      setError('Invalid email or password')
    }finally{
      setLoading(false)
    }
  }
  return (
    <main className="container-page py-10">
      <div className="max-w-md mx-auto card p-6">
        <h2 className="text-xl font-semibold">Login</h2>
        <form className="mt-4 space-y-3" onSubmit={onSubmit}>
          <div>
            <label className="text-xs text-slate-400">Email</label>
            <input type="email" className="input mt-1" placeholder="you@domain.com" value={email} onChange={e=>setEmail(e.target.value)} required />
          </div>
          <div>
            <label className="text-xs text-slate-400">Password</label>
            <input type="password" className="input mt-1" placeholder="••••••••" value={password} onChange={e=>setPassword(e.target.value)} required />
          </div>
          {error && <div className="text-xs text-red-400">{error}</div>}
          <button className="btn-primary w-full" disabled={loading}>{loading ? 'Logging in…' : 'Login'}</button>
        </form>
      </div>
    </main>
  )
}
