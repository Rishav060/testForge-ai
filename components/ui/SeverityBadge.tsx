import type { Severity } from "@/types";

interface Props {
  severity: Severity;
  className?: string;
}

const config: Record<Severity, { label: string; classes: string }> = {
  critical: { label: "CRITICAL", classes: "bg-red-500/15 text-red-400 border border-red-500/30" },
  high:     { label: "HIGH",     classes: "bg-orange-500/15 text-orange-400 border border-orange-500/30" },
  medium:   { label: "MEDIUM",   classes: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30" },
  low:      { label: "LOW",      classes: "bg-green-500/15 text-green-400 border border-green-500/30" },
};

export default function SeverityBadge({ severity, className = "" }: Props) {
  const { label, classes } = config[severity] ?? config.low;
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-semibold tracking-wider ${classes} ${className}`}>
      {label}
    </span>
  );
}
