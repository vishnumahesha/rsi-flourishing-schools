import {
  LayoutDashboard,
  Sparkles,
  HeartPulse,
  Target,
  Lightbulb,
  LayoutPanelLeft,
  Upload,
  CalendarClock,
  Building2,
  Network,
  Activity,
  FileSignature,
  ScrollText,
  Library,
  BookOpen,
  Users,
  FileText,
  ClipboardList,
  NotebookPen,
  MessageSquare,
  KanbanSquare,
  CalendarDays,
  School,
  StickyNote,
  UserCircle,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface DashNavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  /** When present, this item renders as an expandable group of sub-links. */
  items?: DashNavItem[];
  /** Highlight only on an exact path match (not on nested sub-routes). */
  exact?: boolean;
}

export interface DashNavSection {
  heading: string;
  items: DashNavItem[];
}

const ACCOUNT_SECTION: DashNavSection = {
  heading: "Account",
  items: [
    { label: "Profile", href: "/dashboard/profile", icon: UserCircle },
    { label: "Settings", href: "/dashboard/settings", icon: Settings },
  ],
};

const NAV: Record<string, DashNavSection[]> = {
  applicant: [
    {
      heading: "Application",
      items: [
        { label: "Overview", href: "/dashboard/applicant", icon: LayoutDashboard },
      ],
    },
    ACCOUNT_SECTION,
  ],
  school_admin: [
    {
      heading: "School",
      items: [
        { label: "Overview", href: "/dashboard/admin", icon: LayoutDashboard, exact: true },
        {
          label: "School Workspace",
          href: "/dashboard/admin/workspace",
          icon: LayoutPanelLeft,
          items: [
            { label: "Overview", href: "/dashboard/admin/workspace", icon: LayoutPanelLeft },
            { label: "Upload results", href: "/dashboard/admin/workspace/upload", icon: Upload },
            { label: "Annual cycle", href: "/dashboard/admin/workspace/annual-cycle", icon: CalendarClock },
          ],
        },
        { label: "Student Wellbeing", href: "/dashboard/admin/wellbeing", icon: HeartPulse },
        { label: "Goals", href: "/dashboard/admin/goals", icon: Target },
        { label: "AI Analysis", href: "/dashboard/admin/analysis", icon: Sparkles },
        { label: "Growth Plan", href: "/dashboard/admin/plan", icon: ClipboardList },
      ],
    },
    {
      heading: "Resources & People",
      items: [
        { label: "Interventions", href: "/dashboard/admin/interventions", icon: Lightbulb },
        { label: "Resources", href: "/dashboard/admin/resources", icon: BookOpen },
        { label: "Team", href: "/dashboard/admin/team", icon: Users },
        { label: "Documents", href: "/dashboard/admin/documents", icon: FileText },
      ],
    },
    ACCOUNT_SECTION,
  ],
  teacher: [
    {
      heading: "Teaching",
      items: [
        { label: "Overview", href: "/dashboard/teacher", icon: LayoutDashboard },
        { label: "Resources", href: "/dashboard/teacher/resources", icon: BookOpen },
        { label: "Reflections", href: "/dashboard/teacher/reflections", icon: NotebookPen },
        { label: "AI Coach", href: "/dashboard/teacher/coach", icon: MessageSquare },
      ],
    },
    ACCOUNT_SECTION,
  ],
  school_team_member: [
    {
      heading: "Team",
      items: [
        { label: "Action Board", href: "/dashboard/team", icon: KanbanSquare },
        { label: "Discussion", href: "/dashboard/team/forum", icon: MessageSquare },
      ],
    },
    ACCOUNT_SECTION,
  ],
  rsi_facilitator: [
    {
      heading: "Facilitation",
      items: [
        { label: "Cohort", href: "/dashboard/facilitator", icon: LayoutDashboard },
        { label: "Schools", href: "/dashboard/facilitator/schools", icon: School },
        { label: "Sessions", href: "/dashboard/facilitator/sessions", icon: CalendarDays },
        { label: "Notes", href: "/dashboard/facilitator/notes", icon: StickyNote },
      ],
    },
    ACCOUNT_SECTION,
  ],
};
NAV.platform_admin = [
  {
    heading: "Platform",
    items: [
      { label: "Console home", href: "/dashboard/console", icon: LayoutDashboard, exact: true },
      { label: "Organizations", href: "/dashboard/console/organizations", icon: Building2 },
    ],
  },
  {
    heading: "Network",
    items: [
      { label: "Analytics", href: "/dashboard/console/network/analytics", icon: Network },
      { label: "Ingestion", href: "/dashboard/console/network/ingestion", icon: Activity },
    ],
  },
  {
    heading: "Operations",
    items: [
      { label: "Contracts", href: "/dashboard/console/contracts", icon: FileSignature },
      { label: "Audit log", href: "/dashboard/console/audit-log", icon: ScrollText },
      { label: "Knowledge base", href: "/dashboard/console/knowledge-base", icon: Library },
    ],
  },
  ACCOUNT_SECTION,
];

export function getDashboardNav(role?: string | null): DashNavSection[] {
  return NAV[role ?? ""] ?? NAV.school_admin;
}

/** Infer the role from a dashboard path (used for demo previews w/o auth). */
export function inferRoleFromPath(pathname: string): string | null {
  if (pathname.startsWith("/dashboard/console")) return "platform_admin";
  if (pathname.startsWith("/dashboard/applicant")) return "applicant";
  if (pathname.startsWith("/dashboard/admin")) return "school_admin";
  if (pathname.startsWith("/dashboard/teacher")) return "teacher";
  if (pathname.startsWith("/dashboard/team")) return "school_team_member";
  if (pathname.startsWith("/dashboard/facilitator")) return "rsi_facilitator";
  return null;
}
