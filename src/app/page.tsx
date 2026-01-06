"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Flag, Plus, Search, Layers, Zap, Shield, Code, HelpCircle } from "lucide-react";
import { cn } from "@/utils/cn";
import { useFlags } from "@/hooks/use-flags";
import { FlagCard } from "@/components/FlagCard";
import { CreateFlagModal } from "@/components/CreateFlagModal";
import { HelpModal } from "@/components/HelpModal";
import { Environment, FeatureFlag } from "@/types/flag";

const ENVIRONMENTS: { value: Environment; label: string; icon: React.ReactNode }[] = [
  { value: "development", label: "Development", icon: <Code className="w-4 h-4" /> },
  { value: "staging", label: "Staging", icon: <Layers className="w-4 h-4" /> },
  { value: "production", label: "Production", icon: <Zap className="w-4 h-4" /> },
];

export default function Home() {
  const { flags, isLoaded, addFlag, updateFlag, deleteFlag, toggleFlag } = useFlags();
  const [selectedEnv, setSelectedEnv] = useState<Environment | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [editingFlag, setEditingFlag] = useState<FeatureFlag | undefined>(undefined);

  const filteredFlags = flags.filter((f) => {
    const matchesEnv = selectedEnv === "all" || f.environment === selectedEnv;
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesEnv && matchesSearch;
  });

  const handleEdit = (flag: FeatureFlag) => {
    setEditingFlag(flag);
    setIsModalOpen(true);
  };

  const handleSave = (flagData: Omit<FeatureFlag, "id" | "createdAt" | "updatedAt">) => {
    if (editingFlag) {
      updateFlag(editingFlag.id, flagData);
    } else {
      addFlag(flagData);
    }
    setEditingFlag(undefined);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingFlag(undefined);
  };

  const activeCount = flags.filter((f) => f.enabled).length;
  const prodCount = flags.filter((f) => f.environment === "production").length;

  return (
    <main className="min-h-screen">
      <CreateFlagModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        editingFlag={editingFlag}
      />
      <HelpModal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)} />

      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary rounded-xl text-primary-foreground">
              <Flag className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Feature Flags</h1>
              <p className="text-xs text-muted-foreground">Manage rollouts & experiments</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsHelpOpen(true)}
              className="flex items-center gap-2 px-3 py-2.5 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-lg transition-colors text-sm font-medium"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="hidden sm:inline">How It Works</span>
            </button>
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-primary/20"
            >
              <Plus className="w-4 h-4" />
              New Flag
            </button>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-border bg-card/50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-success" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{activeCount}</p>
              <p className="text-xs text-muted-foreground">Active Flags</p>
            </div>
          </div>
          <div className="h-10 w-px bg-border" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{prodCount}</p>
              <p className="text-xs text-muted-foreground">In Production</p>
            </div>
          </div>
          <div className="h-10 w-px bg-border" />
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Flag className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{flags.length}</p>
              <p className="text-xs text-muted-foreground">Total Flags</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          {/* Environment Tabs */}
          <div className="flex items-center gap-1 p-1 bg-secondary rounded-lg">
            <button
              onClick={() => setSelectedEnv("all")}
              className={cn(
                "px-4 py-2 rounded-md text-sm font-medium transition-all",
                selectedEnv === "all"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              All
            </button>
            {ENVIRONMENTS.map((env) => (
              <button
                key={env.value}
                onClick={() => setSelectedEnv(env.value)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all",
                  selectedEnv === env.value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {env.icon}
                {env.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search flags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-background border border-input text-foreground placeholder:text-muted-foreground/50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-sm"
            />
          </div>
        </div>
      </div>

      {/* Flags Grid */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        {!isLoaded ? (
          <div className="text-center py-20 text-muted-foreground">Loading...</div>
        ) : filteredFlags.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
              <Flag className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">No flags yet</h3>
            <p className="text-muted-foreground mb-6">
              Create your first feature flag to start managing rollouts.
            </p>
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              <Plus className="w-4 h-4" />
              Create Flag
            </button>
          </motion.div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredFlags.map((flag) => (
                <FlagCard
                  key={flag.id}
                  flag={flag}
                  onToggle={() => toggleFlag(flag.id)}
                  onEdit={() => handleEdit(flag)}
                  onDelete={() => deleteFlag(flag.id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </main>
  );
}
