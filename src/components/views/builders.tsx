import { Plus, GripVertical, LayoutTemplate, Workflow, BarChart3, ListChecks, CalendarClock, MessageSquareText, Star, Image as ImageIcon, Smartphone, Eye } from "lucide-react";
import { Card, SectionHeader, Badge, Button, cx } from "../ui";
import DashboardLibrary from "./dashboard-library";

export default function BuildersView({ sectionId }: { sectionId: string }) {
  if (sectionId === "library") return <DashboardLibrary />;
  if (sectionId === "funnels") return <FunnelBuilder />;
  return <DashboardBuilder />;
}

const WIDGETS = [
  { icon: BarChart3, label: "KPI metric" },
  { icon: Workflow, label: "Pipeline" },
  { icon: ListChecks, label: "Task list" },
  { icon: CalendarClock, label: "Calendar" },
  { icon: MessageSquareText, label: "Conversations" },
  { icon: Star, label: "Reviews" },
  { icon: ImageIcon, label: "Image / logo" },
];

function DashboardBuilder() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Drag & drop · fully rebrandable"
        title="Dashboard Builder"
        description="Assemble a client dashboard from the widget library. Every block inherits their branding."
        actions={<><Button variant="outline" icon={Eye}>Preview</Button><Button variant="ink" icon={Plus}>Publish</Button></>}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[230px_1fr]">
        {/* Widget palette */}
        <Card className="h-fit p-4">
          <div className="mb-3 px-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-faint">Widgets</div>
          <div className="space-y-2">
            {WIDGETS.map((w) => (
              <div key={w.label} className="flex cursor-grab items-center gap-2.5 rounded-xl border border-border bg-surface-2 px-3 py-2.5 transition-colors hover:border-accent-deep active:cursor-grabbing">
                <GripVertical className="size-4 text-faint" />
                <w.icon className="size-4 text-ink" />
                <span className="text-[13px] font-medium text-ink">{w.label}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Canvas */}
        <Card className="dotgrid p-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <CanvasBlock className="col-span-1" label="New leads" big="142" />
            <CanvasBlock className="col-span-1" label="Booked" big="57" />
            <CanvasBlock className="col-span-1" label="Revenue" big="$8.4k" />
            <CanvasBlock className="col-span-1" label="Reviews" big="4.8★" />
            <CanvasBlock className="col-span-2 row-span-2" label="Pipeline" tall />
            <CanvasBlock className="col-span-2" label="Recent conversations" wide />
            <CanvasBlock className="col-span-2" label="Upcoming appointments" wide />
          </div>
          <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-border-strong py-4 text-sm font-medium text-faint hover:border-accent-deep hover:text-ink">
            <Plus className="size-4" /> Drop a widget here
          </button>
        </Card>
      </div>
    </div>
  );
}

function CanvasBlock({ label, big, tall, wide, className }: { label: string; big?: string; tall?: boolean; wide?: boolean; className?: string }) {
  return (
    <div className={cx("group relative rounded-xl border border-border bg-surface p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)]", tall && "min-h-[200px]", wide && "min-h-[96px]", className)}>
      <div className="absolute right-2 top-2 opacity-0 transition-opacity group-hover:opacity-100"><GripVertical className="size-4 text-faint" /></div>
      <div className="text-[12px] font-medium text-muted">{label}</div>
      {big && <div className="mt-1.5 font-mono text-2xl font-semibold text-ink tnum">{big}</div>}
      {tall && (
        <div className="mt-3 space-y-2">
          {["New", "Contacted", "Quoted", "Won"].map((s, i) => (
            <div key={s} className="h-7 rounded-md bg-surface-2" style={{ width: `${100 - i * 18}%` }} />
          ))}
        </div>
      )}
      {wide && <div className="mt-3 h-2 w-2/3 rounded bg-surface-2" />}
    </div>
  );
}

const FUNNEL_STEPS = [
  { kind: "Cover", title: "Is your roof costing you money?", sub: "Hero + CTA" },
  { kind: "Quiz", title: "What's the age of your roof?", sub: "Single choice" },
  { kind: "Quiz", title: "Any leaks or damage?", sub: "Multi choice" },
  { kind: "Capture", title: "Where should we send your estimate?", sub: "Name · phone · email" },
  { kind: "Book", title: "Pick your free inspection slot", sub: "Calendar" },
];

function FunnelBuilder() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Quiz & step funnels · custom domain"
        title="Funnel Builder"
        description="Build mobile-native step funnels and quizzes, then publish under the client's own domain."
        actions={<><Button variant="outline" icon={Eye}>Preview</Button><Button variant="ink" icon={Plus}>Publish</Button></>}
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_280px]">
        {/* Step canvas */}
        <Card className="dotgrid p-6">
          <div className="flex flex-wrap items-stretch gap-3">
            {FUNNEL_STEPS.map((s, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-44 rounded-xl border border-border bg-surface p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
                  <Badge tone={s.kind === "Capture" ? "iris" : s.kind === "Book" ? "positive" : "muted"}>{s.kind}</Badge>
                  <div className="mt-2.5 text-[13px] font-semibold leading-snug text-ink">{s.title}</div>
                  <div className="mt-1 text-[11px] text-faint">{s.sub}</div>
                </div>
                {i < FUNNEL_STEPS.length - 1 && (
                  <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-border-strong" fill="none" stroke="currentColor" strokeWidth={2.5}><path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg>
                )}
              </div>
            ))}
            <button className="flex w-44 flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border-strong p-3.5 text-faint hover:border-accent-deep hover:text-ink">
              <Plus className="size-5" /><span className="text-[12px] font-medium">Add step</span>
            </button>
          </div>
        </Card>

        {/* Phone preview */}
        <Card className="flex flex-col items-center p-6">
          <div className="mb-4 flex items-center gap-2 self-start text-sm font-semibold text-ink"><Smartphone className="size-4" /> Live preview</div>
          <div className="w-[200px] rounded-[28px] border-[6px] border-ink bg-surface-2 p-1 shadow-xl">
            <div className="rounded-[22px] bg-gradient-to-b from-[#1e1c2e] to-[#13121b] p-5 text-center">
              <div className="mx-auto mb-4 size-8 rounded-lg bg-accent" />
              <div className="font-display text-[15px] font-bold leading-tight text-white">Is your roof costing you money?</div>
              <p className="mt-2 text-[11px] text-white/60">Take the 30-second quiz and get a free estimate.</p>
              <div className="mt-5 rounded-full bg-accent py-2.5 text-[12px] font-bold text-accent-ink">Start the quiz →</div>
              <div className="mt-2 text-[10px] text-white/40">Step 1 of 5</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
