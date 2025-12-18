import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lead } from "../lib/lead-agent";

const STORAGE_KEY = "pipeline-pilot-leads";

type SortKey = "score" | "createdAt" | "company";

const sortBy = (leads: Lead[], key: SortKey): Lead[] => {
  const sorted = [...leads];
  sorted.sort((a, b) => {
    if (key === "score") return b.score - a.score;
    if (key === "createdAt")
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return a.company.localeCompare(b.company);
  });
  return sorted;
};

const readStoredLeads = (): Lead[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Lead[];
  } catch (error) {
    console.error("Failed to hydrate leads from storage", error);
    return [];
  }
};

export function useLeadsStore() {
  const [sortKey, setSortKey] = useState<SortKey>("createdAt");
  const [leads, setLeads] = useState<Lead[]>(() => sortBy(readStoredLeads(), "createdAt"));
  const [activeLeadId, setActiveLeadId] = useState<string | null>(() => {
    const initial = sortBy(readStoredLeads(), "createdAt");
    return initial[0]?.id ?? null;
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
  }, [leads]);

  const sortedLeads = useMemo(() => sortBy(leads, sortKey), [leads, sortKey]);

  const addLead = useCallback(
    (lead: Lead) => {
      setLeads((prev) => sortBy([...prev, lead], sortKey));
      setActiveLeadId(lead.id);
    },
    [sortKey],
  );

  const removeLead = useCallback(
    (leadId: string) => {
      setLeads((prev) => {
        const next = prev.filter((lead) => lead.id !== leadId);
        const sorted = sortBy(next, sortKey);
        if (sorted.length === 0) {
          setActiveLeadId(null);
        } else if (leadId === activeLeadId) {
          setActiveLeadId(sorted[0].id);
        }
        return sorted;
      });
    },
    [activeLeadId, sortKey],
  );

  const clearLeads = useCallback(() => {
    setLeads([]);
    setActiveLeadId(null);
  }, []);

  const updateSort = useCallback((key: SortKey) => {
    setSortKey(key);
  }, []);

  const activeLead = useMemo(() => {
    if (activeLeadId) {
      const match = sortedLeads.find((lead) => lead.id === activeLeadId);
      if (match) return match;
    }
    return sortedLeads[0] ?? null;
  }, [activeLeadId, sortedLeads]);

  return {
    leads: sortedLeads,
    addLead,
    clearLeads,
    removeLead,
    sortKey,
    updateSort,
    activeLead,
    setActiveLeadId,
  };
}
