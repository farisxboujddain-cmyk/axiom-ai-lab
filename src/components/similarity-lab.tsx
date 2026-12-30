"use client";

import { useState } from "react";
import Link from "next/link";
import { Alert, Button, Chip, LinearProgress, Paper, TextField } from "@mui/material";
import { ArrowLeft, ArrowUpRight, BrainCircuit, GitCompareArrows, Zap } from "lucide-react";
import { compareTexts } from "@/lib/ai/similarity";

const examples = [
  {
    label: "Similar meaning",
    first: "A child is playing outside in the garden.",
    second: "A kid is having fun outdoors in a yard.",
  },
  {
    label: "Different meaning",
    first: "The train arrived at the station early.",
    second: "A recipe for chocolate cake needs flour and sugar.",
  },
];

export default function SimilarityLab() {
  const [first, setFirst] = useState(examples[0].first);
  const [second, setSecond] = useState(examples[0].second);
  const [score, setScore] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function compare() {
    if (!first.trim() || !second.trim() || busy) return;
    setBusy(true);
    setScore(null);
    setError("");
    try {
      setScore(await compareTexts(first, second));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The model could not be loaded. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const interpretation =
    score === null ? "" :
    score >= 0.7 ? "Strong semantic similarity" :
    score >= 0.4 ? "Some semantic similarity" :
    "Low semantic similarity";

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[480px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_65%)]" />
      <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-blue-300"><BrainCircuit size={21} /></span>
          <span className="text-sm sm:text-base">AXIOM<span className="text-blue-400">/</span>AI LAB</span>
        </Link>
        <Chip size="small" label="BROWSER AI" color="success" variant="outlined" />
      </header>

      <section className="relative z-10 mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white">
          <ArrowLeft size={15} /> Back to experiments
        </Link>
        <div className="mb-8">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/10 px-3 py-1.5 text-xs text-blue-200">
            <GitCompareArrows size={14} /> EXPERIMENT 02
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">Semantic similarity</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
            Compare two English passages by meaning, not just matching words. The model creates text embeddings in your browser.
          </p>
        </div>

        <Paper elevation={0} className="overflow-hidden border border-white/10" sx={{ background: "linear-gradient(145deg, rgba(15,31,52,.98), rgba(8,19,34,.98))", borderRadius: "20px" }}>
          <div className="border-b border-white/[0.07] px-5 py-4 sm:px-7">
            <h2 className="font-semibold text-white">Compare two texts</h2>
            <p className="mt-1 text-xs text-slate-500">Model: all-MiniLM-L6-v2 · English</p>
          </div>
          <div className="space-y-5 p-5 sm:p-7">
            <div>
              <label htmlFor="similarity-first" className="mb-2 block text-sm font-medium text-slate-200">Text A</label>
              <TextField id="similarity-first" fullWidth multiline minRows={3} maxRows={6} value={first} disabled={busy} onChange={(event) => setFirst(event.target.value.slice(0, 3000))} inputProps={{ maxLength: 3000 }} placeholder="Enter the first text…" sx={fieldStyles} />
            </div>
            <div>
              <label htmlFor="similarity-second" className="mb-2 block text-sm font-medium text-slate-200">Text B</label>
              <TextField id="similarity-second" fullWidth multiline minRows={3} maxRows={6} value={second} disabled={busy} onChange={(event) => setSecond(event.target.value.slice(0, 3000))} inputProps={{ maxLength: 3000 }} placeholder="Enter the second text…" sx={fieldStyles} />
            </div>

            <div className="flex flex-wrap gap-2">
              {examples.map((example) => (
                <Button key={example.label} size="small" variant="outlined" disabled={busy} onClick={() => { setFirst(example.first); setSecond(example.second); setScore(null); setError(""); }} sx={{ borderColor: "rgba(148,163,184,.2)", color: "#a8b7cc", fontSize: "11px" }}>
                  {example.label}
                </Button>
              ))}
            </div>

            <Button fullWidth variant="contained" onClick={compare} disabled={busy || !first.trim() || !second.trim()} startIcon={<Zap size={17} />} sx={{ minHeight: 48, background: "linear-gradient(90deg, #2563eb, #1674e8)" }}>
              {busy ? "Comparing…" : "Compare meaning"}
            </Button>

            {busy && <div><LinearProgress sx={{ borderRadius: 4 }} /><p className="mt-2 text-xs text-slate-400">Loading the model or generating embeddings. The first run may take a little while.</p></div>}
            {error && <Alert severity="warning" variant="outlined">{error}</Alert>}
            {score !== null && (
              <div className="rounded-xl border border-blue-400/20 bg-blue-500/[0.06] p-5" aria-live="polite">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-slate-400">Cosine similarity</p>
                <p className="mt-2 text-4xl font-semibold tabular-nums text-white">{score.toFixed(3)}</p>
                <p className="mt-2 text-sm text-blue-200">{interpretation}</p>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" style={{ width: `${((score + 1) / 2) * 100}%` }} />
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-500">This is a model similarity score, not a probability or a factual judgement. Threshold descriptions are approximate and can vary by text and language.</p>
              </div>
            )}
          </div>
        </Paper>

        <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-slate-500">
          <ArrowUpRight size={14} className="mt-1 shrink-0" />
          Model files are downloaded from Hugging Face on first use. Text processing runs in this browser demo; runtime speed depends on your device.
        </p>
      </section>
      <footer className="border-t border-white/[0.06] px-5 py-6 text-center text-xs text-slate-500">© 2026 AXIOMTECH · AI LAB</footer>
    </main>
  );
}

const fieldStyles = {
  "& .MuiOutlinedInput-root": {
    alignItems: "flex-start",
    backgroundColor: "rgba(3,11,22,.55)",
    color: "#e2e8f0",
    fontSize: "14px",
    lineHeight: 1.7,
    "& fieldset": { borderColor: "rgba(148,163,184,.18)" },
    "&:hover fieldset": { borderColor: "rgba(96,165,250,.4)" },
    "&.Mui-focused fieldset": { borderColor: "#3b82f6" },
  },
  "& .MuiInputBase-input::placeholder": { color: "#64748b", opacity: 1 },
};
