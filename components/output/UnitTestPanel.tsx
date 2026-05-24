"use client";
import { useState } from "react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { vscDarkPlus } from "react-syntax-highlighter/dist/esm/styles/prism";
import type { UnitTest } from "@/types";
import SeverityBadge from "@/components/ui/SeverityBadge";
import CopyButton from "@/components/ui/CopyButton";
import { Code2, ChevronDown, ChevronUp, Tag } from "lucide-react";

interface Props {
  tests: UnitTest[];
}

function UnitTestCard({ test, index }: { test: UnitTest; index: number }) {
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <div className="rounded-xl border border-forge-border bg-forge-card overflow-hidden transition-all duration-200 hover:border-forge-accent/30">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-start justify-between p-4 text-left hover:bg-white/[0.02] transition-colors"
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
            <Code2 size={14} className="text-indigo-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-forge-text">{test.title}</span>
              <SeverityBadge severity={test.severity} />
            </div>
            <p className="text-xs text-forge-muted mt-1 leading-relaxed">{test.description}</p>
            <div className="flex items-center gap-1.5 mt-2">
              <Tag size={10} className="text-forge-muted" />
              <span className="text-[10px] text-forge-muted font-mono bg-forge-surface px-2 py-0.5 rounded">{test.category}</span>
              <span className="text-[10px] text-forge-muted font-mono bg-forge-surface px-2 py-0.5 rounded">{test.framework}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-3">
          {expanded && <CopyButton text={test.code} label="Copy code" />}
          {expanded ? <ChevronUp size={14} className="text-forge-muted" /> : <ChevronDown size={14} className="text-forge-muted" />}
        </div>
      </button>

      {expanded && (
        <div className="border-t border-forge-border syntax-container">
          <SyntaxHighlighter
            language="javascript"
            style={vscDarkPlus}
            customStyle={{
              margin: 0,
              padding: "1rem",
              background: "#0d0d14",
              fontSize: "13px",
              lineHeight: "1.7",
              fontFamily: "'JetBrains Mono', monospace",
              borderRadius: 0,
            }}
            showLineNumbers
            lineNumberStyle={{ color: "#2d2d44", fontSize: "11px" }}
          >
            {test.code}
          </SyntaxHighlighter>
        </div>
      )}
    </div>
  );
}

export default function UnitTestPanel({ tests }: Props) {
  return (
    <div className="space-y-3 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs text-forge-muted">
          {tests.length} unit test{tests.length !== 1 ? "s" : ""} generated — click each to expand and view code
        </p>
        <CopyButton
          text={tests.map((t) => t.code).join("\n\n")}
          label="Copy all code"
        />
      </div>
      {tests.map((test, i) => (
        <UnitTestCard key={test.id} test={test} index={i} />
      ))}
    </div>
  );
}
