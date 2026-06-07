import { Plus, Sparkles, Search, Wand2 } from "lucide-react";
import { Card, SectionHeader, Badge, Button, cx } from "../ui";
import AdsManager from "./ads-manager";

export default function AdsView({ sectionId }: { sectionId: string }) {
  if (sectionId === "manager") return <AdsManager />;
  if (sectionId === "creatives") return <Creatives />;
  return <Library />;
}

type Tmpl = { title: string; cat: string; ratio: string; grad: string; accent: string };
const TEMPLATES: Tmpl[] = [
  { title: "Bold Offer", cat: "Lead gen", ratio: "1:1", grad: "from-[#1e1c2e] to-[#13121b]", accent: "#7c6cf0" },
  { title: "Before / After", cat: "Home services", ratio: "4:5", grad: "from-[#0b2d3a] to-[#0e4f5e]", accent: "#5ad1e6" },
  { title: "Testimonial", cat: "Trust", ratio: "1:1", grad: "from-[#3a1f0b] to-[#5e3a0e]", accent: "#ffb35a" },
  { title: "Limited Slots", cat: "Urgency", ratio: "9:16", grad: "from-[#2d0b1f] to-[#5e0e3a]", accent: "#ff5a9d" },
  { title: "Quiz Funnel", cat: "Interactive", ratio: "4:5", grad: "from-[#1a0b3a] to-[#3a0e5e]", accent: "#a78bfa" },
  { title: "Seasonal Promo", cat: "Promo", ratio: "1:1", grad: "from-[#0b3a1f] to-[#0e5e35]", accent: "#5ae69d" },
  { title: "Free Estimate", cat: "Lead gen", ratio: "9:16", grad: "from-[#211f33] to-[#14131c]", accent: "#7c6cf0" },
  { title: "5-Star Proof", cat: "Trust", ratio: "1:1", grad: "from-[#3a2d0b] to-[#5e4f0e]", accent: "#ffd95a" },
];

function Library() {
  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Creative templates"
        title="Ad Library"
        description="Pick a template, drop in the offer, and ship a creative in minutes."
        actions={
          <>
            <div className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm text-faint">
              <Search className="size-4" /> <span>Search templates</span>
            </div>
            <Button variant="ink" icon={Wand2}>Generate with AI</Button>
          </>
        }
      />
      <div className="flex flex-wrap gap-2">
        {["All", "Lead gen", "Home services", "Trust", "Urgency", "Promo", "Interactive"].map((c, i) => (
          <button key={c} className={cx("rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors", i === 0 ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:text-ink")}>{c}</button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {TEMPLATES.map((t) => (
          <div key={t.title} className="group cursor-pointer">
            <div className={cx("relative aspect-square overflow-hidden rounded-[var(--radius)] bg-gradient-to-br p-5 ring-1 ring-black/5 transition-transform group-hover:-translate-y-1", t.grad)}>
              <div className="absolute right-3 top-3"><span className="rounded-full bg-black/30 px-2 py-0.5 font-mono text-[10px] text-white/80">{t.ratio}</span></div>
              <div className="flex h-full flex-col justify-between">
                <div className="size-7 rounded-lg" style={{ background: t.accent }} />
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-white/50">{t.cat}</div>
                  <div className="font-display text-lg font-bold leading-tight text-white">{t.title}</div>
                  <div className="mt-2 h-1.5 w-12 rounded-full" style={{ background: t.accent }} />
                </div>
              </div>
              <div className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 backdrop-blur-[1px] transition-opacity group-hover:opacity-100">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-bold text-accent-ink"><Sparkles className="size-4" /> Use template</span>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-0.5">
              <span className="text-sm font-semibold text-ink">{t.title}</span>
              <span className="text-[12px] text-faint">{t.cat}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Creatives() {
  const mine = [
    { title: "Spring Roof Special", status: "Published", clicks: "1,204", grad: "from-[#0b3a1f] to-[#0e5e35]", accent: "#5ae69d" },
    { title: "Free Estimate — 9:16", status: "Published", clicks: "842", grad: "from-[#211f33] to-[#14131c]", accent: "#7c6cf0" },
    { title: "Storm Damage Offer", status: "Draft", clicks: "—", grad: "from-[#2d0b1f] to-[#5e0e3a]", accent: "#ff5a9d" },
  ];
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Your creatives" title="My Creatives" description="Everything you've built — duplicate a winner or ship a new one." actions={<Button variant="ink" icon={Plus}>New creative</Button>} />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {mine.map((m) => (
          <div key={m.title} className="group cursor-pointer">
            <div className={cx("relative aspect-square overflow-hidden rounded-[var(--radius)] bg-gradient-to-br p-5 ring-1 ring-black/5", m.grad)}>
              <div className="flex h-full flex-col justify-end">
                <div className="size-7 rounded-lg" style={{ background: m.accent }} />
                <div className="mt-auto font-display text-lg font-bold leading-tight text-white">{m.title}</div>
              </div>
            </div>
            <div className="mt-2.5 flex items-center justify-between px-0.5">
              <Badge tone={m.status === "Published" ? "positive" : "muted"} dot>{m.status}</Badge>
              <span className="font-mono text-[12px] text-faint tnum">{m.clicks} clicks</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
