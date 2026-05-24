export const dynamic = "force-dynamic";
"use client";
import { useState } from "react";
import type { GeneratedTestSuite } from "@/types";
import { LoadingState } from "@/components/ui/Loading";
import OutputDashboard from "@/components/output/OutputDashboard";
import {
  Wand2, ChevronDown, Zap, Shield, Code2, ArrowLeftRight,
  Github, Star, Terminal, CheckCircle
} from "lucide-react";

const SAMPLE_REQUIREMENTS = [
  {
    label: "User Registration",
    text: "Users should be able to register with email and password. Email must be unique and valid format. Password must be at least 8 characters with one uppercase letter, one number, and one special character. After registration, a verification email is sent. Users cannot login until email is verified.",
  },
  {
    label: "Payment Processing",
    text: "Users can add items to cart and checkout using credit card, PayPal, or UPI. Payment should be processed securely. On success, order is created and confirmation email sent. On failure, user is notified and cart preserved. No double charges on retry.",
  },
  {
    label: "File Upload API",
    text: "Users can upload files up to 50MB (images: jpg, png, webp; documents: pdf, docx). Files are scanned for malware. Metadata is stored. Files accessible via signed URL valid for 24 hours. Unauthorized access returns 403.",
  },
  {
    label: "Search Feature",
    text: "Users can search products by name, category, price range, and rating. Results paginated (20 per page). Search should handle typos, partial matches, and special characters. Results sorted by relevance by default. Response time under 500ms.",
  },
];

const FRAMEWORKS = ["Jest", "Vitest", "Mocha", "PyTest", "JUnit", "RSpec"];
const PROJECT_TYPES = ["Web Application", "REST API", "Mobile App", "Microservice", "CLI Tool"];

const FEATURES = [
  { icon: <Code2 size={18} className="text-indigo-400" />, label: "Unit Tests", desc: "Real runnable code with describe/it blocks" },
  { icon: <ArrowLeftRight size={18} className="text-blue-400" />, label: "Integration Tests", desc: "API endpoints, flows, and system interactions" },
  { icon: <Zap size={18} className="text-amber-400" />, label: "Edge Cases", desc: "Boundaries, nulls, overflows, concurrency" },
  { icon: <Shield size={18} className="text-red-400" />, label: "Security Tests", desc: "OWASP-referenced vulnerability coverage" },
];

export default function HomePage() {
  const [requirement, setRequirement] = useState("");
  const [framework, setFramework] = useState("Jest");
  const [projectType, setProjectType] = useState("Web Application");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suite, setSuite] = useState<GeneratedTestSuite | null>(null);
  const [showSamples, setShowSamples] = useState(false);

  const charCount = requirement.length;
  const isValid = charCount >= 20;

  const handleGenerate = async () => {
    if (!isValid) return;
    setLoading(true);
    setError(null);
    setSuite(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requirement, framework, projectType }),
      });

      let json;

try {
  json = await res.json();
} catch (error) {
  console.error(error);
  throw new Error("Invalid server response");
}

if (!json.success) {
  throw new Error(json.error ?? "Generation failed.");
}

setSuite(json.data);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }

    // Scroll to results
    setTimeout(() => {
      document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleSample = (text: string) => {
    setRequirement(text);
    setShowSamples(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) handleGenerate();
  };

  return (
    <div className="min-h-screen bg-forge-bg">
      {/* Nav */}
      <nav className="border-b border-forge-border bg-forge-bg/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-forge-accent flex items-center justify-center">
              <Terminal size={14} className="text-white" />
            </div>
            <span className="font-semibold text-forge-text text-sm">TestForge AI</span>
            <span className="hidden sm:inline text-[10px] font-mono text-forge-accent bg-forge-accent/10 border border-forge-accent/20 px-2 py-0.5 rounded-full">BETA</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-forge-muted hover:text-forge-text transition-colors"
            >
              <Github size={14} />
              <span className="hidden sm:inline">GitHub</span>
            </a>
            <div className="flex items-center gap-1 text-xs text-forge-muted">
              <Star size={12} className="text-amber-400" />
              <span>Hackathon Build</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-100 pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-forge-accent/5 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 pb-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 text-xs text-forge-accent bg-forge-accent/10 border border-forge-accent/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-forge-accent animate-pulse" />
              Powered by Gemini 1.5 Flash · Enterprise QA Intelligence
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-forge-text leading-tight mb-4">
              From requirements to<br />
              <span className="text-forge-accent">test suite</span> in seconds
            </h1>
            <p className="text-forge-muted text-lg leading-relaxed">
              AI agent that analyzes your product requirements and generates unit tests,
              integration tests, edge cases, and security tests — with real, runnable code.
            </p>
          </div>

          {/* Feature chips */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-12 max-w-3xl mx-auto">
            {FEATURES.map((f) => (
              <div key={f.label} className="flex flex-col items-center gap-2 p-3 rounded-xl border border-forge-border bg-forge-card text-center">
                {f.icon}
                <div className="text-xs font-semibold text-forge-text">{f.label}</div>
                <div className="text-[10px] text-forge-muted leading-tight">{f.desc}</div>
              </div>
            ))}
          </div>

          {/* Input form */}
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-forge-border bg-forge-card p-6 shadow-2xl">
              {/* Framework & Project type selectors */}
              <div className="flex gap-3 mb-4 flex-wrap">
                <div className="flex flex-col gap-1 flex-1 min-w-[140px]">
                  <label className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider">Framework</label>
                  <select
                    value={framework}
                    onChange={(e) => setFramework(e.target.value)}
                    className="bg-forge-surface border border-forge-border rounded-lg px-3 py-2 text-sm text-forge-text focus:outline-none focus:border-forge-accent/50 transition-colors"
                  >
                    {FRAMEWORKS.map((f) => <option key={f}>{f}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1 flex-1 min-w-[160px]">
                  <label className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider">Project Type</label>
                  <select
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="bg-forge-surface border border-forge-border rounded-lg px-3 py-2 text-sm text-forge-text focus:outline-none focus:border-forge-accent/50 transition-colors"
                  >
                    {PROJECT_TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="flex flex-col gap-1 justify-end">
                  <div className="h-[10px]" />
                  <div className="relative">
                    <button
                      onClick={() => setShowSamples(!showSamples)}
                      className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-forge-border text-xs text-forge-muted hover:text-forge-text hover:border-forge-accent/40 transition-all"
                    >
                      Samples
                      <ChevronDown size={12} className={`transition-transform ${showSamples ? "rotate-180" : ""}`} />
                    </button>
                    {showSamples && (
                      <div className="absolute right-0 top-full mt-1 w-56 rounded-xl border border-forge-border bg-forge-card shadow-2xl z-20 overflow-hidden">
                        {SAMPLE_REQUIREMENTS.map((s) => (
                          <button
                            key={s.label}
                            onClick={() => handleSample(s.text)}
                            className="w-full text-left px-4 py-3 text-xs text-forge-muted hover:bg-forge-accent/5 hover:text-forge-text border-b border-forge-border last:border-0 transition-colors"
                          >
                            <div className="font-semibold text-forge-text mb-0.5">{s.label}</div>
                            <div className="line-clamp-2 opacity-70">{s.text}</div>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Textarea */}
              <div className="relative mb-4">
                <textarea
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Paste your product requirement, user story, or feature description here...&#10;&#10;Example: Users should be able to register with email and password. Password must be at least 8 characters..."
                  rows={6}
                  className="w-full bg-forge-surface border border-forge-border rounded-xl p-4 text-sm text-forge-text placeholder:text-forge-muted/50 focus:outline-none focus:border-forge-accent/50 resize-none transition-colors font-mono leading-relaxed"
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-2">
                  <span className={`text-[10px] font-mono ${charCount < 20 ? "text-forge-muted" : "text-green-400"}`}>
                    {charCount} chars
                  </span>
                  {isValid && <CheckCircle size={11} className="text-green-400" />}
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-sm text-red-400 flex items-start gap-2">
                  <span className="mt-0.5">⚠</span>
                  {error}
                </div>
              )}

              {/* Generate button */}
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <p className="text-[11px] text-forge-muted">
                  {isValid ? (
                    <span className="text-forge-accent">✓ Ready to generate · Ctrl+Enter</span>
                  ) : (
                    `${Math.max(0, 20 - charCount)} more characters needed`
                  )}
                </p>
                <button
                  onClick={handleGenerate}
                  disabled={!isValid || loading}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold
                    transition-all duration-200
                    ${isValid && !loading
                      ? "bg-forge-accent hover:bg-forge-accent-glow text-white glow-accent hover:scale-[1.02] active:scale-[0.98]"
                      : "bg-forge-surface border border-forge-border text-forge-muted cursor-not-allowed"
                    }`}
                >
                  <Wand2 size={16} />
                  {loading ? "Generating..." : "Generate Test Suite"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="max-w-6xl mx-auto px-4 sm:px-6 pb-24">
        {loading && <LoadingState />}
        {!loading && suite && <OutputDashboard suite={suite} />}
      </section>

      {/* Footer */}
      <footer className="border-t border-forge-border py-6 text-center">
        <p className="text-xs text-forge-muted">
          Built with ❤️ for the hackathon · TestForge AI · Powered by Gemini 1.5 Flash
        </p>
      </footer>
    </div>
  );
}
