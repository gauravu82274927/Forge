"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { ForgeWordmark } from "@/components/forge-logo";
import { SidebarLinks, ribbonInteraction } from "@/components/forge-sidebar";
import { NavbarUser } from "@/components/navbar-user";
import { SearchDialog } from "@/components/search-dialog";
import { NotificationsBell } from "@/components/notifications-bell";
import { MessagesLink } from "@/components/messages-link";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
    <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1 px-2 sm:px-6">
      <div className="flex items-center gap-1 lg:hidden">
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button type="button" aria-label="Open navigation" className="rounded-md p-2 hover:bg-secondary"><Menu size={20}/></button>
          </SheetTrigger>
          <SheetContent {...ribbonInteraction} side="left" className="terminal-surface flex max-w-72 flex-col gap-0 p-0" aria-describedby={undefined}>
            <SheetTitle className="sr-only">Forge navigation</SheetTitle>
            <div className="border-b px-4 py-2" onClick={() => setOpen(false)}><ForgeWordmark /></div>
            <SidebarLinks onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
        <ForgeWordmark />
      </div>
      <SearchDialog />
      <div className="flex items-center gap-0 sm:gap-2">
        <MessagesLink variant="icon" />
        <NotificationsBell />
        <ThemeToggle />
        <NavbarUser />
      </div>
    </div>
  </header>;
}
