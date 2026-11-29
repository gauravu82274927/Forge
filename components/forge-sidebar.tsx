"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type PointerEvent } from "react";
import { Home, Users, Zap, School, Plus, LayoutDashboard, MessageCircle, UserRound, LifeBuoy, LogIn, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { ForgeWordmark } from "@/components/forge-logo";

export const ribbonInteraction = {
  onPointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panel = event.currentTarget;
    const rect = panel.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    panel.style.setProperty("--ribbon-x", ((x / rect.width - .5) * 14) + "px");
    panel.style.setProperty("--ribbon-y", ((y / rect.height - .5) * 22) + "px");
    panel.style.setProperty("--glow-x", x + "px");
    panel.style.setProperty("--glow-y", y + "px");
  },
  onPointerLeave(event: PointerEvent<HTMLElement>) {
    for (const key of ["--ribbon-x", "--ribbon-y", "--glow-x", "--glow-y"]) {
      event.currentTarget.style.removeProperty(key);
    }
  },
};

const discover = [
  { href: "/", label: "Home", icon: Home },
  { href: "/teams", label: "Explore teams", icon: Users },
  { href: "/hackathons", label: "Hackathons", icon: Zap },
  { href: "/organizers", label: "For organizers", icon: School },
];
const workspace = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/messages", label: "Messages", icon: MessageCircle },
  { href: "/profile", label: "Your profile", icon: UserRound },
];

export function SidebarLinks({ compact = false, onNavigate }: { compact?: boolean; onNavigate?: () => void }) {
  const path = usePathname();
  const { user } = useAuth();
  const [hovered, setHovered] = useState<string | null>(null);
  const [focused, setFocused] = useState<string | null>(null);
  const post = { href: "/teams/new", label: "Post a project", icon: Plus };

  function item({ href, label, icon: Icon }: typeof post) {
    const active = path === href || (href === "/teams" && path.startsWith("/teams/") && path !== post.href);
    return <Link key={href} href={href} onClick={onNavigate} aria-label={label}
      onPointerEnter={event => { if (event.pointerType !== "touch") setHovered(href); }}
      onPointerLeave={() => setHovered(null)} onFocus={() => setFocused(href)} onBlur={() => setFocused(null)}
      title={compact ? label : undefined} aria-current={active ? "page" : undefined}
      className={'sidebar-link' + (href === post.href ? ' sidebar-post' : '')}>
      <Icon size={19} aria-hidden="true" />{!compact && <span>{label}</span>}
    </Link>;
  }
  return <nav aria-label="Site navigation" className="terminal-nav flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-3">
    {!compact && <div className="sidebar-prompt" aria-hidden="true">
      <span>~/forge</span><b>❯</b><code>{hovered ?? focused ?? path}</code><i />
    </div>}
    {item(post)}
    <div className="space-y-1">{discover.map(item)}</div>
    <div className="space-y-1 border-t pt-4">
      {!compact && user && <p className="forge-eyebrow px-3 pb-2">Workspace</p>}
      {user ? workspace.map(item) : item({ href: "/login", label: "Sign in", icon: LogIn })}
    </div>
    <div className="mt-auto border-t pt-3">{item({ href: "/contact", label: "Help & contact", icon: LifeBuoy })}</div>
  </nav>;
}

export function ForgeSidebar() {
  const [compact, setCompact] = useState(false);
  return <aside {...ribbonInteraction} className={'forge-sidebar terminal-surface' + (compact ? ' is-compact' : '')}>
    <div className="flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4">
      {!compact && <ForgeWordmark />}
      <button type="button" className="mx-auto rounded-md p-2 hover:bg-secondary last:mr-0" aria-expanded={!compact}
        aria-label={compact ? "Expand sidebar" : "Collapse sidebar"} onClick={() => setCompact(!compact)}>
        {compact ? <ChevronsRight size={18}/> : <ChevronsLeft size={18}/>}
      </button>
    </div>
    <SidebarLinks compact={compact} />
  </aside>;
}
