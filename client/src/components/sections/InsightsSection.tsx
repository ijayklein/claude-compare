// Design: Swiss Editorial Tech — numbered insight cards with workflow diagram for Insight 6
import { insights } from "@/lib/data";
import { ZoomIn } from "lucide-react";
import { useState } from "react";

const WORKFLOW_DIAGRAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522684805/DgPQZzzAaDrCJQcQwyfzne/workflow-pipeline-Ta5iywJkR7gkcWTJ5cEV4h.webp";

interface InsightsSectionProps {
  searchQuery: string;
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

function WorkflowFigure() {
  const [lightbox, setLightbox] = useState(false);
  return (
    <>
      <figure
        className="mt-5 rounded-xl border border-border overflow-hidden bg-card group cursor-zoom-in"
        onClick={() => setLightbox(true)}
      >
        <div className="relative">
          <img
            src={WORKFLOW_DIAGRAM}
            alt="Complementary workflow: Cowork synthesizes research, Claude Code implements features"
            className="w-full h-auto block"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
            <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-80 transition-opacity drop-shadow-lg" />
          </div>
        </div>
        <figcaption className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border font-mono bg-muted/30">
          Fig. 5 — The complementary workflow: Cowork handles knowledge work, Claude Code handles engineering execution. Click to enlarge.
        </figcaption>
      </figure>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightbox(false)}
        >
          <img src={WORKFLOW_DIAGRAM} alt="Complementary workflow diagram" className="max-w-full max-h-full rounded-xl shadow-2xl" />
        </div>
      )}
    </>
  );
}

export default function InsightsSection({ searchQuery }: InsightsSectionProps) {
  const filtered = insights.filter((ins) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return ins.title.toLowerCase().includes(q) || ins.body.toLowerCase().includes(q) || (ins.tag || "").toLowerCase().includes(q);
  });

  return (
    <section id="insights" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 4</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Key Insights and Takeaways</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-10">
        Based on the architectural differences and real-world deployment feedback, six key insights emerge regarding the adoption and utility of these tools.
      </p>

      <div className="space-y-5">
        {filtered.length === 0 ? (
          <p className="text-muted-foreground text-sm py-8 text-center">No insights match your search.</p>
        ) : (
          filtered.map((ins) => (
            <div
              key={ins.number}
              className="flex gap-5 p-6 rounded-xl border border-border bg-card hover:shadow-sm transition-shadow duration-200"
            >
              {/* Number */}
              <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-serif text-lg font-bold"
                style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.38 0.18 264)" }}>
                {ins.number}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h3 className="font-semibold text-foreground text-base leading-snug">
                    {highlight(ins.title, searchQuery)}
                  </h3>
                  {ins.tag && (
                    <span className="shrink-0 text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border border-border text-muted-foreground uppercase tracking-wide">
                      {ins.tag}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {highlight(ins.body, searchQuery)}
                </p>

                {/* Workflow diagram for Insight 6 */}
                {ins.number === 6 && <WorkflowFigure />}
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
