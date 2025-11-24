import React from "react";
import { CandidateBand } from "@/lib/types";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function BandPill({ band, className }: { band: CandidateBand; className?: string }) {
  const styles = {
    strong: "bg-success border-success shadow-success/20",
    moderate: "bg-warning border-warning shadow-warning/20",
    weak: "bg-danger border-danger shadow-danger/20",
    poor: "bg-neutral-300 border-neutral-300 shadow-neutral-300/20",
  };

  return (
    <span
      className={cn(
        "inline-block w-3 h-3 rounded-full border-2 shadow-sm",
        styles[band],
        className
      )}
      title={band}
    />
  );
}

export function ScoreWithCI({
  score,
  ci,
  band,
}: {
  score: number;
  ci: number;
  band: CandidateBand;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <BandPill band={band} />
      <span className="text-sm font-medium tabular-nums text-neutral-900">
        {score}{" "}
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="text-neutral-400 text-xs font-normal cursor-help">(±{ci})</span>
          </TooltipTrigger>
          <TooltipContent>
            <p className="text-xs">Confidence interval: ±{ci} points</p>
            <p className="text-xs text-neutral-400">Score range: {score - ci}-{score + ci}</p>
          </TooltipContent>
        </Tooltip>
      </span>
    </div>
  );
}

export function SectionTitle({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <h3 className={cn("text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3", className)}>
      {children}
    </h3>
  );
}
