"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  Logout01Icon,
  Notification01Icon,
  Settings01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { useUserStore } from "@/lib/userStore";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

const DEFAULT_AVATAR =
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80";

const getTitleForPath = (pathname: string) => {
  const titles: Record<string, string> = {
    "/overview": "Vue d'ensemble",
    "/exploration": "Exploration",
    "/action-plan": "Plan d'action",
  };
  return titles[pathname] || "Learnlytics";
};

export default function TopBar({ className }: { className?: string }) {
  const pathname = usePathname();
  const title = getTitleForPath(pathname);
  const { user, setUser } = useUserStore();
  const displayName = user?.name || "John Doe";
  const initials = displayName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header
      className={cn(
        "flex bg-white h-12 shrink-0 items-center gap-2 px-4",
        className
      )}
    >
      <h1 className="text-lg font-medium">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          aria-label="Notifications"
          className="relative"
        >
          <HugeiconsIcon className="size-4" icon={Notification01Icon} strokeWidth={2} />
          <Badge className="absolute -top-1 -right-1 size-4 justify-center rounded-full p-0 text-[10px]">
            3
          </Badge>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" className="gap-2 px-2 py-1">
                <Avatar className="size-7">
                  <AvatarImage
                    src={user?.avatar || DEFAULT_AVATAR}
                    alt={displayName}
                  />
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <span className="hidden text-sx font-medium md:inline">
                  {displayName}
                </span>
                <HugeiconsIcon icon={ArrowDown01Icon} strokeWidth={2} />
              </Button>
            }
          />
          <DropdownMenuContent align="end" className="min-w-56">
            <DropdownMenuGroup>
              <DropdownMenuItem render={<Link href="/profile" />}>
                <HugeiconsIcon icon={UserCircleIcon} strokeWidth={2} />
                Mon profil
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/settings" />}>
                <HugeiconsIcon icon={Settings01Icon} strokeWidth={2} />
                Paramètres
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                variant="destructive"
                onClick={() => setUser(null)}
              >
                <HugeiconsIcon icon={Logout01Icon} strokeWidth={2} />
                Se déconnecter
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
