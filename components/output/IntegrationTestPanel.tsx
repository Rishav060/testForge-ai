"use client";

import type { IntegrationTest } from "@/types";
import SeverityBadge from "@/components/ui/SeverityBadge";
import CopyButton from "@/components/ui/CopyButton";
import { ArrowLeftRight, Globe, CheckCircle2 } from "lucide-react";

interface Props {
  tests: IntegrationTest[];
}

const methodColors: Record<string, string> = {
  GET: "text-green-400 bg-green-500/10 border-green-500/20",
  POST: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  PUT: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  PATCH: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  DELETE: "text-red-400 bg-red-500/10 border-red-500/20",
};

function IntegrationCard({ test }: { test: IntegrationTest }) {
  const methodClass = test.method
    ? methodColors[test.method] ??
      "text-forge-muted bg-forge-surface border-forge-border"
    : "text-forge-muted bg-forge-surface border-forge-border";

  const steps = test.steps || [];

  const copyText = `## ${test.title}

Endpoint: ${test.method || "N/A"} ${test.endpoint || "N/A"}

Steps:
${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

Expected: ${test.expectedResult || "No expected result provided"}`;

  return (
    <div className="rounded-xl border border-forge-border bg-forge-card p-5 hover:border-blue-500/30 transition-all duration-200">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-start gap-3 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
            <ArrowLeftRight size={14} className="text-blue-400" />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-forge-text">
                {test.title || "Untitled Test"}
              </span>

              <SeverityBadge severity={test.severity || "low"} />
            </div>

            <p className="text-xs text-forge-muted mt-1">
              {test.description || "No description available"}
            </p>
          </div>
        </div>

        <CopyButton text={copyText} className="shrink-0" />
      </div>

      {test.endpoint && (
        <div className="flex items-center gap-2 mb-4 p-2.5 rounded-lg bg-forge-surface border border-forge-border">
          <Globe size={12} className="text-forge-muted shrink-0" />

          <span
            className={`text-[11px] font-mono font-semibold px-1.5 py-0.5 rounded border ${methodClass}`}
          >
            {test.method || "API"}
          </span>

          <span className="text-[12px] font-mono text-forge-text">
            {test.endpoint}
          </span>
        </div>
      )}

      <div className="mb-4">
        <h5 className="text-[10px] font-semibold text-forge-muted uppercase tracking-wider mb-2">
          Test Steps
        </h5>

        <ol className="space-y-2">
          {steps.length > 0 ? (
            steps.map((step, i) => (
              <li
                key={i}
                className="flex items-start gap-3 text-xs text-forge-muted"
              >
                <span className="w-5 h-5 rounded-full bg-forge-surface border border-forge-border text-[10px] font-mono flex items-center justify-center shrink-0 mt-0.5 text-forge-accent">
                  {i + 1}
                </span>

                {step}
              </li>
            ))
          ) : (
            <p className="text-xs text-forge-muted">
              No test steps generated.
            </p>
          )}
        </ol>
      </div>

      <div className="flex items-start gap-2 p-2.5 rounded-lg bg-green-500/5 border border-green-500/20">
        <CheckCircle2
          size={13}
          className="text-green-400 shrink-0 mt-0.5"
        />

        <div>
          <div className="text-[10px] font-semibold text-green-400 uppercase tracking-wider mb-0.5">
            Expected Result
          </div>

          <p className="text-xs text-forge-muted">
            {test.expectedResult || "No expected result generated"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function IntegrationTestPanel({ tests }: Props) {
  const safeTests = tests || [];

  if (safeTests.length === 0) {
    return (
      <div className="text-sm text-forge-muted">
        No integration tests generated.
      </div>
    );
  }

  return (
    <div className="space-y-3 animate-fade-in">
      <p className="text-xs text-forge-muted mb-4">
        {safeTests.length} integration test
        {safeTests.length !== 1 ? "s" : ""} — covering API endpoints and
        system flows
      </p>

      {safeTests.map((test, index) => (
        <IntegrationCard
          key={test.id || index}
          test={test}
        />
      ))}
    </div>
  );
}