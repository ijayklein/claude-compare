// Design: Swiss Editorial Tech — complete MCP architecture diagram
// Built as a React SVG component for full accuracy and control
// Layout: Claude Code (left) ← Claude Model (center) → Claude Cowork (right)
//         Shared MCP Connectors (bottom center)

export default function MCPDiagram() {
  const CODE_COLOR = "#3730A3";       // indigo
  const CODE_LIGHT = "#EEF2FF";
  const CODE_MID   = "#6366F1";
  const COWORK_COLOR = "#D97706";     // amber
  const COWORK_LIGHT = "#FFFBEB";
  const COWORK_MID   = "#F59E0B";
  const MODEL_COLOR  = "#374151";     // slate
  const MODEL_LIGHT  = "#F9FAFB";
  const MCP_COLOR    = "#6B7280";
  const MCP_LIGHT    = "#F3F4F6";
  const LINE_COLOR   = "#CBD5E1";

  // Claude Code integrations (left column)
  const codeItems = [
    { icon: "⌨️", label: "Terminal / Shell" },
    { icon: "🐙", label: "GitHub" },
    { icon: "📋", label: "Jira" },
    { icon: "🖥️", label: "VS Code / IDE" },
    { icon: "📁", label: "File System" },
    { icon: "🔧", label: "GitLab CI/CD" },
    { icon: "🐳", label: "Docker / kubectl" },
  ];

  // Claude Cowork integrations (right column)
  const coworkItems = [
    { icon: "🖱️", label: "Screen Control (GUI)" },
    { icon: "📊", label: "Google Drive" },
    { icon: "💬", label: "Slack" },
    { icon: "📗", label: "Excel / Sheets" },
    { icon: "📑", label: "PowerPoint" },
    { icon: "📂", label: "Local Files / PDFs" },
    { icon: "🎯", label: "Skills (Playbooks)" },
  ];

  // Shared MCP connectors (bottom)
  const mcpItems = [
    { icon: "🗄️", label: "Database" },
    { icon: "🔌", label: "REST APIs" },
    { icon: "🌐", label: "Browser" },
    { icon: "📅", label: "Calendar" },
    { icon: "✉️", label: "Email" },
    { icon: "🔔", label: "Webhooks" },
  ];

  // SVG dimensions
  const W = 900;
  const H = 560;

  // Column x positions
  const LEFT_X = 20;
  const LEFT_W = 190;
  const CENTER_X = 330;
  const CENTER_W = 240;
  const RIGHT_X = 690;
  const RIGHT_W = 190;

  // Row heights for items
  const ITEM_H = 34;
  const ITEM_GAP = 6;
  const TOP_OFFSET = 130;

  // MCP bar
  const MCP_Y = 450;
  const MCP_H = 80;

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="px-5 py-3 border-b border-border bg-muted/30 flex items-center justify-between">
        <div>
          <p className="text-xs font-mono font-semibold uppercase tracking-widest text-muted-foreground">Fig. 2 — MCP Shared Architecture</p>
          <p className="text-[11px] text-muted-foreground mt-0.5">Complete connector and integration map for both tools</p>
        </div>
        <span className="text-[10px] font-mono text-muted-foreground px-2 py-1 rounded bg-muted border border-border">Interactive · Hover to explore</span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          width="100%"
          style={{ minWidth: 600, display: "block" }}
          fontFamily="DM Sans, system-ui, sans-serif"
        >
          {/* ── Background ── */}
          <rect width={W} height={H} fill="#FAFAF7" />

          {/* ── Left panel: Claude Code ── */}
          <rect x={LEFT_X} y={20} width={LEFT_W} height={420} rx={12} fill={CODE_LIGHT} stroke={CODE_COLOR} strokeWidth={1.5} />
          {/* Header */}
          <rect x={LEFT_X} y={20} width={LEFT_W} height={52} rx={12} fill={CODE_COLOR} />
          <rect x={LEFT_X} y={52} width={LEFT_W} height={20} fill={CODE_COLOR} />
          <text x={LEFT_X + LEFT_W / 2} y={43} textAnchor="middle" fill="white" fontSize={14} fontWeight="700">Claude Code</text>
          <text x={LEFT_X + LEFT_W / 2} y={60} textAnchor="middle" fill="#C7D2FE" fontSize={10}>CLI · IDE · Terminal · Desktop</text>

          {/* Code items */}
          {codeItems.map((item, i) => {
            const iy = TOP_OFFSET + i * (ITEM_H + ITEM_GAP);
            return (
              <g key={item.label}>
                <rect x={LEFT_X + 10} y={iy} width={LEFT_W - 20} height={ITEM_H} rx={6} fill="white" stroke="#C7D2FE" strokeWidth={1} />
                <text x={LEFT_X + 26} y={iy + 22} fontSize={14}>{item.icon}</text>
                <text x={LEFT_X + 46} y={iy + 22} fontSize={11} fill={CODE_COLOR} fontWeight="600">{item.label}</text>
              </g>
            );
          })}

          {/* ── Right panel: Claude Cowork ── */}
          <rect x={RIGHT_X} y={20} width={RIGHT_W} height={420} rx={12} fill={COWORK_LIGHT} stroke={COWORK_COLOR} strokeWidth={1.5} />
          {/* Header */}
          <rect x={RIGHT_X} y={20} width={RIGHT_W} height={52} rx={12} fill={COWORK_COLOR} />
          <rect x={RIGHT_X} y={52} width={RIGHT_W} height={20} fill={COWORK_COLOR} />
          <text x={RIGHT_X + RIGHT_W / 2} y={43} textAnchor="middle" fill="white" fontSize={14} fontWeight="700">Claude Cowork</text>
          <text x={RIGHT_X + RIGHT_W / 2} y={60} textAnchor="middle" fill="#FDE68A" fontSize={10}>Desktop App · GUI · VM</text>

          {/* Cowork items */}
          {coworkItems.map((item, i) => {
            const iy = TOP_OFFSET + i * (ITEM_H + ITEM_GAP);
            return (
              <g key={item.label}>
                <rect x={RIGHT_X + 10} y={iy} width={RIGHT_W - 20} height={ITEM_H} rx={6} fill="white" stroke="#FDE68A" strokeWidth={1} />
                <text x={RIGHT_X + 26} y={iy + 22} fontSize={14}>{item.icon}</text>
                <text x={RIGHT_X + 46} y={iy + 22} fontSize={11} fill={COWORK_COLOR} fontWeight="600">{item.label}</text>
              </g>
            );
          })}

          {/* ── Center: Claude Model ── */}
          <rect x={CENTER_X} y={60} width={CENTER_W} height={130} rx={14} fill={MODEL_COLOR} />
          <text x={CENTER_X + CENTER_W / 2} y={108} textAnchor="middle" fill="white" fontSize={16} fontWeight="700">Claude Model</text>
          <text x={CENTER_X + CENTER_W / 2} y={128} textAnchor="middle" fill="#D1D5DB" fontSize={11}>(Shared Intelligence)</text>
          <text x={CENTER_X + CENTER_W / 2} y={148} textAnchor="middle" fill="#9CA3AF" fontSize={10}>claude-opus-4 · claude-sonnet-4</text>
          <text x={CENTER_X + CENTER_W / 2} y={165} textAnchor="middle" fill="#9CA3AF" fontSize={10}>Same model across both tools</text>

          {/* ── Connection lines: Code → Model ── */}
          {/* Main trunk from Code panel to Model */}
          <line x1={LEFT_X + LEFT_W} y1={125} x2={CENTER_X} y2={125} stroke={CODE_MID} strokeWidth={2.5} strokeDasharray="6 3" />
          <polygon points={`${CENTER_X},121 ${CENTER_X},129 ${CENTER_X + 8},125`} fill={CODE_MID} />

          {/* ── Connection lines: Cowork → Model ── */}
          <line x1={RIGHT_X} y1={125} x2={CENTER_X + CENTER_W} y2={125} stroke={COWORK_MID} strokeWidth={2.5} strokeDasharray="6 3" />
          <polygon points={`${CENTER_X + CENTER_W},121 ${CENTER_X + CENTER_W},129 ${CENTER_X + CENTER_W - 8},125`} fill={COWORK_MID} />

          {/* ── MCP Connectors panel ── */}
          <rect x={CENTER_X - 20} y={MCP_Y - 10} width={CENTER_W + 40} height={MCP_H + 20} rx={12} fill={MCP_LIGHT} stroke={MCP_COLOR} strokeWidth={1.5} strokeDasharray="5 3" />
          <text x={CENTER_X + CENTER_W / 2} y={MCP_Y + 12} textAnchor="middle" fill={MCP_COLOR} fontSize={11} fontWeight="700">MCP Connectors (Shared)</text>

          {/* MCP items in 2 rows of 3 */}
          {mcpItems.map((item, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const ix = CENTER_X - 10 + col * 93;
            const iy = MCP_Y + 22 + row * 32;
            return (
              <g key={item.label}>
                <rect x={ix} y={iy} width={85} height={26} rx={5} fill="white" stroke="#E5E7EB" strokeWidth={1} />
                <text x={ix + 10} y={iy + 18} fontSize={12}>{item.icon}</text>
                <text x={ix + 26} y={iy + 18} fontSize={10} fill="#374151" fontWeight="600">{item.label}</text>
              </g>
            );
          })}

          {/* ── Model → MCP line ── */}
          <line x1={CENTER_X + CENTER_W / 2} y1={190} x2={CENTER_X + CENTER_W / 2} y2={MCP_Y - 10} stroke={MCP_COLOR} strokeWidth={2} strokeDasharray="4 3" />
          <polygon points={`${CENTER_X + CENTER_W / 2 - 5},${MCP_Y - 10} ${CENTER_X + CENTER_W / 2 + 5},${MCP_Y - 10} ${CENTER_X + CENTER_W / 2},${MCP_Y}`} fill={MCP_COLOR} />

          {/* ── MCP → Code side line ── */}
          <path d={`M ${CENTER_X - 20} ${MCP_Y + MCP_H / 2} Q ${LEFT_X + LEFT_W + 30} ${MCP_Y + MCP_H / 2} ${LEFT_X + LEFT_W + 30} ${TOP_OFFSET + 3 * (ITEM_H + ITEM_GAP) + ITEM_H / 2}`}
            fill="none" stroke={CODE_MID} strokeWidth={1.5} strokeDasharray="4 3" opacity={0.5} />

          {/* ── MCP → Cowork side line ── */}
          <path d={`M ${CENTER_X + CENTER_W + 20} ${MCP_Y + MCP_H / 2} Q ${RIGHT_X - 30} ${MCP_Y + MCP_H / 2} ${RIGHT_X - 30} ${TOP_OFFSET + 3 * (ITEM_H + ITEM_GAP) + ITEM_H / 2}`}
            fill="none" stroke={COWORK_MID} strokeWidth={1.5} strokeDasharray="4 3" opacity={0.5} />

          {/* ── Legend ── */}
          <g transform={`translate(${LEFT_X}, ${H - 32})`}>
            <line x1={0} y1={8} x2={20} y2={8} stroke={CODE_MID} strokeWidth={2} strokeDasharray="5 3" />
            <text x={25} y={12} fontSize={10} fill="#6B7280">Claude Code integrations</text>
            <line x1={160} y1={8} x2={180} y2={8} stroke={COWORK_MID} strokeWidth={2} strokeDasharray="5 3" />
            <text x={185} y={12} fontSize={10} fill="#6B7280">Claude Cowork integrations</text>
            <line x1={360} y1={8} x2={380} y2={8} stroke={MCP_COLOR} strokeWidth={2} strokeDasharray="4 3" />
            <text x={385} y={12} fontSize={10} fill="#6B7280">Shared MCP connectors</text>
          </g>
        </svg>
      </div>

      {/* Caption */}
      <div className="px-5 py-3 border-t border-border bg-muted/20">
        <p className="text-[11px] font-mono text-muted-foreground leading-relaxed">
          Fig. 2 — Both tools share the same Claude model and MCP connector ecosystem. Claude Code connects via CLI/IDE/terminal integrations; Cowork connects via GUI screen control and desktop app integrations. Shared MCP connectors (Database, APIs, Browser, Calendar, Email, Webhooks) are available to both.
        </p>
      </div>
    </div>
  );
}
