import Link from "next/link";
import { ArrowUpRight, BrainCircuit, Cpu, GitCompareArrows, LockKeyhole, Sparkles, WandSparkles } from "lucide-react";
import { experiments } from "@/lib/ai/experiments";

const experimentCards = [
  {
    ...experiments[0],
    href: "/sentiment",
    icon: WandSparkles,
    number: "01",
    category: "TEXT CLASSIFICATION",
    accent: "from-blue-500/20 to-cyan-500/5",
  },
  {
    ...experiments[1],
    href: "/similarity",
    icon: GitCompareArrows,
    number: "02",
    category: "TEXT EMBEDDINGS",
    accent: "from-violet-500/20 to-blue-500/5",
  },
];

export default function Dashboard() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.18),transparent_65%)]" />
      <header className="relative mx-auto flex max-w-7xl items-center justify-between border-b border-white/[0.06] px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-blue-300"><BrainCircuit size={21} /></span>
          <span className="text-sm sm:text-base">AXIOM<span className="text-blue-400">/</span>AI LAB</span>
        </Link>
        <a href="https://github.com/farisxboujeddain-cmyk/axiom-ai-lab" target="_blank" rel="noreferrer" className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-blue-400/30 hover:text-white">GitHub <ArrowUpRight className="ml-1 inline" size={13} /></a>
      </header>

      <section className="relative mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pt-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1.5 text-[11px] font-medium tracking-[0.16em] text-blue-200"><Sparkles size={13} /> EXPERIMENTAL AI WORKSPACE</div>
          <h1 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl xl:text-7xl">Explore AI.<span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">On your terms.</span></h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">A growing collection of practical AI experiments. Choose a lab to get started — models run directly in your browser, with no account or API key required.</p>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
          <div><h2 className="text-lg font-semibold text-white">Available experiments</h2><p className="mt-1 text-xs text-slate-500">Select an experiment to open its workspace.</p></div>
          <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3 py-1.5 text-xs text-emerald-300">{experimentCards.length} experiments available</span>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {experimentCards.map((experiment) => {
            const Icon = experiment.icon;
            return (
              <Link key={experiment.id} href={experiment.href} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b192a] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/35 hover:bg-[#0d1d32] sm:p-7">
                <div aria-hidden className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${experiment.accent} opacity-70`} />
                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-200"><Icon size={22} /></span>
                    <span className="font-mono text-xs text-slate-600">EXPERIMENT {experiment.number}</span>
                  </div>
                  <p className="mt-7 text-[10px] font-semibold tracking-[0.18em] text-blue-300/80">{experiment.category}</p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white">{experiment.name}</h3>
                  <p className="mt-3 min-h-12 max-w-md text-sm leading-6 text-slate-400">{experiment.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">{experiment.language}</span>
                    <span className="rounded-md border border-white/10 px-2.5 py-1 text-[11px] text-slate-400">Browser runtime</span>
                    <span className="rounded-md border border-emerald-400/20 bg-emerald-400/[0.06] px-2.5 py-1 text-[11px] text-emerald-300">Available</span>
                  </div>
                  <div className="mt-7 flex items-center justify-between border-t border-white/[0.08] pt-4">
                    <span className="text-sm font-medium text-blue-200">Open experiment</span>
                    <ArrowUpRight className="text-blue-300 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={18} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-3">
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><LockKeyhole size={18} className="text-blue-300" /><div><p className="text-xs font-semibold text-slate-200">Browser-side processing</p><p className="mt-1 text-[11px] text-slate-500">Text stays in the demo session.</p></div></div>
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><Cpu size={18} className="text-blue-300" /><div><p className="text-xs font-semibold text-slate-200">Open models</p><p className="mt-1 text-[11px] text-slate-500">Powered by Transformers.js.</p></div></div>
          <div className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4"><Sparkles size={18} className="text-blue-300" /><div><p className="text-xs font-semibold text-slate-200">Growing collection</p><p className="mt-1 text-[11px] text-slate-500">More experiments can be added.</p></div></div>
        </div>
      </section>
      <footer className="border-t border-white/[0.06] px-5 py-6 text-center text-xs text-slate-500">© 2026 AXIOMTECH · AI LAB · Independent research preview</footer>
    </main>
  );
}
