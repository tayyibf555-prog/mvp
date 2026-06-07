import { Plus, Send, Mail, CalendarClock, Star, Mic, Clock, Zap, MessageSquareText } from "lucide-react";
import { Card, SectionHeader, Badge, Button, Toggle, Avatar, cx } from "../ui";

export default function CommsView({ sectionId }: { sectionId: string }) {
  if (sectionId === "email") return <Email />;
  if (sectionId === "appointments") return <Appointments />;
  if (sectionId === "reputation") return <Reputation />;
  if (sectionId === "dictation") return <Dictation />;
  return <Sms />;
}

const SEQUENCES = [
  { name: "New lead → first touch", trigger: "Contact created", steps: 4, sent: "1,204", reply: "34%", on: true },
  { name: "No-show recovery", trigger: "Appointment no-show", steps: 3, sent: "212", reply: "41%", on: true },
  { name: "Post-job follow-up", trigger: "Job marked complete", steps: 2, sent: "488", reply: "22%", on: true },
  { name: "Quote nudge", trigger: "Quote sent · no reply 48h", steps: 3, sent: "356", reply: "29%", on: false },
];

function Sms() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Automation · stop-on-reply"
        title="SMS Sequences"
        description="Automated text sequences triggered by events like new leads, no-shows or completed jobs."
        actions={<Button variant="ink" icon={Plus}>New sequence</Button>}
      />

      {/* Builder strip preview */}
      <Card className="p-6">
        <div className="mb-5 flex items-center gap-2">
          <Zap className="size-4 text-accent-deep" />
          <span className="font-display text-lg font-semibold text-ink">No-show recovery</span>
          <Badge tone="positive" dot>Live</Badge>
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-stretch">
          <FlowNode kind="trigger" title="Appointment no-show" sub="Trigger" />
          <Arrow />
          <FlowNode kind="wait" title="Wait 15 min" sub="Delay" />
          <Arrow />
          <FlowNode kind="sms" title="“Sorry we missed you! Want to grab another time?”" sub="SMS · day 0" />
          <Arrow />
          <FlowNode kind="wait" title="Wait 1 day" sub="Delay" />
          <Arrow />
          <FlowNode kind="sms" title="“Still keen? Here's my next 3 openings 👇”" sub="SMS · day 1" />
        </div>
      </Card>

      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-[12px] uppercase tracking-wide text-faint">
              <th className="px-5 py-3 font-semibold">Sequence</th>
              <th className="px-3 py-3 font-semibold">Trigger</th>
              <th className="px-3 py-3 text-center font-semibold">Steps</th>
              <th className="px-3 py-3 text-right font-semibold">Sent</th>
              <th className="px-3 py-3 text-right font-semibold">Reply rate</th>
              <th className="px-5 py-3 text-right font-semibold">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {SEQUENCES.map((s) => (
              <tr key={s.name} className="transition-colors hover:bg-surface-2">
                <td className="px-5 py-3.5 font-semibold text-ink">{s.name}</td>
                <td className="px-3 py-3.5"><Badge tone="info">{s.trigger}</Badge></td>
                <td className="px-3 py-3.5 text-center font-mono text-muted tnum">{s.steps}</td>
                <td className="px-3 py-3.5 text-right font-mono text-ink tnum">{s.sent}</td>
                <td className="px-3 py-3.5 text-right font-mono font-semibold text-positive tnum">{s.reply}</td>
                <td className="px-5 py-3.5"><div className="flex justify-end"><Toggle on={s.on} /></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

function FlowNode({ kind, title, sub }: { kind: "trigger" | "wait" | "sms"; title: string; sub: string }) {
  const map = {
    trigger: { ic: Zap, cls: "border-accent/50 bg-accent/10 text-accent-ink" },
    wait: { ic: Clock, cls: "border-border bg-surface-2 text-muted" },
    sms: { ic: MessageSquareText, cls: "border-border bg-surface text-ink" },
  } as const;
  const M = map[kind];
  return (
    <div className={cx("flex min-w-0 flex-1 flex-col rounded-xl border p-3.5", M.cls)}>
      <div className="mb-1.5 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider opacity-70">
        <M.ic className="size-3" /> {sub}
      </div>
      <div className="text-[13px] font-medium leading-snug">{title}</div>
    </div>
  );
}
function Arrow() {
  return (
    <div className="flex items-center justify-center md:px-0.5">
      <svg viewBox="0 0 24 24" className="size-4 rotate-90 text-border-strong md:rotate-0" fill="none" stroke="currentColor" strokeWidth={2.5}>
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function Email() {
  const templates = [
    { name: "Welcome + what to expect", open: "61%", click: "18%" },
    { name: "Your quote is ready", open: "72%", click: "34%" },
    { name: "How was your service?", open: "55%", click: "12%" },
    { name: "We miss you — 10% back", open: "44%", click: "9%" },
  ];
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Email follow-up" title="Email Sequences" description="Templated email sequences that run alongside SMS — same triggers, same stop-on-reply." actions={<Button variant="ink" icon={Plus}>New email</Button>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {templates.map((t) => (
          <Card key={t.name} className="flex items-center gap-4 p-5 transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
            <div className="grid size-11 place-items-center rounded-xl bg-surface-2 text-ink"><Mail className="size-5" /></div>
            <div className="flex-1">
              <div className="font-semibold text-ink">{t.name}</div>
              <div className="mt-1 flex gap-4 text-[12px] text-faint">
                <span>Open <b className="font-mono text-muted">{t.open}</b></span>
                <span>Click <b className="font-mono text-muted">{t.click}</b></span>
              </div>
            </div>
            <Button size="sm" variant="outline">Edit</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Appointments() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const slots = ["9:00", "10:30", "12:00", "2:00", "3:30"];
  const booked: Record<string, string[]> = { Thu: ["2:00", "10:30"], Mon: ["9:00"], Wed: ["12:00", "3:30"], Fri: ["10:30"], Tue: [] };
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Self-scheduling" title="Appointments" description="Clients pick their own slot. Reminders go out automatically by SMS and email." actions={<Button variant="ink" icon={Plus}>New calendar</Button>} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-display text-lg font-semibold text-ink">This week</span>
            <Badge tone="iris" dot>5 booked</Badge>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {days.map((d) => (
              <div key={d} className="text-center text-[12px] font-semibold uppercase tracking-wide text-faint">{d}</div>
            ))}
            {slots.map((slot) =>
              days.map((d) => {
                const isBooked = booked[d]?.includes(slot);
                return (
                  <div
                    key={d + slot}
                    className={cx(
                      "rounded-lg border py-2.5 text-center font-mono text-[12px] tnum transition-colors",
                      isBooked ? "border-ink bg-ink text-white" : "border-border bg-surface-2 text-faint hover:border-accent-deep hover:text-ink"
                    )}
                  >
                    {slot}
                  </div>
                );
              })
            )}
          </div>
        </Card>
        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold text-ink">Reminders</h3>
          <div className="mt-4 space-y-3">
            {[{ t: "24h before", c: "SMS + Email", on: true }, { t: "2h before", c: "SMS", on: true }, { t: "After no-show", c: "Recovery sequence", on: true }].map((r) => (
              <div key={r.t} className="flex items-center justify-between rounded-xl border border-border bg-surface-2 px-4 py-3">
                <div>
                  <div className="text-sm font-semibold text-ink">{r.t}</div>
                  <div className="text-[12px] text-faint">{r.c}</div>
                </div>
                <Toggle on={r.on} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function Reputation() {
  const reviews = [
    { name: "Jenny Carter", stars: 5, text: "Booked through a text in 2 minutes. Roof looks incredible.", when: "2h", platform: "Google" },
    { name: "Tom Alvarez", stars: 5, text: "Quick, clean, professional. The reminders meant I never forgot.", when: "1d", platform: "Google" },
    { name: "Lena Foss", stars: 4, text: "Great work, slight delay on the quote but the team made up for it.", when: "3d", platform: "Facebook" },
  ];
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Reputation management" title="Reviews on autopilot" description="A review request fires automatically the moment a job is marked complete." actions={<Button variant="ink" icon={Send}>Send request</Button>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[{ l: "Avg rating", v: "4.8", s: "★" }, { l: "Requests sent (30d)", v: "88", s: "" }, { l: "New reviews", v: "31", s: "" }].map((k) => (
          <Card key={k.l} className="p-5">
            <div className="text-[13px] font-medium text-muted">{k.l}</div>
            <div className="mt-2 font-mono text-[28px] font-semibold text-ink tnum">{k.v}<span className="ml-1 text-accent-deep">{k.s}</span></div>
          </Card>
        ))}
      </div>
      <div className="space-y-3">
        {reviews.map((r) => (
          <Card key={r.name} className="flex gap-4 p-5">
            <Avatar name={r.name} size={40} />
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-ink">{r.name}</span>
                <span className="text-accent-deep">{"★".repeat(r.stars)}<span className="text-border-strong">{"★".repeat(5 - r.stars)}</span></span>
                <Badge tone="muted" className="ml-auto">{r.platform}</Badge>
              </div>
              <p className="mt-1.5 text-sm text-muted">{r.text}</p>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Dictation() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Voice dictation" title="Speak it, we'll type it" description="Dictate notes, replies and call summaries into any field — transcribed and cleaned up instantly." />
      <Card className="flex flex-col items-center justify-center gap-6 px-8 py-14 text-center">
        <div className="relative">
          <div className="grid size-24 place-items-center rounded-full bg-accent text-accent-ink pulse-ring">
            <Mic className="size-10" strokeWidth={2} />
          </div>
        </div>
        <div className="flex items-end gap-1 h-10">
          {[10, 22, 36, 18, 30, 44, 26, 14, 38, 20, 32, 12, 28, 40, 16].map((h, i) => (
            <span key={i} className="w-1.5 rounded-full bg-accent-deep/70" style={{ height: h }} />
          ))}
        </div>
        <div className="max-w-lg rounded-2xl border border-border bg-surface-2 px-5 py-4 text-left">
          <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-faint">Transcribing · call note</div>
          <p className="text-[15px] text-ink">
            “Spoke with Maria — confirmed Thursday 2pm, she also wants a gutter check. Quoted ballpark four thousand, sending formal quote tonight.”
          </p>
        </div>
        <Button variant="ink" icon={Mic}>Hold to dictate</Button>
      </Card>
    </div>
  );
}
