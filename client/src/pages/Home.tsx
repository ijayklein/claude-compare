// Design: Swiss Editorial Tech — main layout with fixed sidebar + scrollable content
// Color system: indigo (#3730A3) = Claude Code, amber (#D97706) = Claude Cowork
import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import HeroSection from "@/components/sections/HeroSection";
import ArchitectureSection from "@/components/sections/ArchitectureSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import PricingSection from "@/components/sections/PricingSection";
import InsightsSection from "@/components/sections/InsightsSection";
import UseCasesSection from "@/components/sections/UseCasesSection";
import RolesSection from "@/components/sections/RolesSection";
import CoworkCapabilitiesSection from "@/components/sections/CoworkCapabilitiesSection";
import SecuritySection from "@/components/sections/SecuritySection";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="min-h-screen flex bg-background">
      {/* Fixed sidebar — desktop only */}
      <Sidebar searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      {/* Main content */}
      <div className="flex-1 min-w-0">
        {/* Mobile nav */}
        <MobileNav searchQuery={searchQuery} onSearchChange={setSearchQuery} />

        {/* Search banner — shown when searching */}
        {searchQuery && (
          <div className="sticky top-0 lg:top-0 z-40 px-6 py-2.5 bg-primary text-primary-foreground text-sm flex items-center gap-2">
            <span className="font-mono">Searching for:</span>
            <span className="font-semibold">"{searchQuery}"</span>
            <button
              onClick={() => setSearchQuery("")}
              className="ml-auto text-xs underline opacity-80 hover:opacity-100"
            >
              Clear search
            </button>
          </div>
        )}

        {/* All sections */}
        <HeroSection />
        <ArchitectureSection searchQuery={searchQuery} />
        <FeaturesSection searchQuery={searchQuery} />
        <CoworkCapabilitiesSection searchQuery={searchQuery} />
        <PricingSection />
        <InsightsSection searchQuery={searchQuery} />
        <UseCasesSection searchQuery={searchQuery} />
        <RolesSection searchQuery={searchQuery} />
        <SecuritySection searchQuery={searchQuery} />

        {/* Footer */}
        <footer className="px-6 md:px-12 py-8 border-t border-border bg-muted/30">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-foreground">Claude Cowork vs. Claude Code</p>
              <p className="text-xs text-muted-foreground mt-0.5">A comprehensive comparison guide by Manus AI · April 2026</p>
            </div>
            <div className="flex gap-4 text-xs text-muted-foreground">
              <a href="https://www.anthropic.com/product/claude-code" target="_blank" rel="noopener noreferrer" className="hover:text-foreground underline">Claude Code</a>
              <a href="https://www.anthropic.com/product/claude-cowork" target="_blank" rel="noopener noreferrer" className="hover:text-foreground underline">Claude Cowork</a>
              <a href="https://support.claude.com/en/articles/13345190-get-started-with-cowork" target="_blank" rel="noopener noreferrer" className="hover:text-foreground underline">Cowork Docs</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
