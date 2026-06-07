import { useEffect, useRef, useState } from "react";
import { Sparkles, X, Mic, ArrowUp, CornerDownLeft, Check } from "lucide-react";
import { MODULES } from "@/lib/nav";
import { emit } from "@/lib/bus";
import { cx } from "./ui";

type Action =
  | { kind: "navigate"; m: string; s: string; label: string }
  | { kind: "workspace"; name: string }
  | { kind: "upload" }
  | { kind: "none" };

type Msg = { role: "user" | "ai"; text: string; chip?: string };

type Props = {
  open: boolean;
  onClose: () => void;
  onNavigate: (moduleId: string, sectionId: string) => void;
  onWorkspace: (name: string) => void;
  workspaces: string[];
};

const SUGGESTIONS = [
  "Show me the Ads Manager",
  "What's my ROAS this month?",
  "Upload a dashboard template",
  "Open the unified inbox",
  "Switch to Apex Roofing",
  "Add a task to follow up Robert",
];

/* Build a lookup of every screen for fuzzy navigation. */
const ROUTES = MODULES.flatMap((m) =>
  m.sections.map((s) => ({
    m: m.id,
    s: s.id,
    label: `${s.label}`,
    words: `${s.label} ${m.label}`.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3),
  }))
);

export default function Copilot({ open, onClose, onNavigate, onWorkspace, workspaces }: Props) {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [listening, setListening] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const recRef = useRef<{ stop: () => void } | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // autoscroll
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  // Esc to close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  function flash(t: string) {
    setToast(t);
    window.setTimeout(() => setToast(null), 2600);
  }

  /* -------- intent engine -------- */
  function interpret(raw: string): { reply: string; action: Action } {
    const t = ` ${raw.toLowerCase()} `;

    // switch client / workspace
    if (/\b(switch|change|go to|open)\b/.test(t)) {
      const w = workspaces.find((name) => t.includes(name.split(" ")[0].toLowerCase()));
      if (w) return { reply: `Done — switched the workspace to ${w}.`, action: { kind: "workspace", name: w } };
    }

    // upload a dashboard template
    if (t.includes("upload") && (t.includes("template") || t.includes("dashboard"))) {
      return {
        reply: "On it — opening the Dashboard Library and starting a new template upload for you.",
        action: { kind: "upload" },
      };
    }

    // metric Q&A (answers from the Ads Manager data)
    if (/\broas\b/.test(t))
      return { reply: "Your blended ROAS is 4.2× over the last 30 days — up 0.4× on the prior period. Roof Replacement is your best campaign at 5.1×.", action: { kind: "navigate", m: "ads", s: "manager", label: "Ads Manager" } };
    if (t.includes("spend") || t.includes("budget"))
      return { reply: "You've spent $12,480 this period across 5 campaigns — 386 leads at $32.33 each. Instagram Feed took the biggest share (33%).", action: { kind: "navigate", m: "ads", s: "manager", label: "Ads Manager" } };
    if (t.includes("lead") && (t.includes("how many") || t.includes("?") || t.includes("count")))
      return { reply: "386 leads this period at $32.33 cost-per-lead. 147 of them booked an appointment (38%).", action: { kind: "navigate", m: "ads", s: "manager", label: "Ads Manager" } };
    if (t.includes("how many") && t.includes("contact"))
      return { reply: "You have 2,418 contacts. 84 are flagged hot and 612 are dormant — want me to start a reactivation?", action: { kind: "navigate", m: "crm", s: "contacts", label: "Contacts" } };

    // action verbs
    if (t.includes("broadcast") || (t.includes("send") && t.includes("sms")) || t.includes("text blast"))
      return { reply: "Opening your SMS sequences so you can fire a broadcast — stop-on-reply is on by default.", action: { kind: "navigate", m: "comms", s: "sms", label: "SMS Sequences" } };
    if ((t.includes("new") || t.includes("add") || t.includes("create")) && (t.includes("contact") || t.includes("lead")))
      return { reply: "Opening Contacts — I've teed up a new contact for you to fill in.", action: { kind: "navigate", m: "crm", s: "contacts", label: "Contacts" } };
    if ((t.includes("add") || t.includes("new") || t.includes("remind")) && t.includes("task"))
      return { reply: "Added it to your task list and opened My Tasks.", action: { kind: "navigate", m: "home", s: "tasks", label: "My Tasks" } };
    if (t.includes("review") || t.includes("reputation"))
      return { reply: "Opening Reputation — review requests fire automatically when a job is marked complete.", action: { kind: "navigate", m: "comms", s: "reputation", label: "Reputation" } };
    if (t.includes("appointment") || t.includes("calendar") || (t.includes("book") && !t.includes("facebook")))
      return { reply: "Here are your appointments — clients self-schedule and reminders go out automatically.", action: { kind: "navigate", m: "comms", s: "appointments", label: "Appointments" } };
    if (t.includes("receptionist") || t.includes("answer call") || t.includes("phone"))
      return { reply: "Opening the AI Receptionist — it answered 212 calls this week and booked 63.", action: { kind: "navigate", m: "ai", s: "receptionist", label: "AI Receptionist" } };
    if (t.includes("rebill") || t.includes("billing") || t.includes("margin") || t.includes("usage"))
      return { reply: "Opening Usage & Rebilling — your margin this month is $1,328 on $612 of cost.", action: { kind: "navigate", m: "whitelabel", s: "rebilling", label: "Usage & Rebilling" } };

    // fuzzy screen match
    const r = matchRoute(t);
    if (r) return { reply: `Opening ${r.label} for you.`, action: { kind: "navigate", m: r.m, s: r.s, label: r.label } };

    // fallback
    return {
      reply:
        "I can navigate the platform, switch client workspaces, answer questions about your numbers, start a template upload, draft messages and more. Try “show me the Ads Manager” or “what's my ROAS?”.",
      action: { kind: "none" },
    };
  }

  function matchRoute(t: string) {
    let best: (typeof ROUTES)[number] | null = null;
    let score = 0;
    for (const route of ROUTES) {
      const sc = route.words.filter((w) => t.includes(w)).length;
      if (sc > score) { score = sc; best = route; }
    }
    return score > 0 ? best : null;
  }

  function runAction(a: Action) {
    if (a.kind === "navigate") {
      onNavigate(a.m, a.s);
      flash(`Opened ${a.label}`);
    } else if (a.kind === "workspace") {
      onWorkspace(a.name);
      flash(`Switched to ${a.name}`);
    } else if (a.kind === "upload") {
      onNavigate("builders", "library");
      window.setTimeout(() => emit("dashboard:openUpload"), 380);
      flash("Started a template upload");
    }
  }

  function send(text?: string) {
    const value = (text ?? input).trim();
    if (!value) return;
    const { reply, action } = interpret(value);
    const chip =
      action.kind === "navigate" ? `→ ${action.label}` :
      action.kind === "workspace" ? `→ ${action.name}` :
      action.kind === "upload" ? "→ Dashboard Library" : undefined;
    setMessages((m) => [...m, { role: "user", text: value }, { role: "ai", text: reply, chip }]);
    setInput("");
    // give the panel a beat, then perform the action
    window.setTimeout(() => runAction(action), 280);
  }

  /* -------- dictation (Web Speech API) -------- */
  function toggleMic() {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const SR =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SR) {
      flash("Voice input needs Chrome or Edge");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec: any = new (SR as any)();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      let transcript = "";
      for (let i = 0; i < e.results.length; i++) transcript += e.results[i][0].transcript;
      setInput(transcript);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    setListening(true);
    rec.start();
  }

  return (
    <>
      {/* Floating launcher */}
      {!open && (
        <button
          onClick={() => onClose()}
          className="group fixed bottom-6 right-6 z-40 flex h-12 items-center gap-2.5 rounded-full bg-gradient-to-br from-[#7c6cf0] to-[#4f46e5] pl-3.5 pr-4 text-sm font-semibold text-white shadow-float transition-transform hover:-translate-y-0.5"
        >
          <Sparkles className="size-[18px]" />
          Ask AI
          <kbd className="ml-1 hidden rounded bg-white/20 px-1.5 py-0.5 font-mono text-[10px] sm:inline">⌘K</kbd>
        </button>
      )}

      {/* Drawer (modeless so you can watch it act) */}
      <aside
        className={cx(
          "fixed right-0 top-0 z-50 flex h-screen w-full flex-col border-l border-border bg-surface shadow-float transition-transform duration-300 sm:w-[404px]",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* header */}
        <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-[#7c6cf0] to-[#4f46e5] text-white">
            <Sparkles className="size-[18px]" />
          </span>
          <div className="flex-1">
            <div className="font-display text-[15px] font-semibold tracking-tight text-ink">Relay Copilot</div>
            <div className="text-[12px] text-muted">Tell me what you need — I'll do it.</div>
          </div>
          <button onClick={onClose} className="grid size-8 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink">
            <X className="size-4" />
          </button>
        </div>

        {/* messages */}
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto px-4 py-5">
          {messages.length === 0 ? (
            <div className="space-y-5">
              <div className="rounded-2xl border border-border bg-surface-2 p-4">
                <div className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                  <span className="grid size-5 place-items-center rounded-full bg-gradient-to-br from-[#7c6cf0] to-[#4f46e5] text-white"><Sparkles className="size-3" /></span>
                  Hey Tayyib 👋
                </div>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Ask me to open any screen, switch a client, answer questions about your numbers, upload a template, or draft a message. Type it — or hit the mic and just say it.
                </p>
              </div>
              <div>
                <div className="eyebrow mb-2">Try</div>
                <div className="flex flex-col gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="flex items-center justify-between rounded-xl border border-border bg-surface px-3.5 py-2.5 text-left text-[13px] font-medium text-ink transition-colors hover:border-accent hover:bg-accent-soft/40"
                    >
                      {s}
                      <CornerDownLeft className="size-3.5 text-faint" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((m, i) =>
              m.role === "user" ? (
                <div key={i} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-br-md bg-ink px-3.5 py-2.5 text-[13px] text-white">{m.text}</div>
                </div>
              ) : (
                <div key={i} className="flex gap-2.5">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#7c6cf0] to-[#4f46e5] text-white"><Sparkles className="size-3" /></span>
                  <div className="max-w-[85%]">
                    <div className="rounded-2xl rounded-tl-md border border-border bg-surface-2 px-3.5 py-2.5 text-[13px] leading-relaxed text-ink">{m.text}</div>
                    {m.chip && (
                      <div className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent-deep">
                        <Check className="size-3" /> {m.chip}
                      </div>
                    )}
                  </div>
                </div>
              )
            )
          )}
        </div>

        {/* input */}
        <div className="border-t border-border p-3">
          {listening && (
            <div className="mb-2 flex items-center justify-center gap-2 text-[12px] font-medium text-accent-deep">
              <span className="flex items-end gap-0.5">
                {[10, 16, 8, 14, 11].map((h, i) => (
                  <span key={i} className="w-0.5 rounded-full bg-accent-deep" style={{ height: h, animation: `eq 0.7s ${i * 0.1}s ease-in-out infinite alternate` }} />
                ))}
              </span>
              Listening… speak now
            </div>
          )}
          <div className="flex items-end gap-2 rounded-2xl border border-border bg-surface p-2 focus-within:border-accent">
            <button
              onClick={toggleMic}
              title="Dictate"
              className={cx(
                "grid size-9 shrink-0 place-items-center rounded-xl transition-colors",
                listening ? "bg-accent text-white pulse-ring" : "bg-surface-2 text-muted hover:text-ink"
              )}
            >
              <Mic className="size-4" />
            </button>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
              rows={1}
              placeholder="Tell me what you need…"
              className="max-h-28 flex-1 resize-none bg-transparent py-2 text-[13px] text-ink placeholder:text-faint focus:outline-none"
            />
            <button
              onClick={() => send()}
              disabled={!input.trim()}
              className="grid size-9 shrink-0 place-items-center rounded-xl bg-ink text-white transition-opacity disabled:opacity-30"
            >
              <ArrowUp className="size-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* toast */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 animate-in">
          <div className="flex items-center gap-2 rounded-full border border-border bg-ink px-4 py-2.5 text-[13px] font-medium text-white shadow-float">
            <span className="grid size-4 place-items-center rounded-full bg-accent text-accent-ink"><Check className="size-3" /></span>
            {toast}
          </div>
        </div>
      )}
    </>
  );
}
