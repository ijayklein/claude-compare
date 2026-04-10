// Design: Swiss Editorial Tech — split-panel hero, indigo=Code, amber=Cowork
import { Terminal, FileText, ArrowDown } from "lucide-react";

export default function HeroSection() {
  const scrollToArchitecture = () => {
    document.getElementById("architecture")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Top meta bar */}
      <div className="border-b border-border px-6 py-2 flex items-center gap-4 text-xs text-muted-foreground font-mono bg-background">
        <span>Manus AI Research · April 2026</span>
        <span className="ml-auto">7 parts · 10 use cases · 6 insights</span>
      </div>

      {/* Split hero */}
      <div className="grid grid-cols-1 md:grid-cols-2 min-h-[420px]">
        {/* Claude Code side */}
        <div
          className="relative flex flex-col justify-end p-8 md:p-12"
          style={{ background: "oklch(0.22 0.08 264)" }}
        >
          <div className="absolute top-8 left-8 opacity-10">
            <Terminal className="w-32 h-32 text-white" />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded mb-4"
              style={{ background: "oklch(0.38 0.18 264)", color: "oklch(0.95 0.04 264)" }}>
              <Terminal className="w-3 h-3" /> CLI · IDE · Terminal
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-white mb-3 leading-tight">
              Claude Code
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "oklch(0.82 0.04 264)" }}>
              The agentic engineering partner. Reads your codebase, edits files across modules, runs tests, and commits code — with the full permissions of the developer who launched it.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Engineers", "DevOps", "Technical PMs", "Builders"].map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded font-mono"
                  style={{ background: "oklch(0.3 0.1 264)", color: "oklch(0.85 0.04 264)" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Claude Cowork side */}
        <div
          className="relative flex flex-col justify-end p-8 md:p-12"
          style={{ background: "oklch(0.94 0.06 60)" }}
        >
          <div className="absolute top-8 right-8 opacity-10">
            <FileText className="w-32 h-32" style={{ color: "oklch(0.45 0.15 60)" }} />
          </div>
          <div className="relative z-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold px-2.5 py-1 rounded mb-4"
              style={{ background: "oklch(0.62 0.17 60)", color: "white" }}>
              <FileText className="w-3 h-3" /> Desktop App · GUI
            </span>
            <h2 className="text-3xl md:text-4xl font-serif mb-3 leading-tight" style={{ color: "oklch(0.2 0.06 60)" }}>
              Claude Cowork
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "oklch(0.35 0.06 60)" }}>
              The agentic knowledge assistant. Organizes files, synthesizes research, creates documents and presentations — all inside a sandboxed VM, no terminal required.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Analysts", "Marketing", "Operations", "Legal", "Finance"].map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded font-mono"
                  style={{ background: "oklch(0.85 0.07 60)", color: "oklch(0.28 0.08 60)" }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Intro text */}
      <div className="px-6 md:px-12 py-10 max-w-3xl">
        <h1 className="text-2xl md:text-3xl font-serif text-foreground mb-4 leading-snug">
          Two tools. One model. Entirely different environments.
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Anthropic's Claude ecosystem has bifurcated its agentic capabilities to serve two distinct audiences. Both tools share the same underlying intelligence and Model Context Protocol (MCP) architecture — but where they execute, who they serve, and what they can safely do differs fundamentally. This guide covers architecture, features, pricing, insights, use-case recommendations, role guidance, and security considerations.
        </p>
        <button
          onClick={scrollToArchitecture}
          className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
        >
          Start reading <ArrowDown className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
