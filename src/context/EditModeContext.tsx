"use client";

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
  ReactNode,
} from "react";
import {
  PortfolioData,
  SocialLink,
  defaultPortfolioData,
  PERPLEXITY_EXPLORER_PROJECT,
  PROJECT_LIVE_URLS,
  SOCIAL_PROFILE_URLS,
} from "@/data/portfolioData";

const STORAGE_KEY = "gotham-portfolio-data-v2";
const LEGACY_STORAGE_KEY = "gotham-portfolio-data-v1";
const REMOVED_PROJECT_IDS = new Set(["proj-2", "proj-3", "proj-4"]);

export interface ToastState {
  id: number;
  message: string;
  tone: "amber" | "blue" | "danger";
}

interface EditModeContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  setEditMode: (active: boolean) => void;
  data: PortfolioData;
  updateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  saveToStorage: () => void;
  exportJSON: () => void;
  importJSON: (file: File) => void;
  resetToDefault: () => void;
  hasUnsavedChanges: boolean;
  toast: ToastState | null;
  showToast: (message: string, tone?: ToastState["tone"]) => void;
}

// ─── External Store for localStorage + in-memory edits ────────────────────────
let memorySnapshot: PortfolioData | null = null;
let cachedStorageRaw: string | null | undefined;
let cachedStorageParsed: PortfolioData = defaultPortfolioData;
const listeners = new Set<() => void>();

function migrateSocialLink(link: SocialLink): SocialLink {
  if (link.name === "GitHub" && link.url === "https://github.com") {
    return { ...link, url: SOCIAL_PROFILE_URLS.github };
  }
  if (link.name === "LinkedIn" && link.url === "https://linkedin.com") {
    return { ...link, url: SOCIAL_PROFILE_URLS.linkedin };
  }
  if (link.name === "Codeforces" && link.url === "https://codeforces.com") {
    return { ...link, url: SOCIAL_PROFILE_URLS.codeforces };
  }
  if (link.name === "Twitter / X" && link.url === "https://x.com") {
    return { ...link, url: SOCIAL_PROFILE_URLS.x };
  }
  return link;
}

function mergeWithDefaults(
  parsed: Partial<PortfolioData>,
  includeFeaturedProject = false
): PortfolioData {
  const projects = Array.isArray(parsed.projects)
    ? parsed.projects
        .filter((project) => !REMOVED_PROJECT_IDS.has(project.id))
        .map((project) => ({
          ...project,
          githubUrl:
            project.githubUrl === "https://github.com"
              ? SOCIAL_PROFILE_URLS.github
              : project.githubUrl,
          liveUrl:
            project.id === "proj-1" &&
            project.liveUrl === "https://example.com"
              ? PROJECT_LIVE_URLS.llmPipelineExplorer
              : project.liveUrl,
        }))
    : defaultPortfolioData.projects;
  const mergedProjects =
    includeFeaturedProject &&
    !projects.some((project) => project.id === PERPLEXITY_EXPLORER_PROJECT.id)
      ? [...projects, PERPLEXITY_EXPLORER_PROJECT]
      : projects;

  return {
    ...defaultPortfolioData,
    ...parsed,
    projects: mergedProjects,
    skillCategories: Array.isArray(parsed.skillCategories)
      ? parsed.skillCategories
      : defaultPortfolioData.skillCategories,
    timeline: Array.isArray(parsed.timeline)
      ? parsed.timeline
      : defaultPortfolioData.timeline,
    socialLinks: Array.isArray(parsed.socialLinks)
      ? parsed.socialLinks.map(migrateSocialLink)
      : defaultPortfolioData.socialLinks,
  };
}

function getClientSnapshot(): PortfolioData {
  if (memorySnapshot !== null) {
    return memorySnapshot;
  }
  if (typeof window === "undefined") {
    return defaultPortfolioData;
  }
  try {
    let raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedStorageRaw) {
      cachedStorageRaw = raw;
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PortfolioData>;
        cachedStorageParsed = mergeWithDefaults(parsed);
      } else {
        const legacyRaw = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyRaw) {
          const parsed = JSON.parse(legacyRaw) as Partial<PortfolioData>;
          cachedStorageParsed = mergeWithDefaults(parsed, true);
          raw = JSON.stringify(cachedStorageParsed);
          window.localStorage.setItem(STORAGE_KEY, raw);
          cachedStorageRaw = raw;
        } else {
          cachedStorageParsed = defaultPortfolioData;
        }
      }
    }
    return cachedStorageParsed;
  } catch {
    return defaultPortfolioData;
  }
}

function getServerSnapshot(): PortfolioData {
  return defaultPortfolioData;
}

function emitStoreChange() {
  listeners.forEach((listener) => listener());
}

function subscribeStore(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      memorySnapshot = null;
      cachedStorageRaw = undefined;
      emitStoreChange();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

const EditModeContext = createContext<EditModeContextType | null>(null);

export function EditModeProvider({ children }: { children: ReactNode }) {
  const data = useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );
  const [isEditMode, setIsEditMode] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback(
    (message: string, tone: ToastState["tone"] = "amber") => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), message, tone });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  const toggleEditMode = useCallback(() => {
    setIsEditMode((prev) => {
      const next = !prev;
      showToast(
        next
          ? "BATCOMPUTER EDIT MODE ENGAGED — CLICK ANY FIELD TO MODIFY"
          : "BATCOMPUTER EDIT MODE DISENGAGED",
        next ? "amber" : "blue"
      );
      return next;
    });
  }, [showToast]);

  const setEditMode = useCallback((active: boolean) => {
    setIsEditMode(active);
  }, []);

  const updateData = useCallback(
    (updater: (prev: PortfolioData) => PortfolioData) => {
      const current = getClientSnapshot();
      memorySnapshot = updater(current);
      setHasUnsavedChanges(true);
      emitStoreChange();
    },
    []
  );

  const persistSnapshot = useCallback((target: PortfolioData) => {
    try {
      const serialized = JSON.stringify(target);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedStorageRaw = serialized;
      cachedStorageParsed = target;
      memorySnapshot = target;
      setHasUnsavedChanges(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  const saveToStorage = useCallback(() => {
    const ok = persistSnapshot(getClientSnapshot());
    if (ok) {
      showToast("MEMORY SYNC COMPLETE — SAVED TO LOCALSTORAGE", "amber");
    } else {
      showToast("STORAGE WRITE FAILED — CHECK BROWSER QUOTA", "danger");
    }
  }, [persistSnapshot, showToast]);

  // Auto-save debounced so edits are never lost accidentally
  useEffect(() => {
    if (!hasUnsavedChanges) return;
    const timer = setTimeout(() => {
      persistSnapshot(getClientSnapshot());
    }, 600);
    return () => clearTimeout(timer);
  }, [data, hasUnsavedChanges, persistSnapshot]);

  const exportJSON = useCallback(() => {
    const snapshot = getClientSnapshot();
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wayne-tech-portfolio.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("DOSSIER EXPORTED — wayne-tech-portfolio.json", "blue");
  }, [showToast]);

  const importJSON = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const content = e.target?.result;
          if (typeof content !== "string") return;
          const parsed = JSON.parse(content) as Partial<PortfolioData>;
          const merged = mergeWithDefaults(parsed);
          persistSnapshot(merged);
          emitStoreChange();
          showToast("ARCHIVE IMPORTED & SYNCED TO LOCALSTORAGE", "amber");
        } catch {
          showToast("INVALID JSON ARCHIVE — IMPORT ABORTED", "danger");
        }
      };
      reader.readAsText(file);
    },
    [persistSnapshot, showToast]
  );

  const resetToDefault = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch {
      // ignore
    }
    memorySnapshot = defaultPortfolioData;
    cachedStorageRaw = null;
    cachedStorageParsed = defaultPortfolioData;
    setHasUnsavedChanges(false);
    emitStoreChange();
    showToast("SYSTEM RESTORED TO WAYNE_TECH FACTORY DEFAULTS", "blue");
  }, [showToast]);

  return (
    <EditModeContext.Provider
      value={{
        isEditMode,
        toggleEditMode,
        setEditMode,
        data,
        updateData,
        saveToStorage,
        exportJSON,
        importJSON,
        resetToDefault,
        hasUnsavedChanges,
        toast,
        showToast,
      }}
    >
      {children}
      {/* Global HUD Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-[100] max-w-sm pointer-events-none"
        >
          <div
            className={`px-4 py-3 rounded bg-gotham-surface/95 backdrop-blur-md border font-mono text-xs tracking-wider shadow-2xl flex items-center gap-2.5 ${
              toast.tone === "amber"
                ? "border-bat-amber/60 text-bat-amber shadow-[0_0_25px_rgba(245,197,24,0.18)]"
                : toast.tone === "danger"
                  ? "border-red-500/60 text-red-400 shadow-[0_0_25px_rgba(239,68,68,0.18)]"
                  : "border-teal-blue/60 text-teal-blue shadow-[0_0_25px_rgba(56,189,248,0.18)]"
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${
                toast.tone === "amber"
                  ? "bg-bat-amber"
                  : toast.tone === "danger"
                    ? "bg-red-500"
                    : "bg-teal-blue"
              }`}
            />
            <span>{"// "}{toast.message}</span>
          </div>
        </div>
      )}
    </EditModeContext.Provider>
  );
}

export function useEditMode() {
  const ctx = useContext(EditModeContext);
  if (!ctx) throw new Error("useEditMode must be used within EditModeProvider");
  return ctx;
}
