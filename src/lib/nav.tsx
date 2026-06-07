import {
  LayoutDashboard,
  Users,
  Bot,
  MessagesSquare,
  Blocks,
  Megaphone,
  PanelsTopLeft,
  Contact,
  GitBranch,
  Inbox,
  Tags,
  PhoneCall,
  Filter,
  RefreshCw,
  MessageSquareText,
  Send,
  Mail,
  CalendarClock,
  Star,
  Mic,
  LayoutTemplate,
  LayoutGrid,
  Workflow,
  Images,
  Sparkles,
  Palette,
  Building2,
  Gauge,
  BarChart3,
  type LucideIcon,
} from "lucide-react";

export type Section = {
  id: string;
  label: string;
  icon: LucideIcon;
  blurb: string;
};

export type ModuleDef = {
  id: string;
  label: string;
  short: string;
  icon: LucideIcon;
  tagline: string;
  sections: Section[];
};

export const MODULES: ModuleDef[] = [
  {
    id: "home",
    label: "Home",
    short: "Home",
    icon: LayoutDashboard,
    tagline: "Command center",
    sections: [
      { id: "overview", label: "Overview", icon: Gauge, blurb: "Everything happening across this account, right now." },
      { id: "activity", label: "Activity", icon: RefreshCw, blurb: "A live feed of every automated and human action." },
      { id: "tasks", label: "My Tasks", icon: LayoutDashboard, blurb: "What needs a human today." },
    ],
  },
  {
    id: "crm",
    label: "CRM",
    short: "CRM",
    icon: Users,
    tagline: "Contacts & pipelines",
    sections: [
      { id: "contacts", label: "Contacts", icon: Contact, blurb: "Central database with full interaction history." },
      { id: "pipelines", label: "Pipelines", icon: GitBranch, blurb: "Visual stages for leads and jobs through to completion." },
      { id: "inbox", label: "Unified Inbox", icon: Inbox, blurb: "SMS, email and calls in one conversation thread." },
      { id: "tags", label: "Tags & Segments", icon: Tags, blurb: "Group and filter contacts by source, status or field." },
    ],
  },
  {
    id: "ai",
    label: "AI",
    short: "AI",
    icon: Bot,
    tagline: "Autonomous agents",
    sections: [
      { id: "receptionist", label: "AI Receptionist", icon: PhoneCall, blurb: "Answers inbound calls and books appointments." },
      { id: "intake", label: "Intake & Qualify", icon: Filter, blurb: "Captures and qualifies new leads automatically." },
      { id: "reactivation", label: "Reactivation", icon: RefreshCw, blurb: "Re-engages dormant leads back into the pipeline." },
      { id: "sms-ai", label: "Two-Way SMS AI", icon: MessageSquareText, blurb: "Full text conversations that reply, book and update records." },
    ],
  },
  {
    id: "comms",
    label: "Comms",
    short: "Comms",
    icon: MessagesSquare,
    tagline: "Follow-up & booking",
    sections: [
      { id: "sms", label: "SMS Sequences", icon: Send, blurb: "Automated texts triggered by events, stop-on-reply." },
      { id: "email", label: "Email Follow-up", icon: Mail, blurb: "Templated email sequences alongside SMS." },
      { id: "appointments", label: "Appointments", icon: CalendarClock, blurb: "Self-scheduling calendars with automated reminders." },
      { id: "reputation", label: "Reputation", icon: Star, blurb: "Automated review requests after a job completes." },
      { id: "dictation", label: "Voice Dictation", icon: Mic, blurb: "Speak notes and replies, transcribed into any field." },
    ],
  },
  {
    id: "builders",
    label: "Builders",
    short: "Build",
    icon: Blocks,
    tagline: "Drag & drop",
    sections: [
      { id: "library", label: "Dashboard Library", icon: LayoutGrid, blurb: "Browse, upload and reuse dashboard templates." },
      { id: "dashboards", label: "Dashboard Builder", icon: LayoutTemplate, blurb: "Assemble client dashboards from a widget library." },
      { id: "funnels", label: "Funnel Builder", icon: Workflow, blurb: "Quiz funnels and mobile-native step funnels." },
    ],
  },
  {
    id: "ads",
    label: "Ads",
    short: "Ads",
    icon: Megaphone,
    tagline: "Campaigns & creative",
    sections: [
      { id: "manager", label: "Ads Manager", icon: BarChart3, blurb: "Live Meta campaign performance, made readable." },
      { id: "library", label: "Ad Library", icon: Images, blurb: "Pick a template to make a creative." },
      { id: "creatives", label: "My Creatives", icon: Sparkles, blurb: "Everything you have built and shipped." },
    ],
  },
  {
    id: "whitelabel",
    label: "White-Label",
    short: "Brand",
    icon: PanelsTopLeft,
    tagline: "Make it yours",
    sections: [
      { id: "branding", label: "Branding", icon: Palette, blurb: "Custom domain, logo, colours and login." },
      { id: "subaccounts", label: "Sub-Accounts", icon: Building2, blurb: "A separate workspace for each of your clients." },
      { id: "rebilling", label: "Usage & Rebilling", icon: Gauge, blurb: "Meter usage and rebill your clients automatically." },
    ],
  },
];

export const moduleById = (id: string) => MODULES.find((m) => m.id === id)!;
