"use client";

import React, { useState } from "react";
import { useEditMode } from "@/context/EditModeContext";
import EditableText from "./EditableText";
import BatFlightAnimation from "./BatFlightAnimation";
import { SocialIcon } from "./HudElements";
import {
  ChevronDown,
  Terminal,
  Plus,
  Trash2,
  Pencil,
  Check,
  Cpu,
  ShieldCheck,
  Activity,
} from "lucide-react";

export default function HeroSection() {
  const { data, updateData, isEditMode } = useEditMode();
  const [editingLinks, setEditingLinks] = useState(false);

  const updateSocialLink = (
    idx: number,
    field: "name" | "url" | "iconName",
    value: string
  ) => {
    updateData((d) => ({
      ...d,
      socialLinks: d.socialLinks.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addSocialLink = () => {
    updateData((d) => ({
      ...d,
      socialLinks: [
        ...d.socialLinks,
        { name: "Portfolio", url: "https://example.com", iconName: "Globe" },
      ],
    }));
  };

  const removeSocialLink = (idx: number) => {
    updateData((d) => ({
      ...d,
      socialLinks: d.socialLinks.filter((_, i) => i !== idx),
    }));
  };

  return (
    <section className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center py-16 sm:py-24 overflow-hidden">
      <BatFlightAnimation />

      {/* Radial Bat-Signal spotlight */}
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[520px] bg-[radial-gradient(circle,rgba(245,197,24,0.07)_0%,rgba(56,189,248,0.025)_45%,transparent_70%)] rounded-full blur-3xl pointer-events-none"
      />

      {/* Corner Telemetry Coordinates */}
      <div className="hidden lg:flex absolute top-8 left-8 items-center gap-2 font-mono text-[11px] text-gray-600 tracking-widest">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-blue/60" />
        <span>GRID // 40.7128° N, 74.0060° W</span>
      </div>
      <div className="hidden lg:flex absolute top-8 right-8 items-center gap-2 font-mono text-[11px] text-gray-600 tracking-widest">
        <span>TELEMETRY: NOMINAL</span>
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400/70 animate-pulse" />
      </div>

      <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Terminal Status Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-gotham-border bg-gotham-surface/85 backdrop-blur-sm mb-8 shadow-[0_0_24px_rgba(0,0,0,0.4)]">
          <Terminal size={13} className="text-bat-amber" />
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <EditableText
            value={data.statusBadge}
            onChange={(v) => updateData((d) => ({ ...d, statusBadge: v }))}
            as="span"
            className="font-mono text-xs text-teal-blue tracking-widest"
          />
        </div>

        {/* Hero Name */}
        <div className="mb-4">
          <span className="block font-mono text-[11px] text-bat-amber/75 tracking-[0.3em] uppercase mb-2">
            {"// OPERATOR_IDENTITY"}
          </span>
          <EditableText
            value={data.name}
            onChange={(v) => updateData((d) => ({ ...d, name: v }))}
            as="div"
            className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wider text-white uppercase inline-block"
          />
        </div>

        {/* Bold Headline */}
        <EditableText
          value={data.headline}
          onChange={(v) => updateData((d) => ({ ...d, headline: v }))}
          as="h1"
          className="font-tactical text-xl sm:text-2xl md:text-3xl font-semibold text-bat-amber/95 leading-snug max-w-3xl mx-auto mb-6 tracking-wide"
        />

        {/* Bio */}
        <EditableText
          value={data.bio}
          onChange={(v) => updateData((d) => ({ ...d, bio: v }))}
          as="p"
          className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          multiline
        />

        {/* Primary CTA + Secondary Social Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          {isEditMode ? (
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-bat-amber text-gotham-bg font-mono font-bold text-sm tracking-wider rounded shadow-[0_0_25px_rgba(245,197,24,0.28)]">
              <EditableText
                value={data.ctaText}
                onChange={(v) => updateData((d) => ({ ...d, ctaText: v }))}
                as="span"
                className="text-gotham-bg font-bold"
              />
              <ChevronDown size={16} />
            </div>
          ) : (
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 bg-bat-amber text-gotham-bg font-mono font-bold text-sm tracking-wider uppercase rounded hover:shadow-[0_0_30px_rgba(245,197,24,0.4)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span>{data.ctaText}</span>
              <ChevronDown
                size={16}
                className="group-hover:translate-y-0.5 transition-transform"
              />
            </a>
          )}

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {data.socialLinks.map((link, idx) => (
              <a
                key={`${link.name}-${idx}`}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded border border-gotham-border bg-gotham-surface/80 text-gray-300 hover:text-bat-amber hover:border-bat-amber/50 hover:shadow-[0_0_16px_rgba(245,197,24,0.12)] transition-all duration-200 font-mono text-xs"
                title={link.name}
              >
                <SocialIcon iconName={link.iconName} size={15} />
                <span>{link.name}</span>
              </a>
            ))}

            {isEditMode && (
              <button
                type="button"
                onClick={() => setEditingLinks((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded border border-dashed border-bat-amber/60 text-bat-amber text-xs font-mono hover:bg-bat-amber/10 transition-colors cursor-pointer"
              >
                {editingLinks ? <Check size={14} /> : <Pencil size={14} />}
                <span>{editingLinks ? "Done Links" : "Edit Links"}</span>
              </button>
            )}
          </div>
        </div>

        {/* Inline Social Links Editor in Edit Mode */}
        {isEditMode && editingLinks && (
          <div className="max-w-2xl mx-auto mb-10 p-4 rounded-lg bg-gotham-surface border border-bat-amber/40 text-left space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-bat-amber tracking-wider">
                {"// EDIT_SOCIAL_&_CONTACT_LINKS"}
              </span>
              <button
                type="button"
                onClick={addSocialLink}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-mono bg-bat-amber/15 text-bat-amber border border-bat-amber/40 hover:bg-bat-amber/25 cursor-pointer"
              >
                <Plus size={12} />
                Add Link
              </button>
            </div>
            <div className="space-y-2">
              {data.socialLinks.map((link, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-[130px_130px_1fr_auto] gap-2 items-center"
                >
                  <input
                    type="text"
                    value={link.name}
                    onChange={(e) => updateSocialLink(idx, "name", e.target.value)}
                    placeholder="Label"
                    className="bg-gotham-bg border border-gotham-border text-white text-xs font-mono rounded px-2.5 py-1.5 outline-none focus:border-bat-amber"
                  />
                  <select
                    value={link.iconName}
                    onChange={(e) =>
                      updateSocialLink(idx, "iconName", e.target.value)
                    }
                    className="bg-gotham-bg border border-gotham-border text-gray-300 text-xs font-mono rounded px-2 py-1.5 outline-none focus:border-bat-amber"
                  >
                    <option value="Github">GitHub</option>
                    <option value="Linkedin">LinkedIn</option>
                    <option value="Trophy">Codeforces</option>
                    <option value="Twitter">Twitter / X</option>
                    <option value="Code2">Code</option>
                    <option value="Globe">Website</option>
                  </select>
                  <input
                    type="url"
                    value={link.url}
                    onChange={(e) => updateSocialLink(idx, "url", e.target.value)}
                    placeholder="https://..."
                    className="bg-gotham-bg border border-gotham-border text-gray-300 text-xs font-mono rounded px-2.5 py-1.5 outline-none focus:border-bat-amber"
                  />
                  <button
                    type="button"
                    onClick={() => removeSocialLink(idx)}
                    className="p-1.5 text-red-400 hover:bg-red-500/10 rounded transition-colors cursor-pointer"
                    title="Delete Link"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Telemetry Readout Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto pt-6 border-t border-gotham-border/60">
          <div className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2 rounded bg-gotham-surface/50 border border-gotham-border/70">
            <Cpu size={14} className="text-teal-blue shrink-0" />
            <div className="text-left">
              <div className="font-mono text-[10px] text-gray-500 tracking-widest">
                SPECIALIZATION
              </div>
              <div className="font-mono text-xs text-gray-200">
                AI/ML & FULL-STACK
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2 rounded bg-gotham-surface/50 border border-gotham-border/70">
            <ShieldCheck size={14} className="text-bat-amber shrink-0" />
            <div className="text-left">
              <div className="font-mono text-[10px] text-gray-500 tracking-widest">
                ACTIVE_CASE_FILES
              </div>
              <div className="font-mono text-xs text-gray-200">
                {data.projects.length} DEPLOYED SYSTEMS
              </div>
            </div>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2.5 px-3 py-2 rounded bg-gotham-surface/50 border border-gotham-border/70">
            <Activity size={14} className="text-emerald-400 shrink-0" />
            <div className="text-left">
              <div className="font-mono text-[10px] text-gray-500 tracking-widest">
                MISSION_STATUS
              </div>
              <div className="font-mono text-xs text-emerald-400">
                OPEN FOR INTERNSHIPS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
