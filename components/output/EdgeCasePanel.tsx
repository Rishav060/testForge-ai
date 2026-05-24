"use client";
import type { EdgeCase } from "@/types";
import SeverityBadge from "@/components/ui/SeverityBadge";
import CopyButton from "@/components/ui/CopyButton";
import { Zap, Terminal, ArrowRight } from "lucide-react";

interface Props {
  cases: EdgeCase[];
}

const categoryIcons: Record<string, string> = {
  boundary: "⬛",
  "null input": "⚠️",
  concurrency: "🔄",
  overflow: "📈",
  default: "⚡",
};

function EdgeCaseCard({ ec }: { ec: EdgeCase }) {
  const icon = categoryIcons[ec.category?.toLowerCase()] ?? categoryIcons.default;
  const copyText = `## Edge Case: ${ec.title}\n\nScenario: ${ec.scenario}\nInput: ${ec.input}\nExpected Behavior: ${ec.expectedBehavior}\nRisk Level: ${ec.riskLevel}\nCategory: ${ec.category}`;

  return (
    <div className="rounded-xl border border-forge-border bg-forge-card p-5 hover:border-amber-500/30 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5 text-sm">
            {icon}
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-forge-text">{ec.title}</span>
              <SeverityBadge severity={ec.riskLevel} />
              <span className="text-[10px] text-forge-muted font-mono bg-forge-surface border border-forge-border px-2 py-0.5 rounded">
                {ec.category}
              </span>
            </div>
          </div>
        </div>
        <CopyButton text={copyText} className="shrink-0" />
      </div>

      <div className="space-y-2.5">
        <div className="p-3 rounded-lg bg-forge-surface border border-forge-border">
          <div className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider mb-1">Scenario</div>
          <p className="text-xs text-forge-muted leading-relaxed">{ec.scenario}</p>
        </div>

        <div className="flex items-center gap-2 p-3 rounded-lg bg-forge-surface border border-forge-border">
          <Terminal size={12} className="text-forge-accent shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider mb-0.5">Input / Condition</div>
            <code className="text-xs text-amber-300 font-mono break-all">{ec.input}</code>
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 rounded-lg bg-forge-surface border border-forge-border">
          <ArrowRight size={12} className="text-green-400 mt-0.5 shrink-0" />
          <div>
            <div className="text-[10px] font-semibold text-green-400 uppercase tracking-wider mb-0.5">Expected Behavior</div>
            <p className="text-xs text-forge-muted leading-relaxed">{ec.expectedBehavior}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EdgeCasePanel({ cases }: Props) {
  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Zap size={14} className="text-amber-400" />
        <p className="text-xs text-forge-muted">
          {cases.length} edge case{cases.length !== 1 ? "s" : ""} — boundary conditions, null inputs, and failure modes
        </p>
      </div>
      {cases.map((ec) => (
        <EdgeCaseCard key={ec.id} ec={ec} />
      ))}
    </div>
  );
}
