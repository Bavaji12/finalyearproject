import { useEffect, useState } from 'react'
import { Download, Search } from 'lucide-react'
import { api } from '../services/api'

export default function Alerts(){
 const [alerts,setAlerts]=useState<any[]>([]);const [search,setSearch]=useState('')
 const load=()=>api.get('/api/alerts').then(r=>setAlerts(r.data)).catch(()=>{})
 useEffect(()=>{void load()},[])
 const update=async(id:number,status:string)=>{await api.patch(`/api/alerts/${id}/status`,{status});load()}
 const filtered=alerts.filter(a=>JSON.stringify(a).toLowerCase().includes(search.toLowerCase()))
 return <div><div className="mb-6 flex items-end justify-between"><div><p className="text-sm text-slate-500">Incident response</p><h1 className="mt-1 text-2xl font-bold">Alerts</h1></div><button onClick={()=>api.get('/api/alerts/export').then(r=>{const blob=new Blob([JSON.stringify(r.data,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='zwave-alerts.json';a.click()})} className="btn-secondary flex items-center gap-2"><Download size={16}/>Export JSON</button></div>
 <div className="card"><div className="border-b border-slate-800/70 p-4"><div className="relative max-w-md"><Search className="absolute left-3 top-3 text-slate-500" size={17}/><input className="input pl-10" placeholder="Search alerts" value={search} onChange={e=>setSearch(e.target.value)}/></div></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead className="border-b border-slate-800/70 text-xs uppercase text-slate-500"><tr><th className="px-5 py-3">Alert</th><th>Nodes</th><th>Severity</th><th>Status</th><th></th></tr></thead><tbody>{filtered.map(a=><tr key={a.id} className="border-b border-slate-800/50"><td className="px-5 py-4"><b>{a.attack_type}</b><p className="text-xs text-slate-500">{new Date(a.created_at).toLocaleString()}</p></td><td>{a.src} → {a.dst}</td><td><span className="badge bg-red-500/10 text-red-400">{a.severity} · {a.severity_score}</span></td><td>{a.status}</td><td className="py-3 pr-4"><select className="input max-w-40" value={a.status} onChange={e=>update(a.id,e.target.value)}><option>New</option><option>Acknowledged</option><option>Confirmed Attack</option><option>False Alarm</option><option>Resolved</option></select></td></tr>)}</tbody></table>{!filtered.length&&<div className="grid min-h-48 place-items-center text-sm text-slate-500">No alerts found.</div>}</div></div></div>
}
