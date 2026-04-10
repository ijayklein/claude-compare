// Design: Swiss Editorial Tech — pricing table + token consumption chart
import { pricing } from "@/lib/data";
import { AlertCircle } from "lucide-react";
import TokenChart from "@/components/charts/TokenChart";

export default function PricingSection() {
  return (
    <section id="pricing" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 3</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Pricing and Plan Access</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-8">
        Both tools are included in the same Claude subscription plans, drawing from a shared token budget. There is no free tier for either tool.
      </p>

      {/* Table 2 */}
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Table 2 — Plan Comparison</p>
      <div className="rounded-xl border border-border overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted">
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Plan</th>
                <th className="text-center px-5 py-3.5 font-semibold text-foreground">Monthly Price</th>
                <th className="text-center px-5 py-3.5 font-semibold" style={{ color: "oklch(0.38 0.18 264)" }}>
                  <span className="font-mono text-xs">Claude Code</span>
                </th>
                <th className="text-center px-5 py-3.5 font-semibold" style={{ color: "oklch(0.55 0.17 60)" }}>
                  <span className="font-mono text-xs">Claude Cowork</span>
                </th>
                <th className="text-left px-5 py-3.5 font-semibold text-foreground">Token Budget</th>
              </tr>
            </thead>
            <tbody>
              {pricing.map((row, i) => (
                <tr
                  key={row.plan}
                  className={`border-b border-border last:border-0 transition-colors hover:bg-accent/40 ${i % 2 === 0 ? "bg-background" : "bg-muted/20"}`}
                >
                  <td className="px-5 py-3.5 font-semibold text-foreground">{row.plan}</td>
                  <td className="px-5 py-3.5 text-center font-mono text-sm font-medium text-foreground">{row.price}</td>
                  <td className="px-5 py-3.5 text-center text-xs" style={{ color: row.code === "No" ? "oklch(0.55 0.01 0)" : "oklch(0.38 0.18 264)" }}>
                    {row.code}
                  </td>
                  <td className="px-5 py-3.5 text-center text-xs" style={{ color: row.cowork === "No" ? "oklch(0.55 0.01 0)" : "oklch(0.55 0.17 60)" }}>
                    {row.cowork}
                  </td>
                  <td className="px-5 py-3.5 text-xs font-mono text-muted-foreground">{row.tokens}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Figure 4: Token chart */}
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 4 — Token Consumption by Plan</p>
      <TokenChart />
    </section>
  );
}
