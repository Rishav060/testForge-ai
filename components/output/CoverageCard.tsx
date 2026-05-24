import type { CoverageAnalysis } from "@/types";
import { ShieldCheck, AlertTriangle, Lightbulb, TrendingUp } from "lucide-react";

interface Props {
  analysis: CoverageAnalysis;
}

function ScoreRing({ score }: { score: number }) {
  const r = 36;
  const circumference = 2 * Math.PI * r;
  const dash = (score / 100) * circumference;
  const color = score >= 80 ? "#10b981" : score >= 60 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width="96" height="96" className="-rotate-90">
        <circle cx="48" cy="48" r={r} stroke="#1e1e2e" strokeWidth="6" fill="none" />
        <circle
          cx="48" cy="48" r={r}
          stroke={color} strokeWidth="6" fill="none"
          strokeDasharray={`${dash} ${circumference}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
      </svg>
      <div className="absolute text-center">
        <div className="text-2xl font-bold font-mono" style={{ color }}>{score}</div>
        <div className="text-[9px] text-forge-muted font-medium tracking-wider">SCORE</div>
      </div>
    </div>
  );
}

export default function CoverageCard({ analysis }: Props) {
  const metrics = [
    { label: "Unit Tests", value: analysis.unitCount, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20" },
    { label: "Integration", value: analysis.integrationCount, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { label: "Edge Cases", value: analysis.edgeCount, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20" },
    { label: "Security", value: analysis.securityCount, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
  ];

  return (
    <div className="rounded-xl border border-forge-border bg-forge-card p-6 animate-slide-up">
      <div className="flex items-center gap-2 mb-5">
        <TrendingUp size={16} className="text-forge-accent" />
        <h3 className="text-sm font-semibold text-forge-text">Coverage Analysis</h3>
        <span className="ml-auto text-xs text-forge-muted font-mono">{analysis.totalTests} total tests</span>
      </div>

      <div className="flex items-center gap-6 mb-6">
        <ScoreRing score={analysis.coverageScore} />
        <div className="grid grid-cols-2 gap-3 flex-1">
          {metrics.map((m) => (
            <div key={m.label} className={`rounded-lg border px-3 py-2 ${m.bg}`}>
              <div className={`text-xl font-bold font-mono ${m.color}`}>{m.value}</div>
              <div className="text-[10px] text-forge-muted mt-0.5">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {analysis.riskAreas?.length || 0> 0 && (
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2">
            <AlertTriangle size={13} className="text-amber-400" />
            <span className="text-xs font-semibold text-forge-muted uppercase tracking-wider">Risk Areas</span>
          </div>
          <ul className="space-y-1">
            {analysis.riskAreas?.map((r, i) => (
              <li key={i} className="text-xs text-forge-muted flex items-start gap-2">
                <span className="text-amber-400 mt-0.5 shrink-0">•</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.suggestions?.length || 0> 0 && (
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <Lightbulb size={13} className="text-forge-accent" />
            <span className="text-xs font-semibold text-forge-muted uppercase tracking-wider">Suggestions</span>
          </div>
          <ul className="space-y-1">
            {analysis.suggestions?.map((s, i) => (
              <li key={i} className="text-xs text-forge-muted flex items-start gap-2">
                <span className="text-forge-accent mt-0.5 shrink-0">→</span>
                {s}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
