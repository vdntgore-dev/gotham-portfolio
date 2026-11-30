"use client";

import React, { useState } from "react";
import { useEditMode } from "@/context/EditModeContext";
import { HudBrackets } from "./HudElements";
import EditableText from "./EditableText";
import { Code2, Brain, Globe, Wrench, Crosshair, Plus, X } from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Code2,
  Brain,
  Globe,
  Wrench,
};

export default function SkillsSection() {
  const { data, updateData, isEditMode } = useEditMode();
  const [newSkills, setNewSkills] = useState<Record<string, string>>({});

  const updateCategoryTitle = (catId: string, title: string) => {
    updateData((d) => ({
      ...d,
      skillCategories: d.skillCategories.map((c) =>
        c.id === catId ? { ...c, title } : c
      ),
    }));
  };

  const updateSkillName = (catId: string, skillIndex: number, name: string) => {
    updateData((d) => ({
      ...d,
      skillCategories: d.skillCategories.map((c) =>
        c.id === catId
          ? {
              ...c,
              skills: c.skills.map((s, idx) =>
                idx === skillIndex ? { ...s, name } : s
              ),
            }
          : c
      ),
    }));
  };

  const removeSkill = (catId: string, skillIndex: number) => {
    updateData((d) => ({
      ...d,
      skillCategories: d.skillCategories.map((c) =>
        c.id === catId
          ? { ...c, skills: c.skills.filter((_, idx) => idx !== skillIndex) }
          : c
      ),
    }));
  };

  const addSkill = (catId: string) => {
    const val = (newSkills[catId] || "").trim();
    if (!val) return;
    updateData((d) => ({
      ...d,
      skillCategories: d.skillCategories.map((c) =>
        c.id === catId
          ? { ...c, skills: [...c.skills, { name: val }] }
          : c
      ),
    }));
    setNewSkills((prev) => ({ ...prev, [catId]: "" }));
  };

  return (
    <section id="skills" className="py-24 relative">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-2">
            <Crosshair size={18} className="text-bat-amber" />
            <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
              {"// SECTOR_02 // TECH ARSENAL"}
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
            Skills &amp; Tools
          </h2>
        </div>

        {/* 2x2 Tactical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.skillCategories.map((category, idx) => {
            const Icon = ICON_MAP[category.iconName] || Code2;
            const moduleId = `MOD_${String(idx + 1).padStart(2, "0")}`;

            return (
              <HudBrackets key={category.id} className="h-full">
                <div className="h-full bg-gotham-surface border border-gotham-border rounded-lg p-6 hover:border-bat-amber/40 transition-all duration-300 flex flex-col">
                  {/* Category Header */}
                  <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-gotham-border/80">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2.5 rounded bg-bat-amber/10 border border-bat-amber/25 text-bat-amber group-hover:bg-bat-amber/20 transition-colors shrink-0">
                        <Icon size={18} />
                      </div>
                      <EditableText
                        value={category.title}
                        onChange={(v) => updateCategoryTitle(category.id, v)}
                        as="h3"
                        className="font-tactical text-xl font-bold text-white tracking-wide"
                      />
                    </div>
                    <span className="font-mono text-[10px] text-teal-blue/70 tracking-widest shrink-0">
                      {moduleId}
                    </span>
                  </div>

                  {/* Skill Pills */}
                  <div className="flex flex-wrap gap-2 flex-1 content-start">
                    {category.skills.map((skill, sIdx) => (
                      <div
                        key={`${category.id}-${sIdx}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-gray-200 bg-gotham-bg border border-gotham-border rounded hover:border-bat-amber/40 hover:text-bat-amber transition-all duration-200"
                      >
                        <EditableText
                          value={skill.name}
                          onChange={(v) =>
                            updateSkillName(category.id, sIdx, v)
                          }
                          as="span"
                          className="font-mono text-xs"
                        />
                        {isEditMode && (
                          <button
                            type="button"
                            onClick={() => removeSkill(category.id, sIdx)}
                            className="text-gray-500 hover:text-red-400 transition-colors ml-0.5 cursor-pointer"
                            title={`Remove ${skill.name}`}
                            aria-label={`Remove ${skill.name}`}
                          >
                            <X size={12} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Inline Add Skill Input in Edit Mode */}
                  {isEditMode && (
                    <div className="mt-5 pt-4 border-t border-gotham-border/70 flex gap-2">
                      <input
                        type="text"
                        value={newSkills[category.id] || ""}
                        onChange={(e) =>
                          setNewSkills((prev) => ({
                            ...prev,
                            [category.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            addSkill(category.id);
                          }
                        }}
                        placeholder={`Add to ${category.title}...`}
                        className="flex-1 bg-gotham-bg border border-gotham-border text-white text-xs font-mono rounded px-3 py-1.5 outline-none focus:border-bat-amber"
                      />
                      <button
                        type="button"
                        onClick={() => addSkill(category.id)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded text-xs font-mono bg-bat-amber/15 border border-bat-amber/40 text-bat-amber hover:bg-bat-amber/25 transition-colors cursor-pointer"
                      >
                        <Plus size={13} />
                        Add
                      </button>
                    </div>
                  )}
                </div>
              </HudBrackets>
            );
          })}
        </div>
      </div>
    </section>
  );
}
