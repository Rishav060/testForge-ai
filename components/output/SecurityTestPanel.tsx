"use client";
import type { SecurityTest } from "@/types";
import SeverityBadge from "@/components/ui/SeverityBadge";
import CopyButton from "@/components/ui/CopyButton";
import { Shield, ExternalLink, Terminal, Lock } from "lucide-react";

interface Props {
  tests: SecurityTest[];
}

function SecurityCard({ test }: { test: SecurityTest }) {
  const owaspUrl = test.owasp
    ? `https://owasp.org/Top10/`
    : null;

  const copyText = `## Security Test: ${test.title}\n\nVulnerability: ${test.vulnerability}\nOWASP: ${test.owasp ?? "N/A"}\nSeverity: ${test.severity}\n\nTest Approach:\n${test.testApproach}${test.payload ? `\n\nPayload: ${test.payload}` : ""}\n\nExpected Defense: ${test.expectedDefense}`;

  return (
    <div className="rounded-xl border border-forge-border bg-forge-card p-5 hover:border-red-500/30 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center shrink-0 mt-0.5">
            <Shield size={14} className="text-red-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-forge-text">{test.title}</span>
              <SeverityBadge severity={test.severity} />
            </div>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-red-400 bg-red-500/10 border border-red-500/20 px-2 py-0.5 rounded">
                {test.vulnerability}
              </span>
              {test.owasp && (
                <a
                  href={owaspUrl ?? "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-mono text-forge-muted hover:text-forge-accent flex items-center gap-1 transition-colors"
                >
                  {test.owasp}
                  <ExternalLink size={9} />
                </a>
              )}
            </div>
          </div>
        </div>
        <CopyButton text={copyText} className="shrink-0" />
      </div>

      <div className="space-y-2.5">
        <div className="p-3 rounded-lg bg-forge-surface border border-forge-border">
          <div className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider mb-1.5">Test Approach</div>
          <p className="text-xs text-forge-muted leading-relaxed whitespace-pre-line">{test.testApproach}</p>
        </div>

        {test.payload && (
          <div className="p-3 rounded-lg bg-red-950/30 border border-red-500/20">
            <div className="flex items-center gap-1.5 mb-1.5">
              <Terminal size={11} className="text-red-400" />
              <div className="text-[10px] font-semibold text-red-400 uppercase tracking-wider">Attack Payload</div>
            </div>
            <code className="text-xs text-red-300 font-mono break-all">{test.payload}</code>
          </div>
        )}

        <div className="flex items-start gap-2 p-3 rounded-lg bg-forge-surface border border-green-500/20">
          <Lock size={12} className="text-green-400 mt-0.5 shrink-0" />
          <div>
            <div className="text-[10px] font-semibold text-green-400 uppercase tracking-wider mb-0.5">Expected Defense</div>
            <p className="text-xs text-forge-muted leading-relaxed">{test.expectedDefense}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SecurityTestPanel({ tests }: Props) {
  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center gap-2 mb-4">
        <Shield size={14} className="text-red-400" />
        <p className="text-xs text-forge-muted">
          {tests.length} security test{tests.length !== 1 ? "s" : ""} — OWASP-referenced vulnerability coverage
        </p>
      </div>
      {tests.map((test) => (
        <SecurityCard key={test.id} test={test} />
      ))}
    </div>
  );
}
