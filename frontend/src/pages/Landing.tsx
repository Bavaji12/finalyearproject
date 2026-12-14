import { Link } from 'react-router-dom'
import { Activity, ArrowRight, BrainCircuit, Network, Shield, ShieldCheck, Zap } from 'lucide-react'

export default function Landing() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#080B14] text-slate-100">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-lg bg-blue-600"><Shield size={20} /></span><span><b>Z-WAVE</b><small className="ml-2 text-cyan-400">GUARDIAN</small></span></Link>
        <div className="hidden items-center gap-8 text-sm text-slate-400 md:flex"><a href="#features">Features</a><a href="#architecture">Architecture</a><a href="#research">Research</a></div>
        <Link to="/auth" className="btn-primary">Get Started</Link>
      </nav>
      <main>
        <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.05fr_.95fr] lg:py-28">
          <div className="absolute left-1/4 top-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[100px]" />
          <div className="relative">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs font-bold text-cyan-300"><ShieldCheck size={14} />RESEARCH-GRADE SMART HOME SECURITY</div>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">Intelligent Z-Wave <span className="text-blue-500">Smart Home Security</span></h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">An ANN-powered intrusion detection and robustness monitoring platform designed to identify suspicious Z-Wave network traffic, classify cyberattacks, assess security risks, and provide explainable security alerts.</p>
            <div className="mt-9 flex flex-wrap gap-3"><Link to="/dashboard" className="btn-primary flex items-center gap-2">Explore Platform <ArrowRight size={17} /></Link><Link to="/auth" className="btn-secondary">Get Started</Link></div>
          </div>
          <div className="relative hidden min-h-[420px] place-items-center lg:grid">
            <div className="absolute h-[330px] w-[330px] rounded-full border border-blue-500/20" /><div className="absolute h-[250px] w-[250px] rounded-full border border-cyan-400/20" />
            <div className="absolute h-[130px] w-[130px] rounded-full bg-blue-600/15 shadow-[0_0_70px_rgba(59,130,246,.28)]" />
            {[['top-4 left-1/2','Smart Controller'],['top-[38%] right-0','Motion Sensor'],['bottom-8 right-[18%]','Smart Lock'],['bottom-12 left-[12%]','Smart Light'],['top-[32%] left-0','Security Alarm']].map(([pos,label]) => (
              <div key={label} className={`absolute ${pos} flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#111827] px-3 py-2 text-xs text-slate-300 shadow-xl`}><span className="h-2 w-2 rounded-full bg-cyan-400" />{label}</div>
            ))}
            <span className="relative z-10 grid h-20 w-20 place-items-center rounded-2xl border border-blue-400/40 bg-[#101827] text-blue-400 shadow-[0_0_40px_rgba(59,130,246,.25)]"><Network size={38} /></span>
          </div>
        </section>
        <section id="features" className="border-y border-slate-800/70 bg-[#0D1321] py-20">
          <div className="mx-auto max-w-7xl px-5">
            <p className="text-sm font-bold text-blue-400">DETECTION PLATFORM</p><h2 className="mt-3 text-3xl font-bold">Security intelligence for the smart home</h2>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {[{icon:BrainCircuit,title:'Six-Class ANN',text:'Normal, Spoofing, Replay, Injection, Jamming, and Flooding classification.'},{icon:Activity,title:'Explainable Alerts',text:'Field-level explanations and transparent device-aware severity scoring.'},{icon:ShieldCheck,title:'Robustness First',text:'Novelty detection, confidence calibration, and controlled offline adversarial evaluation.'}].map(({icon:Icon,title,text}) => <article key={title} className="card p-6"><Icon className="text-cyan-400" /><h3 className="mt-5 font-bold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{text}</p></article>)}
            </div>
          </div>
        </section>
        <section id="architecture" className="mx-auto max-w-7xl px-5 py-20">
          <div className="grid gap-8 md:grid-cols-2"><div><p className="text-sm font-bold text-cyan-400">HOW IT WORKS</p><h2 className="mt-3 text-3xl font-bold">Packet to actionable intelligence</h2></div><div className="grid grid-cols-2 gap-3">{['Packet validation','Preprocessing','ANN prediction','Severity + explanation'].map((step,i)=><div key={step} className="card flex items-center gap-3 p-4 text-sm"><span className="grid h-7 w-7 place-items-center rounded-full bg-blue-600/15 text-xs text-blue-400">{i+1}</span>{step}</div>)}</div></div>
        </section>
      </main>
      <footer className="border-t border-slate-800/70 px-5 py-8"><div className="mx-auto flex max-w-7xl items-center justify-between text-sm text-slate-500"><span>Z-Wave Guardian</span><span className="flex items-center gap-2"><Zap size={14} className="text-cyan-400" />Synthetic simulation mode</span></div></footer>
    </div>
  )
}
