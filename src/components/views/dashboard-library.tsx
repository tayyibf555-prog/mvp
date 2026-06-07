import { useEffect, useRef, useState } from "react";
import {
  Plus,
  Upload,
  Search,
  X,
  Trash2,
  Eye,
  LayoutGrid,
  ImageIcon,
  Sparkles,
} from "lucide-react";
import { Card, SectionHeader, Badge, Button, cx } from "../ui";
import { on } from "@/lib/bus";

type Category = "Sales" | "Operations" | "Marketing" | "Client" | "Finance" | "Custom";

type Template = {
  id: string;
  name: string;
  category: Category;
  description: string;
  widgets: number;
  image?: string; // data URL for uploaded thumbnails
  custom?: boolean;
};

const CATEGORIES: Category[] = ["Sales", "Operations", "Marketing", "Client", "Finance", "Custom"];

const CAT_ACCENT: Record<Category, string> = {
  Sales: "#5b5bd6",
  Operations: "#2e7fd6",
  Marketing: "#c44bd0",
  Client: "#0f9d6b",
  Finance: "#e0972b",
  Custom: "#7c6cf0",
};

const SEED: Template[] = [
  { id: "seed-sales", name: "Sales Command", category: "Sales", description: "Pipeline value, win-rate and rep leaderboard.", widgets: 8 },
  { id: "seed-ops", name: "Ops Control Room", category: "Operations", description: "Jobs, SLAs and crew utilisation at a glance.", widgets: 6 },
  { id: "seed-mkt", name: "Lead Engine", category: "Marketing", description: "Source attribution, CPL and funnel conversion.", widgets: 7 },
  { id: "seed-client", name: "Client Snapshot", category: "Client", description: "The rebrandable view your clients log into.", widgets: 5 },
  { id: "seed-fin", name: "Revenue & Rebilling", category: "Finance", description: "MRR, usage margin and rebilled revenue.", widgets: 6 },
];

const STORAGE_KEY = "relay.dashboardTemplates";

export default function DashboardLibrary() {
  const [custom, setCustom] = useState<Template[]>([]);
  const [filter, setFilter] = useState<"All" | Category>("All");
  const [open, setOpen] = useState(false);

  // Load uploaded templates after mount (avoids hydration mismatch).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setCustom(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  // Let the Copilot open the upload modal for you.
  useEffect(() => on("dashboard:openUpload", () => setOpen(true)), []);

  function persist(next: Template[]) {
    setCustom(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage may be full (large images) — keep in memory */
    }
  }

  function addTemplate(t: Template) {
    persist([t, ...custom]);
  }

  function removeTemplate(id: string) {
    persist(custom.filter((t) => t.id !== id));
  }

  const all = [...custom, ...SEED];
  const shown = filter === "All" ? all : all.filter((t) => t.category === filter);

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Template gallery"
        title="Dashboard Library"
        description="Browse ready-made dashboard templates, or upload your own to reuse across clients."
        actions={
          <>
            <div className="flex h-9 items-center gap-2 rounded-full border border-border bg-surface px-3.5 text-sm text-faint">
              <Search className="size-4" /> <span>Search templates</span>
            </div>
            <Button variant="ink" icon={Upload} onClick={() => setOpen(true)}>Upload template</Button>
          </>
        }
      />

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        {(["All", ...CATEGORIES] as const).map((c) => (
          <button
            key={c}
            onClick={() => setFilter(c)}
            className={cx(
              "rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors",
              filter === c ? "border-ink bg-ink text-white" : "border-border bg-surface text-muted hover:text-ink"
            )}
          >
            {c}
          </button>
        ))}
        <span className="ml-auto font-mono text-[12px] text-faint tnum">{shown.length} templates</span>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {/* Upload tile */}
        <button
          onClick={() => setOpen(true)}
          className="group flex min-h-[232px] flex-col items-center justify-center gap-3 rounded-[var(--radius)] border-2 border-dashed border-border-strong bg-surface/40 p-6 text-center transition-colors hover:border-accent hover:bg-accent-soft/40"
        >
          <span className="grid size-12 place-items-center rounded-2xl border border-border bg-surface text-accent shadow-card transition-transform group-hover:-translate-y-0.5">
            <Plus className="size-6" strokeWidth={2} />
          </span>
          <span className="text-sm font-semibold text-ink">Upload a template</span>
          <span className="max-w-[200px] text-[13px] text-muted">Drop a screenshot or image and name it — it lands in your library instantly.</span>
        </button>

        {shown.map((t) => (
          <TemplateCard key={t.id} t={t} onRemove={t.custom ? () => removeTemplate(t.id) : undefined} />
        ))}
      </div>

      {open && (
        <UploadModal
          onClose={() => setOpen(false)}
          onSave={(t) => {
            addTemplate(t);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
}

/* ----------------------------------------------- Template card */
function TemplateCard({ t, onRemove }: { t: Template; onRemove?: () => void }) {
  const accent = CAT_ACCENT[t.category];
  return (
    <div className="group overflow-hidden rounded-[var(--radius)] border border-border bg-surface shadow-card transition-shadow hover:shadow-float">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        {t.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={t.image} alt={t.name} className="size-full object-cover" />
        ) : (
          <Thumb accent={accent} />
        )}
        {/* hover actions */}
        <div className="absolute inset-0 grid place-items-center gap-2 bg-ink/40 opacity-0 backdrop-blur-[1px] transition-opacity group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-[13px] font-semibold text-white">
            <Sparkles className="size-4" /> Use template
          </span>
          <button className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-[12px] font-semibold text-ink hover:bg-white">
            <Eye className="size-3.5" /> Preview
          </button>
        </div>
        {onRemove && (
          <button
            onClick={onRemove}
            title="Delete template"
            className="absolute right-2 top-2 grid size-7 place-items-center rounded-full bg-white/90 text-muted opacity-0 transition-all hover:text-danger group-hover:opacity-100"
          >
            <Trash2 className="size-3.5" />
          </button>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-semibold text-ink">{t.name}</span>
          {t.custom ? <Badge tone="iris">Custom</Badge> : <Badge tone="muted">{t.category}</Badge>}
        </div>
        <p className="mt-1 line-clamp-2 text-[13px] text-muted">{t.description || "No description."}</p>
        <div className="mt-3 flex items-center gap-2 text-[12px] text-faint">
          <LayoutGrid className="size-3.5" />
          <span className="font-mono tnum">{t.widgets}</span> widgets
          <span className="mx-1">·</span>
          <span>{t.category}</span>
        </div>
      </div>
    </div>
  );
}

/* Mini dashboard mockup for built-in / image-less templates */
function Thumb({ accent }: { accent: string }) {
  return (
    <div
      className="size-full p-3.5"
      style={{ background: `linear-gradient(135deg, ${accent}14, ${accent}05)` }}
    >
      <div className="flex h-full flex-col gap-2 rounded-lg border border-border bg-surface/80 p-2.5">
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex-1 rounded-md border border-border bg-surface p-1.5">
              <div className="h-1 w-6 rounded-full" style={{ background: `${accent}66` }} />
              <div className="mt-1 h-2 w-8 rounded-sm" style={{ background: accent }} />
            </div>
          ))}
        </div>
        <div className="flex flex-1 items-end gap-1 rounded-md border border-border bg-surface p-2">
          {[40, 65, 50, 80, 60, 90, 72].map((h, i) => (
            <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: `${accent}${i % 2 ? "99" : "cc"}` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ----------------------------------------------- Upload modal */
function UploadModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (t: Template) => void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("Custom");
  const [description, setDescription] = useState("");
  const [widgets, setWidgets] = useState(6);
  const [image, setImage] = useState<string | undefined>();
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setError("Please drop an image file (PNG, JPG, SVG).");
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      setError("Image is over 4MB — pick a smaller one.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  }

  function save() {
    if (!name.trim()) {
      setError("Give your template a name.");
      return;
    }
    onSave({
      id: `tpl-${Date.now()}`,
      name: name.trim(),
      category,
      description: description.trim(),
      widgets,
      image,
      custom: true,
    });
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm animate-in" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-surface shadow-float animate-in">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <div className="eyebrow mb-1">New template</div>
            <h3 className="font-display text-lg font-semibold tracking-display text-ink">Upload a dashboard template</h3>
          </div>
          <button onClick={onClose} className="grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink">
            <X className="size-4" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
          {/* Dropzone */}
          <div
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }}
            onClick={() => inputRef.current?.click()}
            className={cx(
              "relative grid cursor-pointer place-items-center overflow-hidden rounded-xl border-2 border-dashed p-6 text-center transition-colors",
              dragging ? "border-accent bg-accent-soft" : "border-border-strong bg-surface-2 hover:border-accent"
            )}
          >
            {image ? (
              <div className="w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={image} alt="preview" className="mx-auto max-h-40 rounded-lg border border-border object-contain" />
                <button
                  onClick={(e) => { e.stopPropagation(); setImage(undefined); }}
                  className="mt-3 text-[13px] font-semibold text-accent-deep hover:underline"
                >
                  Replace image
                </button>
              </div>
            ) : (
              <>
                <span className="grid size-11 place-items-center rounded-xl border border-border bg-surface text-accent shadow-card">
                  <ImageIcon className="size-5" />
                </span>
                <div className="mt-3 text-sm font-semibold text-ink">Drag &amp; drop a thumbnail</div>
                <div className="text-[13px] text-muted">or click to browse · PNG, JPG, SVG up to 4MB</div>
              </>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFile(e.target.files?.[0])}
            />
          </div>

          {/* Name */}
          <Field label="Template name">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Roofing Client Dashboard"
              className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
            />
          </Field>

          {/* Category + widgets */}
          <div className="grid grid-cols-2 gap-4">
            <Field label="Category">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as Category)}
                className="h-10 w-full rounded-lg border border-border bg-surface px-3 text-sm text-ink focus:border-accent focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Widgets">
              <input
                type="number"
                min={1}
                max={40}
                value={widgets}
                onChange={(e) => setWidgets(Math.max(1, Math.min(40, Number(e.target.value) || 1)))}
                className="h-10 w-full rounded-lg border border-border bg-surface px-3 font-mono text-sm text-ink tnum focus:border-accent focus:outline-none"
              />
            </Field>
          </div>

          {/* Description */}
          <Field label="Description">
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              placeholder="What does this dashboard show?"
              className="w-full resize-none rounded-lg border border-border bg-surface px-3 py-2 text-sm text-ink placeholder:text-faint focus:border-accent focus:outline-none"
            />
          </Field>

          {error && <div className="rounded-lg bg-danger/10 px-3 py-2 text-[13px] font-medium text-danger">{error}</div>}
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-border bg-surface-2 px-5 py-4">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="accent" icon={Upload} onClick={save}>Add to library</Button>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}
