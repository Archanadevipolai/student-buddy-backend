import {
  BarChart3,
  BrainCircuit,
  LayoutDashboard,
  ListChecks,
  RefreshCw,
  Settings,
  User,
} from "lucide-react";
import PATHS from "./paths";

/** Primary navigation shown in the sidebar (desktop) and drawer (mobile). */
export const primaryNav = [
  { label: "Dashboard", to: PATHS.dashboard, icon: LayoutDashboard },
  { label: "Problems", to: PATHS.problems, icon: ListChecks },
  { label: "Revision", to: PATHS.revision, icon: RefreshCw },
  { label: "AI Mentor", to: PATHS.aiMentor, icon: BrainCircuit },
  { label: "Analytics", to: PATHS.analytics, icon: BarChart3 },
];

export const secondaryNav = [
  { label: "Profile", to: PATHS.profile, icon: User },
  { label: "Settings", to: PATHS.settings, icon: Settings },
];

/** Condensed set for the mobile bottom bar. */
export const mobileNav = [
  primaryNav[0],
  primaryNav[1],
  primaryNav[2],
  primaryNav[3],
  secondaryNav[0],
];
