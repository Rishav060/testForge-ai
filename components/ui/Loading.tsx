interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Spinner({ size = "md", className = "" }: SpinnerProps) {
  const sizes = { sm: "w-4 h-4 border-2", md: "w-6 h-6 border-2", lg: "w-10 h-10 border-3" };
  return (
    <div
      className={`${sizes[size]} border-forge-border border-t-forge-accent rounded-full animate-spin ${className}`}
    />
  );
}

export function SkeletonCard() {
  return (
    <div className="rounded-xl border border-forge-border bg-forge-card p-5 space-y-3">
      <div className="flex items-center justify-between">
        <div className="h-4 w-48 rounded shimmer" />
        <div className="h-5 w-16 rounded shimmer" />
      </div>
      <div className="h-3 w-full rounded shimmer" />
      <div className="h-3 w-4/5 rounded shimmer" />
      <div className="h-28 w-full rounded-lg shimmer mt-2" />
    </div>
  );
}

export function LoadingState() {
  const steps = [
    "Analyzing product requirements...",
    "Identifying test scenarios...",
    "Writing unit test code...",
    "Building integration test flows...",
    "Detecting edge cases...",
    "Scanning for security vulnerabilities...",
    "Calculating coverage score...",
  ];

  return (
    <div className="flex flex-col items-center py-16 gap-8">
      <div className="relative">
        <div className="w-20 h-20 rounded-full border-2 border-forge-accent/20 flex items-center justify-center">
          <div className="w-20 h-20 rounded-full border-2 border-t-forge-accent border-r-forge-accent/50 border-b-transparent border-l-transparent absolute animate-spin" />
          <span className="text-2xl">🧪</span>
        </div>
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-forge-text font-semibold text-lg">TestForge AI is analyzing...</h3>
        <p className="text-forge-muted text-sm max-w-xs">
          Generating enterprise-grade test cases across all categories
        </p>
      </div>
      <div className="space-y-2 w-full max-w-sm">
        {steps.map((step, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className="w-1.5 h-1.5 rounded-full bg-forge-accent animate-pulse-slow"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
            <span
              className="text-xs text-forge-muted"
              style={{ animationDelay: `${i * 0.3}s` }}
            >
              {step}
            </span>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
        {["Unit Tests", "Integration", "Edge Cases", "Security"].map((label) => (
          <SkeletonCard key={label} />
        ))}
      </div>
    </div>
  );
}
