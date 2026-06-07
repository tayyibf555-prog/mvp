"use client";

import { useEffect, useState } from "react";
import { ChevronsUpDown, Search, Bell, Plus, Check, HelpCircle } from "lucide-react";
import { MODULES, moduleById } from "@/lib/nav";
import { cx } from "./ui";
import Copilot from "./Copilot";

import HomeView from "./views/home";
import CrmView from "./views/crm";
import AiView from "./views/ai";
import CommsView from "./views/comms";
import BuildersView from "./views/builders";
import AdsView from "./views/ads";
import WhitelabelView from "./views/whitelabel";

const VIEWS: Record<string, (p: { sectionId: string }) => React.ReactNode> = {
  home: HomeView,
  crm: CrmView,
  ai: AiView,
  comms: CommsView,
  builders: BuildersView,
  ads: AdsView,
  whitelabel: WhitelabelView,
};

const WORKSPACES = ["Northwind Plumbing", "Apex Roofing", "BrightSmile Dental", "Westfield Cafe"];

export default function AppShell() {
  const [moduleId, setModuleId] = useState("home");
  const [sectionId, setSectionId] = useState("overview");
  const [wsOpen, setWsOpen] = useState(false);
  const [workspace, setWorkspace] = useState(WORKSPACES[0]);
  const [copilotOpen, setCopilotOpen] = useState(false);

  const mod = moduleById(moduleId);
  const View = VIEWS[moduleId];

  function selectModule(id: string) {
    setModuleId(id);
    setSectionId(moduleById(id).sections[0].id);
  }

  // Copilot navigates the app for you
  function navigate(m: string, s: string) {
    setModuleId(m);
    setSectionId(s);
  }

  // ⌘K / Ctrl-K toggles the copilot
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCopilotOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative flex h-screen flex-col overflow-hidden bg-canvas">
      {/* ============ TOP BAR : module switcher ============ */}
      <header className="relative z-30 flex h-14 shrink-0 items-center gap-3 border-b border-border bg-surface/70 px-3 backdrop-blur-xl">
        {/* Brand */}
        <div className="flex items-center gap-2.5 pl-1 pr-1">
          <div className="grid size-8 place-items-center rounded-[9px] bg-ink">
            <div className="size-3.5 rounded-[5px] bg-gradient-to-br from-[#7c6cf0] to-[#5b5bd6]" />
          </div>
          <span className="font-display text-[17px] font-semibold tracking-display text-ink">Relay</span>
        </div>

        {/* Workspace switcher */}
        <div className="relative">
          <button
            onClick={() => setWsOpen((v) => !v)}
            className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-2 pr-3 text-sm transition-colors hover:bg-surface-2"
          >
            <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-[11px] font-bold text-accent-deep">
              {workspace[0]}
            </span>
            <span className="max-w-[150px] truncate font-medium text-ink">{workspace}</span>
            <ChevronsUpDown className="size-3.5 text-faint" />
          </button>
          {wsOpen && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setWsOpen(false)} />
              <div className="absolute left-0 top-11 z-30 w-64 overflow-hidden rounded-2xl border border-border bg-surface p-1.5 shadow-float animate-in">
                <div className="eyebrow px-3 py-2">Client sub-accounts</div>
                {WORKSPACES.map((w) => (
                  <button
                    key={w}
                    onClick={() => { setWorkspace(w); setWsOpen(false); }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition-colors hover:bg-surface-2"
                  >
                    <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-[11px] font-bold text-accent-deep">{w[0]}</span>
                    <span className="flex-1 font-medium text-ink">{w}</span>
                    {w === workspace && <Check className="size-4 text-accent" />}
                  </button>
                ))}
                <div className="mt-1 border-t border-border pt-1">
                  <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink">
                    <span className="grid size-6 place-items-center rounded-full border border-dashed border-border-strong"><Plus className="size-3.5" /></span>
                    Add client
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mx-1 h-6 w-px bg-border" />

        {/* Module tabs — the primary switcher */}
        <nav className="flex flex-1 items-center gap-1 overflow-x-auto">
          {MODULES.map((m) => {
            const active = m.id === moduleId;
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                onClick={() => selectModule(m.id)}
                className={cx(
                  "group relative flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-sm font-medium tracking-tight transition-all",
                  active ? "bg-ink text-white shadow-card" : "text-muted hover:bg-surface-2 hover:text-ink"
                )}
              >
                <Icon className={cx("size-4", active ? "text-accent" : "text-faint group-hover:text-ink")} strokeWidth={2} />
                {m.label}
              </button>
            );
          })}
        </nav>

        {/* Right utilities */}
        <div className="flex items-center gap-1.5 pl-2">
          <button
            onClick={() => setCopilotOpen(true)}
            className="hidden h-9 items-center gap-2 rounded-full border border-border bg-surface px-3 text-[13px] text-faint transition-colors hover:text-ink md:flex"
          >
            <Search className="size-4" strokeWidth={2} />
            <span>Ask or search…</span>
            <kbd className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[10px] text-muted">⌘K</kbd>
          </button>
          <button onClick={() => setCopilotOpen(true)} className="grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink md:hidden"><Search className="size-[18px]" strokeWidth={2} /></button>
          <button className="relative grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink">
            <Bell className="size-[18px]" strokeWidth={2} />
            <span className="absolute right-2 top-2 size-2 rounded-full bg-accent ring-2 ring-surface" />
          </button>
          <div className="ml-1 grid size-9 place-items-center rounded-full bg-gradient-to-br from-[#7c6cf0] to-[#4f46e5] text-[13px] font-bold text-white">T</div>
        </div>
      </header>

      {/* ============ BODY : sidebar + content ============ */}
      <div className="flex min-h-0 flex-1">
        {/* Sidebar — sections of the active module */}
        <aside className="flex w-60 shrink-0 flex-col overflow-y-auto border-r border-border bg-sidebar px-3 py-4">
          <div className="mb-3 px-2.5">
            <div className="eyebrow flex items-center gap-2">
              <mod.icon className="size-3.5 text-accent" strokeWidth={2.2} />
              {mod.tagline}
            </div>
          </div>

          <nav className="space-y-1">
            {mod.sections.map((s) => {
              const active = s.id === sectionId;
              const Icon = s.icon;
              return (
                <button
                  key={s.id}
                  onClick={() => setSectionId(s.id)}
                  className={cx(
                    "group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all",
                    active
                      ? "bg-accent text-white shadow-card"
                      : "text-muted hover:bg-sidebar-hover hover:text-ink"
                  )}
                >
                  <Icon className={cx("size-4 shrink-0", active ? "text-white" : "text-faint group-hover:text-ink")} strokeWidth={2} />
                  <span className="flex-1 truncate">{s.label}</span>
                  {active && <span className="size-1.5 rounded-full bg-white/70" />}
                </button>
              );
            })}
          </nav>

          {/* Sidebar footer */}
          <div className="mt-auto space-y-2 pt-6">
            <div className="rounded-2xl border border-border bg-surface p-4 shadow-card">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-ink">Plan usage</span>
                <span className="font-mono text-[11px] text-accent-deep tnum">72%</span>
              </div>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-surface-3">
                <div className="h-full rounded-full bg-gradient-to-r from-[#7c6cf0] to-[#5b5bd6]" style={{ width: "72%" }} />
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-faint">
                1,284 / 1,800 AI minutes used this cycle.
              </p>
            </div>
            <button className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-sidebar-hover hover:text-ink">
              <HelpCircle className="size-4" /> Help &amp; docs
            </button>
          </div>
        </aside>

        {/* Content */}
        <main className="relative min-w-0 flex-1 overflow-y-auto">
          {/* gradient mesh atmosphere (Stripe — hero scale) */}
          <div className="mesh-faint pointer-events-none absolute inset-x-0 top-0 z-0 h-[420px]" />

          {/* Section sub-header strip */}
          <div className="sticky top-0 z-10 flex items-center gap-2 border-b border-border bg-canvas/70 px-8 py-3 backdrop-blur-xl">
            <span className="text-[13px] font-semibold text-ink">{mod.label}</span>
            <span className="text-faint">/</span>
            <span className="text-[13px] font-medium text-muted">{mod.sections.find((s) => s.id === sectionId)?.label}</span>
            <span className="ml-3 hidden text-[13px] text-faint md:inline">
              {mod.sections.find((s) => s.id === sectionId)?.blurb}
            </span>
          </div>

          <div key={moduleId + sectionId} className="animate-in relative z-[1] px-8 py-7">
            {View && <View sectionId={sectionId} />}
          </div>
        </main>
      </div>

      {/* AI Copilot — global, voice-enabled */}
      <Copilot
        open={copilotOpen}
        onClose={() => setCopilotOpen((v) => !v)}
        onNavigate={navigate}
        onWorkspace={setWorkspace}
        workspaces={WORKSPACES}
      />
    </div>
  );
}
