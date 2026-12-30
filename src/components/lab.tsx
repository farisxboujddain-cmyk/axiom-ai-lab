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
  Activity,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Cpu,
  Github,
  LockKeyhole,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  WandSparkles,
  Zap,
} from "lucide-react";
import { analyzeSentiment, type Classification } from "@/lib/ai/sentiment";
import { sentimentExperiment } from "@/lib/ai/experiments";

type HistoryEntry = { id: number; text: string; result: Classification[] };

const initialText =
  "AXIOM AI LAB brings private, browser-based AI experiments into one workspace.";

const examples = [
  {
    label: "Positive",
    text: "The new product is excellent. It is fast, intuitive, and makes my daily work much easier.",
  },
  {
    label: "Negative",
    text: "The update is disappointing. The app is slow and several important features are broken.",
  },
  {
    label: "Neutral",
    text: "The report contains the latest project status and a list of completed tasks.",
  },
];

export default function Lab() {
  const [input, setInput] = useState(initialText);
  const [result, setResult] = useState<Classification[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(
    "Ready when you are. The model loads on demand in your browser.",
  );
  const [hasError, setHasError] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  async function analyze() {
    const text = input.trim();
    if (!text || busy) return;

    setBusy(true);
    setResult(null);
    setHasError(false);
    setStatus("Loading the sentiment model… the first run may take a little while.");

    try {
      const output = await analyzeSentiment(text);
      if (!Array.isArray(output) || output.length === 0) {
        throw new Error("The model returned no result. Please try another sentence.");
      }
      setResult(output);
      setHistory((current) => [
        { id: Date.now(), text, result: output },
        ...current,
      ].slice(0, 5));
      setStatus("Analysis completed in this browser session.");
    } catch (error) {
      setHasError(true);
      setStatus(
        error instanceof Error
          ? error.message
          : "The model could not be loaded. Check your connection and browser support.",
      );
    } finally {
      setBusy(false);
    }
  }

  function updateInput(value: string) {
    setInput(value);
    setResult(null);
    setHasError(false);
    setStatus("Input updated. Run the model when you are ready.");
  }

  function reset() {
    updateInput(initialText);
    setStatus("Example restored. Ready for a new analysis.");
  }

  function restoreHistory(entry: HistoryEntry) {
    setInput(entry.text);
    setResult(entry.result);
    setHasError(false);
    setStatus("Showing a previous result from this browser session.");
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.16),transparent_65%)]" />

      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between gap-4 border-b border-white/[0.06] px-5 py-5 sm:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-400/20 bg-blue-500/15 text-blue-300">
            <BrainCircuit size={21} />
          </span>
          <span className="text-sm sm:text-base">
            AXIOM<span className="text-blue-400">/</span>AI LAB
            <span className="ml-2 hidden text-[10px] font-medium tracking-[0.2em] text-slate-500 sm:inline">
              RESEARCH PREVIEW
            </span>
          </span>
        </Link>
        <a
          className="flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 transition hover:border-blue-400/30 hover:text-white sm:text-sm"
          href="https://github.com/huggingface/transformers.js"
          target="_blank"
          rel="noreferrer"
        >
          <Github size={16} />
          <span className="hidden sm:inline">Powered by Transformers.js</span>
          <span className="sm:hidden">Transformers.js</span>
          <ArrowUpRight size={14} />
        </a>
      </header>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-12 sm:px-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-14 lg:pt-20">
        <div className="pt-2">
          <Chip
            icon={<Sparkles size={14} />}
            label="EXPERIMENTAL BROWSER AI WORKSPACE"
            color="primary"
            variant="outlined"
            sx={{ borderColor: "rgba(96,165,250,.35)", color: "#93c5fd" }}
          />
          <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-6xl xl:text-7xl">
            Intelligence,
            <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
              closer to you.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
            A focused space to explore practical AI models directly in your
            browser. Start with {sentimentExperiment.name.toLowerCase()}, powered by an open
            model running on your device.
          </p>

          <Link
            href="/similarity"
            className="mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-500/10 px-4 py-2.5 text-sm font-medium text-blue-200 transition hover:border-blue-300/50 hover:bg-blue-500/15"
          >
            Explore Semantic Similarity <ArrowUpRight size={15} />
          </Link>

          <div className="mt-9 grid max-w-xl gap-3 sm:grid-cols-2">
            <Capability
              icon={<LockKeyhole size={17} />}
              title="Local inference"
              detail="Your text stays in this browser demo."
            />
            <Capability
              icon={<Cpu size={17} />}
              title="Open model"
              detail="Hugging Face Transformers.js."
            />
            <Capability
              icon={<Activity size={17} />}
              title="On-demand runtime"
              detail="Model loads when you run analysis."
            />
            <Capability
              icon={<ShieldCheck size={17} />}
              title="No account required"
              detail="No API key or sign-in for this demo."
            />
          </div>

          <p className="mt-8 flex items-center gap-2 text-xs text-slate-500">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Independent AXIOMTECH experiment · Preview build
          </p>
        </div>

        <Paper
          elevation={0}
          className="overflow-hidden border border-white/10"
          sx={{
            background: "linear-gradient(145deg, rgba(15,31,52,.98), rgba(8,19,34,.98))",
            borderRadius: "20px",
          }}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4 sm:px-7">
            <div className="flex items-center gap-3">
              <span className="rounded-xl bg-blue-500/15 p-3 text-blue-300">
                <WandSparkles size={20} />
              </span>
              <div>
                <h2 className="font-semibold text-white">{sentimentExperiment.shortName}</h2>
                <p className="mt-0.5 text-xs text-slate-500">
                  {sentimentExperiment.name} · {sentimentExperiment.language}
                </p>
              </div>
            </div>
            <Chip
              size="small"
              label="CLIENT-SIDE"
              color="success"
              variant="outlined"
              sx={{ fontSize: "10px", letterSpacing: ".08em" }}
            />
          </div>

          <div className="p-5 sm:p-7">
            <div className="mb-3 flex items-center justify-between gap-3">
              <label htmlFor="lab-input" className="text-sm font-medium text-slate-200">
                Your text
              </label>
              <span className="text-xs tabular-nums text-slate-500">
                {input.length.toLocaleString()} / 5,000
              </span>
            </div>
            <TextField
              id="lab-input"
              fullWidth
              multiline
              minRows={5}
              maxRows={9}
              value={input}
              disabled={busy}
              onChange={(event) => updateInput(event.target.value.slice(0, 5000))}
              placeholder="Write or paste an English text to analyze…"
              variant="outlined"
              inputProps={{ "aria-label": "Text to analyze", maxLength: 5000 }}
              sx={{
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
                "& .MuiInputBase-input::placeholder": {
                  color: "#64748b",
                  opacity: 1,
                },
              }}
            />

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs text-slate-500">Need a starting point?</span>
              <Button
                size="small"
                color="inherit"
                onClick={reset}
                disabled={busy}
                startIcon={<RotateCcw size={14} />}
                sx={{ color: "#94a3b8", fontSize: "11px" }}
              >
                Reset example
              </Button>
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              {examples.map((example) => (
                <Button
                  key={example.label}
                  size="small"
                  variant="outlined"
                  onClick={() => updateInput(example.text)}
                  disabled={busy}
                  sx={{
                    borderColor: "rgba(148,163,184,.18)",
                    color: "#a8b7cc",
                    fontSize: "11px",
                    "&:hover": { borderColor: "rgba(96,165,250,.5)", color: "#dbeafe" },
                  }}
                >
                  {example.label} sample
                </Button>
              ))}
            </div>

            <Button
              fullWidth
              variant="contained"
              onClick={analyze}
              disabled={busy || !input.trim()}
              startIcon={<Zap size={17} />}
              sx={{
                mt: 3,
                minHeight: 48,
                background: "linear-gradient(90deg, #2563eb, #1674e8)",
                boxShadow: "0 8px 24px rgba(37,99,235,.2)",
                "&:hover": { background: "linear-gradient(90deg, #1d4ed8, #0369a1)" },
              }}
            >
              {busy ? "Running model…" : "Analyze text"}
            </Button>

            <div
              className="mt-5 rounded-xl border border-white/[0.08] bg-[#071321]/80 p-4 sm:p-5"
              aria-live="polite"
              aria-busy={busy}
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.13em] text-slate-500">
                <Cpu size={15} />
                Model output
              </div>
              {busy && <LinearProgress sx={{ mb: 2, borderRadius: 4 }} />}
              {!result && !busy && (
                <p className="text-sm leading-6 text-slate-400">{status}</p>
              )}
              {busy && (
                <p className="text-sm leading-6 text-slate-300">{status}</p>
              )}
              {hasError && (
                <Alert severity="warning" variant="outlined" sx={{ mt: 1 }}>
                  Check your internet connection and try again. Model files are
                  downloaded from Hugging Face on the first run.
                </Alert>
              )}
              {result && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-emerald-300">
                    <CheckCircle2 size={16} />
                    Analysis complete
                  </div>
                  {result.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-200">{item.label}</span>
                        <span className="font-mono text-xs text-slate-400">
                          {(item.score * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div
                        className="h-2 overflow-hidden rounded-full bg-slate-800"
                        role="meter"
                        aria-label={item.label + " confidence"}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={Math.round(item.score * 100)}
                      >
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all"
                          style={{ width: `${item.score * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                  <p className="border-t border-white/[0.07] pt-3 text-xs leading-5 text-slate-500">
                    Scores are model confidence estimates, not a guarantee of
                    how a person will interpret the text.
                  </p>
                </div>
              )}
            </div>

            {history.length > 0 && (
              <div className="mt-5 border-t border-white/[0.07] pt-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <h3 className="text-xs font-semibold text-slate-300">Recent analyses</h3>
                    <span className="text-[10px] text-slate-500">This session · Latest 5</span>
                  </div>
                  <Button
                    size="small"
                    color="inherit"
                    onClick={() => setHistory([])}
                    startIcon={<Trash2 size={13} />}
                    sx={{ color: "#94a3b8", fontSize: "11px" }}
                  >
                    Clear history
                  </Button>
                </div>
                <div className="space-y-2">
                  {history.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => restoreHistory(entry)}
                      className="w-full rounded-lg border border-white/[0.07] px-3 py-2 text-left text-xs transition hover:border-blue-400/40 hover:bg-white/[0.03]"
                    >
                      <span className="block truncate text-slate-300">{entry.text}</span>
                      <span className="mt-1 block text-slate-500">
                        {entry.result[0]?.label} · {((entry.result[0]?.score ?? 0) * 100).toFixed(1)}%
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="mt-4 text-[11px] leading-5 text-slate-500">
              First run downloads model files from Hugging Face. Runtime speed
              and WebGPU/WASM support depend on your device and browser.
            </p>
          </div>
        </Paper>
      </section>

      <footer className="relative z-10 border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:px-8">
          <span>© 2026 AXIOMTECH · AI LAB</span>
          <span>Independent research prototype · Not a production SaaS</span>
        </div>
      </footer>
    </main>
  );
}

function Capability({
  icon,
  title,
  detail,
}: {
  icon: React.ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
      <span className="mt-0.5 text-blue-300">{icon}</span>
      <div>
        <h3 className="text-xs font-semibold text-slate-200">{title}</h3>
        <p className="mt-1 text-[11px] leading-5 text-slate-500">{detail}</p>
      </div>
    </div>
  );
}
