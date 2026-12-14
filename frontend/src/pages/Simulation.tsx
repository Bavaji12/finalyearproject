import { useEffect, useState } from 'react'
import { Play, Square, TestTube2 } from 'lucide-react'
import { api } from '../services/api'

const attacks=[
 ['Spoofing','Forges or impersonates a packet source.','text-blue-400'],['Replay','Repeats a previously captured traffic pattern.','text-cyan-400'],['Injection','Inserts unexpected Z-Wave command data.','text-violet-400'],['Jamming','Generates disruptive packet timing patterns.','text-amber-400'],['Flooding','Creates a high-volume synthetic traffic burst.','text-red-400']
] as const
export default function Simulation(){
 const [attack,setAttack]=useState('Spoofing');const [running,setRunning]=useState(false);const [history,setHistory]=useState<any[]>([])
 const load=()=>api.get('/api/simulation/history').then(r=>setHistory(r.data)).catch(()=>{})
 useEffect(()=>{void load()},[])
 const start=async()=>{await api.post('/api/simulation/start',{attack_type:attack});setRunning(true);load()}
 const stop=async()=>{await api.post('/api/simulation/stop',{});setRunning(false);load()}
 return <div><div className="mb-6"><p className="text-sm text-slate-500">Controlled local lab</p><h1 className="mt-1 text-2xl font-bold">Attack Simulation</h1></div><div className="mb-4 rounded-lg border border-cyan-400/20 bg-cyan-400/5 px-4 py-3 text-sm text-cyan-200">Synthetic simulation only. No Z-Wave radio packets are transmitted and no real devices are targeted.</div>
 <div className="grid gap-4 lg:grid-cols-[1fr_340px]"><div className="grid gap-3 sm:grid-cols-2">{attacks.map(([name,desc,color])=><button key={name} onClick={()=>setAttack(name)} className={`card p-5 text-left transition ${attack===name?'border-cyan-400/50':'hover:border-slate-600'}`}><TestTube2 className={color}/><h3 className="mt-4 font-bold">{name}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{desc}</p></button>)}</div><div className="card h-fit p-5"><p className="font-bold">Simulation control</p><div className="mt-5 rounded-lg border border-slate-800 bg-[#0B111D] p-4"><p className="text-xs uppercase text-slate-500">Selected scenario</p><p className="mt-2 font-bold text-cyan-300">{attack}</p><p className="mt-3 text-sm text-slate-400">Status: <b className={running?'text-emerald-400':'text-slate-300'}>{running?'Running synthetic sample':'Stopped'}</b></p></div><div className="mt-4 grid grid-cols-2 gap-3"><button onClick={start} disabled={running} className="btn-primary flex items-center justify-center gap-2"><Play size={16}/>Start</button><button onClick={stop} disabled={!running} className="btn-secondary flex items-center justify-center gap-2"><Square size={15}/>Stop</button></div></div></div>
 <div className="card mt-4 p-5"><p className="font-bold">Simulation history</p>{history.length?<div className="mt-4 space-y-2">{history.map(s=><div key={s.id} className="flex items-center justify-between rounded-lg border border-slate-800 px-4 py-3 text-sm"><span><b>{s.attack_type}</b><small className="ml-2 text-slate-500">Synthetic</small></span><span className="badge bg-slate-800 text-slate-400">{s.status}</span></div>)}</div>:<p className="mt-5 text-sm text-slate-500">No simulation runs recorded.</p>}</div>
 </div>
}
