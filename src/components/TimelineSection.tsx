"use client";

import React from "react";
import { useEditMode } from "@/context/EditModeContext";
import { TimelineEntry } from "@/data/portfolioData";
import { HudBrackets } from "./HudElements";
import EditableText from "./EditableText";
import { Clock, Trophy, Flag, Star, Plus, Trash2 } from "lucide-react";

const TYPE_CONFIG: Record<
  TimelineEntry["type"],
  {
    label: string;
    icon: React.ElementType;
    color: string;
    badgeClass: string;
    borderColor: string;
    bgColor: string;
  }
> = {
  hackathon: {
    label: "HACKATHON",
    icon: Trophy,
    color: "text-bat-amber",
    badgeClass: "text-bat-amber border-bat-amber/35 bg-bat-amber/10",
    borderColor: "border-bat-amber/50",
    bgColor: "bg-bat-amber/15",
  },
  achievement: {
    label: "ACHIEVEMENT",
    icon: Star,
    color: "text-teal-blue",
    badgeClass: "text-teal-blue border-teal-blue/35 bg-teal-blue/10",
    borderColor: "border-teal-blue/50",
    bgColor: "bg-teal-blue/15",
  },
  milestone: {
    label: "MILESTONE",
    icon: Flag,
    color: "text-emerald-400",
    badgeClass: "text-emerald-400 border-emerald-400/35 bg-emerald-400/10",
    borderColor: "border-emerald-400/50",
    bgColor: "bg-emerald-400/15",
  },
};

export default function TimelineSection() {
  const { data, updateData, isEditMode, showToast } = useEditMode();

  const updateEntry = <K extends keyof TimelineEntry>(
    id: string,
    field: K,
    value: TimelineEntry[K]
  ) => {
    updateData((d) => ({
      ...d,
      timeline: d.timeline.map((entry) =>
        entry.id === id ? { ...entry, [field]: value } : entry
      ),
    }));
  };

  const addEntry = () => {
    const newEntry: TimelineEntry = {
      id: "tl-" + Math.random().toString(36).substring(2, 9),
      date: "DEC 2026",
      title: "New Hackathon / Milestone",
      description:
        "Click to describe the hackathon build, competitive achievement, or engineering milestone.",
      type: "hackathon",
    };
    updateData((d) => ({ ...d, timeline: [newEntry, ...d.timeline] }));
    showToast("NEW MISSION LOG ENTRY ADDED", "amber");
  };

  const deleteEntry = (id: string) => {
    updateData((d) => ({
      ...d,
      timeline: d.timeline.filter((entry) => entry.id !== id),
    }));
    showToast("MISSION LOG ENTRY REMOVED", "blue");
  };

  return (
    <section id="timeline" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <Clock size={18} className="text-bat-amber" />
              <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
                {"// SECTOR_03 // MISSION LOG"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
              Hackathons &amp; Achievements
            </h2>
          </div>

          {isEditMode && (
            <button
              type="button"
              onClick={addEntry}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-mono font-bold tracking-wider uppercase bg-bat-amber/15 border border-bat-amber text-bat-amber hover:bg-bat-amber hover:text-gotham-bg transition-all cursor-pointer self-start sm:self-auto"
            >
              <Plus size={14} />
              Add Mission Entry
            </button>
          )}
        </div>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-[18px] sm:left-[22px] top-2 bottom-4 w-px bg-gradient-to-b from-bat-amber/60 via-gotham-border to-transparent"
          />

          <div className="space-y-6">
            {data.timeline.map((entry) => {
              const config = TYPE_CONFIG[entry.type] || TYPE_CONFIG.milestone;
              const Icon = config.icon;

              return (
                <div
                  key={entry.id}
                  className="relative flex gap-4 sm:gap-6 group items-start"
                >
                  {/* Icon Node */}
                  <div
                    className={`relative z-10 shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full border-2 ${config.borderColor} ${config.bgColor} bg-gotham-bg flex items-center justify-center group-hover:scale-105 transition-transform duration-200 mt-1`}
                  >
                    <Icon size={16} className={config.color} />
                  </div>

                  {/* Card */}
                  <HudBrackets className="flex-1">
                    <div className="bg-gotham-surface border border-gotham-border rounded-lg p-5 hover:border-bat-amber/35 transition-all duration-300">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <EditableText
                            value={entry.date}
                            onChange={(v) => updateEntry(entry.id, "date", v)}
                            as="span"
                            className="font-mono text-xs text-gray-400 tracking-widest uppercase"
                          />
                          {isEditMode ? (
                            <select
                              value={entry.type}
                              onChange={(e) =>
                                updateEntry(
                                  entry.id,
                                  "type",
                                  e.target.value as TimelineEntry["type"]
                                )
                              }
                              className="bg-gotham-bg border border-gotham-border text-[10px] font-mono text-bat-amber rounded px-2 py-0.5 outline-none focus:border-bat-amber"
                            >
                              <option value="hackathon">HACKATHON</option>
                              <option value="achievement">ACHIEVEMENT</option>
                              <option value="milestone">MILESTONE</option>
                            </select>
                          ) : (
                            <span
                              className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-widest border ${config.badgeClass}`}
                            >
                              {config.label}
                            </span>
                          )}
                        </div>

                        {isEditMode && (
                          <button
                            type="button"
                            onClick={() => deleteEntry(entry.id)}
                            className="p-1 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                            title="Delete mission entry"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>

                      <EditableText
                        value={entry.title}
                        onChange={(v) => updateEntry(entry.id, "title", v)}
                        as="h3"
                        className="font-tactical text-lg sm:text-xl font-bold text-white mb-1.5"
                      />

                      <EditableText
                        value={entry.description}
                        onChange={(v) =>
                          updateEntry(entry.id, "description", v)
                        }
                        as="p"
                        multiline
                        className="text-gray-400 text-sm leading-relaxed"
                      />
                    </div>
                  </HudBrackets>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
