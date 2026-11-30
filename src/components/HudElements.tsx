"use client";

import React from "react";
import { Code2, Globe, Link2, Trophy } from "lucide-react";

export function HudBrackets({
  children,
  className = "",
  glowOnHover = true,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  glowOnHover?: boolean;
  active?: boolean;
}) {
  const borderClass = active
    ? "border-bat-amber"
    : "border-[#2D3648] group-hover:border-bat-amber";

  return (
    <div className={`relative group ${className}`}>
      {/* Top-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none z-20 absolute -top-px -left-px w-3.5 h-3.5 border-t-2 border-l-2 transition-colors duration-300 ${borderClass}`}
      />
      {/* Top-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none z-20 absolute -top-px -right-px w-3.5 h-3.5 border-t-2 border-r-2 transition-colors duration-300 ${borderClass}`}
      />
      {/* Bottom-left bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none z-20 absolute -bottom-px -left-px w-3.5 h-3.5 border-b-2 border-l-2 transition-colors duration-300 ${borderClass}`}
      />
      {/* Bottom-right bracket */}
      <span
        aria-hidden="true"
        className={`pointer-events-none z-20 absolute -bottom-px -right-px w-3.5 h-3.5 border-b-2 border-r-2 transition-colors duration-300 ${borderClass}`}
      />
      {/* Faint Bat-Signal amber hover glow */}
      {glowOnHover && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-[0_0_28px_rgba(245,197,24,0.12)]"
        />
      )}
      {children}
    </div>
  );
}

export function BatEmblem({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Wayne Tech Emblem"
    >
      <path d="M32 8 L29 3 L26 9 L15 5 L2 7 L11 14 L17 13 L22 18 L27 16 L32 25 L37 16 L42 18 L47 13 L53 14 L62 7 L49 5 L38 9 L35 3 Z" />
    </svg>
  );
}

export function GithubGlyph({
  className = "w-4 h-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.31 3.435 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.295 24 17.805 24 12.5 24 5.87 18.627.5 12 .5z" />
    </svg>
  );
}

export function LinkedinGlyph({
  className = "w-4 h-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export function XGlyph({
  className = "w-4 h-4",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function SocialIcon({
  iconName,
  size = 16,
}: {
  iconName: string;
  size?: number;
}) {
  const style: React.CSSProperties = { width: size, height: size };
  switch (iconName.toLowerCase()) {
    case "github":
      return <GithubGlyph style={style} className="shrink-0" />;
    case "linkedin":
      return <LinkedinGlyph style={style} className="shrink-0" />;
    case "twitter":
    case "x":
      return <XGlyph style={style} className="shrink-0" />;
    case "trophy":
    case "codeforces":
      return <Trophy style={style} className="shrink-0" />;
    case "code2":
      return <Code2 style={style} className="shrink-0" />;
    case "globe":
      return <Globe style={style} className="shrink-0" />;
    default:
      return <Link2 style={style} className="shrink-0" />;
  }
}

export function ProjectSchematicBanner({
  codename,
  primaryTag,
  index,
  hideTopRightTag = false,
}: {
  codename: string;
  primaryTag?: string;
  index: number;
  hideTopRightTag?: boolean;
}) {
  const fileNum = String(index + 1).padStart(2, "0");

  return (
    <div className="relative w-full h-full bg-[#090B10] overflow-hidden flex items-center justify-center">
      {/* Fine tactical subgrid */}
      <div className="absolute inset-0 bg-tactical-subgrid opacity-70" />
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,197,24,0.09)_0%,rgba(56,189,248,0.03)_42%,transparent_72%)]"
      />
      {/* Radar concentric circles */}
      <svg
        viewBox="0 0 320 140"
        className="absolute inset-0 w-full h-full opacity-35 pointer-events-none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle
          cx="160"
          cy="70"
          r="56"
          fill="none"
          stroke="#1E2430"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle
          cx="160"
          cy="70"
          r="34"
          fill="none"
          stroke="#38BDF8"
          strokeOpacity="0.3"
          strokeWidth="0.75"
        />
        <line
          x1="0"
          y1="70"
          x2="320"
          y2="70"
          stroke="#1E2430"
          strokeWidth="0.75"
        />
        <line
          x1="160"
          y1="0"
          x2="160"
          y2="140"
          stroke="#1E2430"
          strokeWidth="0.75"
        />
      </svg>

      {/* Top HUD corner metadata */}
      <div className="absolute top-2.5 left-3 flex items-center gap-2 font-mono text-[10px] tracking-widest text-teal-blue/80">
        <span className="w-1.5 h-1.5 rounded-full bg-teal-blue animate-pulse" />
        <span>CASE_{fileNum}</span>
      </div>
      {primaryTag && !hideTopRightTag && (
        <div className="absolute top-2.5 right-3 font-mono text-[10px] tracking-widest text-gray-500 uppercase">
          [{primaryTag}]
        </div>
      )}

      {/* Center Codename Emblem */}
      <div className="relative z-10 text-center px-4">
        <div className="font-mono text-[10px] text-bat-amber/70 tracking-[0.28em] uppercase mb-1">
          {"// PROJECT_CODENAME"}
        </div>
        <div className="font-display text-lg sm:text-xl font-bold tracking-[0.22em] text-white/85 group-hover:text-bat-amber transition-colors duration-300">
          {codename || "CLASSIFIED"}
        </div>
        <div className="mt-2 mx-auto w-20 h-px bg-gradient-to-r from-transparent via-bat-amber/60 to-transparent" />
      </div>
    </div>
  );
}
