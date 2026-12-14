import { useState } from 'react'
import { Upload, Play, AlertCircle, CheckCircle2 } from 'lucide-react'
import { api } from '../services/api'

const fields=['SRC','DST','P1','P2','LEN','CMDCL','CMD',...Array.from({length:23},(_,i)=>`PARAM${i+1}`)]
export default function Detection(){
 const [packet,setPacket]=useState<Record<string,number>>(Object.fromEntries(fields.map(f=>[f,0])))
 const [result,setResult]=useState<any>(null)
 const [busy,setBusy]=useState(false)
 const [file,setFile]=useState<File|null>(null)
 const analyze=async(e:React.FormEvent)=>{e.preventDefault();setBusy(true);try{const {data}=await api.post('/api/detection/analyze',packet);setResult(data)}finally{setBusy(false)}}
 const batch=async()=>{if(!file)return;setBusy(true);const form=new FormData();form.append('file',file);try{const {data}=await api.post('/api/detection/batch',form);setResult(data)}finally{setBusy(false)}}
 return <div><div className="mb-6"><p className="text-sm text-slate-500">Intrusion Detection</p><h1 className="mt-1 text-2xl font-bold">Packet Analysis</h1></div>
 <div className="grid gap-4 xl:grid-cols-[1.55fr_.75fr]">
  <div className="card p-5"><div className="flex items-center justify-between"><div><p className="font-bold">30 ZENA Packet Features</p><p className="mt-1 text-xs text-slate-500">Manual packet validation and model inference</p></div><label className="btn-secondary flex items-center gap-2"><Upload size={16}/>CSV<input type="file" accept=".csv" className="hidden" onChange={e=>setFile(e.target.files?.[0]||null)}/></label></div>
  {file&&<div className="mt-3 flex items-center justify-between rounded-lg border border-slate-700 p-3 text-sm"><span>{file.name}</span><button onClick={batch} className="text-cyan-400">Analyze batch</button></div>}
  <form onSubmit={analyze} className="mt-5"><div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">{fields.map(f=><div key={f}><label className="label">{f}</label><input className="input" type="number" min="0" max="255" value={packet[f]} onChange={e=>setPacket({...packet,[f]:+e.target.value})}/></div>)}</div><button disabled={busy} className="btn-primary mt-5 flex items-center gap-2"><Play size={16}/>{busy?'Analyzing...':'Analyze packet'}</button></form></div>
  <div className="card p-5"><p className="font-bold">Analysis Result</p>{result?<div className="mt-5"><div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-4"><div className="flex items-start gap-3"><AlertCircle className="mt-0.5 text-amber-400" size={18}/><div><p className="font-bold text-amber-300">{result.status==='model_unavailable'? 'Model unavailable':'Batch analyzed'}</p><p className="mt-1 text-sm leading-6 text-slate-400">{result.explanation||result.message||'No validated model is loaded.'}</p></div></div></div>{result.processed!==undefined&&<p className="mt-4 text-sm text-slate-400">Packets processed: <b className="text-slate-100">{result.processed}</b></p>}</div>:<div className="grid min-h-72 place-items-center text-center text-sm text-slate-500"><div><CheckCircle2 className="mx-auto mb-3 text-slate-600"/><p>Submit a packet for validation</p><p className="mt-1 text-xs">Results appear only when a trained model is available.</p></div></div>}</div>
 </div>
 </div>
}
