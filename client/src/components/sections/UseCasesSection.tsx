// Design: Swiss Editorial Tech — filterable use-case cards with decision tree and winner badges
import { useState } from "react";
import { useCases, type Tool } from "@/lib/data";
import { Terminal, FileText, Layers, HelpCircle } from "lucide-react";
import DecisionTree from "@/components/charts/DecisionTree";

interface UseCasesSectionProps {
  searchQuery: string;
}

function ToolBadge({ tool }: { tool: Tool }) {
  if (tool === "code") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
      style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.3 0.15 264)" }}>
      <Terminal className="w-3 h-3" /> Claude Code
    </span>
  );
  if (tool === "cowork") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
      style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.45 0.12 60)" }}>
      <FileText className="w-3 h-3" /> Claude Cowork
    </span>
  );
  if (tool === "both") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
      <Layers className="w-3 h-3" /> Both (Sequential)
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
      <HelpCircle className="w-3 h-3" /> Context-Dependent
    </span>
  );
}

function highlight(text: string, query: string) {
  if (!query.trim()) return <>{text}</>;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? <mark key={i}>{part}</mark> : part
      )}
    </>
  );
}

const categoryFilters = [
  { value: "all", label: "All Use Cases" },
  { value: "engineering", label: "Engineering" },
  { value: "knowledge", label: "Knowledge Work" },
  { value: "both", label: "Both" },
];

export default function UseCasesSection({ searchQuery }: UseCasesSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const filtered = useCases.filter((uc) => {
    const matchesCategory = categoryFilter === "all" || uc.category === categoryFilter;
    if (!searchQuery.trim()) return matchesCategory;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      uc.title.toLowerCase().includes(q) ||
      uc.summary.toLowerCase().includes(q) ||
      uc.details.toLowerCase().includes(q) ||
      uc.bestFor.some((b) => b.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="usecases" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 5</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Recommendations by Popular Use Case</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
        To determine which tool is appropriate, evaluate the specific nature of the work being performed. Use the decision tree below for a guided recommendation, or browse all 10 use cases directly.
      </p>

      {/* Figure 6: Interactive Decision Tree */}
      <div className="mb-10">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 6 — Interactive Tool Selection Guide</p>
        <DecisionTree />
      </div>

      {/* Category filter chips */}
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">All Use Cases</p>
      <div className="flex flex-wrap gap-2 mb-8">
        {categoryFilters.map((f) => (
          <button
            key={f.value}
            onClick={() => setCategoryFilter(f.value)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-150 border ${
              categoryFilter === f.value
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:border-foreground hover:text-foreground"
            }`}
          >
            {f.label}
          </button>
        ))}
        <span className="ml-auto text-xs text-muted-foreground self-center font-mono">
          {filtered.length} of {useCases.length} shown
        </span>
      </div>

      {/* Cards grid */}
      {filtered.length === 0 ? (
        <p className="text-muted-foreground text-sm py-12 text-center">No use cases match your filters.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((uc) => {
            const borderColor =
              uc.recommended === "code" ? "oklch(0.38 0.18 264)"
              : uc.recommended === "cowork" ? "oklch(0.62 0.17 60)"
              : "oklch(0.7 0.01 0)";

            return (
              <div
                key={uc.id}
                className="rounded-xl border bg-card overflow-hidden hover:shadow-md transition-shadow duration-200"
                style={{ borderColor }}
              >
                {/* Card header */}
                <div className="px-5 pt-5 pb-4 border-b border-border">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-semibold text-foreground text-base leading-snug">
                      {highlight(uc.title, searchQuery)}
                    </h3>
                    <ToolBadge tool={uc.recommended} />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {highlight(uc.summary, searchQuery)}
                  </p>
                </div>

                {/* Card body */}
                <div className="px-5 py-4">
                  <p className="text-xs leading-relaxed text-muted-foreground mb-4">
                    {highlight(uc.details, searchQuery)}
                  </p>
                  <div>
                    <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-2">Best for</p>
                    <div className="flex flex-wrap gap-1.5">
                      {uc.bestFor.map((item) => (
                        <span key={item} className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                          {highlight(item, searchQuery)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
