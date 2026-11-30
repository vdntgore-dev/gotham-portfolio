import { ArrowUpRight, GitPullRequest } from "lucide-react";
import { SAI_PULL_REQUESTS } from "@/data/portfolioData";
import { HudBrackets } from "./HudElements";

export default function OpenSourceContributionsSection() {
  return (
    <section id="contributions" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="flex items-center gap-2.5 mb-2">
            <GitPullRequest size={18} className="text-bat-amber" />
            <span className="font-mono text-xs text-bat-amber tracking-[0.25em] uppercase">
              {"// SECTOR_03 // S&AI OPEN-SOURCE CONTRIBUTIONS"}
            </span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-wide">
                S&amp;AI Pull Requests
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                ML-CaPsule tasks submitted to S-AI-Projects.
              </p>
            </div>
            <span className="font-mono text-xs text-teal-blue border border-teal-blue/25 bg-teal-blue/5 px-3 py-1.5 rounded">
              {String(SAI_PULL_REQUESTS.length).padStart(2, "0")} TASKS
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SAI_PULL_REQUESTS.map((pullRequest) => (
            <HudBrackets key={pullRequest.number} className="h-full">
              <a
                href={pullRequest.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View S&AI ML-CaPsule pull request #${pullRequest.number}: ${pullRequest.title}`}
                className="group flex h-full flex-col rounded-lg border border-gotham-border bg-gotham-surface p-5 transition-all duration-300 hover:border-bat-amber/50 hover:bg-gotham-surface/90"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-widest text-teal-blue/80">
                    {pullRequest.taskId}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded border border-emerald-400/30 bg-emerald-400/5 px-2 py-1 font-mono text-[10px] tracking-wider text-emerald-400">
                    <GitPullRequest size={12} />
                    OPEN · PR #{pullRequest.number}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-bold leading-snug text-white transition-colors group-hover:text-bat-amber">
                  {pullRequest.title}
                </h3>

                <span className="mt-5 inline-flex items-center gap-1 self-start font-mono text-[10px] uppercase tracking-wider text-bat-amber">
                  View pull request
                  <ArrowUpRight size={13} />
                </span>
              </a>
            </HudBrackets>
          ))}
        </div>
      </div>
    </section>
  );
}
