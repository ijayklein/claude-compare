// Design: Swiss Editorial Tech — security cards with severity indicators + risk matrix
import { securityItems } from "@/lib/data";
import { AlertTriangle, Shield, ShieldAlert } from "lucide-react";
import SecurityMatrix from "@/components/charts/SecurityMatrix";

interface SecuritySectionProps {
  searchQuery: string;
}

function SeverityBadge({ severity }: { severity: "high" | "medium" | "shared" }) {
  if (severity === "high") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
      <ShieldAlert className="w-3 h-3" /> High Risk
    </span>
  );
  if (severity === "shared") return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200">
      <AlertTriangle className="w-3 h-3" /> Shared Risk
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
      <Shield className="w-3 h-3" /> Medium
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

export default function SecuritySection({ searchQuery }: SecuritySectionProps) {
  const filtered = securityItems.filter((s) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      s.title.toLowerCase().includes(q) ||
      s.body.toLowerCase().includes(q) ||
      s.mitigation.toLowerCase().includes(q)
    );
  });

  return (
    <section id="security" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 7</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Security Considerations</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
        Both tools introduce security risks that differ in nature and severity. Organizations must plan for these before deployment — not after.
      </p>

      {/* Figure 7: Risk Matrix */}
      <div className="mb-10">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 7 — Security Risk Matrix</p>
        <SecurityMatrix />
      </div>

      {/* Detailed cards */}
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-4">Detailed Risk Breakdown</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.length === 0 ? (
          <p className="col-span-2 text-muted-foreground text-sm py-12 text-center">No security items match your search.</p>
        ) : (
          filtered.map((item) => {
            const borderColor =
              item.severity === "high" ? "oklch(0.65 0.2 25)"
              : item.severity === "shared" ? "oklch(0.62 0.17 60)"
              : "oklch(0.7 0.01 0)";

            return (
              <div
                key={item.title}
                className="rounded-xl border bg-card overflow-hidden"
                style={{ borderColor }}
              >
                <div className="px-5 pt-5 pb-4 border-b border-border">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-foreground text-base">{highlight(item.title, searchQuery)}</h3>
                    <SeverityBadge severity={item.severity} />
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {highlight(item.body, searchQuery)}
                  </p>
                </div>
                <div className="px-5 py-4 bg-muted/30">
                  <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">Mitigation</p>
                  <p className="text-xs leading-relaxed text-foreground">
                    {highlight(item.mitigation, searchQuery)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Conclusion */}
      <div className="mt-10 p-6 rounded-xl border border-border bg-card">
        <h3 className="font-serif text-xl text-foreground mb-3">Conclusion</h3>
        <p className="text-sm leading-relaxed text-muted-foreground mb-3">
          Claude Cowork and Claude Code represent two complementary answers to the same question: how can AI take on the execution of complex, multi-step work so that humans can focus on judgment, direction, and strategy?
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground mb-3">
          Claude Cowork answers that question for the knowledge workforce — the analysts, marketers, researchers, and operations professionals who spend their days in documents, spreadsheets, and applications. Claude Code answers it for the engineering workforce — the developers, architects, and technical builders who work in codebases, terminals, and pipelines.
        </p>
        <p className="text-sm leading-relaxed text-muted-foreground">
          The right choice is determined not by which tool is more capable, but by which environment the work lives in. For organizations deploying either tool at scale, the investment in governance infrastructure — audit logging, secrets management, review processes, and security policies — is as important as the subscription itself.
        </p>
      </div>

      {/* References */}
      <div className="mt-8 p-5 rounded-xl bg-muted/40 border border-border">
        <p className="text-[10px] font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">References</p>
        <ol className="space-y-1.5 text-xs text-muted-foreground">
          <li>[1–2] Anthropic. (2026). <a href="https://www.anthropic.com/product/claude-cowork" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Cowork product page</a></li>
          <li>[3] Anthropic. (2026). <a href="https://code.claude.com/docs/en/overview" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Code Docs overview</a></li>
          <li>[4] Anthropic. (2026). <a href="https://www.anthropic.com/product/claude-code" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Code product page</a></li>
          <li>[5] NineTwoThree. (2026). <a href="https://www.ninetwothree.co/blog/claude-cowork-vs-claude-code" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Cowork vs Claude Code: The Complete Business Guide</a></li>
          <li>[6] Anthropic Support. (2026). <a href="https://support.claude.com/en/articles/13345190-get-started-with-cowork" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Get started with Cowork</a></li>
          <li>[7] Salcan, Y. E. (2026). <a href="https://medium.com/@yunusemresalcan/claude-vs-claude-code-vs-cowork-which-one-do-you-actually-need-66d3952a2eb4" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude vs Claude Code vs Cowork — Medium</a></li>
          <li>[8] Dyouri, A. (2026). <a href="https://www.ssdnodes.com/blog/claude-code-pricing-in-2026-every-plan-explained-pro-max-api-teams/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Code Pricing in 2026 — SSD Nodes</a></li>
          <li>[9] SentiSight.ai. (2026). <a href="https://www.sentisight.ai/how-much-cost-claude-cowork/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Claude Cowork Cost</a></li>
          <li>[10] Rogers, R. (2026). <a href="https://www.wired.com/story/anthropic-claude-cowork-agent/" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Hands On With Anthropic's Claude Cowork — WIRED</a></li>
        </ol>
      </div>
    </section>
  );
}
