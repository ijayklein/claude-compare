// Design: Swiss Editorial Tech — mobile sticky top nav with search
import { useState } from "react";
import { Search, X, Menu } from "lucide-react";

interface MobileNavProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const sections = [
  { id: "hero", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "features", label: "Features" },
  { id: "cowork-capabilities", label: "Cowork Capabilities" },
  { id: "pricing", label: "Pricing" },
  { id: "insights", label: "Insights" },
  { id: "usecases", label: "Use Cases" },
  { id: "roles", label: "By Role" },
  { id: "security", label: "Security" },
];

export default function MobileNav({ searchQuery, onSearchChange }: MobileNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="lg:hidden sticky top-0 z-50 bg-background border-b border-border">
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="flex items-center gap-1.5 flex-1">
          <span className="text-xs font-mono font-semibold px-1.5 py-0.5 rounded" style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.38 0.18 264)" }}>Code</span>
          <span className="text-muted-foreground text-xs font-mono">vs</span>
          <span className="text-xs font-mono font-semibold px-1.5 py-0.5 rounded" style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.55 0.17 60)" }}>Cowork</span>
        </div>
        <button onClick={() => { setSearchOpen(!searchOpen); setMenuOpen(false); }} className="p-1.5 rounded-md hover:bg-accent">
          <Search className="w-4 h-4" />
        </button>
        <button onClick={() => { setMenuOpen(!menuOpen); setSearchOpen(false); }} className="p-1.5 rounded-md hover:bg-accent">
          {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </div>

      {searchOpen && (
        <div className="px-4 pb-3 border-t border-border">
          <div className="relative mt-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              autoFocus
              type="text"
              placeholder="Search the guide..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-7 py-2 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring"
            />
            {searchQuery && (
              <button onClick={() => onSearchChange("")} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-border bg-background px-4 py-2 grid grid-cols-2 gap-1">
          {sections.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-left text-sm px-3 py-2 rounded-md hover:bg-accent text-foreground"
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
