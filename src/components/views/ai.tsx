import { PhoneCall, Filter, RefreshCw, MessageSquareText, Play, Settings2, Zap, type LucideIcon } from "lucide-react";
import { Card, SectionHeader, Badge, Button, Toggle, cx } from "../ui";

type AgentMeta = {
  icon: LucideIcon;
  title: string;
  tagline: string;
  live: boolean;
  stats: { label: string; value: string }[];
  skills: string[];
  transcript: { who: "lead" | "ai"; text: string }[];
};

const AGENTS: Record<string, AgentMeta> = {
  receptionist: {
    icon: PhoneCall,
    title: "AI Receptionist",
    tagline: "Answers inbound calls, handles questions and books appointments automatically.",
    live: true,
    stats: [
      { label: "Calls answered (7d)", value: "212" },
      { label: "Booked from calls", value: "63" },
      { label: "Avg handle time", value: "1:48" },
      { label: "Escalated to human", value: "4%" },
    ],
    skills: ["Answer FAQs", "Check live calendar", "Book & reschedule", "Take messages", "Warm transfer"],
    transcript: [
      { who: "lead", text: "Hi, do you do emergency roof leaks on weekends?" },
      { who: "ai", text: "We do — we keep weekend slots for emergencies. I can get a crew out. What's the address?" },
      { who: "lead", text: "412 Oak Street. How soon?" },
      { who: "ai", text: "I have a team free Saturday 9am. Booking you now — you'll get a confirmation text. ✅" },
    ],
  },
  intake: {
    icon: Filter,
    title: "AI Intake & Qualification",
    tagline: "Captures and qualifies new leads from forms and conversations.",
    live: true,
    stats: [
      { label: "Leads captured (7d)", value: "142" },
      { label: "Qualified hot", value: "38" },
      { label: "Auto-disqualified", value: "21" },
      { label: "Avg qualify time", value: "22s" },
    ],
    skills: ["Score intent", "Detect budget & timeline", "Route by service type", "Tag automatically", "Push to pipeline"],
    transcript: [
      { who: "ai", text: "Thanks for reaching out! Quick question — is this for a repair or a full replacement?" },
      { who: "lead", text: "Full replacement, roughly 2,000 sq ft, hoping to start next month." },
      { who: "ai", text: "Got it — that's a great fit. Tagging you as a qualified lead and a specialist will call today. 🔥" },
    ],
  },
  reactivation: {
    icon: RefreshCw,
    title: "AI Reactivation",
    tagline: "Re-engages dormant leads and moves them back through the pipeline.",
    live: false,
    stats: [
      { label: "Dormant in queue", value: "612" },
      { label: "Re-engaged (30d)", value: "74" },
      { label: "Back to booked", value: "19" },
      { label: "Reply rate", value: "12%" },
    ],
    skills: ["Find dormant cohorts", "Personalize by history", "Offer incentives", "Stop on reply", "Hand to human"],
    transcript: [
      { who: "ai", text: "Hi Sam — back in March you looked at a roof inspection but we never connected. Still need it?" },
      { who: "lead", text: "Oh yeah, totally forgot. Are you still doing free inspections?" },
      { who: "ai", text: "We are! I can book one this week — want Tuesday or Thursday?" },
    ],
  },
  "sms-ai": {
    icon: MessageSquareText,
    title: "Two-Way SMS AI",
    tagline: "Holds full text conversations — replying, booking and updating records without manual input.",
    live: true,
    stats: [
      { label: "Active conversations", value: "57" },
      { label: "Messages sent (7d)", value: "3,910" },
      { label: "Resolved no-human", value: "81%" },
      { label: "Avg response", value: "9s" },
    ],
    skills: ["Natural texting", "Book & reschedule", "Update CRM fields", "Stop on opt-out", "Escalate edge cases"],
    transcript: [
      { who: "lead", text: "can someone come look at my gutter too while youre here" },
      { who: "ai", text: "Absolutely — I'll add a gutter check to your Thursday visit. No extra charge for the look. 👍" },
      { who: "lead", text: "perfect thanks" },
    ],
  },
};

export default function AiView({ sectionId }: { sectionId: string }) {
  const agent = AGENTS[sectionId] ?? AGENTS.receptionist;
  const Icon = agent.icon;
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="AI agent"
        title={agent.title}
        description={agent.tagline}
        actions={
          <>
            <Button variant="outline" icon={Settings2}>Configure</Button>
            <Button variant="ink" icon={Play}>Test agent</Button>
          </>
        }
      />

      {/* Status banner */}
      <Card className={cx("flex items-center gap-4 p-5", agent.live ? "border-accent/40 bg-accent/10" : "")}>
        <div className={cx("grid size-12 place-items-center rounded-xl", agent.live ? "bg-accent text-accent-ink pulse-ring" : "bg-surface-2 text-muted")}>
          <Icon className="size-6" strokeWidth={2} />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-semibold text-ink">{agent.title}</span>
            <Badge tone={agent.live ? "positive" : "muted"} dot>{agent.live ? "Live" : "Paused"}</Badge>
          </div>
          <p className="text-sm text-muted">{agent.live ? "Handling conversations right now on this account." : "Switch on to let this agent start working."}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-medium text-muted">{agent.live ? "Active" : "Inactive"}</span>
          <Toggle on={agent.live} />
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {agent.stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className="text-[13px] font-medium text-muted">{s.label}</div>
            <div className="mt-2 font-mono text-[26px] font-semibold text-ink tnum">{s.value}</div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Skills */}
        <Card className="p-6">
          <div className="flex items-center gap-2">
            <Zap className="size-4 text-accent-deep" />
            <h3 className="font-display text-lg font-semibold text-ink">What it can do</h3>
          </div>
          <div className="mt-5 space-y-2.5">
            {agent.skills.map((sk) => (
              <div key={sk} className="flex items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-2.5">
                <span className="grid size-5 place-items-center rounded-full bg-accent text-accent-ink">
                  <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth={3}><path d="m5 12 5 5L20 7" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
                <span className="text-sm font-medium text-ink">{sk}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Sample transcript */}
        <Card className="flex flex-col p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-semibold text-ink">Sample conversation</h3>
            <Badge tone="iris" dot>real output</Badge>
          </div>
          <div className="mt-5 flex-1 space-y-3">
            {agent.transcript.map((m, i) => (
              <div key={i} className={cx("flex", m.who === "ai" ? "justify-end" : "justify-start")}>
                <div className={cx("max-w-[82%] rounded-2xl px-4 py-2.5 text-sm", m.who === "ai" ? "bg-ink text-white" : "border border-border bg-surface-2 text-ink")}>
                  {m.text}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
