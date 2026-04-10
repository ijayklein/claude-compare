// Design: Swiss Editorial Tech — security risk matrix showing severity vs. exposure
import { Shield, ShieldAlert, AlertTriangle } from "lucide-react";

interface RiskItem {
  label: string;
  severity: 1 | 2 | 3; // 1=medium, 2=high, 3=critical
  exposure: 1 | 2 | 3; // 1=limited, 2=moderate, 3=wide
  tool: "code" | "cowork" | "both";
  description: string;
}

const risks: RiskItem[] = [
  { label: "Prompt Injection", severity: 2, exposure: 3, tool: "both", description: "Malicious instructions embedded in processed documents" },
  { label: "MCP Supply Chain", severity: 2, exposure: 2, tool: "both", description: "Malicious third-party MCP connector code" },
  { label: "Filesystem Access", severity: 3, exposure: 3, tool: "code", description: "SSH keys, .env files, credentials in scope" },
  { label: "Audit Gap (Compliance)", severity: 3, exposure: 2, tool: "cowork", description: "No audit trail for regulated data workflows" },
  { label: "Credential Exfiltration", severity: 3, exposure: 2, tool: "code", description: "Secrets exposed via injected instructions" },
  { label: "Sandboxed VM Escape", severity: 1, exposure: 1, tool: "cowork", description: "Low risk — VM limits blast radius" },
];

const severityLabels = ["", "Medium", "High", "Critical"];
const exposureLabels = ["", "Limited", "Moderate", "Wide"];

const severityColors = [
  "",
  "oklch(0.75 0.12 145)", // medium = green-ish
  "oklch(0.72 0.18 60)",  // high = amber
  "oklch(0.62 0.22 25)",  // critical = red
];

const toolColors: Record<string, string> = {
  code: "oklch(0.38 0.18 264)",
  cowork: "oklch(0.62 0.17 60)",
  both: "oklch(0.5 0.01 0)",
};

const toolLabels: Record<string, string> = {
  code: "Code only",
  cowork: "Cowork only",
  both: "Both tools",
};

export default function SecurityMatrix() {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-6 py-4 border-b border-border">
        <h3 className="font-semibold text-foreground text-sm mb-1">Security Risk Matrix</h3>
        <p className="text-xs text-muted-foreground">Severity vs. exposure scope for each identified risk vector</p>
      </div>

      <div className="p-6">
        {/* Matrix grid */}
        <div className="relative">
          {/* Y-axis label */}
          <div className="absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-widest whitespace-nowrap" style={{ transformOrigin: "center" }}>
            Severity →
          </div>

          <div className="ml-8">
            {/* Grid */}
            <div className="grid grid-cols-3 gap-2 mb-2">
              {[3, 2, 1].map((sev) =>
                [1, 2, 3].map((exp) => {
                  const cellRisks = risks.filter((r) => r.severity === sev && r.exposure === exp);
                  const bgIntensity = (sev + exp) / 6;
                  const cellBg = bgIntensity > 0.8 ? "oklch(0.95 0.06 25)" : bgIntensity > 0.6 ? "oklch(0.97 0.05 60)" : "oklch(0.97 0.02 145)";

                  return (
                    <div
                      key={`${sev}-${exp}`}
                      className="min-h-[80px] rounded-lg p-2.5 border border-border/50 transition-colors"
                      style={{ background: cellRisks.length > 0 ? cellBg : "oklch(0.97 0.001 286)" }}
                    >
                      {cellRisks.map((risk) => (
                        <div key={risk.label} className="mb-1.5 last:mb-0">
                          <div className="flex items-start gap-1.5">
                            <span className="w-2 h-2 rounded-full mt-0.5 shrink-0" style={{ background: toolColors[risk.tool] }} />
                            <div>
                              <p className="text-[11px] font-semibold text-foreground leading-tight">{risk.label}</p>
                              <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">{risk.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                      {cellRisks.length === 0 && (
                        <div className="h-full flex items-center justify-center">
                          <span className="text-[10px] text-muted-foreground/40 font-mono">—</span>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* X-axis labels */}
            <div className="grid grid-cols-3 gap-2 mb-1">
              {exposureLabels.slice(1).map((label) => (
                <div key={label} className="text-center text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-wide">
                  {label}
                </div>
              ))}
            </div>
            <p className="text-center text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-widest">Exposure Scope →</p>
          </div>

          {/* Y-axis labels */}
          <div className="absolute left-8 top-0 h-full flex flex-col justify-around pointer-events-none" style={{ width: 0 }}>
            {["Critical", "High", "Medium"].map((label) => (
              <div key={label} className="text-[10px] font-mono font-semibold text-muted-foreground uppercase tracking-wide" style={{ transform: "translateX(-2.5rem)", whiteSpace: "nowrap" }}>
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="mt-5 pt-4 border-t border-border flex flex-wrap gap-4">
          {Object.entries(toolColors).map(([tool, color]) => (
            <div key={tool} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              {toolLabels[tool]}
            </div>
          ))}
          <div className="ml-auto flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="w-2.5 h-2.5 rounded bg-red-100 border border-red-200" />
            Higher risk zone
          </div>
        </div>
      </div>
    </div>
  );
}
