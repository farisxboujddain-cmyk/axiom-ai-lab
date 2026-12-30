import Link from "next/link";
import { ArrowLeft, BrainCircuit, GitCompareArrows, Home, SearchX, WandSparkles } from "lucide-react";

const destinations = [
  {
    href: "/",
    label: "Experiments dashboard",
    description: "Browse the available AI experiments.",
    icon: Home,
  },
  {
    href: "/sentiment",
    label: "Text sentiment",
    description: "Classify the sentiment of a text sample.",
    icon: WandSparkles,
  },
  {
    href: "/similarity",
    label: "Semantic similarity",
    description: "Compare two texts by meaning.",
    icon: GitCompareArrows,
  },
];

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#07111f] px-5 py-16 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.18),transparent_55%)]" />
      <section className="relative w-full max-w-2xl">
        <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
          <ArrowLeft size={16} /> AXIOM AI LAB
        </Link>
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs font-medium tracking-[0.16em] text-blue-200">
          <SearchX size={14} /> PAGE NOT FOUND
        </div>
        <div className="flex items-center gap-4">
          <h1 className="text-7xl font-semibold tracking-tight sm:text-8xl">404</h1>
          <div className="h-16 w-px bg-white/15" />
          <div>
            <BrainCircuit className="mb-2 text-blue-400" size={25} />
            <p className="text-lg font-medium text-white">This route doesn’t exist.</p>
            <p className="mt-1 text-sm text-slate-400">The page may have moved, or the address may be incorrect.</p>
          </div>
        </div>
        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {destinations.map(({ href, label, description, icon: Icon }) => (
            <Link key={href} href={href} className="group rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-blue-400/40 hover:bg-blue-500/[0.07]">
              <Icon size={19} className="mb-5 text-blue-400" />
              <p className="text-sm font-medium text-white group-hover:text-blue-200">{label}</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">{description}</p>
            </Link>
          ))}
        </div>
        <p className="mt-8 text-xs text-slate-500">AXIOM AI LAB · Browser-based AI experiments</p>
      </section>
    </main>
  );
}
