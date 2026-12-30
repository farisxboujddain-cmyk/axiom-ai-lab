"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Alert,
  Button,
  Chip,
  LinearProgress,
  Paper,
  TextField,
} from "@mui/material";
import {
  BrainCircuit,
  Cpu,
  FileText,
  Github,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { pipeline } from "@huggingface/transformers";

type Classification = { label: string; score: number };
type Classifier = (text: string) => Promise<Classification[]>;
let classifierPromise: Promise<Classifier> | null = null;

export default function Lab() {
  const [input, setInput] = useState("AXIOM AI LAB brings private, browser-based AI experiments into one workspace.");
  const [result, setResult] = useState<Classification[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("The model loads on demand in your browser.");

  async function analyze() {
    if (!input.trim() || busy) return;
    setBusy(true);
    setResult(null);
    setStatus("Loading the sentiment model… first run may take a little while.");
    try {
      classifierPromise ??= pipeline(
        "sentiment-analysis",
        "Xenova/distilbert-base-uncased-finetuned-sst-2-english",
      ) as unknown as Promise<Classifier>;
      const classifier = await classifierPromise;
      const output = await classifier(input.trim());
      setResult(output);
      setStatus("Analysis completed locally in this browser session.");
    } catch (error) {
      classifierPromise = null;
      setStatus(error instanceof Error ? error.message : "The model could not be loaded. Check your connection and browser support.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-600"><BrainCircuit size={22} /></span>
          <span>AXIOM<span className="text-blue-400">/</span>AI LAB</span>
        </Link>
        <a className="flex items-center gap-2 text-sm text-slate-400 transition hover:text-white" href="https://github.com/huggingface/transformers.js" target="_blank" rel="noreferrer">
          <Github size={17} /> Transformers.js <span aria-hidden>↗</span>
        </a>
      </header>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-10 lg:grid-cols-[1.1fr_.9fr] lg:items-center">
        <div>
          <Chip icon={<Sparkles size={14} />} label="EXPERIMENTAL BROWSER AI WORKSPACE" color="primary" variant="outlined" />
          <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Intelligence, <span className="text-blue-400">closer</span> to the user.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Explore practical AI models directly in your browser. No account, no API key, and no AXIOMTECH inference server in this first experiment.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            <Chip label="01 / Browser inference" variant="outlined" />
            <Chip label="02 / Open models" variant="outlined" />
            <Chip label="03 / Private by design" variant="outlined" />
          </div>
        </div>

        <Paper elevation={0} className="border border-white/10 p-5 sm:p-7">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/10 p-3 text-blue-300"><Zap size={20} /></span>
              <div>
                <h2 className="font-semibold">Text Lab</h2>
                <p className="text-xs text-slate-400">Sentiment analysis · English demo</p>
              </div>
            </div>
            <Chip size="small" label="CLIENT-SIDE" color="success" variant="outlined" />
          </div>

          <TextField
            fullWidth
            multiline
            minRows={5}
            maxRows={10}
            label="Input text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Write a short English sentence…"
            variant="outlined"
            sx={{
              "& .MuiOutlinedInput-root": { alignItems: "flex-start", backgroundColor: "#07111f" },
              "& .MuiInputLabel-root": { color: "#91a2ba" },
            }}
          />
          <Button
            fullWidth
            variant="contained"
            onClick={analyze}
            disabled={busy || !input.trim()}
            startIcon={<Zap size={17} />}
            sx={{ mt: 2 }}
          >
            {busy ? "Running model…" : "Analyze text"}
          </Button>

          <div className="mt-5 rounded-xl border border-white/10 bg-[#07111f] p-4" aria-live="polite">
            <div className="mb-2 flex items-center gap-2 text-sm text-slate-400"><Cpu size={15} /> Model status</div>
            {busy && <LinearProgress sx={{ mb: 2, borderRadius: 4 }} />}
            <p className="text-sm text-slate-300">{status}</p>
            {result && (
              <div className="mt-4 space-y-3">
                {result.map((item) => (
                  <div key={item.label}>
                    <div className="mb-1 flex justify-between text-sm">
                      <span className="font-medium">{item.label}</span>
                      <span className="text-slate-400">{(item.score * 100).toFixed(1)}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-blue-500" style={{ width: `${item.score * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          <Alert severity="info" variant="outlined" sx={{ mt: 3, backgroundColor: "rgba(25,118,210,.05)" }}>
            The first run downloads model files from Hugging Face. Performance and WebGPU/WASM support depend on your device and browser.
          </Alert>
        </Paper>
      </section>

      <section className="mx-auto grid max-w-7xl gap-4 border-t border-white/10 px-6 py-10 sm:grid-cols-3">
        <Feature icon={<ShieldCheck size={19} />} title="Privacy-minded" text="Inference runs in your browser; this demo does not send your text to an AXIOMTECH backend." />
        <Feature icon={<FileText size={19} />} title="SaaS-ready foundation" text="A clean Next.js structure designed for future accounts, workspaces, and model tools." />
        <Feature icon={<BrainCircuit size={19} />} title="Transformers.js" text="A real Hugging Face pipeline powers the text sentiment experiment." />
      </section>

      <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 px-6 pb-8 text-xs text-slate-500">
        <span>© 2026 AXIOMTECH · AI LAB EXPERIMENT</span>
        <span>Independent prototype · Not a production SaaS yet</span>
      </footer>
    </main>
  );
}

function Feature({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <Paper variant="outlined" elevation={0} className="p-5">
      <div className="mb-4 text-blue-400">{icon}</div>
      <h3 className="mb-2 font-semibold">{title}</h3>
      <p className="text-sm leading-6 text-slate-400">{text}</p>
    </Paper>
  );
}