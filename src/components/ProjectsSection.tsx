"use client";

import React, { useState } from "react";
import { useEditMode } from "@/context/EditModeContext";
import { Project, SOCIAL_PROFILE_URLS } from "@/data/portfolioData";
import {
  HudBrackets,
  GithubGlyph,
  ProjectSchematicBanner,
} from "./HudElements";
import EditableText from "./EditableText";
import ProjectModal from "./ProjectModal";
import {
  ExternalLink,
  Plus,
  Pencil,
  Trash2,
  FolderOpen,
  ArrowUpRight,
  X,
} from "lucide-react";

const FILTER_TAGS = ["All", "AI/ML", "Full-Stack", "Algorithms"];
const PRESET_TAGS = ["AI/ML", "Full-Stack", "Algorithms"];

function generateId() {
  return "proj-" + Math.random().toString(36).substring(2, 9);
}

function createEmptyProject(): Project {
  return {
    id: generateId(),
    title: "",
    codename: "SENTINEL",
    description: "",
    summary: "",
    tags: ["Full-Stack"],
    techStack: ["TypeScript", "Next.js"],
    githubUrl: SOCIAL_PROFILE_URLS.github,
    liveUrl: "",
    imageUrl: "",
    features: ["Interactive core workflow", "Modular system design"],
    architecture: "Modular client-server architecture.",
    challenges: ["Optimizing runtime latency and state synchronization"],
  };
}

export default function ProjectsSection() {
  const { data, updateData, isEditMode, showToast } = useEditMode();
  const [activeFilter, setActiveFilter] = useState("All");
  const [modalEntry, setModalEntry] = useState<{
    project: Project;
    index: number;
  } | null>(null);
  const [editingModal, setEditingModal] = useState<{
    project: Project;
    isNew: boolean;
  } | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filtered =
    activeFilter === "All"
      ? data.projects
      : data.projects.filter((p) => p.tags.includes(activeFilter));

  const openCreateModal = () => {
    setEditingModal({ project: createEmptyProject(), isNew: true });
  };

  const openEditModal = (project: Project, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingModal({ project, isNew: false });
  };

  const deleteProject = (id: string) => {
    updateData((d) => ({
      ...d,
      projects: d.projects.filter((p) => p.id !== id),
    }));
    setConfirmDeleteId(null);
    showToast("CASE FILE REMOVED", "blue");
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    updateData((d) => ({
      ...d,
      projects: d.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const handleSaveModal = (saved: Project, isNew: boolean) => {
    if (isNew) {
      updateData((d) => ({ ...d, projects: [...d.projects, saved] }));
      showToast(`NEW CASE FILE ADDED: ${saved.title}`, "amber");
    } else {
      updateProject(saved.id, saved);
      showToast(`CASE FILE UPDATED: ${saved.title}`, "amber");
    }
    // Reset failed image cache for edited project in case imageUrl changed
    setFailedImages((prev) => {
      const next = { ...prev };
      delete next[saved.id];
      return next;
    });
    setEditingModal(null);
  };

  return (
    <section id="projects" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <FolderOpen size={18} className="text-bat-amber" />
              <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
                {"// SECTOR_01 // CASE FILES"}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
              Featured College Projects
            </h2>
          </div>

          {isEditMode && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded text-xs font-mono font-bold tracking-wider uppercase bg-bat-amber text-gotham-bg hover:shadow-[0_0_20px_rgba(245,197,24,0.35)] transition-all cursor-pointer self-start sm:self-auto"
            >
              <Plus size={15} />
              Add New Project
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {FILTER_TAGS.map((tag) => {
            const count =
              tag === "All"
                ? data.projects.length
                : data.projects.filter((p) => p.tags.includes(tag)).length;
            const isActive = activeFilter === tag;

            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-2 rounded text-xs font-mono tracking-wider border transition-all duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? "bg-bat-amber/15 border-bat-amber text-bat-amber shadow-[0_0_15px_rgba(245,197,24,0.12)]"
                    : "bg-gotham-surface/60 border-gotham-border text-gray-400 hover:border-gray-500 hover:text-gray-200"
                }`}
              >
                <span>{tag}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    isActive
                      ? "bg-bat-amber/20 text-bat-amber"
                      : "bg-gotham-bg text-gray-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Tactical Grid */}
        {filtered.length === 0 ? (
          <div className="bg-gotham-surface border border-gotham-border rounded-lg p-12 text-center">
            <p className="font-mono text-sm text-gray-400 mb-3">
              {"// NO CASE FILES FOUND FOR FILTER: "}
              {activeFilter}
            </p>
            {isEditMode && (
              <button
                type="button"
                onClick={openCreateModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded text-xs font-mono bg-bat-amber/15 border border-bat-amber text-bat-amber hover:bg-bat-amber/25 cursor-pointer"
              >
                <Plus size={14} />
                Add New Project
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filtered.map((project, idx) => {
              const showImage =
                Boolean(project.imageUrl) && !failedImages[project.id];

              return (
                <HudBrackets key={project.id} className="h-full">
                  <article
                    onClick={() => setModalEntry({ project, index: idx })}
                    className="h-full flex flex-col bg-gotham-surface border border-gotham-border rounded-lg overflow-hidden hover:border-bat-amber/40 transition-all duration-300 cursor-pointer"
                  >
                    {/* Preview Banner */}
                    <div className="h-44 relative overflow-hidden border-b border-gotham-border">
                      {showImage ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.imageUrl}
                          alt={project.title}
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      ) : (
                        <ProjectSchematicBanner
                          codename={project.codename}
                          primaryTag={project.tags[0]}
                          index={idx}
                        />
                      )}

                      {/* Edit & Delete Controls Overlay */}
                      {isEditMode && (
                        <div
                          className="absolute top-2.5 right-2.5 z-20 flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={(e) => openEditModal(project, e)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gotham-bg/90 border border-bat-amber/50 rounded text-[11px] font-mono text-bat-amber hover:bg-bat-amber hover:text-gotham-bg transition-colors cursor-pointer"
                            title="Edit project"
                          >
                            <Pencil size={12} />
                            Edit
                          </button>

                          {confirmDeleteId === project.id ? (
                            <div className="flex items-center gap-1 bg-gotham-bg/95 border border-red-500/60 rounded p-1">
                              <button
                                type="button"
                                onClick={() => deleteProject(project.id)}
                                className="px-2 py-0.5 bg-red-500 text-white rounded text-[11px] font-mono font-semibold hover:bg-red-600 cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="px-1.5 py-0.5 text-gray-400 hover:text-white text-[11px] font-mono cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(project.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gotham-bg/90 border border-red-500/40 rounded text-[11px] font-mono text-red-400 hover:bg-red-500/20 transition-colors cursor-pointer"
                              title="Delete project"
                            >
                              <Trash2 size={12} />
                              Delete
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Category Tags */}
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 text-[11px] font-mono text-teal-blue bg-teal-blue/5 border border-teal-blue/30 rounded tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Title */}
                      <div className="mb-2">
                        <EditableText
                          value={project.title}
                          onChange={(v) =>
                            updateProject(project.id, { title: v })
                          }
                          as="h3"
                          stopPropagation
                          className="font-tactical text-xl sm:text-2xl font-bold text-white group-hover:text-bat-amber transition-colors tracking-wide"
                        />
                      </div>

                      {/* Problem-Solution Summary */}
                      <div className="mb-5 flex-1">
                        <EditableText
                          value={project.summary}
                          onChange={(v) =>
                            updateProject(project.id, { summary: v })
                          }
                          as="p"
                          multiline
                          stopPropagation
                          className="text-gray-400 text-sm leading-relaxed"
                        />
                      </div>

                      {/* Monospace Tech Stack Pills */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-[11px] font-mono text-gray-300 bg-gotham-bg rounded border border-gotham-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Footer Links */}
                      <div
                        className="flex flex-wrap items-center gap-4 pt-4 border-t border-gotham-border mt-auto"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-bat-amber hover:text-bat-amber/80 transition-colors"
                          >
                            <ExternalLink size={13} />
                            Live Demo
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-mono text-gray-300 hover:text-white transition-colors"
                          >
                            <GithubGlyph className="w-3.5 h-3.5" />
                            Source Code
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setModalEntry({ project, index: idx })
                          }
                          className="inline-flex items-center gap-1 text-xs font-mono text-teal-blue hover:text-bat-amber transition-colors ml-auto cursor-pointer"
                        >
                          <span>Inspect Dossier</span>
                          <ArrowUpRight size={13} />
                        </button>
                      </div>
                    </div>
                  </article>
                </HudBrackets>
              );
            })}
          </div>
        )}
      </div>

      {/* Dossier Detail Modal */}
      {modalEntry && (
        <ProjectModal
          project={modalEntry.project}
          index={modalEntry.index}
          onClose={() => setModalEntry(null)}
        />
      )}

      {/* Create / Edit Project Modal */}
      {editingModal && (
        <ProjectEditModal
          project={editingModal.project}
          isNew={editingModal.isNew}
          onSave={(updated) => handleSaveModal(updated, editingModal.isNew)}
          onClose={() => setEditingModal(null)}
        />
      )}
    </section>
  );
}

// ─── Project Create / Edit Modal ──────────────────────────────────
function ProjectEditModal({
  project,
  isNew,
  onSave,
  onClose,
}: {
  project: Project;
  isNew: boolean;
  onSave: (p: Project) => void;
  onClose: () => void;
}) {
  const [form, setForm] = useState<Project>({ ...project });
  const [techInput, setTechInput] = useState(project.techStack.join(", "));
  const [customTagInput, setCustomTagInput] = useState("");
  const [error, setError] = useState("");

  const update = <K extends keyof Project>(key: K, value: Project[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const togglePresetTag = (tag: string) => {
    setForm((prev) => {
      const exists = prev.tags.includes(tag);
      return {
        ...prev,
        tags: exists
          ? prev.tags.filter((t) => t !== tag)
          : [...prev.tags, tag],
      };
    });
  };

  const addCustomTag = () => {
    const clean = customTagInput.trim();
    if (!clean || form.tags.includes(clean)) {
      setCustomTagInput("");
      return;
    }
    update("tags", [...form.tags, clean]);
    setCustomTagInput("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError("Project title is required.");
      return;
    }
    const parsedTech = techInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    onSave({
      ...form,
      title: form.title.trim(),
      codename: form.codename.trim() || "CLASSIFIED",
      summary:
        form.summary.trim() ||
        form.description.trim() ||
        "Engineering case study.",
      description:
        form.description.trim() ||
        form.summary.trim() ||
        "Detailed project architecture and implementation.",
      tags: form.tags.length > 0 ? form.tags : ["Full-Stack"],
      techStack: parsedTech.length > 0 ? parsedTech : ["TypeScript"],
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-project-modal-title"
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="bg-gotham-surface border border-bat-amber/50 rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="p-6 border-b border-gotham-border flex items-center justify-between sticky top-0 bg-gotham-surface z-10">
          <div>
            <span className="font-mono text-[10px] text-bat-amber tracking-widest uppercase">
              {"// CASE_FILE_DATABASE"}
            </span>
            <h3
              id="edit-project-modal-title"
              className="font-display text-lg font-bold text-white mt-0.5"
            >
              {isNew ? "Add New Project" : `Edit Project: ${project.title}`}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded bg-red-500/10 border border-red-500/40 text-red-400 font-mono text-xs">
              {error}
            </div>
          )}

          {/* Title & Codename */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
                PROJECT TITLE *
              </label>
              <input
                required
                className="w-full bg-gotham-bg border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
                value={form.title}
                onChange={(e) => {
                  setError("");
                  update("title", e.target.value);
                }}
                placeholder="e.g., Autonomous Drone Vision"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
                CODENAME
              </label>
              <input
                className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none uppercase"
                value={form.codename}
                onChange={(e) =>
                  update("codename", e.target.value.toUpperCase())
                }
                placeholder="ORACLE"
              />
            </div>
          </div>

          {/* Category Tags */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              FILTER TAGS
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {PRESET_TAGS.map((tag) => {
                const selected = form.tags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => togglePresetTag(tag)}
                    className={`px-3 py-1 rounded text-xs font-mono border transition-colors cursor-pointer ${
                      selected
                        ? "bg-teal-blue/20 border-teal-blue text-teal-blue"
                        : "bg-gotham-bg border-gotham-border text-gray-400 hover:border-gray-500"
                    }`}
                  >
                    {selected ? `✓ ${tag}` : `+ ${tag}`}
                  </button>
                );
              })}
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 bg-gotham-bg border border-gotham-border text-white rounded px-3 py-1.5 text-xs font-mono focus:border-bat-amber outline-none"
                value={customTagInput}
                onChange={(e) => setCustomTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addCustomTag();
                  }
                }}
                placeholder="Add custom tag..."
              />
              <button
                type="button"
                onClick={addCustomTag}
                className="px-3 py-1.5 rounded text-xs font-mono border border-gotham-border text-gray-300 hover:border-bat-amber hover:text-bat-amber cursor-pointer"
              >
                Add Tag
              </button>
            </div>
            {form.tags.filter((t) => !PRESET_TAGS.includes(t)).length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.tags
                  .filter((t) => !PRESET_TAGS.includes(t))
                  .map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-mono bg-teal-blue/15 border border-teal-blue/40 text-teal-blue"
                    >
                      {t}
                      <button
                        type="button"
                        onClick={() =>
                          update(
                            "tags",
                            form.tags.filter((item) => item !== t)
                          )
                        }
                        className="hover:text-white cursor-pointer"
                      >
                        ×
                      </button>
                    </span>
                  ))}
              </div>
            )}
          </div>

          {/* Summary */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              CARD SUMMARY (PROBLEM & SOLUTION)
            </label>
            <textarea
              rows={2}
              className="w-full bg-gotham-bg border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.summary}
              onChange={(e) => update("summary", e.target.value)}
              placeholder="Concise problem-solution summary shown on the project card..."
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              FULL DOSSIER DESCRIPTION
            </label>
            <textarea
              rows={3}
              className="w-full bg-gotham-bg border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="Detailed overview shown when opening the Batcomputer Dossier modal..."
            />
          </div>

          {/* Tech Stack */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              TECH STACK (COMMA-SEPARATED)
            </label>
            <input
              className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Python, PyTorch, Next.js, Docker"
            />
          </div>

          {/* Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
                GITHUB REPO URL
              </label>
              <input
                type="url"
                className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
                value={form.githubUrl}
                onChange={(e) => update("githubUrl", e.target.value)}
                placeholder="https://github.com/username/repo"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
                LIVE DEMO URL (OPTIONAL)
              </label>
              <input
                type="url"
                className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
                value={form.liveUrl}
                onChange={(e) => update("liveUrl", e.target.value)}
                placeholder="https://demo.example.com"
              />
            </div>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              BANNER IMAGE URL (OPTIONAL — LEAVE BLANK FOR HUD SCHEMATIC)
            </label>
            <input
              type="url"
              className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.imageUrl}
              onChange={(e) => update("imageUrl", e.target.value)}
              placeholder="https://..."
            />
          </div>

          {/* Features */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              KEY FEATURES (ONE PER LINE)
            </label>
            <textarea
              rows={3}
              className="w-full bg-gotham-bg border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.features.join("\n")}
              onChange={(e) =>
                update(
                  "features",
                  e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)
                )
              }
            />
          </div>

          {/* Architecture */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              ARCHITECTURE OVERVIEW
            </label>
            <textarea
              rows={2}
              className="w-full bg-gotham-bg border border-gotham-border text-white font-mono rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.architecture}
              onChange={(e) => update("architecture", e.target.value)}
            />
          </div>

          {/* Challenges */}
          <div>
            <label className="block text-xs font-mono text-gray-400 mb-1.5 tracking-wider">
              CHALLENGES SOLVED (ONE PER LINE)
            </label>
            <textarea
              rows={2}
              className="w-full bg-gotham-bg border border-gotham-border text-white rounded px-3 py-2 text-sm focus:border-bat-amber outline-none"
              value={form.challenges.join("\n")}
              onChange={(e) =>
                update(
                  "challenges",
                  e.target.value.split("\n").map((s) => s.trim()).filter(Boolean)
                )
              }
            />
          </div>
        </div>

        {/* Modal Actions */}
        <div className="p-6 border-t border-gotham-border flex justify-end gap-3 sticky bottom-0 bg-gotham-surface">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            CANCEL
          </button>
          <button
            type="submit"
            className="px-6 py-2 bg-bat-amber text-gotham-bg font-mono font-bold text-xs tracking-wider uppercase rounded hover:shadow-[0_0_18px_rgba(245,197,24,0.35)] transition-all cursor-pointer"
          >
            {isNew ? "DEPLOY CASE FILE" : "SAVE CHANGES"}
          </button>
        </div>
      </form>
    </div>
  );
}
