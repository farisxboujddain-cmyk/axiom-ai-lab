"use client";

import { useState } from "react";
import { BrainCircuit, Cpu, FileText, FlaskConical, Github, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { pipeline } from "@huggingface/transformers";

type Classifier = { (text: string): Promise<Array<{ label: string; score: number }>> };
let classifierPromise: Promise<Classifier> | null = null;

export default function Lab() {
  const [input, setInput] = useState("AXIOM AI LAB brings private, browser-based AI experiments into one workspace.");
  const [result, setResult] = useState<Array<{ label: string; score: number }> | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("Model loads on demand in your browser.");
  async function analyze() {
    if (!input.trim() || busy) return;
    setBusy(true); setResult(null); setStatus("Loading the sentiment model… first run may take a while.");
    try {
      classifierPromise ??= pipeline("sentiment-analysis", "Xenova/distilbert-base-uncased-finetuned-sst-2-english") as unknown as Promise<Classifier>;
      const classifier = await classifierPromise;
      const output = await classifier(input.trim());
      setResult(output); setStatus("Completed locally in this browser session.");
    } catch (error) {
      classifierPromise = null;
      setStatus(error instanceof Error ? error.message : "Model could not be loaded. Check your connection and browser support.");
    } finally { setBusy(false); }
  }
  return <main className="min-h-screen">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
      <a href="/" className="flex items-center gap-3 font-semibold tracking-[.18em]"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600"><BrainCircuit size={22}/></span> AXIOM<span className="text-blue-400">/</span>AI LAB</a>
      <a className="flex items-center gap-2 text-sm text-slate-400 hover:text-white" href="https://github.com/huggingface/transformers.js" target="_blank" rel="noreferrer"><Github size={17}/> Transformers.js <span>↗</span></a>
    </header>
    <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 pt-12 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
      <div>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-medium text-blue-300"><Sparkles size={14}/> EXPERIMENTAL BROWSER AI WORKSPACE</div>
        <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-7xl">Intelligence, <span className="text-blue-400">closer</span> to the user.</h1>
        <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">Explore practical AI models directly in your browser. No account, no API key, and no server-side inference in this first experiment.</p>
        <div className="mt-9 flex flex-wrap gap-3 text-sm text-slate-400"><span className="rounded-lg border border-white/10 px-3 py-2">01 / Browser inference</span><span className="rounded-lg border border-white/10 px-3 py-2">02 / Open models</span><span className="rounded-lg border border-white/10 px-3 py-2">03 / Private by design</span></div>
      </div>
      <div className="rounded-3xl border border-white/10 bg-[#0c1a2c] p-5 shadow-2xl shadow-blue-950/30 sm:p-7">
        <div className="mb-6 flex items-center justify-between"><div className="flex items-center gap-3"><div className="rounded-xl bg-blue-500/15 p-3 text-blue-300"><FlaskConical/></div><div><h2 className="font-semibold">Text Lab</h2><p className="text-xs text-slate-500">Sentiment analysis · English demo</p></div></div><span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">CLIENT-SIDE</span></div>
        <label htmlFor="sample" className="mb-2 block text-xs font-medium uppercase tracking-wider text-slate-400">Input text</label>
        <textarea id="sample" value={input} onChange={e=>setInput(e.target.value)} rows={5} className="w-full resize-y rounded-xl border border-white/10 bg-[#07111f] p-4 text-sm leading-6 outline-none focus:border-blue-500" placeholder="Write a short English sentence…"/>
        <button onClick={analyze} disabled={busy || !input.trim()} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-wait disabled:opacity-60"><Zap size={17}/>{busy ? "Running model…" : "Analyze text"}</button>
        <div aria-live="polite" className="mt-5 rounded-xl border border-white/10 bg-[#07111f] p-4"><div className="mb-2 flex items-center gap-2 text-xs text-slate-500"><Cpu size={14}/>{status}</div>{result && <div className="space-y-3">{result.map(item=><div key={item.label}><div className="mb-1 flex justify-between text-sm"><span className="font-medium">{item.label}</span><span className="text-slate-400">{(item.score*100).toFixed(1)}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-800"><div className="h-full rounded-full bg-blue-500" style={{width:`${item.score*100}%`}}/></div></div>)}</div>}</div>
        <p className="mt-4 text-xs leading-5 text-slate-500">The first run downloads model files from Hugging Face. Performance and WebGPU/WASM support depend on the device and browser.</p>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-4 border-t border-white/10 px-6 py-10 sm:grid-cols-3">
      <Feature icon={<ShieldCheck/>} title="Privacy-minded" text="Inference is performed in the browser; this demo does not send the text to an AXIOMTECH backend."/>
      <Feature icon={<FileText/>} title="SaaS-ready foundation" text="A clean Next.js structure designed for future accounts, workspaces, and model tools."/>
      <Feature icon={<BrainCircuit/>} title="Transformers.js" text="A real Hugging Face pipeline powers the text sentiment experiment."/>
    </section>
    <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 pb-8 text-xs text-slate-600"><span>© 2026 AXIOMTECH · AI LAB EXPERIMENT</span><span>Independent prototype · Not production SaaS yet</span></footer>
  </main>;
}
function Feature({icon,title,text}:{icon:React.ReactNode;title:string;text:string}) {
  return <div className="rounded-2xl border border-white/10 bg-[#0a1728] p-5"><div className="mb-4 text-blue-400">{icon}</div><h3 className="mb-2 font-semibold">{title}</h3><p className="text-sm leading-6 text-slate-400">{text}</p></div>;
}
