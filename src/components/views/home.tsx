import {
  PhoneCall,
  MessageSquareText,
  CalendarClock,
  DollarSign,
  Bot,
  Star,
  RefreshCw,
  Send,
  CheckCircle2,
  Circle,
} from "lucide-react";
import { Card, StatCard, SectionHeader, Badge, Button, cx } from "../ui";

export default function HomeView({ sectionId }: { sectionId: string }) {
  if (sectionId === "activity") return <Activity />;
  if (sectionId === "tasks") return <Tasks />;
  return <Overview />;
}

function Overview() {
  return (
    <div className="space-y-6">
      {/* Hero — gradient-text headline over mesh (landing DNA) */}
      <div className="relative overflow-hidden rounded-[var(--radius)] border border-border bg-surface shadow-card">
        <div className="mesh pointer-events-none absolute inset-0 opacity-90" />
        <div className="relative flex flex-wrap items-end justify-between gap-4 px-7 py-7">
          <div className="max-w-2xl">
            <div className="eyebrow mb-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-positive" /> Northwind Plumbing · live
            </div>
            <h1 className="font-display text-[32px] font-semibold leading-[1.08] tracking-display text-ink">
              Good evening — here&apos;s the
              <br />
              <span className="text-gradient-iris">state of the account.</span>
            </h1>
            <p className="mt-3 text-[15px] text-muted">
              Your AI handled <span className="font-semibold text-ink">38 conversations</span> today without you touching anything.
            </p>
          </div>
          <Button variant="ink" icon={Send}>Broadcast</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="New leads (7d)" value="142" delta="18%" icon={RefreshCw} spark={[8, 12, 9, 14, 11, 18, 22, 19, 24]} />
        <StatCard label="Booked appts" value="57" delta="9%" icon={CalendarClock} spark={[3, 5, 4, 7, 6, 8, 7, 9, 11]} />
        <StatCard label="AI minutes used" value="1,284" delta="6%" positive={false} icon={Bot} spark={[40, 38, 42, 39, 35, 33, 30, 28, 26]} />
        <StatCard label="Rebilled revenue" value="$8.4k" delta="23%" icon={DollarSign} spark={[2, 3, 3, 4, 5, 5, 6, 7, 8]} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-ink">Pipeline value by stage</h3>
            <Badge tone="iris" dot>updated 2m ago</Badge>
          </div>
          <div className="mt-6 space-y-4">
            {[
              { stage: "New lead", count: 42, val: 63000, pct: 100, tone: "bg-accent" },
              { stage: "Contacted", count: 31, val: 51000, pct: 81, tone: "bg-[#6f6cd6]" },
              { stage: "Quoted", count: 18, val: 44000, pct: 70, tone: "bg-[#837fd6]" },
              { stage: "Won", count: 12, val: 38000, pct: 60, tone: "bg-[#9b97dd]" },
            ].map((s) => (
              <div key={s.stage} className="flex items-center gap-4">
                <div className="w-24 shrink-0 text-sm font-medium text-ink">{s.stage}</div>
                <div className="h-9 flex-1 overflow-hidden rounded-lg bg-surface-2">
                  <div
                    className={cx("flex h-full items-center justify-end rounded-lg px-3", s.tone)}
                    style={{ width: `${s.pct}%` }}
                  >
                    <span className="font-mono text-xs font-semibold text-accent-ink tnum">
                      ${(s.val / 1000).toFixed(0)}k
                    </span>
                  </div>
                </div>
                <div className="w-8 shrink-0 text-right font-mono text-sm text-muted tnum">{s.count}</div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-ink">Channels</h3>
          <div className="mt-5 space-y-4">
            {[
              { icon: MessageSquareText, label: "SMS sent", v: "3,910", t: "info" as const },
              { icon: PhoneCall, label: "Calls answered by AI", v: "212", t: "iris" as const },
              { icon: Send, label: "Emails delivered", v: "1,447", t: "muted" as const },
              { icon: Star, label: "Reviews requested", v: "88", t: "positive" as const },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-lg bg-surface-2 text-ink">
                  <c.icon className="size-4" strokeWidth={2.1} />
                </div>
                <div className="flex-1 text-sm text-muted">{c.label}</div>
                <div className="font-mono text-sm font-semibold text-ink tnum">{c.v}</div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-accent/40 bg-accent/10 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-accent-ink">
              <Bot className="size-4" /> AI saved ~14 hours this week
            </div>
            <p className="mt-1 text-[13px] text-muted">
              Based on calls answered and conversations resolved without a human.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

const FEED = [
  { who: "AI Receptionist", what: "booked Maria Gomez for Thu 2:00pm", when: "just now", tone: "iris" as const },
  { who: "SMS Sequence · No-show", what: "sent reminder to 7 contacts", when: "4m", tone: "info" as const },
  { who: "Two-Way SMS AI", what: "qualified David Lin as hot lead", when: "12m", tone: "iris" as const },
  { who: "Reputation", what: "review request → ★★★★★ from J. Carter", when: "31m", tone: "positive" as const },
  { who: "Reactivation", what: "re-engaged 3 dormant leads from March", when: "1h", tone: "iris" as const },
  { who: "Funnel · Roof Quiz", what: "new submission from paid traffic", when: "1h", tone: "muted" as const },
  { who: "AI Receptionist", what: "missed-call text-back to (415) 555-0192", when: "2h", tone: "iris" as const },
];

function Activity() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Audit trail" title="Activity" description="A live feed of every automated and human action on this account." />
      <Card className="divide-y divide-border">
        {FEED.map((f, i) => (
          <div key={i} className="flex items-center gap-4 px-5 py-3.5">
            <span className={cx("size-2 shrink-0 rounded-full", f.tone === "iris" ? "bg-accent-deep" : f.tone === "positive" ? "bg-positive" : f.tone === "info" ? "bg-info" : "bg-faint")} />
            <div className="flex-1">
              <span className="text-sm font-semibold text-ink">{f.who}</span>
              <span className="text-sm text-muted"> {f.what}</span>
            </div>
            <span className="font-mono text-xs text-faint tnum">{f.when}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}

const TASKS = [
  { t: "Call back Robert Hayes — quote expires today", done: false, tag: "Hot" },
  { t: "Approve AI reply draft for insurance question", done: false, tag: "AI" },
  { t: "Review 2 funnel submissions flagged low-intent", done: false, tag: "Review" },
  { t: "Send contract to Westfield Cafe", done: true, tag: "Won" },
  { t: "Confirm Friday install with crew", done: true, tag: "Ops" },
];

function Tasks() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Needs a human" title="My Tasks" description="The handful of things AI deliberately left for you." actions={<Button icon={Send}>Add task</Button>} />
      <Card className="divide-y divide-border">
        {TASKS.map((task, i) => (
          <div key={i} className="flex items-center gap-3 px-5 py-3.5">
            {task.done ? (
              <CheckCircle2 className="size-5 shrink-0 text-positive" />
            ) : (
              <Circle className="size-5 shrink-0 text-border-strong" />
            )}
            <span className={cx("flex-1 text-sm", task.done ? "text-faint line-through" : "text-ink")}>{task.t}</span>
            <Badge tone={task.tag === "Hot" ? "danger" : task.tag === "AI" ? "iris" : "muted"}>{task.tag}</Badge>
          </div>
        ))}
      </Card>
    </div>
  );
}
