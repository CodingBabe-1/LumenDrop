import { useState, useEffect, useCallback } from "react";
import { fetchRecentTips } from "../utils/stellar";
import type { TipRecord } from "../types";

export function useRecentTips(pollIntervalMs: number = 15000) {
  const [tips, setTips] = useState<TipRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadTips = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchRecentTips(20);
      setTips(data);
      setError(null);
    } catch (err: any) {
      setError(err?.message ?? "Failed to load recent tips");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTips();
    const interval = setInterval(loadTips, pollIntervalMs);
    return () => clearInterval(interval);
  }, [loadTips, pollIntervalMs]);

  return { tips, loading, error, refresh: loadTips };
}
