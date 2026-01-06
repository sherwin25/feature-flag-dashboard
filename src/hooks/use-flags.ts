"use client";

import { useState, useEffect, useCallback } from "react";
import { FeatureFlag, Environment } from "@/types/flag";

const STORAGE_KEY = "feature_flags";

export function useFlags() {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setFlags(JSON.parse(stored));
      } catch {
        setFlags([]);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when flags change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(flags));
    }
  }, [flags, isLoaded]);

  const addFlag = useCallback((flag: Omit<FeatureFlag, "id" | "createdAt" | "updatedAt">) => {
    const newFlag: FeatureFlag = {
      ...flag,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setFlags((prev) => [...prev, newFlag]);
    return newFlag;
  }, []);

  const updateFlag = useCallback((id: string, updates: Partial<FeatureFlag>) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, ...updates, updatedAt: new Date().toISOString() }
          : f
      )
    );
  }, []);

  const deleteFlag = useCallback((id: string) => {
    setFlags((prev) => prev.filter((f) => f.id !== id));
  }, []);

  const toggleFlag = useCallback((id: string) => {
    setFlags((prev) =>
      prev.map((f) =>
        f.id === id
          ? { ...f, enabled: !f.enabled, updatedAt: new Date().toISOString() }
          : f
      )
    );
  }, []);

  const getFlagsByEnvironment = useCallback(
    (env: Environment) => flags.filter((f) => f.environment === env),
    [flags]
  );

  return {
    flags,
    isLoaded,
    addFlag,
    updateFlag,
    deleteFlag,
    toggleFlag,
    getFlagsByEnvironment,
  };
}
