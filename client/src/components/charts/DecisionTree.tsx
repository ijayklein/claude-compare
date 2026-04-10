// Design: Swiss Editorial Tech — interactive decision tree for tool selection
import { useState } from "react";
import { Terminal, FileText, Layers, RotateCcw, ChevronRight } from "lucide-react";

type NodeId = "start" | "q1" | "q2" | "q3" | "q4" | "q5" | "result-code" | "result-cowork" | "result-both" | "result-depends";

interface TreeNode {
  id: NodeId;
  type: "question" | "result";
  text: string;
  subtext?: string;
  yes?: NodeId;
  no?: NodeId;
  yesLabel?: string;
  noLabel?: string;
  result?: "code" | "cowork" | "both" | "depends";
  resultLabel?: string;
  resultDetail?: string;
}

const nodes: Record<NodeId, TreeNode> = {
  start: { id: "start", type: "question", text: "", yes: "q1", no: "q1" },
  q1: {
    id: "q1", type: "question",
    text: "Does the task involve reading or modifying source code?",
    subtext: "e.g. fixing bugs, adding features, refactoring, running tests",
    yes: "result-code", no: "q2",
    yesLabel: "Yes", noLabel: "No"
  },
  q2: {
    id: "q2", type: "question",
    text: "Does the task need to run automatically on a server or in CI/CD — without a human present?",
    subtext: "e.g. nightly scripts, GitHub Actions, scheduled pipelines",
    yes: "result-code", no: "q3",
    yesLabel: "Yes", noLabel: "No"
  },
  q3: {
    id: "q3", type: "question",
    text: "Does the task involve compliance, audit logs, or regulated data (HIPAA, SOC 2, PCI-DSS)?",
    subtext: "Cowork currently has no audit trail",
    yes: "result-code", no: "q4",
    yesLabel: "Yes — needs audit trail", noLabel: "No"
  },
  q4: {
    id: "q4", type: "question",
    text: "Does the task involve local files, documents, spreadsheets, or desktop applications?",
    subtext: "e.g. organizing PDFs, creating Excel reports, synthesizing research",
    yes: "q5", no: "result-depends",
    yesLabel: "Yes", noLabel: "No"
  },
  q5: {
    id: "q5", type: "question",
    text: "Do you need the output to be a working file (Excel with formulas, PowerPoint, Word doc)?",
    subtext: "As opposed to a script that generates the file",
    yes: "result-cowork", no: "result-both",
    yesLabel: "Yes — working file", noLabel: "Either works"
  },
  "result-code": {
    id: "result-code", type: "result", text: "Use Claude Code",
    result: "code",
    resultLabel: "Claude Code",
    resultDetail: "This task requires direct codebase access, shell execution, or persistent server-side automation — all of which are Claude Code's core strengths."
  },
  "result-cowork": {
    id: "result-cowork", type: "result", text: "Use Claude Cowork",
    result: "cowork",
    resultLabel: "Claude Cowork",
    resultDetail: "This task is best handled by Cowork's native file manipulation capabilities. It will produce a working, formatted output file without requiring any scripting."
  },
  "result-both": {
    id: "result-both", type: "result", text: "Use Both (Sequential)",
    result: "both",
    resultLabel: "Both Tools",
    resultDetail: "Use Cowork for the analysis and document preparation phase, then hand the output to Claude Code for implementation or automation."
  },
  "result-depends": {
    id: "result-depends", type: "result", text: "Context-Dependent",
    result: "depends",
    resultLabel: "Depends on Audience",
    resultDetail: "For non-technical users: Cowork. For developers who want reproducible, version-controlled output: Claude Code. Both are viable."
  },
};

function ResultBadge({ result }: { result: "code" | "cowork" | "both" | "depends" }) {
  if (result === "code") return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "oklch(0.22 0.08 264)" }}>
      <Terminal className="w-5 h-5 text-white" />
      <span className="font-semibold text-white font-mono">Claude Code</span>
    </div>
  );
  if (result === "cowork") return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ background: "oklch(0.62 0.17 60)" }}>
      <FileText className="w-5 h-5 text-white" />
      <span className="font-semibold text-white font-mono">Claude Cowork</span>
    </div>
  );
  if (result === "both") return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700">
      <Layers className="w-5 h-5 text-white" />
      <span className="font-semibold text-white font-mono">Both (Sequential)</span>
    </div>
  );
  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted border border-border">
      <span className="font-semibold text-foreground font-mono">Context-Dependent</span>
    </div>
  );
}

export default function DecisionTree() {
  const [currentId, setCurrentId] = useState<NodeId>("q1");
  const [history, setHistory] = useState<NodeId[]>([]);

  const current = nodes[currentId];

  const answer = (next: NodeId, label: string) => {
    setHistory([...history, currentId]);
    setCurrentId(next);
  };

  const goBack = () => {
    if (history.length === 0) return;
    const prev = history[history.length - 1];
    setHistory(history.slice(0, -1));
    setCurrentId(prev);
  };

  const reset = () => {
    setCurrentId("q1");
    setHistory([]);
  };

  const stepNum = history.length + 1;
  const totalSteps = 5;

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 border-b border-border flex items-center justify-between" style={{ background: "oklch(0.97 0.01 286)" }}>
        <div>
          <h3 className="font-semibold text-foreground text-sm">Tool Selection Decision Tree</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Answer 3–5 questions to find the right tool for your task</p>
        </div>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded hover:bg-accent"
        >
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      {/* Progress bar */}
      {current.type === "question" && (
        <div className="h-1 bg-muted">
          <div
            className="h-full transition-all duration-300"
            style={{
              width: `${(history.length / totalSteps) * 100}%`,
              background: "oklch(0.38 0.18 264)"
            }}
          />
        </div>
      )}

      <div className="px-6 py-8">
        {current.type === "question" ? (
          <div>
            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-5">
              <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded"
                style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.38 0.18 264)" }}>
                Q{history.length + 1}
              </span>
              <div className="flex gap-1">
                {Array.from({ length: totalSteps }).map((_, i) => (
                  <div key={i} className={`w-5 h-1 rounded-full transition-colors ${i < history.length ? "bg-primary" : i === history.length ? "bg-primary/40" : "bg-muted"}`} />
                ))}
              </div>
            </div>

            {/* Question */}
            <h4 className="text-lg font-semibold text-foreground mb-2 leading-snug">{current.text}</h4>
            {current.subtext && (
              <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{current.subtext}</p>
            )}

            {/* Answer buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => answer(current.yes!, current.yesLabel || "Yes")}
                className="flex-1 flex items-center justify-between gap-2 px-5 py-3.5 rounded-lg border-2 font-semibold text-sm transition-all hover:shadow-sm"
                style={{ borderColor: "oklch(0.38 0.18 264)", color: "oklch(0.38 0.18 264)", background: "oklch(0.97 0.03 264)" }}
              >
                <span>{current.yesLabel || "Yes"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => answer(current.no!, current.noLabel || "No")}
                className="flex-1 flex items-center justify-between gap-2 px-5 py-3.5 rounded-lg border-2 font-semibold text-sm transition-all hover:shadow-sm border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              >
                <span>{current.noLabel || "No"}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Back button */}
            {history.length > 0 && (
              <button onClick={goBack} className="mt-4 text-xs text-muted-foreground hover:text-foreground underline">
                ← Back
              </button>
            )}
          </div>
        ) : (
          <div className="text-center">
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground mb-4">Recommendation</p>
            <div className="flex justify-center mb-4">
              <ResultBadge result={current.result!} />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md mx-auto mb-6">
              {current.resultDetail}
            </p>
            <button
              onClick={reset}
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Try another scenario
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
