"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home, LayoutDashboard, Mail, UserRound } from "lucide-react";
import { useAuth } from "@/components/auth-provider";

const destinations = [
  { href: "/dashboard", title: "Workspace", icon: LayoutDashboard },
  { href: "/messages", title: "Inbox", icon: Mail },
  { href: "/profile", title: "Profile", icon: UserRound },
];
const sections: Record<string, string> = {
  teams: "Project teams", hackathons: "Hackathons", organizers: "Organizers", dashboard: "Workspace",
  messages: "Inbox", profile: "Profile", u: "Builder profile", login: "Sign in",
  signup: "Create account", "forgot-password": "Recover account", "reset-password": "Reset password",
  contact: "Contact", terms: "Terms", privacy: "Privacy", about: "About",
};
export function WorkspaceStrip() {
  const path = usePathname();
  const { user } = useAuth();
  if (path === "/") return null;
  const [, section, detail, action] = path.split("/");
  const label = sections[section] || section;
  return <div className="workspace-rail">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-muted-foreground">
        <Link href="/" aria-label="Forge home"><Home size={14}/></Link><ChevronRight size={12}/>
        {detail && section === "teams" ? <><Link href="/teams">{label}</Link><ChevronRight size={12}/><span>{action === "edit" ? "Edit project" : action === "applications" ? "Applications" : detail === "new" ? "Post a project" : "Project details"}</span></> : <span>{label}</span>}
      </nav>
      {user && <nav aria-label="Your workspace" className="flex gap-1">{destinations.map(({href,title,icon: Icon}) =>
        <Link key={href} href={href} aria-current={href === path ? "page" : undefined} className="forge-nav-link text-xs"><Icon size={14}/>{title}</Link>)}</nav>}
    </div>
  </div>;
}
