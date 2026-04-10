// Design: Swiss Editorial Tech — roles table with tool color coding
import { roles } from "@/lib/data";
import { Terminal, FileText, Layers } from "lucide-react";
import type { Tool } from "@/lib/data";

interface RolesSectionProps {
  searchQuery: string;
}

function PrimaryToolBadge({ tool }: { tool: Tool }) {
  if (tool === "code") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded"
      style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.3 0.15 264)" }}>
      <Terminal className="w-2.5 h-2.5" /> Code
    </span>
  );
  if (tool === "cowork") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded"
      style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.45 0.12 60)" }}>
      <FileText className="w-2.5 h-2.5" /> Cowork
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono px-2 py-0.5 rounded bg-muted text-muted-foreground">
      <Layers className="w-2.5 h-2.5" /> Both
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

export default function RolesSection({ searchQuery }: RolesSectionProps) {
  const filtered = roles.filter((r) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      r.role.toLowerCase().includes(q) ||
      r.primary.toLowerCase().includes(q) ||
      r.note.toLowerCase().includes(q)
    );
  });

  return (
    <section id="roles" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 6</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Recommendations by Role</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
        Different roles within an organization will find different entry points and optimal configurations for these tools.
      </p>

      <div className="rounded-xl border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Role</th>
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Primary Tool</th>
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Secondary Tool</th>
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Key Consideration</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-muted-foreground text-sm">
                    No roles match your search.
                  </td>
                </tr>
              ) : (
                filtered.map((row, i) => (
                  <tr
                    key={row.role}
                    className={`border-b border-border last:border-0 transition-colors hover:bg-accent/40 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <PrimaryToolBadge tool={row.primaryTool} />
                        <span className="font-semibold text-foreground">{highlight(row.role, searchQuery)}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-xs font-mono" style={{
                      color: row.primaryTool === "code" ? "oklch(0.38 0.18 264)"
                        : row.primaryTool === "cowork" ? "oklch(0.55 0.17 60)"
                        : "oklch(0.45 0.01 0)"
                    }}>
                      {highlight(row.primary, searchQuery)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground font-mono">
                      {highlight(row.secondary, searchQuery)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-muted-foreground leading-relaxed max-w-xs">
                      {highlight(row.note, searchQuery)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
