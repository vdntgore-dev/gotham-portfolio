"use client";

import React, { useEffect, useState } from "react";
import { Project } from "@/data/portfolioData";
import { GithubGlyph, ProjectSchematicBanner } from "./HudElements";
import { X, ExternalLink, Shield, Cpu, AlertTriangle, Layers } from "lucide-react";

export default function ProjectModal({
  project,
  index,
  onClose,
}: {
  project: Project;
  index: number;
  onClose: () => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const showImage = Boolean(project.imageUrl) && !imgFailed;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div
        className="relative bg-gotham-surface border border-bat-amber/40 rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-[0_0_50px_rgba(245,197,24,0.12)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner */}
        <div className="h-44 sm:h-52 relative border-b border-gotham-border overflow-hidden">
          {showImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.imageUrl}
              alt={project.title}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <ProjectSchematicBanner
              codename={project.codename}
              primaryTag={project.tags[0]}
              index={index}
              hideTopRightTag
            />
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="absolute top-3 right-3 z-20 p-2 bg-gotham-bg/85 border border-gotham-border text-gray-400 hover:text-bat-amber hover:border-bat-amber/50 rounded transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Header */}
        <div className="p-6 border-b border-gotham-border">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="font-mono text-xs text-bat-amber tracking-widest">
              {"// DOSSIER_FILE: "}
              {project.codename || "CLASSIFIED"}
            </span>
          </div>
          <h2
            id="dossier-title"
            className="font-display text-2xl sm:text-3xl font-bold text-white"
          >
            {project.title}
          </h2>
          <div className="flex flex-wrap gap-2 mt-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs font-mono text-teal-blue bg-teal-blue/10 border border-teal-blue/30 rounded tracking-wider"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Mission Brief / Description */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs text-bat-amber tracking-widest mb-2.5">
              <Shield size={14} />
              MISSION BRIEF
            </h3>
            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Key Features */}
          {project.features.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs text-bat-amber tracking-widest mb-2.5">
                <Layers size={14} />
                KEY CAPABILITIES & FEATURES
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {project.features.map((f, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-gray-300 text-sm bg-gotham-bg/70 border border-gotham-border rounded px-3 py-2"
                  >
                    <span className="text-bat-amber font-mono mt-0.5 shrink-0">
                      ▸
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* System Architecture */}
          <div>
            <h3 className="flex items-center gap-2 font-mono text-xs text-bat-amber tracking-widest mb-2.5">
              <Cpu size={14} />
              SYSTEM ARCHITECTURE
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed font-mono bg-gotham-bg p-4 rounded border border-gotham-border">
              {project.architecture}
            </p>
          </div>

          {/* Challenges Solved */}
          {project.challenges.length > 0 && (
            <div>
              <h3 className="flex items-center gap-2 font-mono text-xs text-bat-amber tracking-widest mb-2.5">
                <AlertTriangle size={14} />
                ENGINEERING CHALLENGES SOLVED
              </h3>
              <ul className="space-y-2">
                {project.challenges.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-gray-300 text-sm"
                  >
                    <span className="text-teal-blue font-mono text-xs mt-1 shrink-0">
                      [{String(i + 1).padStart(2, "0")}]
                    </span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Tech Stack */}
          <div>
            <h3 className="font-mono text-xs text-bat-amber tracking-widest mb-2.5">
              DEPLOYED TECH STACK
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 text-xs font-mono text-gray-200 bg-gotham-bg rounded border border-gotham-border"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gotham-border flex flex-wrap items-center justify-between gap-3 bg-gotham-bg/40">
          <div className="flex flex-wrap gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 bg-bat-amber text-gotham-bg font-mono font-bold text-xs tracking-wider uppercase rounded hover:shadow-[0_0_18px_rgba(245,197,24,0.35)] transition-all"
              >
                <ExternalLink size={14} />
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 border border-gotham-border bg-gotham-surface text-gray-200 font-mono text-xs tracking-wider uppercase rounded hover:border-bat-amber/40 hover:text-bat-amber transition-all"
              >
                <GithubGlyph className="w-4 h-4" />
                Source Code
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
          >
            CLOSE_DOSSIER [ESC]
          </button>
        </div>
      </div>
    </div>
  );
}
