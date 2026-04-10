// Design: Swiss Editorial Tech — token consumption bar chart using Recharts
// Shows token budget per plan for Code vs Cowork with relative consumption rates
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell
} from "recharts";

const data = [
  { plan: "Pro", budget: 44000, codeUsage: 44000, coworkUsage: 44000, note: "Both hit limits quickly" },
  { plan: "Max 5×", budget: 88000, codeUsage: 88000, coworkUsage: 88000, note: "Cowork exhausts faster" },
  { plan: "Max 20×", budget: 220000, codeUsage: 220000, coworkUsage: 220000, note: "Recommended for heavy Cowork" },
  { plan: "Team Premium", budget: 220000, codeUsage: 220000, coworkUsage: 220000, note: "5× standard allocation" },
];

// Relative "effective sessions" per plan — Cowork uses ~3x more tokens per task
const sessionData = [
  { plan: "Pro ($20)", codeSessions: 8, coworkSessions: 3, label: "~8 Code sessions vs ~3 Cowork sessions" },
  { plan: "Max 5× ($100)", codeSessions: 20, coworkSessions: 7, label: "~20 Code sessions vs ~7 Cowork sessions" },
  { plan: "Max 20× ($200)", codeSessions: 50, coworkSessions: 17, label: "~50 Code sessions vs ~17 Cowork sessions" },
  { plan: "Team ($100–125)", codeSessions: 50, coworkSessions: 17, label: "~50 Code sessions vs ~17 Cowork sessions" },
];

const CODE_COLOR = "oklch(0.38 0.18 264)";
const COWORK_COLOR = "oklch(0.62 0.17 60)";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-4 py-3 shadow-lg text-sm">
        <p className="font-semibold text-foreground mb-2">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: entry.fill }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-mono font-semibold text-foreground">{entry.value} sessions</span>
          </div>
        ))}
        <p className="text-xs text-muted-foreground mt-2 border-t border-border pt-2">
          Cowork uses ~3× more tokens per task due to vision-based screen reasoning
        </p>
      </div>
    );
  }
  return null;
};

export default function TokenChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-5">
        <h3 className="font-semibold text-foreground text-base mb-1">Effective Sessions per Plan</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Cowork consumes ~3× more tokens per task than Claude Code because it reasons about the screen visually (screenshot-based navigation). This chart shows estimated productive sessions per billing cycle.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={sessionData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.92 0.004 286)" vertical={false} />
          <XAxis
            dataKey="plan"
            tick={{ fontSize: 11, fontFamily: "DM Sans, sans-serif", fill: "oklch(0.55 0.016 286)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fontFamily: "DM Sans, sans-serif", fill: "oklch(0.55 0.016 286)" }}
            axisLine={false}
            tickLine={false}
            label={{ value: "Sessions", angle: -90, position: "insideLeft", offset: 10, style: { fontSize: 11, fill: "oklch(0.55 0.016 286)", fontFamily: "DM Sans" } }}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "oklch(0.967 0.001 286 / 0.5)" }} />
          <Legend
            wrapperStyle={{ fontSize: 12, fontFamily: "DM Sans, sans-serif", paddingTop: 12 }}
            iconType="square"
            iconSize={10}
          />
          <Bar dataKey="codeSessions" name="Claude Code" fill="oklch(0.38 0.18 264)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="coworkSessions" name="Claude Cowork" fill="oklch(0.62 0.17 60)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 flex items-start gap-2 p-3 rounded-lg bg-amber-50 border border-amber-200">
        <span className="text-amber-600 text-xs font-mono font-semibold shrink-0 mt-0.5">⚠</span>
        <p className="text-xs text-amber-800 leading-relaxed">
          <strong>Budget recommendation:</strong> Heavy Cowork users should plan for Max 5× or Max 20× from the start. The Pro plan is often insufficient for sustained daily Cowork use.
        </p>
      </div>
    </div>
  );
}
