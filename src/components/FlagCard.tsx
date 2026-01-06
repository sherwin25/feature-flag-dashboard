"use client";

import { motion } from "framer-motion";
import { Flag, Percent, Trash2, Settings2 } from "lucide-react";
import { cn } from "@/utils/cn";
import { FeatureFlag } from "@/types/flag";

interface FlagCardProps {
  flag: FeatureFlag;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function FlagCard({ flag, onToggle, onEdit, onDelete }: FlagCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow group"
    >
      <div className="flex items-start justify-between gap-4">
        {/* Left side: Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            <div className={cn(
              "p-2 rounded-lg",
              flag.enabled ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
            )}>
              <Flag className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-foreground truncate">{flag.name}</h3>
              <p className="text-xs text-muted-foreground truncate">{flag.description || "No description"}</p>
            </div>
          </div>

          {/* Rollout badge */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-secondary text-xs font-medium text-muted-foreground">
              <Percent className="w-3 h-3" />
              {flag.rolloutPercentage}%
            </div>
            <div className={cn(
              "px-2 py-1 rounded-full text-xs font-medium capitalize",
              flag.environment === "production" ? "bg-destructive/10 text-destructive" :
              flag.environment === "staging" ? "bg-warning/10 text-warning" :
              "bg-muted text-muted-foreground"
            )}>
              {flag.environment}
            </div>
            {flag.targetingRules.length > 0 && (
              <div className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                {flag.targetingRules.length} rule{flag.targetingRules.length > 1 ? "s" : ""}
              </div>
            )}
          </div>
        </div>

        {/* Right side: Toggle + Actions */}
        <div className="flex flex-col items-end gap-3">
          {/* Toggle Switch */}
          <button
            onClick={onToggle}
            className={cn(
              "relative w-12 h-7 rounded-full transition-colors duration-200",
              flag.enabled ? "bg-success" : "bg-muted"
            )}
          >
            <motion.div
              className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm"
              animate={{ left: flag.enabled ? 24 : 4 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          </button>

          {/* Action buttons */}
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={onEdit}
              className="p-1.5 rounded-md hover:bg-secondary text-muted-foreground hover:text-foreground transition-colors"
            >
              <Settings2 className="w-4 h-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-1.5 rounded-md hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
