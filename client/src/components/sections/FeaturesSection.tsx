// Design: Swiss Editorial Tech — feature comparison with radar chart + table
import { Check, X, Minus } from "lucide-react";
import { features } from "@/lib/data";
import FeatureRadarChart from "@/components/charts/FeatureRadarChart";

interface FeaturesSectionProps {
  searchQuery: string;
}

function SupportIcon({ value }: { value: boolean | "partial" }) {
  if (value === true) return <Check className="w-4 h-4 mx-auto" style={{ color: "oklch(0.55 0.15 145)" }} />;
  if (value === false) return <X className="w-4 h-4 mx-auto text-destructive opacity-60" />;
  return <Minus className="w-4 h-4 mx-auto text-muted-foreground" />;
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

export default function FeaturesSection({ searchQuery }: FeaturesSectionProps) {
  const filtered = features.filter((f) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      f.feature.toLowerCase().includes(q) ||
      f.code.toLowerCase().includes(q) ||
      f.cowork.toLowerCase().includes(q)
    );
  });

  return (
    <section id="features" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 2</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Feature and Capability Comparison</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
        The distinction between the two tools becomes clearest when examining their specific capabilities and how each interacts with the user's system.
      </p>

      {/* Radar chart — visual overview before the table */}
      <div className="mb-10">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 3 — Capability Coverage Overview</p>
        <FeatureRadarChart />
      </div>

      {/* Detailed table */}
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Table 1 — Detailed Feature Matrix</p>
      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left px-5 py-3.5 font-semibold text-foreground bg-muted w-[40%]">Feature / Capability</th>
                <th className="px-5 py-3.5 font-semibold text-center w-[25%]" style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.3 0.15 264)" }}>
                  <span className="font-mono text-xs">Claude Code</span>
                </th>
                <th className="px-5 py-3.5 font-semibold text-center w-[25%]" style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.45 0.12 60)" }}>
                  <span className="font-mono text-xs">Claude Cowork</span>
                </th>
                <th className="px-3 py-3.5 text-center bg-muted w-[10%]">
                  <span className="text-xs text-muted-foreground font-mono">Support</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-muted-foreground text-sm">
                    No features match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((row, i) => (
                  <tr
                    key={row.feature}
                    className={`border-b border-border last:border-0 transition-colors duration-75 hover:bg-accent/50 ${i % 2 === 0 ? "bg-background" : "bg-muted/30"}`}
                  >
                    <td className="px-5 py-3 font-medium text-foreground">
                      {highlight(row.feature, searchQuery)}
                    </td>
                    <td className="px-5 py-3 text-center text-xs" style={{ color: "oklch(0.35 0.12 264)" }}>
                      {highlight(row.code, searchQuery)}
                    </td>
                    <td className="px-5 py-3 text-center text-xs" style={{ color: "oklch(0.45 0.1 60)" }}>
                      {highlight(row.cowork, searchQuery)}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1 justify-center">
                        <SupportIcon value={row.codeSupported} />
                        <SupportIcon value={row.coworkSupported} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5" style={{ color: "oklch(0.55 0.15 145)" }} /> Fully supported</span>
        <span className="flex items-center gap-1.5"><Minus className="w-3.5 h-3.5" /> Partial / via scripting</span>
        <span className="flex items-center gap-1.5"><X className="w-3.5 h-3.5 text-destructive opacity-60" /> Not supported</span>
        <span className="ml-auto font-mono">Left icon = Code · Right icon = Cowork</span>
      </div>
    </section>
  );
}
