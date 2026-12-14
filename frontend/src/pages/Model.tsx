import { useEffect, useState } from 'react'
import { BrainCircuit, Database, RefreshCw } from 'lucide-react'
import { api } from '../services/api'

export default function Model(){
 const [status,setStatus]=useState<any>(null)
 useEffect(()=>{Promise.all([api.get('/api/model/status'),api.get('/api/model/metrics')]).then(([a])=>{setStatus(a.data)}).catch(()=>{})},[])
 const train=async()=>{try{await api.post('/api/model/train')}catch(e:any){alert(e.response?.data?.detail||'Training unavailable')}}
 return <div><div className="mb-6 flex items-end justify-between"><div><p className="text-sm text-slate-500">Machine learning</p><h1 className="mt-1 text-2xl font-bold">Model Performance</h1></div><button onClick={train} className="btn-secondary flex items-center gap-2"><RefreshCw size={16}/>Start training</button></div>
 <div className="grid gap-4 md:grid-cols-3"><div className="card p-5"><BrainCircuit className="text-blue-400"/><p className="mt-4 text-sm text-slate-400">ANN status</p><p className="mt-1 text-xl font-bold">{status?.status||'Loading...'}</p></div><div className="card p-5"><Database className="text-cyan-400"/><p className="mt-4 text-sm text-slate-400">Dataset</p><p className="mt-1 text-xl font-bold">{status?.dataset||'Unknown'}</p></div><div className="card p-5"><p className="text-sm text-slate-400">Architecture</p><p className="mt-4 text-xl font-bold">128–64–6 MLP</p></div></div>
 <div className="mt-4 grid gap-4 lg:grid-cols-2"><div className="card p-5"><p className="font-bold">Evaluation metrics</p><div className="mt-5 grid min-h-48 place-items-center text-center text-sm text-slate-500"><div><p className="font-bold text-slate-300">Not evaluated yet</p><p className="mt-2">Accuracy, precision, recall, F1, calibration, and robustness metrics require actual evaluation results.</p></div></div></div><div className="card p-5"><p className="font-bold">Confusion matrix</p><div className="mt-5 grid min-h-48 place-items-center text-center text-sm text-slate-500"><p>Not evaluated yet</p></div></div></div>
 <div className="card mt-4 p-5"><p className="font-bold">Model comparison</p><div className="mt-4 grid gap-3 sm:grid-cols-4">{['ANN / MLP','Binary ANN','Random Forest','XGBoost'].map(m=><div key={m} className="rounded-lg border border-slate-800 p-4"><p className="text-sm">{m}</p><p className="mt-2 text-xs text-slate-500">Not evaluated</p></div>)}</div></div>
 </div>
}
