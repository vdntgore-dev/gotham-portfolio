"use client";

import React, { useState, useEffect, useRef } from "react";
import { useEditMode } from "@/context/EditModeContext";
import { BatEmblem } from "./HudElements";
import EditableText from "./EditableText";
import {
  Power,
  Download,
  Upload,
  RotateCcw,
  Save,
  FileText,
  Menu,
  X,
  Link as LinkIcon,
  Check,
} from "lucide-react";

const NAV_LINKS = [
  { label: "Case Files", href: "#projects" },
  { label: "Tasks Done", href: "#tasks-done" },
  { label: "S&AI PRs", href: "#contributions" },
  { label: "Arsenal", href: "#skills" },
  { label: "Missions", href: "#timeline" },
  { label: "Comms", href: "#contact" },
];

export default function Navbar() {
  const {
    isEditMode,
    toggleEditMode,
    exportJSON,
    importJSON,
    resetToDefault,
    saveToStorage,
    hasUnsavedChanges,
    data,
    updateData,
    showToast,
  } = useEditMode();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [editingResume, setEditingResume] = useState(false);
  const [resumeDraft, setResumeDraft] = useState(data.resumeUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleResumeClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isEditMode) {
      e.preventDefault();
      setResumeDraft(data.resumeUrl);
      setEditingResume((prev) => !prev);
      return;
    }
    if (!data.resumeUrl || data.resumeUrl === "#") {
      e.preventDefault();
      showToast(
        "RESUME URL NOT SET — TOGGLE EDIT MODE TO LINK YOUR RESUME PDF",
        "blue"
      );
    }
  };

  const saveResumeUrl = () => {
    updateData((d) => ({ ...d, resumeUrl: resumeDraft.trim() || "#" }));
    setEditingResume(false);
    showToast("RESUME ENDPOINT UPDATED", "amber");
  };

  return (
    <header
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || isEditMode
          ? "bg-gotham-bg/92 backdrop-blur-md border-b border-gotham-border shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          : "bg-gotham-bg/75 backdrop-blur-sm border-b border-gotham-border/50"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3">
          {/* Left: Minimalist Bat Emblem + Name */}
          <div className="flex items-center gap-2.5 min-w-0 shrink-0">
            <a
              href="#"
              aria-label="Scroll to top"
              className="inline-flex items-center justify-center p-1 group shrink-0"
            >
              <BatEmblem className="block w-8 h-4 text-bat-amber group-hover:drop-shadow-[0_0_10px_rgba(245,197,24,0.65)] transition-all duration-300" />
            </a>
            <div className="flex items-center gap-2 min-w-0">
              <EditableText
                value={data.name}
                onChange={(v) => updateData((d) => ({ ...d, name: v }))}
                as="span"
                className="font-display font-bold text-white text-sm sm:text-base tracking-widest uppercase whitespace-nowrap"
              />
              <span className="hidden xl:inline-block font-mono text-[10px] text-teal-blue/70 border border-teal-blue/25 bg-teal-blue/5 px-1.5 py-0.5 rounded tracking-widest whitespace-nowrap">
                WAYNE_TECH
              </span>
            </div>
          </div>

          {/* Center: Section Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 lg:gap-1 shrink-0" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-2 lg:px-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-400 hover:text-bat-amber transition-colors duration-200 relative group whitespace-nowrap"
              >
                {link.label}
                <span className="absolute bottom-1 left-2 lg:left-3 right-2 lg:right-3 h-px bg-bat-amber scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Right: Edit Mode Toggle & Resume */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setConfirmReset(false);
                setEditingResume(false);
                toggleEditMode();
              }}
              aria-pressed={isEditMode}
              className={`flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-1.5 rounded text-xs font-mono tracking-wider border transition-all duration-300 cursor-pointer whitespace-nowrap ${
                isEditMode
                  ? "bg-bat-amber/15 border-bat-amber text-bat-amber shadow-[0_0_16px_rgba(245,197,24,0.22)]"
                  : "bg-gotham-surface border-gotham-border text-gray-300 hover:border-bat-amber/50 hover:text-bat-amber"
              }`}
            >
              <Power
                size={13}
                className={isEditMode ? "text-bat-amber" : "text-gray-400"}
              />
              <span className="hidden lg:inline">
                {isEditMode ? "Edit Mode: ON" : "Batcomputer Edit"}
              </span>
              <span className="hidden sm:inline lg:hidden">
                {isEditMode ? "Edit: ON" : "Edit Mode"}
              </span>
              <span className="sm:hidden">{isEditMode ? "ON" : "EDIT"}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isEditMode ? "bg-bat-amber animate-pulse" : "bg-gray-600"
                }`}
              />
            </button>

            {/* Resume Button + Inline URL Editor */}
            <div className="relative">
              <a
                href={data.resumeUrl || "#"}
                target={data.resumeUrl && data.resumeUrl !== "#" ? "_blank" : undefined}
                rel="noopener noreferrer"
                onClick={handleResumeClick}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono tracking-wider border border-bat-amber/40 text-bat-amber bg-bat-amber/5 hover:bg-bat-amber/15 hover:border-bat-amber transition-all duration-300"
                title={isEditMode ? "Click to edit Resume URL" : "View Resume"}
              >
                {isEditMode ? <LinkIcon size={13} /> : <FileText size={13} />}
                <span>RESUME</span>
              </a>

              {isEditMode && editingResume && (
                <div className="absolute right-0 mt-2 w-72 p-3 bg-gotham-surface border border-bat-amber/50 rounded-lg shadow-2xl z-50">
                  <label className="block font-mono text-[10px] text-bat-amber tracking-widest mb-1.5">
                    {"// RESUME_URL (PDF OR DRIVE LINK)"}
                  </label>
                  <div className="flex gap-1.5">
                    <input
                      type="url"
                      value={resumeDraft}
                      onChange={(e) => setResumeDraft(e.target.value)}
                      placeholder="https://drive.google.com/..."
                      className="flex-1 bg-gotham-bg border border-gotham-border text-white text-xs font-mono rounded px-2.5 py-1.5 outline-none focus:border-bat-amber"
                    />
                    <button
                      type="button"
                      onClick={saveResumeUrl}
                      className="px-2.5 py-1.5 bg-bat-amber text-gotham-bg rounded font-bold text-xs hover:bg-bat-amber/90"
                      title="Save Resume URL"
                    >
                      <Check size={14} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Hamburger */}
            <button
              type="button"
              className="lg:hidden p-2 text-gray-400 hover:text-bat-amber transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gotham-border py-3 space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2 text-xs font-mono uppercase tracking-wider text-gray-300 hover:text-bat-amber hover:bg-gotham-surface rounded transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={data.resumeUrl || "#"}
              target={data.resumeUrl && data.resumeUrl !== "#" ? "_blank" : undefined}
              rel="noopener noreferrer"
              onClick={(e) => {
                setMobileOpen(false);
                handleResumeClick(e);
              }}
              className="flex items-center gap-2 px-3 py-2 text-xs font-mono uppercase tracking-wider text-bat-amber hover:bg-gotham-surface rounded"
            >
              <FileText size={13} />
              Resume
            </a>
          </div>
        )}
      </div>

      {/* Batcomputer Edit Mode Command Bar */}
      {isEditMode && (
        <div className="border-t border-bat-amber/25 bg-[#0B0E14]/95">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono text-[11px] text-bat-amber">
              <span className="w-2 h-2 rounded-full bg-bat-amber animate-pulse" />
              <span className="tracking-wider">
                {"// EDIT_MODE_ACTIVE — Click any dashed text to edit inline"}
              </span>
              {hasUnsavedChanges ? (
                <span className="text-teal-blue ml-1">[SYNCING...]</span>
              ) : (
                <span className="text-emerald-400/80 ml-1">[LOCAL_SYNC_OK]</span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={saveToStorage}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono bg-bat-amber text-gotham-bg font-semibold hover:shadow-[0_0_12px_rgba(245,197,24,0.35)] transition-all cursor-pointer"
              >
                <Save size={12} />
                Save to LocalStorage
              </button>

              <button
                type="button"
                onClick={exportJSON}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono border border-teal-blue/40 text-teal-blue bg-teal-blue/5 hover:bg-teal-blue/15 transition-all cursor-pointer"
              >
                <Download size={12} />
                Export JSON
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) importJSON(f);
                  e.target.value = "";
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono border border-gotham-border text-gray-300 hover:border-gray-500 hover:text-white transition-all cursor-pointer"
              >
                <Upload size={12} />
                Import JSON
              </button>

              {confirmReset ? (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => {
                      resetToDefault();
                      setConfirmReset(false);
                    }}
                    className="px-2.5 py-1 rounded text-[11px] font-mono bg-red-500 text-white font-semibold hover:bg-red-600 transition-all cursor-pointer"
                  >
                    Confirm Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-1 rounded text-[11px] font-mono text-gray-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-mono border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-400 transition-all cursor-pointer"
                >
                  <RotateCcw size={12} />
                  Reset to Default
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
