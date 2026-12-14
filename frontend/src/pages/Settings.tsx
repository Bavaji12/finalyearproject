import { useEffect, useState } from 'react'
import { api } from '../services/api'

export default function Settings(){
 const [settings,setSettings]=useState<any>(null)
 const [saved,setSaved]=useState(false)
 useEffect(()=>{api.get('/api/settings').then(r=>setSettings(r.data)).catch(()=>{})},[])
 const save=async()=>{await api.put('/api/settings',settings);setSaved(true);setTimeout(()=>setSaved(false),2000)}
 if(!settings)return <div className="text-sm text-slate-500">Loading settings...</div>
 return <div><div className="mb-6"><p className="text-sm text-slate-500">Configuration</p><h1 className="mt-1 text-2xl font-bold">Settings</h1></div><div className="grid gap-4 lg:grid-cols-2"><div className="card p-5"><p className="font-bold">Alert aggregation</p><div className="mt-5 space-y-4"><div><label className="label">Aggregation window (minutes)</label><input className="input" type="number" value={settings.alert_window_minutes} onChange={e=>setSettings({...settings,alert_window_minutes:+e.target.value})}/></div><div><label className="label">Cooldown (minutes)</label><input className="input" type="number" value={settings.alert_cooldown_minutes} onChange={e=>setSettings({...settings,alert_cooldown_minutes:+e.target.value})}/></div></div></div><div className="card p-5"><p className="font-bold">Retention and notifications</p><div className="mt-5 space-y-4"><div><label className="label">Packet retention (days)</label><input className="input" type="number" value={settings.packet_retention_days} onChange={e=>setSettings({...settings,packet_retention_days:+e.target.value})}/></div><label className="flex items-center gap-3 text-sm text-slate-300"><input type="checkbox" checked={settings.notification_preferences.in_app} onChange={e=>setSettings({...settings,notification_preferences:{...settings.notification_preferences,in_app:e.target.checked}})}/>In-app notifications</label></div></div></div><div className="mt-4 flex items-center gap-3"><button onClick={save} className="btn-primary">Save settings</button>{saved&&<span className="text-sm text-emerald-400">Settings saved</span>}</div></div>
}
