"use client";
import { useState } from "react";
import { Download, FileText, FileJson, Code, Loader2 } from "lucide-react";
import type { GeneratedTestSuite } from "@/types";

interface Props {
  suite: GeneratedTestSuite;
}

type Format = "markdown" | "json" | "jest";

interface ExportOption {
  format: Format;
  label: string;
  ext: string;
  icon: React.ReactNode;
  description: string;
}

const options: ExportOption[] = [
  { format: "markdown", label: "Markdown", ext: ".md", icon: <FileText size={14} />, description: "For Notion, Confluence, GitHub" },
  { format: "jest", label: "Jest File", ext: ".test.js", icon: <Code size={14} />, description: "Ready-to-run test file" },
  { format: "json", label: "JSON", ext: ".json", icon: <FileJson size={14} />, description: "Full structured data" },
];

export default function ExportToolbar({ suite }: Props) {
  const [loading, setLoading] = useState<Format | null>(null);

  const handleExport = async (format: Format) => {
    setLoading(format);
    try {
      const res = await fetch("/api/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ suite, format }),
      });

      if (!res.ok) throw new Error("Export failed");

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const disposition = res.headers.get("Content-Disposition") ?? "";
      const match = disposition.match(/filename="(.+?)"/);
      const filename = match?.[1] ?? `testforge-export.${format}`;

      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Export error:", err);
      alert("Export failed. Please try again.");
    } finally {
      setLoading(null);
    }
  };

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <div className="flex items-center gap-1.5 text-xs text-forge-muted mr-1">
        <Download size={13} />
        <span>Export:</span>
      </div>
      {options.map((opt) => (
        <button
          key={opt.format}
          onClick={() => handleExport(opt.format)}
          disabled={loading !== null}
          title={opt.description}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium
            border border-forge-border text-forge-muted bg-forge-card
            hover:border-forge-accent/50 hover:text-forge-text hover:bg-forge-accent/5
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-150"
        >
          {loading === opt.format ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            opt.icon
          )}
          {opt.label}
          <span className="text-[10px] opacity-60 font-mono">{opt.ext}</span>
        </button>
      ))}
    </div>
  );
}
