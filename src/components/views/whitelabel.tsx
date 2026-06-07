import { Plus, Globe, Upload, Building2, Check, ArrowUpRight } from "lucide-react";
import { Card, SectionHeader, Badge, Button, Avatar, Toggle, cx } from "../ui";

export default function WhitelabelView({ sectionId }: { sectionId: string }) {
  if (sectionId === "subaccounts") return <SubAccounts />;
  if (sectionId === "rebilling") return <Rebilling />;
  return <Branding />;
}

const SWATCHES = ["#5b5bd6", "#3a7bd5", "#e5533c", "#7c5cff", "#19a974", "#f59e0b"];

function Branding() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Make it yours" title="White-Label Branding" description="Custom domain, logo, colours and login so the platform looks like the agency's own software." actions={<Button variant="ink" icon={Check}>Save & deploy</Button>} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-ink">Identity</h3>
            <label className="text-[13px] font-medium text-muted">Platform name</label>
            <div className="mt-1.5 mb-4 flex h-11 items-center rounded-xl border border-border bg-surface-2 px-4 text-sm font-medium text-ink">Northwind Growth OS</div>
            <label className="text-[13px] font-medium text-muted">Logo</label>
            <div className="mt-1.5 flex items-center gap-4">
              <div className="grid size-16 place-items-center rounded-xl bg-ink"><div className="size-7 rounded-lg bg-accent" /></div>
              <button className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border-strong px-4 py-2.5 text-[13px] font-medium text-muted hover:text-ink"><Upload className="size-4" /> Upload SVG / PNG</button>
            </div>
          </Card>
          <Card className="p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-ink">Accent colour</h3>
            <div className="flex gap-3">
              {SWATCHES.map((c, i) => (
                <button key={c} className={cx("size-10 rounded-full ring-offset-2 transition-transform hover:scale-110", i === 0 && "ring-2 ring-ink ring-offset-surface")} style={{ background: c }} />
              ))}
            </div>
            <label className="mt-5 block text-[13px] font-medium text-muted">Custom domain</label>
            <div className="mt-1.5 flex h-11 items-center gap-2 rounded-xl border border-border bg-surface-2 px-4">
              <Globe className="size-4 text-faint" />
              <span className="text-sm font-medium text-ink">app.northwindgrowth.com</span>
              <Badge tone="positive" className="ml-auto" dot>DNS verified</Badge>
            </div>
          </Card>
        </div>

        {/* Login preview */}
        <Card className="overflow-hidden">
          <div className="border-b border-border bg-surface-2 px-5 py-3 text-[12px] font-semibold uppercase tracking-wider text-faint">Login preview</div>
          <div className="grid place-items-center bg-gradient-to-b from-[#1e1c2e] to-[#13121b] p-10">
            <div className="w-full max-w-[300px] rounded-2xl bg-surface p-7 shadow-2xl">
              <div className="mx-auto mb-5 grid size-12 place-items-center rounded-xl bg-ink"><div className="size-5 rounded-md bg-accent" /></div>
              <div className="text-center font-display text-lg font-bold text-ink">Northwind Growth OS</div>
              <div className="mt-1 text-center text-[12px] text-faint">Sign in to your workspace</div>
              <div className="mt-5 space-y-2.5">
                <div className="h-10 rounded-xl border border-border bg-surface-2" />
                <div className="h-10 rounded-xl border border-border bg-surface-2" />
                <div className="grid h-10 place-items-center rounded-xl bg-accent text-[13px] font-bold text-accent-ink">Sign in</div>
              </div>
              <div className="mt-4 text-center text-[10px] text-faint">Powered by Northwind — no third-party branding</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

const CLIENTS = [
  { name: "Northwind Plumbing", contacts: "2,418", usage: 72, plan: "Growth", status: "Active" },
  { name: "Apex Roofing", contacts: "1,902", usage: 54, plan: "Growth", status: "Active" },
  { name: "BrightSmile Dental", contacts: "884", usage: 38, plan: "Starter", status: "Active" },
  { name: "Westfield Cafe", contacts: "311", usage: 12, plan: "Starter", status: "Trial" },
  { name: "Summit HVAC", contacts: "1,140", usage: 0, plan: "—", status: "Setup" },
];

function SubAccounts() {
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="5 client workspaces" title="Sub-Accounts" description="A separate, isolated workspace for each of your clients — all under one platform." actions={<Button variant="ink" icon={Plus}>Add client</Button>} />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {CLIENTS.map((c) => (
          <Card key={c.name} className="p-5 transition-shadow hover:shadow-[0_6px_20px_rgba(0,0,0,0.07)]">
            <div className="flex items-center gap-3">
              <Avatar name={c.name} size={40} />
              <div className="min-w-0 flex-1">
                <div className="truncate font-semibold text-ink">{c.name}</div>
                <div className="text-[12px] text-faint">{c.contacts} contacts</div>
              </div>
              <Badge tone={c.status === "Active" ? "positive" : c.status === "Trial" ? "iris" : "muted"} dot>{c.status}</Badge>
            </div>
            <div className="mt-4">
              <div className="mb-1.5 flex items-center justify-between text-[12px]">
                <span className="text-muted">Usage this cycle</span>
                <span className="font-mono text-faint tnum">{c.usage}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                <div className={cx("h-full rounded-full", c.usage > 65 ? "bg-danger" : "bg-accent-deep")} style={{ width: `${c.usage}%` }} />
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Badge tone="muted">{c.plan}</Badge>
              <button className="inline-flex items-center gap-1 text-[13px] font-semibold text-ink hover:text-accent-deep">Open <ArrowUpRight className="size-3.5" /></button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

function Rebilling() {
  const meters = [
    { label: "AI voice minutes", used: "1,284", cost: "$0.08 / min", rebill: "$0.18 / min", margin: "+125%" },
    { label: "SMS segments", used: "21,400", cost: "$0.0075 / seg", rebill: "$0.02 / seg", margin: "+167%" },
    { label: "Email sends", used: "44,910", cost: "$0.0004 / email", rebill: "$0.001 / email", margin: "+150%" },
    { label: "Phone numbers", used: "12", cost: "$1.15 / mo", rebill: "$5.00 / mo", margin: "+335%" },
  ];
  return (
    <div className="space-y-6">
      <SectionHeader eyebrow="Usage-based rebilling" title="Meter once, rebill your way" description="We bill you at cost. You set the markup and rebill each client automatically." actions={<Button variant="ink" icon={Check}>Update pricing</Button>} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[{ l: "Billed to you (mo)", v: "$612" }, { l: "Rebilled to clients", v: "$1,940" }, { l: "Your margin", v: "$1,328", hot: true }].map((k) => (
          <Card key={k.l} className={cx("p-5", k.hot && "border-accent/40 bg-accent/10")}>
            <div className="text-[13px] font-medium text-muted">{k.l}</div>
            <div className="mt-2 font-mono text-[28px] font-semibold text-ink tnum">{k.v}</div>
          </Card>
        ))}
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-2 text-[12px] uppercase tracking-wide text-faint">
              <th className="px-5 py-3 font-semibold">Meter</th>
              <th className="px-3 py-3 text-right font-semibold">Used</th>
              <th className="px-3 py-3 text-right font-semibold">Your cost</th>
              <th className="px-3 py-3 text-right font-semibold">Rebill rate</th>
              <th className="px-5 py-3 text-right font-semibold">Margin</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {meters.map((m) => (
              <tr key={m.label} className="transition-colors hover:bg-surface-2">
                <td className="px-5 py-3.5 font-semibold text-ink">{m.label}</td>
                <td className="px-3 py-3.5 text-right font-mono text-ink tnum">{m.used}</td>
                <td className="px-3 py-3.5 text-right font-mono text-muted tnum">{m.cost}</td>
                <td className="px-3 py-3.5 text-right font-mono text-ink tnum">{m.rebill}</td>
                <td className="px-5 py-3.5 text-right"><Badge tone="positive">{m.margin}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
