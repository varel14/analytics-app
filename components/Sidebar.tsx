"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Analytics01Icon,
  Search01Icon,
  File01Icon,
  UserGroupIcon,
  Settings01Icon,
  Logout01Icon,
  UserCircleIcon,
  DashboardSquare02Icon,
  PieChart02Icon,
  Notification01Icon,
} from "@hugeicons/core-free-icons";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const MENU_ITEMS = [
  { href: "/overview", label: "Tableau de bord", icon: DashboardSquare02Icon },
  { href: "/exploration", label: "Analyse", icon: PieChart02Icon },
  { href: "/reports", label: "Rapports", icon: File01Icon },
  { href: "/roles", label: "Utilisateurs", icon: UserGroupIcon },
  { href: "/settings", label: "Paramètres", icon: Settings01Icon },

];

// Fake data — swap for your session/user hook
const USER = {
  name: "Camille Dubois",
  email: "camille@learnlytics.io",
};

function isNavActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      <SidebarHeader className="border-none">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="default"
              render={<Link href="/overview" />}
              className="data-[slot=sidebar-menu-button]:hover:bg-transparent"
            >
              <img
                src="/repere-logo-icon.svg"
                alt="Learnlytics"
                className="size-6 shrink-0"
              />
              <div className="flex flex-col gap-0.5 leading-none">
                <span className="text-sm font-medium">Learnlytics</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent className="px-2 mt-4">
        <SidebarMenu>
          {MENU_ITEMS.map((item) => {
            const active = isNavActive(pathname, item.href);
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  render={<Link href={item.href}/>}
                  isActive={active}
                  tooltip={item.label}
                >
                  <HugeiconsIcon
                    size={24}
                    icon={item.icon}
                    strokeWidth={1.5}
                    className="shrink-0 size-5!"
                  />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <SidebarMenuButton size="lg">
                    <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sidebar-accent text-xs font-medium">
                      {USER.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="flex flex-col gap-0.5 leading-none overflow-hidden">
                      <span className="truncate font-medium">
                        {USER.name}
                      </span>
                      <span className="truncate text-xs text-muted-foreground">
                        {USER.email}
                      </span>
                    </div>
                  </SidebarMenuButton>
                }
              />
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-(--radix-dropdown-menu-trigger-width) min-w-56"
              >
                <DropdownMenuItem render={<Link href="/account" />}>
                  <HugeiconsIcon icon={UserCircleIcon} strokeWidth={2} />
                  Mon compte
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/settings" />}>
                  <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
                  Paramètres
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem variant="destructive">
                  <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
                  Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}