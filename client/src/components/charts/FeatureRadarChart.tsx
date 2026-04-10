// Design: Swiss Editorial Tech — radar chart comparing Code vs Cowork across 6 dimensions
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  ResponsiveContainer, Legend, Tooltip
} from "recharts";

const data = [
  { dimension: "Code Editing", code: 10, cowork: 0 },
  { dimension: "File & Doc\nManagement", code: 5, cowork: 10 },
  { dimension: "Research\nSynthesis", code: 4, cowork: 10 },
  { dimension: "Automation\n& CI/CD", code: 10, cowork: 4 },
  { dimension: "Compliance\nReadiness", code: 7, cowork: 2 },
  { dimension: "Non-Technical\nAccessibility", code: 3, cowork: 10 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg px-3 py-2 shadow-lg text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((entry: any) => (
          <div key={entry.name} className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-mono font-semibold text-foreground">{entry.value}/10</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function FeatureRadarChart() {
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <div className="mb-4">
        <h3 className="font-semibold text-foreground text-base mb-1">Capability Coverage Comparison</h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          Relative strength across six key dimensions. Neither tool dominates all areas — they are designed for complementary use.
        </p>
      </div>

      <ResponsiveContainer width="100%" height={320}>
        <RadarChart data={data} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
          <PolarGrid stroke="oklch(0.92 0.004 286)" />
          <PolarAngleAxis
            dataKey="dimension"
            tick={{ fontSize: 11, fontFamily: "DM Sans, sans-serif", fill: "oklch(0.45 0.01 286)" }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 10]}
            tick={{ fontSize: 9, fontFamily: "JetBrains Mono, monospace", fill: "oklch(0.7 0.01 286)" }}
            tickCount={3}
          />
          <Radar
            name="Claude Code"
            dataKey="code"
            stroke="oklch(0.38 0.18 264)"
            fill="oklch(0.38 0.18 264)"
            fillOpacity={0.15}
            strokeWidth={2}
          />
          <Radar
            name="Claude Cowork"
            dataKey="cowork"
            stroke="oklch(0.62 0.17 60)"
            fill="oklch(0.62 0.17 60)"
            fillOpacity={0.15}
            strokeWidth={2}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: 12, fontFamily: "DM Sans, sans-serif", paddingTop: 8 }}
            iconType="circle"
            iconSize={8}
          />
        </RadarChart>
      </ResponsiveContainer>

      <p className="text-[11px] text-muted-foreground text-center mt-2 font-mono">
        Scores are qualitative assessments based on documented capabilities (0–10 scale)
      </p>
    </div>
  );
}
