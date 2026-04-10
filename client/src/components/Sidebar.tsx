// Design: Swiss Editorial Tech — fixed left sidebar with live search and section navigation
import { useState, useEffect } from "react";
import { Search, X, BookOpen, LayoutGrid, DollarSign, Lightbulb, Zap, Users, Shield, ChevronRight, Sparkles } from "lucide-react";

interface SidebarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
}

const sections = [
  { id: "hero", label: "Overview", icon: BookOpen },
  { id: "architecture", label: "Architecture", icon: LayoutGrid },
  { id: "features", label: "Feature Comparison", icon: LayoutGrid },
  { id: "cowork-capabilities", label: "Cowork Capabilities", icon: Sparkles },
  { id: "pricing", label: "Pricing", icon: DollarSign },
  { id: "insights", label: "Key Insights", icon: Lightbulb },
  { id: "usecases", label: "Use Cases", icon: Zap },
  { id: "roles", label: "By Role", icon: Users },
  { id: "security", label: "Security", icon: Shield },
];

export default function Sidebar({ searchQuery, onSearchChange }: SidebarProps) {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 shrink-0 sticky top-0 h-screen border-r border-border bg-sidebar overflow-y-auto">
      {/* Brand */}
      <div className="px-5 pt-6 pb-4 border-b border-border">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded" style={{ background: "oklch(0.95 0.04 264)", color: "oklch(0.38 0.18 264)" }}>Code</span>
          <span className="text-muted-foreground text-xs font-mono">vs</span>
          <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded" style={{ background: "oklch(0.97 0.05 60)", color: "oklch(0.55 0.17 60)" }}>Cowork</span>
        </div>
        <p className="text-[11px] text-muted-foreground leading-tight mt-1">Comprehensive Comparison Guide · April 2026</p>
      </div>

      {/* Search */}
      <div className="px-4 py-3 border-b border-border">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search the guide..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-8 pr-7 py-1.5 text-sm bg-background border border-border rounded-md focus:outline-none focus:ring-1 focus:ring-ring placeholder:text-muted-foreground"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Sections</p>
        {sections.map(({ id, label, icon: Icon }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm transition-all duration-150 text-left group ${
                isActive
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-foreground hover:bg-accent hover:text-accent-foreground"
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />
              <span className="flex-1">{label}</span>
              {isActive && <ChevronRight className="w-3 h-3 opacity-70" />}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border">
        <p className="text-[10px] text-muted-foreground leading-relaxed">
          Research by <span className="font-semibold text-foreground">Manus AI</span><br />
          Sources: Anthropic, NineTwoThree, WIRED
        </p>
      </div>
    </aside>
  );
}
