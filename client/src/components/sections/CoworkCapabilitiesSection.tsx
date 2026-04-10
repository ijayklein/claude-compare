// Design: Swiss Editorial Tech — Cowork-specific capabilities deep-dive
// Covers: Skills, Computer Use / Screen Control, Scheduled Tasks, Cross-App Workflows
import { BookOpen, Monitor, Clock, Layers, ChevronRight, ZoomIn } from "lucide-react";
import { useState } from "react";

interface CoworkCapabilitiesSectionProps {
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

// Inline SVG diagram: Skills lifecycle
function SkillsLifecycleDiagram() {
  const steps = [
    { label: "Define Task", sub: "Describe a multi-step workflow in natural language" },
    { label: "Execute Once", sub: "Cowork runs the task and confirms each step" },
    { label: "Save as Skill", sub: "Name it and store it as a reusable playbook" },
    { label: "Trigger Anytime", sub: "One click or schedule to rerun the exact workflow" },
  ];
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-5">
        Figure A — Skills Lifecycle
      </p>
      <div className="flex flex-col sm:flex-row items-stretch gap-0">
        {steps.map((step, i) => (
          <div key={step.label} className="flex sm:flex-col items-center flex-1">
            {/* Step box */}
            <div
              className="flex-1 sm:w-full rounded-lg p-3 text-center"
              style={{ background: "oklch(0.97 0.05 60)", border: "1.5px solid oklch(0.85 0.1 60)" }}
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold mx-auto mb-2"
                style={{ background: "oklch(0.62 0.17 60)", color: "white" }}
              >
                {i + 1}
              </div>
              <p className="text-xs font-semibold text-foreground leading-tight mb-1">{step.label}</p>
              <p className="text-[10px] text-muted-foreground leading-tight">{step.sub}</p>
            </div>
            {/* Arrow */}
            {i < steps.length - 1 && (
              <ChevronRight
                className="w-4 h-4 shrink-0 mx-1 sm:mx-auto sm:my-1 sm:rotate-90"
                style={{ color: "oklch(0.62 0.17 60)" }}
              />
            )}
          </div>
        ))}
      </div>
      <p className="text-[10px] text-muted-foreground mt-4 font-mono text-center">
        Skills persist between sessions and can be shared with teammates (Team plan)
      </p>
    </div>
  );
}

// Inline SVG diagram: Computer Use flow
function ComputerUseDiagram() {
  const steps = [
    { icon: "📸", label: "Screenshot", sub: "Captures current screen state" },
    { icon: "🧠", label: "Reason", sub: "Identifies UI elements & next action" },
    { icon: "🖱️", label: "Interact", sub: "Clicks, types, scrolls in any app" },
    { icon: "✅", label: "Verify", sub: "Confirms result before proceeding" },
  ];
  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-5">
        Figure B — Computer Use Loop
      </p>
      <div className="relative flex items-center justify-between gap-2">
        {steps.map((step, i) => (
          <div key={step.label} className="flex-1 text-center">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl mx-auto mb-2 border-2"
              style={{ borderColor: "oklch(0.38 0.18 264)", background: "oklch(0.96 0.03 264)" }}
            >
              {step.icon}
            </div>
            <p className="text-xs font-semibold text-foreground">{step.label}</p>
            <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">{step.sub}</p>
            {i < steps.length - 1 && (
              <div
                className="absolute top-6 h-0.5 w-[calc(25%-2rem)]"
                style={{
                  left: `calc(${(i + 1) * 25}% - 1rem)`,
                  background: "oklch(0.38 0.18 264)",
                  opacity: 0.3,
                }}
              />
            )}
          </div>
        ))}
      </div>
      <div className="mt-4 p-3 rounded-lg bg-muted/40 border border-border">
        <p className="text-[11px] text-muted-foreground leading-relaxed text-center">
          <strong className="text-foreground">Key distinction:</strong> Cowork does not require an API or integration for each app — it interacts with the GUI the same way a human would, making it compatible with any desktop application.
        </p>
      </div>
    </div>
  );
}

const capabilities = [
  {
    id: "skills",
    icon: BookOpen,
    color: "oklch(0.62 0.17 60)",
    colorLight: "oklch(0.97 0.05 60)",
    title: "Skills — Reusable Task Playbooks",
    badge: "Cowork Exclusive",
    summary: "Skills are Cowork's answer to automation without code. They allow users to define a multi-step workflow once, save it by name, and rerun it on demand or on a schedule.",
    body: `When a user completes a task in Cowork — for example, "read all PDFs in this folder, extract the key figures, and produce an Excel summary" — they can save that entire workflow as a named Skill. The next time the same task is needed, they trigger the Skill with a single click rather than re-describing the workflow from scratch.

Skills are particularly powerful for recurring operational tasks: weekly reporting, monthly data consolidation, or regular competitive monitoring. On Team plans, Skills can be shared across team members, effectively creating a shared library of institutional knowledge encoded as executable workflows.

Claude Code has no direct equivalent. Its analogue is the CLAUDE.md file, which stores project-level context and conventions — but CLAUDE.md is a passive memory file, not an executable playbook. Skills are active: they encode the steps, not just the context.`,
    diagram: <SkillsLifecycleDiagram />,
  },
  {
    id: "computer-use",
    icon: Monitor,
    color: "oklch(0.38 0.18 264)",
    colorLight: "oklch(0.96 0.03 264)",
    title: "Computer Use — Vision-Based Screen Control",
    badge: "Cowork Exclusive",
    summary: "Cowork can see and control the user's screen using vision-based reasoning, allowing it to interact with any desktop application without requiring an API or integration.",
    body: `Unlike Claude Code — which operates entirely in the terminal and has no awareness of the visual state of the screen — Cowork uses a screenshot-based perception loop to navigate the desktop. It captures the current screen state, reasons about which UI element to interact with next, executes the action (click, type, scroll, drag), and then verifies the result before proceeding.

This capability is what makes Cowork genuinely cross-application. It can open a PDF in Preview, read its contents, switch to Excel, enter data, switch to Outlook, and send the result as an email — all without any of those applications having an API or MCP connector. The only requirement is that the application is running on the same desktop.

The tradeoff is token cost: each screenshot-based reasoning step consumes significantly more tokens than a text-based interaction, which is why Cowork users exhaust token budgets faster than Claude Code users performing equivalent work.`,
    diagram: <ComputerUseDiagram />,
  },
  {
    id: "scheduled-tasks",
    icon: Clock,
    color: "oklch(0.55 0.14 200)",
    colorLight: "oklch(0.96 0.03 200)",
    title: "Scheduled Tasks — Desktop-Bound Automation",
    badge: "Partial (Both Tools)",
    summary: "Both tools support scheduled tasks, but with a critical operational difference: Cowork requires the desktop app to remain open, while Claude Code can run on a server indefinitely.",
    body: `Cowork allows users to schedule any Skill or task to run at a specified time or interval — daily, weekly, or on a custom cron-style schedule. This is a significant capability for knowledge workers who want to automate recurring reports or monitoring tasks.

However, there is a critical operational constraint: Cowork's scheduled tasks run on the user's local machine and require the Claude Desktop application to remain open and the computer to remain awake. If the machine sleeps or the app is closed, the scheduled task does not run.

Claude Code has no such constraint. Automations built with Claude Code can be deployed as scripts on a server, in a GitHub Action, or as a cloud function — they run independently of the developer's machine. For truly persistent, server-side automation, Claude Code is the only viable option. Cowork's scheduling is best suited for tasks that run during working hours on a machine that is already in use.`,
    diagram: (
      <div className="rounded-xl border border-border bg-card p-5 mt-4">
        <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-4">Scheduling Comparison</p>
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-lg p-4" style={{ background: "oklch(0.97 0.05 60)", border: "1.5px solid oklch(0.85 0.1 60)" }}>
            <p className="text-xs font-semibold mb-2" style={{ color: "oklch(0.45 0.12 60)" }}>Claude Cowork</p>
            <ul className="space-y-1.5">
              {["Runs on local machine", "App must stay open", "Computer must stay awake", "Best for daytime tasks", "No server required"].map(item => (
                <li key={item} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                  <span className="mt-0.5 shrink-0" style={{ color: "oklch(0.62 0.17 60)" }}>•</span> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg p-4" style={{ background: "oklch(0.96 0.03 264)", border: "1.5px solid oklch(0.82 0.08 264)" }}>
            <p className="text-xs font-semibold mb-2" style={{ color: "oklch(0.3 0.15 264)" }}>Claude Code</p>
            <ul className="space-y-1.5">
              {["Runs on any server", "No app dependency", "Machine-independent", "24/7 persistent", "CI/CD native"].map(item => (
                <li key={item} className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                  <span className="mt-0.5 shrink-0" style={{ color: "oklch(0.38 0.18 264)" }}>•</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "cross-app",
    icon: Layers,
    color: "oklch(0.5 0.12 290)",
    colorLight: "oklch(0.97 0.03 290)",
    title: "Cross-Application Workflows",
    badge: "Cowork Exclusive",
    summary: "Cowork can orchestrate workflows that span multiple desktop applications — without requiring any of them to have an API or MCP connector.",
    body: `Because Cowork uses vision-based screen control, it is not limited to applications that expose an API. It can work with any application that runs on the desktop: legacy enterprise software, proprietary internal tools, or applications that predate the API era.

A practical example: a finance analyst needs to pull data from a legacy ERP system (no API), copy it into Excel (no MCP connector), apply formulas, and paste a summary into an email. Cowork can execute this entire workflow by navigating each application's GUI directly, just as a human would — but without the human needing to be present.

This is a capability that Claude Code fundamentally cannot replicate. Claude Code operates in the terminal and has no awareness of the visual state of the screen. Any cross-application workflow in Claude Code requires each application to expose a programmatic interface (API, CLI, or MCP connector).`,
    diagram: null,
  },
];

export default function CoworkCapabilitiesSection({ searchQuery }: CoworkCapabilitiesSectionProps) {
  const [expanded, setExpanded] = useState<string | null>("skills");

  const filtered = capabilities.filter((cap) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return cap.title.toLowerCase().includes(q) || cap.summary.toLowerCase().includes(q) || cap.body.toLowerCase().includes(q);
  });

  return (
    <section id="cowork-capabilities" className="px-6 md:px-12 py-14 border-b border-border">
      <div className="mb-2">
        <span className="text-xs font-mono font-semibold text-muted-foreground uppercase tracking-widest">Part 2b</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-serif text-foreground mb-3">Cowork-Specific Capabilities</h2>
      <p className="text-muted-foreground text-sm leading-relaxed max-w-2xl mb-2">
        Several of Cowork's most powerful capabilities have no equivalent in Claude Code. Understanding these features is essential for evaluating Cowork's value proposition for non-technical teams.
      </p>
      <div className="flex items-center gap-2 mb-10">
        <span className="inline-block text-xs font-mono font-semibold px-2.5 py-1 rounded-full"
          style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.45 0.12 60)", border: "1px solid oklch(0.85 0.1 60)" }}>
          Claude Cowork
        </span>
        <span className="text-xs text-muted-foreground">exclusive or superior capabilities</span>
      </div>

      <div className="space-y-4">
        {filtered.map((cap) => {
          const Icon = cap.icon;
          const isOpen = expanded === cap.id;
          return (
            <div
              key={cap.id}
              className="rounded-xl border bg-card overflow-hidden transition-shadow duration-200 hover:shadow-sm"
              style={{ borderColor: isOpen ? cap.color : "oklch(0.92 0.004 286)" }}
            >
              {/* Header (always visible) */}
              <button
                className="w-full flex items-start gap-4 px-6 py-5 text-left"
                onClick={() => setExpanded(isOpen ? null : cap.id)}
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: cap.colorLight }}
                >
                  <Icon className="w-5 h-5" style={{ color: cap.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold text-foreground text-base leading-snug">
                      {highlight(cap.title, searchQuery)}
                    </h3>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full border border-border text-muted-foreground">
                      {cap.badge}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {highlight(cap.summary, searchQuery)}
                  </p>
                </div>
                <ChevronRight
                  className={`w-5 h-5 text-muted-foreground shrink-0 mt-1 transition-transform duration-200 ${isOpen ? "rotate-90" : ""}`}
                />
              </button>

              {/* Expanded content */}
              {isOpen && (
                <div className="px-6 pb-6 border-t border-border pt-5">
                  {/* Diagram first */}
                  {cap.diagram && <div className="mb-5">{cap.diagram}</div>}

                  {/* Body text */}
                  <div className="space-y-3">
                    {cap.body.split("\n\n").map((para, i) => (
                      <p key={i} className="text-sm leading-relaxed text-muted-foreground">
                        {highlight(para, searchQuery)}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
