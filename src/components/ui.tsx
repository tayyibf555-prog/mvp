import type { LucideIcon } from "lucide-react";

export function cx(...parts: (string | false | null | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

/* -------------------------------------------------- Card */
export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cx(
        "rounded-[var(--radius)] border border-border bg-surface shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------- Badge */
type Tone = "muted" | "iris" | "positive" | "danger" | "info" | "ink";
const toneMap: Record<Tone, string> = {
  muted: "bg-surface-2 text-muted border-border-strong/60",
  iris: "bg-accent-soft text-accent-deep border-accent/30",
  positive: "bg-positive/10 text-positive border-positive/25",
  danger: "bg-danger/10 text-danger border-danger/25",
  info: "bg-info/10 text-info border-info/25",
  ink: "bg-ink text-white border-ink",
};

export function Badge({
  tone = "muted",
  children,
  className,
  dot,
}: {
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
  dot?: boolean;
}) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-tight",
        toneMap[tone],
        className
      )}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* -------------------------------------------------- Button */
export function Button({
  children,
  variant = "primary",
  size = "md",
  icon: Icon,
  className,
  type = "button",
  onClick,
}: {
  children?: React.ReactNode;
  variant?: "primary" | "ink" | "accent" | "outline" | "ghost";
  size?: "sm" | "md";
  icon?: LucideIcon;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const base =
    "ring-focus inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all active:scale-[0.98] whitespace-nowrap";
  const variants = {
    // near-black premium CTA — "black ink IS the conversion target" (Vercel)
    primary: "bg-ink text-white hover:bg-[#2a2a2a] shadow-card",
    ink: "bg-ink text-white hover:bg-[#2a2a2a] shadow-card",
    accent: "bg-accent text-white hover:bg-accent-deep shadow-card",
    outline: "border border-border-strong bg-surface text-ink hover:bg-surface-2",
    ghost: "text-muted hover:text-ink hover:bg-surface-3",
  };
  const sizes = {
    sm: "h-8 px-3.5 text-[13px]",
    md: "h-10 px-4 text-sm",
  };
  return (
    <button type={type} onClick={onClick} className={cx(base, variants[variant], sizes[size], className)}>
      {Icon && <Icon className={size === "sm" ? "size-3.5" : "size-4"} strokeWidth={2} />}
      {children}
    </button>
  );
}

/* -------------------------------------------------- Section header */
export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div className="max-w-2xl">
        {eyebrow && <div className="eyebrow mb-2.5">{eyebrow}</div>}
        <h1 className="font-display text-[28px] font-semibold leading-[1.1] tracking-display text-ink">
          {title}
        </h1>
        {description && <p className="mt-2 text-[15px] text-muted">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

/* -------------------------------------------------- Stat card */
export function StatCard({
  label,
  value,
  delta,
  positive = true,
  icon: Icon,
  spark,
}: {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  icon?: LucideIcon;
  spark?: number[];
}) {
  return (
    <Card className="relative overflow-hidden p-5">
      <div className="flex items-start justify-between">
        <div className="text-[13px] font-medium text-muted">{label}</div>
        {Icon && (
          <div className="grid size-8 place-items-center rounded-lg bg-surface-2 text-muted">
            <Icon className="size-4" strokeWidth={2} />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-end gap-2.5">
        <div className="font-mono text-[28px] font-semibold leading-none text-ink tnum">
          {value}
        </div>
        {delta && (
          <span
            className={cx(
              "mb-0.5 text-[13px] font-semibold",
              positive ? "text-positive" : "text-danger"
            )}
          >
            {positive ? "↑" : "↓"} {delta}
          </span>
        )}
      </div>
      {spark && <Sparkline data={spark} positive={positive} />}
    </Card>
  );
}

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const w = 120;
  const h = 30;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const pts = data
    .map((d, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - ((d - min) / range) * h;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 h-7 w-full" preserveAspectRatio="none">
      <polyline
        points={pts}
        fill="none"
        stroke={positive ? "var(--accent)" : "var(--danger)"}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* -------------------------------------------------- Avatar (iris family) */
const AV_COLORS = [
  "bg-[#e6e4fb] text-[#4a48bd]",
  "bg-[#dfe6ff] text-[#2e54c9]",
  "bg-[#ece1fb] text-[#7340c0]",
  "bg-[#e0ecfb] text-[#1f6fb0]",
  "bg-[#fbe1ef] text-[#b02468]",
  "bg-[#e3e8f5] text-[#43507a]",
];
export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const color = AV_COLORS[name.charCodeAt(0) % AV_COLORS.length];
  return (
    <div
      className={cx(
        "grid shrink-0 place-items-center rounded-full font-semibold tracking-tight",
        color
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </div>
  );
}

/* -------------------------------------------------- Empty state */
export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <Card className="dotgrid flex flex-col items-center justify-center px-8 py-16 text-center">
      <div className="grid size-14 place-items-center rounded-2xl border border-border bg-surface text-ink shadow-card">
        <Icon className="size-6" strokeWidth={1.8} />
      </div>
      <h3 className="mt-5 font-display text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm text-muted">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </Card>
  );
}

/* -------------------------------------------------- Toolbar bits */
export function SearchInput({ placeholder }: { placeholder: string }) {
  return (
    <div className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm text-muted">
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={2}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3-3" strokeLinecap="round" />
      </svg>
      <input
        placeholder={placeholder}
        className="w-44 bg-transparent text-ink placeholder:text-faint focus:outline-none"
      />
    </div>
  );
}

/* -------------------------------------------------- Toggle (visual) */
export function Toggle({ on = false }: { on?: boolean }) {
  return (
    <span
      className={cx(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors",
        on ? "bg-accent" : "bg-border-strong"
      )}
    >
      <span
        className={cx(
          "inline-block size-4 transform rounded-full bg-white shadow transition-transform",
          on ? "translate-x-6" : "translate-x-1"
        )}
      />
    </span>
  );
}
