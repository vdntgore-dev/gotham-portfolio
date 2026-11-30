import { ArrowUpRight, Code2, GitFork } from "lucide-react";
import { PUBLIC_GIT_REPOSITORIES } from "@/data/portfolioData";
import { HudBrackets } from "./HudElements";

export default function TasksDoneSection() {
  return (
    <section id="tasks-done" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-2">
            <Code2 size={18} className="text-bat-amber" />
            <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
              {"// SECTOR_02 // COMPLETED WORK"}
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
                Tasks Done
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                Public repositories from my GitHub profile.
              </p>
            </div>
            <span className="font-mono text-xs text-teal-blue border border-teal-blue/25 bg-teal-blue/5 px-3 py-1.5 rounded">
              {String(PUBLIC_GIT_REPOSITORIES.length).padStart(2, "0")} REPOSITORIES
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {PUBLIC_GIT_REPOSITORIES.map((repository, index) => (
            <HudBrackets key={repository.name} className="h-full">
              <a
                href={repository.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${repository.name} on GitHub`}
                className="group flex h-full flex-col rounded-lg border border-gotham-border bg-gotham-surface p-5 transition-all duration-300 hover:border-bat-amber/50 hover:bg-gotham-surface/90"
              >
                <div className="mb-5 flex items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-teal-blue/70">
                    REPOSITORY_{String(index + 1).padStart(2, "0")}
                  </span>
                  {repository.isFork && (
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] tracking-wider text-gray-400">
                      <GitFork size={12} />
                      FORK
                    </span>
                  )}
                </div>

                <h3 className="mb-2 break-all font-display text-lg font-bold text-white transition-colors group-hover:text-bat-amber">
                  {repository.name}
                </h3>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="font-mono text-xs text-gray-400">
                    {repository.language ?? "Git repository"}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-bat-amber">
                    View repo
                    <ArrowUpRight size={13} />
                  </span>
                </div>
              </a>
            </HudBrackets>
          ))}
        </div>
      </div>
    </section>
  );
}
