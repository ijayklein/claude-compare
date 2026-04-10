// Design: Swiss Editorial Tech — architecture overview with inline SVG MCP diagram
import { Terminal, Monitor, Share2, Lock, ZoomIn } from "lucide-react";
import { useState } from "react";
import MCPDiagram from "@/components/charts/MCPDiagram";

const EXEC_DIAGRAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522684805/DgPQZzzAaDrCJQcQwyfzne/execution-layer-diagram-QKXiZU53oLWA8WyLG5kL8M.webp";
const MCP_DIAGRAM = "https://d2xsxph8kpxj0f.cloudfront.net/310519663522684805/DgPQZzzAaDrCJQcQwyfzne/mcp-architecture-user_7697bbf6.png";

interface ArchitectureSectionProps {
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

function DiagramFigure({ src, caption, alt }: { src: string; caption: string; alt: string }) {
  const [lightbox, setLightbox] = useState(false);
  return (
    <>
      <figure className="rounded-xl border border-border overflow-hidden bg-card group cursor-zoom-in" onClick={() => setLightbox(true)}>
        <div className="relative">
          <img src={src} alt={alt} className="w-full h-auto block" loading="lazy" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors flex items-center justify-center">
            <ZoomIn className="w-6 h-6 text-white opacity-0 group-hover:opacity-80 transition-opacity drop-shadow-lg" />
          </div>
        </div>
        <figcaption className="px-4 py-2.5 text-xs text-muted-foreground border-t border-border font-mono bg-muted/30">
          {caption}
        </figcaption>
      </figure>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setLightbox(false)}
        >
          <img src={src} alt={alt} className="max-w-full max-h-full rounded-xl shadow-2xl" />
        </div>
      )}
    </>
  );
}

export default function ArchitectureSection({ searchQuery }: ArchitectureSectionProps) {
  const h = (text: string) => highlight(text, searchQuery);

  return (
    <section id="architecture" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 1</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Core Identity and Architecture</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-10">
        {h("Before looking at features, it helps to understand the environment each tool works in — because that single factor determines almost everything else about how they behave.")}
      </p>

      {/* Figure 1: Execution Layer Diagram */}
      <div className="mb-10">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 1 — Execution Environments</p>
        <DiagramFigure
          src={EXEC_DIAGRAM}
          alt="Execution layer diagram showing Claude Code running natively on OS vs Claude Cowork running in a sandboxed VM"
          caption="Fig. 1 — Claude Code runs with full OS permissions; Cowork operates inside a sandboxed virtual machine. Click to enlarge."
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {/* Claude Code card */}
        <div className="rounded-xl border-2 overflow-hidden" style={{ borderColor: "oklch(0.38 0.18 264)" }}>
          <div className="px-6 py-4 flex items-center gap-3" style={{ background: "oklch(0.22 0.08 264)" }}>
            <Terminal className="w-5 h-5 text-white" />
            <div>
              <h3 className="font-serif text-lg text-white leading-tight">Claude Code</h3>
              <p className="text-xs font-mono" style={{ color: "oklch(0.78 0.06 264)" }}>The Agentic Engineering Partner</p>
            </div>
          </div>
          <div className="px-6 py-5 bg-card">
            <p className="text-sm leading-relaxed text-card-foreground mb-4">
              {h("Claude Code is a command-line interface (CLI) tool that brings AI-powered development directly into the developer's terminal, IDE (VS Code, JetBrains), desktop application, and web browser. It is designed to understand an entire codebase at the project level, trace dependencies across modules, edit multiple files simultaneously, run test suites, interpret failures, and commit code.")}
            </p>
            <blockquote className="border-l-4 pl-4 py-1 text-sm italic text-muted-foreground" style={{ borderColor: "oklch(0.38 0.18 264)" }}>
              "Claude Code is an agentic coding system that reads your codebase, makes changes across files, runs tests, and delivers committed code."
            </blockquote>
            <div className="mt-4 flex items-start gap-2 p-3 rounded-lg" style={{ background: "oklch(0.95 0.04 264)" }}>
              <Lock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "oklch(0.38 0.18 264)" }} />
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.3 0.1 264)" }}>
                <strong>Execution environment:</strong> {h("Runs directly in the terminal with the full filesystem permissions and shell execution capabilities of the user who launched it.")}
              </p>
            </div>
          </div>
        </div>

        {/* Claude Cowork card */}
        <div className="rounded-xl border-2 overflow-hidden" style={{ borderColor: "oklch(0.62 0.17 60)" }}>
          <div className="px-6 py-4 flex items-center gap-3" style={{ background: "oklch(0.62 0.17 60)" }}>
            <Monitor className="w-5 h-5 text-white" />
            <div>
              <h3 className="font-serif text-lg text-white leading-tight">Claude Cowork</h3>
              <p className="text-xs font-mono text-white/80">The Agentic Knowledge Assistant</p>
            </div>
          </div>
          <div className="px-6 py-5 bg-card">
            <p className="text-sm leading-relaxed text-card-foreground mb-4">
              {h("Claude Cowork brings the same agentic architecture to a non-technical audience via the Claude Desktop application. It is designed for knowledge workers — analysts, marketers, operations managers, researchers, and legal professionals — who need to automate repetitive, time-consuming tasks involving local files, documents, and cross-application workflows.")}
            </p>
            <blockquote className="border-l-4 pl-4 py-1 text-sm italic text-muted-foreground" style={{ borderColor: "oklch(0.62 0.17 60)" }}>
              "Instead of responding to prompts one at a time, Claude can take on complex, multi-step tasks and execute them on your behalf."
            </blockquote>
            <div className="mt-4 flex items-start gap-2 p-3 rounded-lg" style={{ background: "oklch(0.97 0.05 60)" }}>
              <Lock className="w-4 h-4 mt-0.5 shrink-0" style={{ color: "oklch(0.55 0.17 60)" }} />
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.4 0.08 60)" }}>
                <strong>Execution environment:</strong> {h("Runs inside a sandboxed virtual machine on the user's computer. Can only access folders and applications that the user explicitly approves.")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Figure 2: MCP Architecture — inline SVG for completeness */}
      <div className="mb-8">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-3">Figure 2 — Shared MCP Architecture</p>
        <MCPDiagram />
      </div>

      {/* Shared foundation */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex items-center gap-2 mb-3">
          <Share2 className="w-4 h-4 text-muted-foreground" />
          <h3 className="font-semibold text-sm text-foreground">Shared Foundation</h3>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {h("Both tools were built on the same premise: that the most valuable AI is one that takes an outcome as input and handles the execution independently. Both support the Model Context Protocol (MCP) for connecting to external services such as Google Drive, Slack, Jira, and GitHub. Both are available on the same Claude subscription tiers. And both were described by Anthropic's own non-technical teams — Marketing and Data — as the tools they gravitated toward when chat interfaces were insufficient for complex, multi-step work.")}
        </p>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
          {["Same Claude Models", "MCP Integrations", "Same Subscription Plans", "Multi-Step Autonomy"].map((item) => (
            <div key={item} className="text-center text-xs font-mono py-2 px-3 rounded-lg bg-muted text-muted-foreground">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
