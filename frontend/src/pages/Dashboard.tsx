import { useEffect, useState } from 'react'
import { AlertTriangle, Cpu, Radio, ShieldCheck, Siren, Activity, CheckCircle2 } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { api } from '../services/api'

export default function Dashboard() {
  const [data,setData]=useState<any>(null)
  const [attacks,setAttacks]=useState<any[]>([])
  const [severity,setSeverity]=useState<any[]>([])
  useEffect(()=>{Promise.all([api.get('/api/dashboard/overview'),api.get('/api/dashboard/attacks'),api.get('/api/dashboard/severity')]).then(([a,b,c])=>{setData(a.data);setAttacks(b.data.distribution);setSeverity(c.data.distribution)}).catch(()=>{})},[])
  const cards=[
    ['Monitored devices',data?.total_devices ?? 0,Radio,'blue'],
    ['Packets analyzed',data?.packets_analyzed ?? 0,Activity,'cyan'],
    ['Suspicious traffic',data?.suspicious_traffic ?? 0,AlertTriangle,'amber'],
    ['Detected attacks',data?.detected_attacks ?? 0,Siren,'red'],
  ]
  const colors=['#22C55E','#EF4444','#F59E0B','#06B6D4','#8B5CF6','#3B82F6']
  return (
    <div>
      <div className="mb-6"><p className="text-sm text-slate-500">Security operations center</p><h1 className="mt-1 text-2xl font-bold">Network Overview</h1></div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{cards.map(([title,value,Icon,color]:any)=><div key={title} className="card p-5"><div className="flex items-start justify-between"><div><p className="text-sm text-slate-400">{title}</p><p className="mt-3 text-3xl font-bold">{value}</p></div><span className={`grid h-10 w-10 place-items-center rounded-lg bg-${color}-500/10 text-${color}-400`}><Icon size={20}/></span></div></div>)}</div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr_1fr]">
        <div className="card p-5"><div className="mb-4 flex items-center justify-between"><div><p className="font-bold">Network traffic</p><p className="mt-1 text-xs text-slate-500">Recorded packet volume</p></div><span className="badge bg-slate-800 text-slate-400">No traffic</span></div><div className="grid h-[220px] place-items-center text-sm text-slate-500">No packet activity recorded yet</div></div>
        <div className="card p-5"><p className="font-bold">Attack distribution</p><div className="mt-3 h-[220px]">{attacks.some(x=>x.value>0)?<ResponsiveContainer><PieChart><Pie data={attacks} dataKey="value" innerRadius={55} outerRadius={82}>{attacks.map((_,i)=><Cell key={i} fill={colors[i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer>:<div className="grid h-full place-items-center text-sm text-slate-500">No detections</div>}</div></div>
        <div className="card p-5"><p className="font-bold">Security severity</p><div className="mt-5 space-y-5">{severity.map((x,i)=><div key={x.name}><div className="mb-2 flex justify-between text-sm"><span>{x.name}</span><b>{x.value}</b></div><div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full" style={{width:`${x.value?100:0}%`,background: i===0?'#22C55E':i===1?'#F59E0B':'#EF4444'}}/></div></div>)}</div></div>
      </div>
      <div className="mt-4 grid gap-4 xl:grid-cols-[1.4fr_1fr]">
        <div className="card p-5"><div className="flex items-center justify-between"><p className="font-bold">Recent intrusion activity</p><span className="text-xs text-slate-500">Latest 10 events</span></div><div className="mt-5 grid min-h-32 place-items-center text-sm text-slate-500"><div className="text-center"><ShieldCheck className="mx-auto mb-2 text-slate-600" /><p>No alerts yet</p><p className="mt-1 text-xs">Analyzed packets and generated alerts will appear here.</p></div></div></div>
        <div className="card p-5"><p className="font-bold">System health</p><div className="mt-5 space-y-3"><div className="flex items-center justify-between text-sm"><span className="text-slate-400">Backend API</span><span className="badge bg-emerald-500/10 text-emerald-400"><CheckCircle2 size={12} className="mr-1"/>Connected</span></div><div className="flex items-center justify-between text-sm"><span className="text-slate-400">ANN model</span><span className="badge bg-amber-500/10 text-amber-400"><Cpu size={12} className="mr-1"/>Not trained</span></div><div className="flex items-center justify-between text-sm"><span className="text-slate-400">Database</span><span className="badge bg-emerald-500/10 text-emerald-400">Active</span></div></div></div>
      </div>
    </div>
  )
}
