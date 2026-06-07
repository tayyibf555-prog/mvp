import { useState } from "react";
import {
  Video,
  Globe,
  MessageCircle,
  ArrowUpRight,
  RefreshCw,
  Download,
  TrendingUp,
} from "lucide-react";
import { Card, SectionHeader, Badge, Button, Toggle, cx } from "../ui";

/* Brand glyphs (lucide dropped its brand icons) */
type IconProps = { className?: string };
function Facebook({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.78-1.63 1.57v1.89h2.78l-.44 2.9h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}
function Instagram({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

const RANGES = ["Today", "7 days", "30 days", "Custom"] as const;

export default function AdsManager() {
  const [range, setRange] = useState<(typeof RANGES)[number]>("30 days");

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Meta Ads · Northwind Plumbing"
        title="Ads Manager"
        description="Every campaign across Facebook & Instagram — without Meta's clutter."
        actions={
          <>
            <Button variant="outline" icon={Download}>Export</Button>
            <Button variant="ink" icon={RefreshCw}>Sync now</Button>
          </>
        }
      />

      {/* Connection + date range bar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2.5 rounded-full border border-border bg-surface px-3 py-1.5 shadow-card">
          <span className="grid size-6 place-items-center rounded-full bg-gradient-to-br from-[#0866ff] to-[#7c6cf0] text-white">
            <Facebook className="size-3.5" />
          </span>
          <span className="text-[13px] font-medium text-ink">act_4471092 · Connected</span>
          <Badge tone="positive" dot>Live</Badge>
        </div>
        <span className="text-[12px] text-faint">Synced 4 min ago</span>

        <div className="ml-auto flex items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-card">
          {RANGES.map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={cx(
                "rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors",
                range === r ? "bg-ink text-white" : "text-muted hover:text-ink"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        <Kpi label="Amount spent" value="$12,480" delta="8%" up={false} hint="vs prev period" />
        <Kpi label="ROAS" value="4.2×" delta="0.4×" up accent hint="return on ad spend" />
        <Kpi label="Leads" value="386" delta="14%" up hint="results" />
        <Kpi label="Cost / lead" value="$32.33" delta="6%" up={false} hint="lower is better" goodDown />
        <Kpi label="CTR" value="2.41%" delta="0.3%" up hint="link click-through" />
        <Kpi label="Reach" value="184.2k" delta="11%" up hint="unique people" />
      </div>

      {/* Chart + platform split */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="p-6 lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Spend &amp; results</h3>
              <p className="text-[13px] text-muted">Daily ad spend against leads generated · {range}</p>
            </div>
            <div className="flex items-center gap-4 text-[12px]">
              <Legend swatch="iris" label="Spend" />
              <Legend swatch="ink" label="Leads" />
            </div>
          </div>
          <SpendChart />
        </Card>

        <Card className="p-6">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">By placement</h3>
          <p className="text-[13px] text-muted">Where the budget went</p>
          <div className="mt-5 space-y-4">
            {PLACEMENTS.map((p) => (
              <div key={p.label}>
                <div className="mb-1.5 flex items-center gap-2 text-[13px]">
                  <p.icon className="size-3.5 text-muted" />
                  <span className="font-medium text-ink">{p.label}</span>
                  <span className="ml-auto font-mono text-muted tnum">{p.spend}</span>
                  <span className="w-9 text-right font-mono text-faint tnum">{p.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full rounded-full" style={{ width: `${p.pct}%`, background: p.color }} />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Funnel */}
      <Card className="p-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="size-4 text-accent-deep" />
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Conversion funnel</h3>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-5">
          {FUNNEL.map((f, i) => (
            <div key={f.label} className="relative">
              <div
                className="flex flex-col justify-between rounded-xl border border-border p-4"
                style={{ background: `linear-gradient(135deg, ${f.tint}, transparent)` }}
              >
                <div className="text-[12px] font-medium text-muted">{f.label}</div>
                <div className="mt-2 font-mono text-[22px] font-semibold text-ink tnum">{f.value}</div>
                {i > 0 && <div className="mt-1 text-[11px] font-medium text-accent-deep">{f.rate} →</div>}
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Campaign table */}
      <Card className="overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Campaigns</h3>
          <Badge tone="muted">{CAMPAIGNS.length} active</Badge>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-left text-sm">
            <thead>
              <tr className="border-y border-border bg-surface-2 text-[12px] uppercase tracking-wide text-faint">
                <th className="px-5 py-3 font-semibold">Campaign</th>
                <th className="px-3 py-3 font-semibold">Objective</th>
                <th className="px-3 py-3 font-semibold">Delivery</th>
                <th className="px-3 py-3 text-right font-semibold">Spend</th>
                <th className="px-3 py-3 text-right font-semibold">Results</th>
                <th className="px-3 py-3 text-right font-semibold">Cost / result</th>
                <th className="px-3 py-3 text-right font-semibold">ROAS</th>
                <th className="px-5 py-3 text-right font-semibold">On</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {CAMPAIGNS.map((c) => (
                <tr key={c.name} className="transition-colors hover:bg-surface-2">
                  <td className="px-5 py-3.5">
                    <div className="font-semibold text-ink">{c.name}</div>
                    <div className="text-[12px] text-faint">{c.platform}</div>
                  </td>
                  <td className="px-3 py-3.5"><Badge tone="info">{c.objective}</Badge></td>
                  <td className="px-3 py-3.5">
                    <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted">
                      <span className={cx("size-1.5 rounded-full", c.delivery === "Active" ? "bg-positive" : c.delivery === "Learning" ? "bg-info" : "bg-faint")} />
                      {c.delivery}
                    </span>
                  </td>
                  <td className="px-3 py-3.5 text-right font-mono text-ink tnum">{c.spend}</td>
                  <td className="px-3 py-3.5 text-right font-mono text-ink tnum">{c.results}</td>
                  <td className="px-3 py-3.5 text-right font-mono text-muted tnum">{c.cpr}</td>
                  <td className="px-3 py-3.5 text-right">
                    <span className={cx("font-mono font-semibold tnum", c.roasNum >= 3 ? "text-positive" : c.roasNum >= 1.5 ? "text-ink" : "text-danger")}>
                      {c.roas}
                    </span>
                  </td>
                  <td className="px-5 py-3.5"><div className="flex justify-end"><Toggle on={c.on} /></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Top creatives */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold tracking-tight text-ink">Top performing ads</h3>
          <button className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink hover:text-accent-deep">View all <ArrowUpRight className="size-3.5" /></button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {TOP_ADS.map((a) => (
            <Card key={a.title} className="flex gap-4 p-4">
              <div className={cx("grid size-16 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white", a.grad)}>
                <a.icon className="size-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-ink">{a.title}</div>
                <div className="text-[12px] text-faint">{a.platform}</div>
                <div className="mt-2 flex items-center gap-3 text-[12px]">
                  <span className="text-muted">ROAS <b className="font-mono text-positive tnum">{a.roas}</b></span>
                  <span className="text-muted">CTR <b className="font-mono text-ink tnum">{a.ctr}</b></span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------- KPI tile */
function Kpi({
  label, value, delta, up, accent, goodDown, hint,
}: {
  label: string; value: string; delta: string; up: boolean; accent?: boolean; goodDown?: boolean; hint: string;
}) {
  // good = green: increases are good unless goodDown (then decreases are good)
  const good = goodDown ? !up : up;
  return (
    <Card className={cx("p-4", accent && "border-accent/40 bg-accent-soft/50")}>
      <div className="text-[12px] font-medium text-muted">{label}</div>
      <div className="mt-1.5 font-mono text-[22px] font-semibold leading-none text-ink tnum">{value}</div>
      <div className="mt-2 flex items-center gap-1 text-[12px]">
        <span className={cx("font-semibold", good ? "text-positive" : "text-danger")}>{up ? "↑" : "↓"} {delta}</span>
        <span className="text-faint">{hint}</span>
      </div>
    </Card>
  );
}

function Legend({ swatch, label }: { swatch: "iris" | "ink"; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-muted">
      <span className={cx("h-2.5 w-2.5 rounded-sm", swatch === "iris" ? "bg-accent" : "bg-ink")} />
      {label}
    </span>
  );
}

/* ----------------------------------------------- Spend / results chart */
const SPEND = [320, 360, 300, 420, 390, 450, 480, 440, 520, 560, 500, 610, 580, 640];
const LEADS = [9, 11, 8, 13, 12, 15, 16, 14, 18, 19, 17, 22, 20, 24];

function SpendChart() {
  const W = 720;
  const H = 220;
  const pad = 8;
  const maxS = Math.max(...SPEND) * 1.1;
  const maxL = Math.max(...LEADS) * 1.2;
  const x = (i: number) => (i / (SPEND.length - 1)) * (W - pad * 2) + pad;
  const ys = (v: number) => H - (v / maxS) * (H - 30) - 10;
  const yl = (v: number) => H - (v / maxL) * (H - 30) - 10;

  const areaTop = SPEND.map((v, i) => `${x(i).toFixed(1)},${ys(v).toFixed(1)}`).join(" ");
  const areaPath = `M ${pad},${H - 10} L ${areaTop.split(" ").join(" L ")} L ${W - pad},${H - 10} Z`;
  const leadLine = LEADS.map((v, i) => `${x(i).toFixed(1)},${yl(v).toFixed(1)}`).join(" ");

  return (
    <div className="mt-5">
      <svg viewBox={`0 0 ${W} ${H}`} className="h-56 w-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="spendFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5b5bd6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5b5bd6" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        {/* gridlines */}
        {[0.25, 0.5, 0.75, 1].map((g) => (
          <line key={g} x1={pad} x2={W - pad} y1={H - 10 - g * (H - 30)} y2={H - 10 - g * (H - 30)} stroke="#e5dfd5" strokeWidth="1" />
        ))}
        {/* spend area */}
        <path d={areaPath} fill="url(#spendFill)" />
        <polyline points={areaTop} fill="none" stroke="#5b5bd6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* leads line */}
        <polyline points={leadLine} fill="none" stroke="#171717" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
        {LEADS.map((v, i) => (
          <circle key={i} cx={x(i)} cy={yl(v)} r="2.5" fill="#171717" />
        ))}
      </svg>
      <div className="mt-2 flex justify-between px-1 font-mono text-[11px] text-faint tnum">
        <span>14d ago</span><span>10d</span><span>6d</span><span>2d</span><span>Today</span>
      </div>
    </div>
  );
}

/* ----------------------------------------------- data */
const PLACEMENTS = [
  { label: "Instagram Feed", icon: Instagram, spend: "$4,120", pct: 33, color: "#c44bd0" },
  { label: "Facebook Feed", icon: Facebook, spend: "$3,560", pct: 29, color: "#0866ff" },
  { label: "Reels", icon: Video, spend: "$2,740", pct: 22, color: "#5b5bd6" },
  { label: "Messenger", icon: MessageCircle, spend: "$1,180", pct: 9, color: "#0f9d6b" },
  { label: "Audience Network", icon: Globe, spend: "$880", pct: 7, color: "#e0972b" },
];

const FUNNEL = [
  { label: "Impressions", value: "512.8k", rate: "", tint: "#5b5bd622" },
  { label: "Link clicks", value: "12,360", rate: "2.4% CTR", tint: "#5b5bd61f" },
  { label: "Landing views", value: "9,840", rate: "80%", tint: "#5b5bd618" },
  { label: "Leads", value: "386", rate: "3.9%", tint: "#5b5bd611" },
  { label: "Booked", value: "147", rate: "38%", tint: "#5b5bd60a" },
];

const CAMPAIGNS = [
  { name: "Roof Replacement — Leads", platform: "FB · IG · Advantage+", objective: "Leads", delivery: "Active", spend: "$4,210", results: "164", cpr: "$25.67", roas: "5.1×", roasNum: 5.1, on: true },
  { name: "Storm Damage Retargeting", platform: "FB · IG", objective: "Leads", delivery: "Active", spend: "$2,980", results: "112", cpr: "$26.61", roas: "4.4×", roasNum: 4.4, on: true },
  { name: "Free Inspection — Reels", platform: "Instagram Reels", objective: "Traffic", delivery: "Learning", spend: "$2,120", results: "58", cpr: "$36.55", roas: "3.2×", roasNum: 3.2, on: true },
  { name: "Lookalike Prospecting 1%", platform: "FB · IG", objective: "Leads", delivery: "Limited", spend: "$1,940", results: "39", cpr: "$49.74", roas: "1.9×", roasNum: 1.9, on: true },
  { name: "Brand Awareness", platform: "Facebook Feed", objective: "Awareness", delivery: "Active", spend: "$1,230", results: "13", cpr: "$94.61", roas: "0.8×", roasNum: 0.8, on: false },
];

const TOP_ADS = [
  { title: "Spring Roof Special", platform: "Instagram Feed", roas: "6.4×", ctr: "3.1%", icon: Instagram, grad: "from-[#c44bd0] to-[#7c6cf0]" },
  { title: "Storm Damage — UGC", platform: "Reels", roas: "5.8×", ctr: "2.9%", icon: Video, grad: "from-[#5b5bd6] to-[#4f46e5]" },
  { title: "Free Inspection Offer", platform: "Facebook Feed", roas: "4.9×", ctr: "2.2%", icon: Facebook, grad: "from-[#0866ff] to-[#5b5bd6]" },
];
