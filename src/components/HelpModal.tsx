"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, BookOpen, Flag, Percent, Target, Layers, Zap, ToggleRight } from "lucide-react";

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HelpModal({ isOpen, onClose }: HelpModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-50"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <div className="bg-card w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl shadow-2xl border border-border pointer-events-auto flex flex-col">
              
              {/* Header */}
              <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-card/95 backdrop-blur z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">How It Works</h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 space-y-8">
                
                {/* What is Feature Flagging */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Flag className="w-5 h-5 text-primary" />
                    What is Feature Flagging?
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Feature flags (also called feature toggles) allow you to enable or disable features in your application <strong className="text-foreground">without deploying new code</strong>. This enables safer releases, A/B testing, and gradual rollouts.
                  </p>
                </div>

                {/* Key Concepts */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Key Concepts</h3>
                  
                  <div className="grid gap-4">
                    {/* Toggle */}
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                        <ToggleRight className="w-5 h-5 text-success" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Enabled / Disabled</p>
                        <p className="text-sm text-muted-foreground">The master switch. When disabled, the feature is completely off regardless of other settings.</p>
                      </div>
                    </div>

                    {/* Rollout */}
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Percent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Rollout Percentage</p>
                        <p className="text-sm text-muted-foreground">Controls what percentage of users see the feature. Start at 10%, monitor metrics, then increase to 100%.</p>
                      </div>
                    </div>

                    {/* Targeting */}
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center">
                        <Target className="w-5 h-5 text-warning" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Targeting Rules</p>
                        <p className="text-sm text-muted-foreground">Show features only to specific users. E.g., <code className="text-xs bg-background px-1 py-0.5 rounded">plan equals pro</code> shows the feature only to Pro users.</p>
                      </div>
                    </div>

                    {/* Environments */}
                    <div className="p-4 rounded-lg bg-secondary/50 border border-border flex gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
                        <Layers className="w-5 h-5 text-destructive" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Environments</p>
                        <p className="text-sm text-muted-foreground">Separate flags by environment. Test in <strong>Dev</strong>, validate in <strong>Staging</strong>, then promote to <strong>Production</strong>.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* PM Use Cases */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <Zap className="w-5 h-5 text-primary" />
                    PM Use Cases
                  </h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong className="text-foreground">A/B Testing:</strong> Roll out to 50% of users, compare metrics, decide to ship or kill.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong className="text-foreground">Beta Programs:</strong> Enable features only for <code className="text-xs bg-background px-1 py-0.5 rounded">plan equals beta</code>.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong className="text-foreground">Kill Switches:</strong> Instantly disable a buggy feature without a hotfix deploy.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span><strong className="text-foreground">Canary Releases:</strong> Roll out to 1% first, monitor, then increase gradually.</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border bg-secondary/20">
                <p className="text-xs text-center text-muted-foreground">
                  Data is stored in your browser's <span className="font-bold text-primary">localStorage</span>. Refreshing the page will preserve your flags.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
