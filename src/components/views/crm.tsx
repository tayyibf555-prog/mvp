import { Plus, Filter, Phone, Mail, MessageSquareText, Tags as TagsIcon } from "lucide-react";
import { Card, SectionHeader, Badge, Avatar, Button, SearchInput, cx } from "../ui";

export default function CrmView({ sectionId }: { sectionId: string }) {
  if (sectionId === "pipelines") return <Pipelines />;
  if (sectionId === "inbox") return <Inbox />;
  if (sectionId === "tags") return <Tags />;
  return <Contacts />;
}

const CONTACTS = [
  { name: "Maria Gomez", email: "maria.g@gmail.com", source: "AI Receptionist", stage: "Quoted", tags: ["Hot", "Roofing"], last: "2m", val: "$4,200" },
  { name: "David Lin", email: "dlin@outlook.com", source: "Roof Quiz Funnel", stage: "Contacted", tags: ["Hot"], last: "12m", val: "$2,800" },
  { name: "Robert Hayes", email: "rhayes@yahoo.com", source: "Google Ads", stage: "Quoted", tags: ["Follow-up"], last: "1h", val: "$6,500" },
  { name: "Jenny Carter", email: "jcarter@me.com", source: "Referral", stage: "Won", tags: ["VIP"], last: "3h", val: "$3,100" },
  { name: "Sam Whitfield", email: "sam.w@gmail.com", source: "Reactivation", stage: "New lead", tags: ["Cold"], last: "5h", val: "—" },
  { name: "Priya Nair", email: "priya.n@gmail.com", source: "Two-Way SMS AI", stage: "Contacted", tags: ["Roofing"], last: "1d", val: "$1,900" },
  { name: "Marcus Webb", email: "mwebb@proton.me", source: "Funnel", stage: "New lead", tags: [], last: "1d", val: "—" },
];

const stageTone: Record<string, "iris" | "info" | "positive" | "muted"> = {
  "New lead": "muted",
  Contacted: "info",
  Quoted: "iris",
  Won: "positive",
};

function Contacts() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="2,418 contacts"
        title="Contacts"
        description="Your central database — every call, text and email lives on the record."
        actions={
          <>
            <SearchInput placeholder="Search contacts" />
            <Button variant="ink" icon={Plus}>New contact</Button>
          </>
        }
      />

      <div className="flex flex-wrap items-center gap-2">
        {["All", "Hot", "Quoted", "No-show", "Roofing", "VIP"].map((f, i) => (
          <button
            key={f}
            className={cx(
              "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              i === 0 ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:text-ink"
            )}
          >
            {f}
          </button>
        ))}
        <button className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-dashed border-border-strong px-3 py-1.5 text-[13px] font-medium text-muted hover:text-ink">
          <Filter className="size-3.5" /> Add filter
        </button>
      </div>

      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-[12px] uppercase tracking-wide text-faint">
              <th className="px-5 py-3 font-semibold">Contact</th>
              <th className="px-3 py-3 font-semibold">Source</th>
              <th className="px-3 py-3 font-semibold">Stage</th>
              <th className="px-3 py-3 font-semibold">Tags</th>
              <th className="px-3 py-3 text-right font-semibold">Value</th>
              <th className="px-5 py-3 text-right font-semibold">Last</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {CONTACTS.map((c) => (
              <tr key={c.email} className="group transition-colors hover:bg-surface-2">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={c.name} size={34} />
                    <div>
                      <div className="font-semibold text-ink">{c.name}</div>
                      <div className="text-[12px] text-faint">{c.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-3 text-muted">{c.source}</td>
                <td className="px-3 py-3"><Badge tone={stageTone[c.stage]}>{c.stage}</Badge></td>
                <td className="px-3 py-3">
                  <div className="flex flex-wrap gap-1">
                    {c.tags.length ? c.tags.map((t) => <Badge key={t} tone="muted">{t}</Badge>) : <span className="text-faint">—</span>}
                  </div>
                </td>
                <td className="px-3 py-3 text-right font-mono font-medium text-ink tnum">{c.val}</td>
                <td className="px-5 py-3 text-right font-mono text-xs text-faint tnum">{c.last}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}

const PIPELINE = [
  { stage: "New lead", tone: "border-t-faint", cards: [
    { n: "Sam Whitfield", v: "$3,000", src: "Reactivation" },
    { n: "Marcus Webb", v: "$2,200", src: "Funnel" },
    { n: "Tina Brooks", v: "$1,500", src: "Ads" },
  ]},
  { stage: "Contacted", tone: "border-t-info", cards: [
    { n: "David Lin", v: "$2,800", src: "Funnel" },
    { n: "Priya Nair", v: "$1,900", src: "SMS AI" },
  ]},
  { stage: "Quoted", tone: "border-t-accent-deep", cards: [
    { n: "Maria Gomez", v: "$4,200", src: "Receptionist" },
    { n: "Robert Hayes", v: "$6,500", src: "Ads" },
  ]},
  { stage: "Won", tone: "border-t-positive", cards: [
    { n: "Jenny Carter", v: "$3,100", src: "Referral" },
  ]},
];

function Pipelines() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Residential roofing · default"
        title="Pipelines"
        description="Drag jobs through stages from first contact to completion."
        actions={<><Button variant="outline" icon={Filter}>Switch pipeline</Button><Button variant="ink" icon={Plus}>Add stage</Button></>}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {PIPELINE.map((col) => (
          <div key={col.stage} className="flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-ink">{col.stage}</span>
                <span className="font-mono text-xs text-faint tnum">{col.cards.length}</span>
              </div>
              <Plus className="size-4 text-faint" />
            </div>
            <div className="space-y-3">
              {col.cards.map((c) => (
                <Card key={c.n} className={cx("border-t-2 p-3.5 transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.06)]", col.tone)}>
                  <div className="flex items-center gap-2.5">
                    <Avatar name={c.n} size={28} />
                    <div className="font-semibold text-ink">{c.n}</div>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[12px] text-faint">{c.src}</span>
                    <span className="font-mono text-sm font-semibold text-ink tnum">{c.v}</span>
                  </div>
                </Card>
              ))}
              <button className="flex w-full items-center justify-center gap-1.5 rounded-[var(--radius)] border border-dashed border-border-strong py-2.5 text-[13px] font-medium text-faint hover:text-ink">
                <Plus className="size-3.5" /> Add card
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const THREADS = [
  { name: "Maria Gomez", ch: "sms", preview: "Perfect, Thursday at 2 works!", unread: true, when: "2m" },
  { name: "David Lin", ch: "sms", preview: "How much for a full replacement?", unread: true, when: "12m" },
  { name: "Robert Hayes", ch: "email", preview: "Re: Your roofing quote #4821", unread: false, when: "1h" },
  { name: "Jenny Carter", ch: "call", preview: "Missed call · 0:42 voicemail", unread: false, when: "3h" },
  { name: "Priya Nair", ch: "sms", preview: "Thanks for the reminder 🙏", unread: false, when: "1d" },
];
const chIcon = { sms: MessageSquareText, email: Mail, call: Phone } as const;

function Inbox() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Unified inbox" title="One thread per contact" description="SMS, email and calls collapse into a single conversation." />
      <Card className="grid grid-cols-1 overflow-hidden lg:grid-cols-[320px_1fr]">
        <div className="divide-y divide-border border-r border-border">
          {THREADS.map((t, i) => {
            const Icon = chIcon[t.ch as keyof typeof chIcon];
            return (
              <div key={t.name} className={cx("flex cursor-pointer items-center gap-3 px-4 py-3.5 transition-colors hover:bg-surface-2", i === 0 && "bg-surface-2")}>
                <Avatar name={t.name} size={38} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="truncate font-semibold text-ink">{t.name}</span>
                    <span className="font-mono text-[11px] text-faint tnum">{t.when}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[13px] text-muted">
                    <Icon className="size-3.5 shrink-0 text-faint" />
                    <span className="truncate">{t.preview}</span>
                  </div>
                </div>
                {t.unread && <span className="size-2 shrink-0 rounded-full bg-accent-deep" />}
              </div>
            );
          })}
        </div>
        <div className="flex flex-col bg-surface-2">
          <div className="flex items-center gap-3 border-b border-border bg-surface px-5 py-3.5">
            <Avatar name="Maria Gomez" size={36} />
            <div>
              <div className="font-semibold text-ink">Maria Gomez</div>
              <div className="text-[12px] text-faint">+1 (415) 555-0148 · maria.g@gmail.com</div>
            </div>
            <div className="ml-auto flex gap-2">
              <Button size="sm" variant="outline" icon={Phone}>Call</Button>
              <Button size="sm" variant="ink">Open record</Button>
            </div>
          </div>
          <div className="flex-1 space-y-3 p-5">
            <Bubble side="in">Hi! Saw your missed call — are you available this week for a roof inspection?</Bubble>
            <Bubble side="out" ai>Hi Maria! Yes 👋 I have Thursday 2:00pm or Friday 10:00am open. Which works?</Bubble>
            <Bubble side="in">Perfect, Thursday at 2 works!</Bubble>
            <Bubble side="out" ai>Booked you in for Thu 2:00pm ✅ You'll get a reminder the day before. Anything else?</Bubble>
          </div>
          <div className="flex items-center gap-2 border-t border-border bg-surface px-4 py-3">
            <div className="flex-1 rounded-full border border-border bg-surface-2 px-4 py-2 text-sm text-faint">Type a reply…</div>
            <Button icon={MessageSquareText}>Send</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Bubble({ side, ai, children }: { side: "in" | "out"; ai?: boolean; children: React.ReactNode }) {
  return (
    <div className={cx("flex", side === "out" ? "justify-end" : "justify-start")}>
      <div className="max-w-[78%]">
        {ai && <div className="mb-1 text-right text-[10px] font-semibold uppercase tracking-wider text-accent-deep">AI reply</div>}
        <div className={cx("rounded-2xl px-4 py-2.5 text-sm", side === "out" ? "bg-ink text-white" : "border border-border bg-surface text-ink")}>
          {children}
        </div>
      </div>
    </div>
  );
}

const SEGMENTS = [
  { name: "Hot leads", count: 84, tone: "danger" as const, rule: "stage is Quoted AND last activity < 48h" },
  { name: "No-shows", count: 23, tone: "info" as const, rule: "appointment status is No-show" },
  { name: "VIP customers", count: 41, tone: "iris" as const, rule: "lifetime value > $5,000" },
  { name: "Dormant", count: 612, tone: "muted" as const, rule: "no activity in 90 days" },
  { name: "Roofing", count: 318, tone: "muted" as const, rule: "service type is Roofing" },
];

function Tags() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Segmentation" title="Tags & Segments" description="Group and filter contacts by source, status or any custom field." actions={<Button variant="ink" icon={Plus}>New segment</Button>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {SEGMENTS.map((s) => (
          <Card key={s.name} className="p-5 transition-shadow hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="grid size-9 place-items-center rounded-lg bg-surface-2 text-ink"><TagsIcon className="size-4" /></div>
                <span className="font-semibold text-ink">{s.name}</span>
              </div>
              <Badge tone={s.tone}>{s.count}</Badge>
            </div>
            <p className="mt-4 rounded-lg bg-surface-2 px-3 py-2 font-mono text-[12px] text-muted">{s.rule}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
