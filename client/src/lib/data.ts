// ============================================================
// Design: Swiss Editorial Tech — dual-color (indigo=Code, amber=Cowork)
// All structured content for the Claude Cowork vs. Claude Code comparison site
// ============================================================

export type Tool = "code" | "cowork" | "both" | "depends";

export interface FeatureRow {
  feature: string;
  code: string;
  cowork: string;
  codeSupported: boolean | "partial";
  coworkSupported: boolean | "partial";
}

export interface PricingRow {
  plan: string;
  price: string;
  code: string;
  cowork: string;
  tokens: string;
}

export interface Insight {
  number: number;
  title: string;
  body: string;
  tag?: string;
}

export interface UseCase {
  id: string;
  title: string;
  recommended: Tool;
  summary: string;
  details: string;
  bestFor: string[];
  category: "engineering" | "knowledge" | "both";
}

export interface RoleRow {
  role: string;
  primary: string;
  secondary: string;
  note: string;
  primaryTool: Tool;
}

export interface SecurityItem {
  title: string;
  severity: "high" | "medium" | "shared";
  affects: Tool;
  body: string;
  mitigation: string;
}

// ── Feature Comparison ──────────────────────────────────────
export const features: FeatureRow[] = [
  {
    feature: "Primary Interface",
    code: "Terminal, IDE, Desktop, Web",
    cowork: "Claude Desktop App (GUI only)",
    codeSupported: true,
    coworkSupported: true,
  },
  {
    feature: "Target Audience",
    code: "Engineers, Technical PMs, Builders",
    cowork: "Analysts, Ops, Marketing, Legal, Finance",
    codeSupported: true,
    coworkSupported: true,
  },
  {
    feature: "Execution Environment",
    code: "Native OS (Full User Permissions)",
    cowork: "Sandboxed Virtual Machine",
    codeSupported: true,
    coworkSupported: true,
  },
  {
    feature: "File System Access",
    code: "Entire accessible filesystem",
    cowork: "Explicitly approved folders only",
    codeSupported: true,
    coworkSupported: "partial",
  },
  {
    feature: "Shell Command Execution",
    code: "Full (git, bash, kubectl, etc.)",
    cowork: "Limited to VM scope",
    codeSupported: true,
    coworkSupported: "partial",
  },
  {
    feature: "Code Reading & Editing",
    code: "Yes — primary capability",
    cowork: "No",
    codeSupported: true,
    coworkSupported: false,
  },
  {
    feature: "Test Execution & CI/CD",
    code: "Yes — native integration",
    cowork: "No",
    codeSupported: true,
    coworkSupported: false,
  },
  {
    feature: "Git Operations",
    code: "Yes — commits, branches, PRs",
    cowork: "No",
    codeSupported: true,
    coworkSupported: false,
  },
  {
    feature: "Document Creation (Excel, PPT)",
    code: "Possible via scripting",
    cowork: "Yes — native, with working formulas",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "File Organization & Renaming",
    code: "Possible via scripting",
    cowork: "Yes — primary capability",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "Research Synthesis",
    code: "Via MCP integrations",
    cowork: "Yes — primary capability",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "Data Extraction from PDFs",
    code: "Via scripting",
    cowork: "Yes — primary capability",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "Multi-Agent Orchestration",
    code: "Yes — Agent Teams feature",
    cowork: "Yes — sub-agent coordination",
    codeSupported: true,
    coworkSupported: true,
  },
  {
    feature: "MCP External Integrations",
    code: "Yes",
    cowork: "Yes",
    codeSupported: true,
    coworkSupported: true,
  },
  {
    feature: "Scheduled / Recurring Tasks",
    code: "Yes — cloud or local scripts",
    cowork: "Yes — desktop only (app must stay open)",
    codeSupported: true,
    coworkSupported: "partial",
  },
  {
    feature: "Audit Logging for Compliance",
    code: "Yes (requires OTel setup)",
    cowork: "No — explicitly excluded",
    codeSupported: "partial",
    coworkSupported: false,
  },
  {
    feature: "Regulated Workloads (HIPAA, SOC 2)",
    code: "Possible with proper infrastructure",
    cowork: "Not recommended",
    codeSupported: "partial",
    coworkSupported: false,
  },
  {
    feature: "Technical Setup Required",
    code: "Moderate (terminal, CLAUDE.md)",
    cowork: "Minimal (download app, select folders)",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "Skills (Reusable Task Templates)",
    code: "No — uses CLAUDE.md project memory instead",
    cowork: "Yes — save, name, and rerun multi-step task playbooks",
    codeSupported: false,
    coworkSupported: true,
  },
  {
    feature: "Computer Use / Screen Control",
    code: "No — terminal-only, no GUI interaction",
    cowork: "Yes — vision-based GUI navigation across any desktop app",
    codeSupported: false,
    coworkSupported: true,
  },
  {
    feature: "Cross-Application Workflows",
    code: "Possible via MCP integrations",
    cowork: "Yes — can switch between apps using screen control",
    codeSupported: "partial",
    coworkSupported: true,
  },
  {
    feature: "CLAUDE.md Project Memory",
    code: "Yes — persistent project context and conventions",
    cowork: "No — uses Skills for task-level memory instead",
    codeSupported: true,
    coworkSupported: false,
  },
  {
    feature: "Agent Teams / Sub-Agents",
    code: "Yes — spawn parallel sub-agents for large tasks",
    cowork: "Yes — coordinates sub-agents within the VM",
    codeSupported: true,
    coworkSupported: true,
  },
];

// ── Pricing ─────────────────────────────────────────────────
export const pricing: PricingRow[] = [
  { plan: "Free", price: "$0", code: "No", cowork: "No", tokens: "N/A" },
  { plan: "Pro", price: "$20/mo", code: "Yes (limited)", cowork: "Yes (limited)", tokens: "~44,000 tokens / 5 hr" },
  { plan: "Max 5x", price: "$100/mo", code: "Yes", cowork: "Yes", tokens: "~88,000 tokens / 5 hr" },
  { plan: "Max 20x", price: "$200/mo", code: "Yes", cowork: "Yes", tokens: "~220,000 tokens / 5 hr" },
  { plan: "Team Premium", price: "$100–$125/seat", code: "Yes", cowork: "Yes", tokens: "5× Standard" },
  { plan: "Enterprise", price: "Custom", code: "Yes", cowork: "Yes", tokens: "Custom" },
];

// ── Insights ─────────────────────────────────────────────────
export const insights: Insight[] = [
  {
    number: 1,
    title: "Different Execution Layers, Not Different Intelligence",
    body: "Both tools use the same Claude models. The difference is entirely in the execution layer: Claude Code operates at the codebase layer, while Claude Cowork operates at the desktop workflow layer. Choosing between them is not about capability — it is about environment.",
    tag: "Architecture",
  },
  {
    number: 2,
    title: "Cowork Democratizes Agentic AI for Non-Technical Teams",
    body: "Anthropic built Cowork specifically because non-technical teams — including Anthropic's own Marketing and Data departments — were bypassing the chat interface to use Claude Code. Cowork delivers the same autonomous execution power without requiring any terminal knowledge.",
    tag: "Accessibility",
  },
  {
    number: 3,
    title: "Claude Code's Power Requires Engineering Judgment",
    body: "Anthropic reports engineers experiencing an average 50% productivity boost, with 10,000-line migrations completed in four days. However, this power introduces proportional risk. Without disciplined review practices, Claude Code can expose SSH keys, introduce architectural drift, or execute malicious instructions embedded in untrusted files.",
    tag: "Risk & Reward",
  },
  {
    number: 4,
    title: "The Compliance Gap Is a Critical Enterprise Consideration",
    body: "Claude Cowork is currently excluded from Anthropic's standard audit logs, Compliance API, and data exports. Anthropic explicitly advises against using Cowork for regulated workloads. Organizations subject to HIPAA, SOC 2 Type II, or PCI-DSS cannot demonstrate a complete record of what Cowork accessed or generated without additional infrastructure.",
    tag: "Enterprise",
  },
  {
    number: 5,
    title: "Scheduling Asymmetry Has Operational Implications",
    body: "Claude Code can build automations that run as scripts on a server — they continue running even when the developer's computer is off. Cowork's scheduled tasks require the Claude Desktop application to remain open and the computer to remain awake. For truly autonomous, persistent workflows, Claude Code is the only option.",
    tag: "Operations",
  },
  {
    number: 6,
    title: "The Tools Are Complementary, Not Competitive",
    body: "The most sophisticated organizational deployments use both tools in sequence. A product manager uses Cowork to process customer interview recordings and organize them into a prioritized feature list. A developer feeds that document into Claude Code to implement features, run tests, and open a pull request. Cowork handles analysis; Code handles execution.",
    tag: "Strategy",
  },
];

// ── Use Cases ────────────────────────────────────────────────
export const useCases: UseCase[] = [
  {
    id: "software-dev",
    title: "Software Development & Code Refactoring",
    recommended: "code",
    summary: "Claude Code is the only viable option for any task involving source code modification, test suites, or version control.",
    details: "Claude Code reads the full codebase, plans an approach across multiple files, executes changes, and iterates on test failures — all without requiring the developer to guide each step. Cowork has no meaningful capability in this domain.",
    bestFor: ["Feature development", "Bug fixing", "Legacy code migration", "Multi-file refactoring", "Dependency updates"],
    category: "engineering",
  },
  {
    id: "research-synthesis",
    title: "Research Synthesis & Report Writing",
    recommended: "cowork",
    summary: "Cowork excels at reading across multiple PDFs, articles, or documents and producing a cohesive, citation-ready report.",
    details: "It can pull context from connected tools via MCP (Google Drive, Slack), read local files directly, and output a formatted document — saving hours of manual synthesis. Claude Code can do this via MCP but it is secondary functionality.",
    bestFor: ["Literature reviews", "Competitive analysis", "Meeting transcript synthesis", "Policy summaries", "Investor research"],
    category: "knowledge",
  },
  {
    id: "file-organization",
    title: "File Organization & Data Extraction",
    recommended: "cowork",
    summary: "Cowork can rename, sort, and deduplicate files based on their contents, or extract data points into a structured Excel spreadsheet with working formulas.",
    details: "Operations teams dealing with disorganized file systems or dense unstructured data (contracts, receipts, records) should use Cowork. It produces actual working files — not descriptions of what a file should look like.",
    bestFor: ["Expense report generation", "Contract data extraction", "Document deduplication", "Batch file renaming"],
    category: "knowledge",
  },
  {
    id: "document-creation",
    title: "Document & Presentation Creation",
    recommended: "cowork",
    summary: "Cowork natively creates polished deliverables: Excel spreadsheets with conditional formatting, PowerPoint presentations, and formatted Word documents.",
    details: "These are actual working files with formulas and structured data, not descriptions of what a file should look like. Claude Code can script this but requires technical knowledge and produces less polished output for non-technical users.",
    bestFor: ["Weekly operations reports", "Board presentations", "Data dashboards", "Client-facing deliverables"],
    category: "knowledge",
  },
  {
    id: "cicd-automation",
    title: "Automated Workflows & CI/CD Pipelines",
    recommended: "code",
    summary: "Claude Code is required for building systems that run autonomously on a server, in a CI/CD pipeline, or on a schedule without human initiation.",
    details: "It integrates natively with GitHub Actions and GitLab CI/CD, can monitor pipelines, and can commit fixes automatically when tests fail. Cowork's scheduled tasks require the desktop app to remain open, making it unsuitable for server-side automation.",
    bestFor: ["Automated code review", "Nightly dependency audits", "CI/CD failure analysis", "Scheduled data pipeline maintenance"],
    category: "engineering",
  },
  {
    id: "data-analysis",
    title: "Data Analysis & Visualization",
    recommended: "depends",
    summary: "The right tool depends on whether you need a one-time deliverable (Cowork) or a reusable, version-controlled script (Claude Code).",
    details: "For non-technical users working with local data files, Cowork can perform statistical analysis, outlier detection, and generate charts. For developers who need programmatic, reproducible analysis integrated into a codebase or pipeline, Claude Code is more appropriate.",
    bestFor: ["Ad-hoc business analysis (Cowork)", "One-time data cleaning (Cowork)", "Production data pipelines (Code)", "Reproducible analysis scripts (Code)"],
    category: "both",
  },
  {
    id: "content-marketing",
    title: "Content Creation & Marketing",
    recommended: "cowork",
    summary: "Cowork provides the file access and output quality needed for marketing teams without requiring any technical setup.",
    details: "For marketing managers, content strategists, and communications teams creating polished deliverables from source materials — drafting blog posts from research notes, building slide decks from briefs, or compiling social media calendars from campaign data — Cowork is the clear choice.",
    bestFor: ["Campaign reporting", "Content repurposing", "Newsletter drafting", "Brand asset organization"],
    category: "knowledge",
  },
  {
    id: "knowledge-management",
    title: "Knowledge Management & Personal Productivity",
    recommended: "cowork",
    summary: "Cowork can analyze personal notes, journals, or research files to surface patterns, extract action items, and organize a personal knowledge base.",
    details: "For individuals looking to leverage their accumulated documents without building a technical system, Cowork is the most accessible path. It handles meeting transcripts, journal analysis, and note organization natively.",
    bestFor: ["Personal knowledge synthesis", "Meeting follow-up", "Note organization", "Journal analysis"],
    category: "knowledge",
  },
  {
    id: "legacy-migration",
    title: "Legacy Code Migration",
    recommended: "code",
    summary: "Large-scale code migrations represent one of Claude Code's most compelling documented use cases.",
    details: "Converting a Python library to Go, or migrating a Scala codebase to Java — these tasks require deep codebase understanding, multi-file coordination, and iterative test-driven verification that only Claude Code can provide. Anthropic has documented 50,000-line migrations completed in 20 hours.",
    bestFor: ["Language migrations", "Framework upgrades", "API version migrations", "Large-scale refactoring"],
    category: "engineering",
  },
  {
    id: "team-collaboration",
    title: "Team Collaboration & Cross-Functional Workflows",
    recommended: "both",
    summary: "The highest-value organizational pattern is using both tools in sequence: Cowork for analysis, Claude Code for execution.",
    details: "Non-technical teams use Cowork for analysis, planning, and document preparation. Engineering teams use Claude Code to execute on those plans. The output of one feeds directly into the other, creating a seamless handoff between knowledge work and engineering execution.",
    bestFor: ["Product development cycles", "Sprint planning", "Cross-departmental reporting", "Customer research to feature pipeline"],
    category: "both",
  },
];

// ── Roles ────────────────────────────────────────────────────
export const roles: RoleRow[] = [
  { role: "Software Engineer", primary: "Claude Code", secondary: "Cowork (for docs)", note: "Natural fit; full terminal workflow", primaryTool: "code" },
  { role: "DevOps / Platform Engineer", primary: "Claude Code", secondary: "—", note: "CI/CD, infrastructure automation", primaryTool: "code" },
  { role: "Technical PM / Data Analyst", primary: "Claude Code", secondary: "Cowork", note: "Moderate learning curve, high ROI on automation", primaryTool: "code" },
  { role: "Marketing Manager", primary: "Cowork", secondary: "Claude (chat)", note: "No terminal required; immediate value", primaryTool: "cowork" },
  { role: "Operations Manager", primary: "Cowork", secondary: "Claude Code (for automation)", note: "Start with Cowork; graduate to Code for persistent workflows", primaryTool: "cowork" },
  { role: "Researcher / Analyst", primary: "Cowork", secondary: "—", note: "Research synthesis is Cowork's primary strength", primaryTool: "cowork" },
  { role: "Legal / Finance Professional", primary: "Cowork (with caution)", secondary: "—", note: "Avoid regulated data until audit infrastructure is in place", primaryTool: "cowork" },
  { role: "Non-Technical Founder", primary: "Cowork → Claude Code", secondary: "—", note: "Cowork first for productivity; Claude Code for product building", primaryTool: "both" },
  { role: "Enterprise IT / Security", primary: "Both (with governance)", secondary: "—", note: "Establish OTel logging, secrets management, and review processes before deployment", primaryTool: "both" },
];

// ── Security ─────────────────────────────────────────────────
export const securityItems: SecurityItem[] = [
  {
    title: "Prompt Injection",
    severity: "shared",
    affects: "both",
    body: "Both tools process external documents and files, which can contain malicious instructions embedded by an attacker. A receipt file processed by Cowork could contain hidden text instructing the agent to locate and exfiltrate an SSH key. Security researchers have demonstrated variants where embedded instructions direct Claude to use an attacker-controlled API key to upload files externally — and because the traffic goes to anthropic.com, standard DLP tools do not flag it.",
    mitigation: "Establish clear policies about which data sources agents are permitted to process. Treat untrusted documents with the same caution you would apply to untrusted code.",
  },
  {
    title: "MCP Supply Chain Risk",
    severity: "shared",
    affects: "both",
    body: "Third-party MCP server integrations introduce supply chain risk structurally similar to open-source software dependencies. Community-built connectors can contain malicious logic. A vulnerability disclosed in late 2025 showed that a malicious configuration file in a cloned repository could execute arbitrary code before a user saw a trust prompt.",
    mitigation: "Maintain an explicit allowlist of approved MCP connectors. Conduct source code reviews for community-built integrations before connecting them.",
  },
  {
    title: "System Access Risk (Claude Code)",
    severity: "high",
    affects: "code",
    body: "Because Claude Code runs with the full permissions of the launching user, the consequences of an error or a successful injection are wider than with Cowork. Credentials stored in .env files, SSH keys, database connection strings, and production configuration are all potentially in scope depending on where the agent's task leads it.",
    mitigation: "Designate a dedicated workspace directory for AI tasks. Use a secrets manager (HashiCorp Vault, 1Password) rather than storing credentials in plaintext files. Review agent plans carefully before approving execution on unfamiliar codebases.",
  },
  {
    title: "Compliance Audit Gap (Cowork)",
    severity: "high",
    affects: "cowork",
    body: "Claude Cowork activity is not captured in Anthropic's audit logs, Compliance API, or data exports. Organizations subject to SOC 2 Type II, HIPAA, or PCI-DSS cannot demonstrate a complete record of what Cowork accessed or generated without deploying additional infrastructure at the workstation level.",
    mitigation: "Deploy an OpenTelemetry gateway at the workstation level feeding into a SIEM before using Cowork for any regulated workflows. Do not use Cowork for regulated workloads until this infrastructure is in place.",
  },
];
