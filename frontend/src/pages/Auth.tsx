import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shield } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Auth() {
  const [mode, setMode] = useState<'login'|'register'>('login')
  const [name,setName]=useState('')
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [error,setError]=useState('')
  const [busy,setBusy]=useState(false)
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError(''); setBusy(true)
    try {
      if (mode === 'login') await login(email,password); else await register(name,email,password)
      navigate('/dashboard')
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Authentication failed')
    } finally { setBusy(false) }
  }
  return (
    <div className="grid min-h-screen place-items-center bg-[#080B14] px-4">
      <div className="card w-full max-w-md p-7">
        <Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600"><Shield size={20}/></span><b>Z-WAVE GUARDIAN</b></Link>
        <h1 className="mt-8 text-2xl font-bold">{mode === 'login' ? 'Sign in to your workspace' : 'Create security workspace'}</h1>
        <form onSubmit={submit} className="mt-7 space-y-4">
          {mode === 'register' && <div><label className="label">Full name</label><input className="input" value={name} onChange={e=>setName(e.target.value)} required /></div>}
          <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
          <div><label className="label">Password</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength={8} /></div>
          {error && <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300">{error}</p>}
          <button className="btn-primary w-full" disabled={busy}>{busy ? 'Please wait...' : mode === 'login' ? 'Sign in' : 'Create account'}</button>
        </form>
        <button onClick={()=>setMode(mode==='login'?'register':'login')} className="mt-5 w-full text-sm text-blue-400">{mode === 'login' ? 'New here? Create an account' : 'Already registered? Sign in'}</button>
      </div>
    </div>
  )
}
