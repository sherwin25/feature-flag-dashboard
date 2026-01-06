"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Flag } from "lucide-react";
import { cn } from "@/utils/cn";
import { FeatureFlag, Environment, TargetingRule } from "@/types/flag";

interface CreateFlagModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (flag: Omit<FeatureFlag, "id" | "createdAt" | "updatedAt">) => void;
  editingFlag?: FeatureFlag;
}

const ENVIRONMENTS: Environment[] = ["development", "staging", "production"];

export function CreateFlagModal({ isOpen, onClose, onSave, editingFlag }: CreateFlagModalProps) {
  const [name, setName] = useState(editingFlag?.name || "");
  const [description, setDescription] = useState(editingFlag?.description || "");
  const [enabled, setEnabled] = useState(editingFlag?.enabled || false);
  const [rolloutPercentage, setRolloutPercentage] = useState(editingFlag?.rolloutPercentage || 100);
  const [environment, setEnvironment] = useState<Environment>(editingFlag?.environment || "development");
  const [targetingRules, setTargetingRules] = useState<TargetingRule[]>(editingFlag?.targetingRules || []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      name: name.trim(),
      description: description.trim(),
      enabled,
      rolloutPercentage,
      environment,
      targetingRules,
    });

    // Reset form
    setName("");
    setDescription("");
    setEnabled(false);
    setRolloutPercentage(100);
    setEnvironment("development");
    setTargetingRules([]);
    onClose();
  };

  const addRule = () => {
    setTargetingRules([
      ...targetingRules,
      { id: crypto.randomUUID(), attribute: "plan", operator: "equals", value: "" },
    ]);
  };

  const removeRule = (id: string) => {
    setTargetingRules(targetingRules.filter((r) => r.id !== id));
  };

  const updateRule = (id: string, updates: Partial<TargetingRule>) => {
    setTargetingRules(targetingRules.map((r) => (r.id === id ? { ...r, ...updates } : r)));
  };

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
            <form
              onSubmit={handleSubmit}
              className="bg-card w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl border border-border pointer-events-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-border flex justify-between items-center sticky top-0 bg-card z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Flag className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-foreground">
                    {editingFlag ? "Edit Flag" : "Create Flag"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Flag Name</label>
                  <input
                    type="text"
                    placeholder="e.g., dark_mode_v2"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Description</label>
                  <input
                    type="text"
                    placeholder="What does this flag control?"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* Environment */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Environment</label>
                  <div className="flex gap-2">
                    {ENVIRONMENTS.map((env) => (
                      <button
                        key={env}
                        type="button"
                        onClick={() => setEnvironment(env)}
                        className={cn(
                          "flex-1 py-2.5 rounded-lg text-sm font-medium capitalize transition-all border",
                          environment === env
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-secondary text-secondary-foreground border-border hover:border-primary/50"
                        )}
                      >
                        {env}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Rollout Percentage */}
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <label className="text-sm font-medium text-foreground">Rollout Percentage</label>
                    <span className="text-sm font-bold text-primary">{rolloutPercentage}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={rolloutPercentage}
                    onChange={(e) => setRolloutPercentage(Number(e.target.value))}
                    className="w-full h-2 bg-secondary rounded-full appearance-none cursor-pointer accent-primary"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>0%</span>
                    <span>25%</span>
                    <span>50%</span>
                    <span>75%</span>
                    <span>100%</span>
                  </div>
                </div>

                {/* Targeting Rules */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <label className="text-sm font-medium text-foreground">Targeting Rules</label>
                    <button
                      type="button"
                      onClick={addRule}
                      className="text-xs font-medium text-primary hover:underline flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" /> Add Rule
                    </button>
                  </div>

                  {targetingRules.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4 bg-secondary/50 rounded-lg">
                      No targeting rules. Flag applies to all users.
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {targetingRules.map((rule) => (
                        <div key={rule.id} className="flex gap-2 items-center">
                          <select
                            value={rule.attribute}
                            onChange={(e) => updateRule(rule.id, { attribute: e.target.value })}
                            className="flex-1 px-3 py-2 rounded-lg bg-background border border-input text-sm"
                          >
                            <option value="plan">Plan</option>
                            <option value="country">Country</option>
                            <option value="email">Email</option>
                            <option value="userId">User ID</option>
                          </select>
                          <select
                            value={rule.operator}
                            onChange={(e) => updateRule(rule.id, { operator: e.target.value as TargetingRule["operator"] })}
                            className="w-28 px-3 py-2 rounded-lg bg-background border border-input text-sm"
                          >
                            <option value="equals">equals</option>
                            <option value="contains">contains</option>
                            <option value="in">in</option>
                          </select>
                          <input
                            type="text"
                            placeholder="value"
                            value={rule.value}
                            onChange={(e) => updateRule(rule.id, { value: e.target.value })}
                            className="flex-1 px-3 py-2 rounded-lg bg-background border border-input text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => removeRule(rule.id)}
                            className="p-2 text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Enabled Toggle */}
                <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                  <div>
                    <p className="font-medium text-foreground">Enable Flag</p>
                    <p className="text-xs text-muted-foreground">Turn on immediately after creation</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEnabled(!enabled)}
                    className={cn(
                      "relative w-12 h-7 rounded-full transition-colors duration-200",
                      enabled ? "bg-success" : "bg-muted"
                    )}
                  >
                    <motion.div
                      className="absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm"
                      animate={{ left: enabled ? 24 : 4 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-border flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-lg text-sm font-bold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  {editingFlag ? "Save Changes" : "Create Flag"}
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
