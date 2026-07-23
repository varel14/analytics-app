"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
import {
  Sidebar,
  SidebarProvider,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
} from "@/components/ui/sidebar"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"
import { HugeiconsIcon } from "@hugeicons/react"
import { UserIcon, SettingsIcon, FolderIcon, FileIcon } from "@hugeicons/core-free-icons"
import { cn } from "@/lib/utils"

export default function UITestPage() {
  return (
    <div className="flex flex-col gap-8 p-6">
      <h1 className="text-2xl font-bold">UI Principles Comparison</h1>

      {/* Principle 1: Concentric Border Radius */}
      <section>
        <h2 className="text-xl font-semibold mb-4">1. Concentric Border Radius</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Card - Current (rounded-lg)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg bg-muted p-4">
                Inner content with same radius (8px)
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Card - Proposed (rounded-xl + rounded-xl inner)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-muted p-4">
                Inner content with concentric radius (12px)
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>DropdownMenu - Current (rounded-lg)</CardTitle>
            </CardHeader>
            <CardContent>
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>Item 1</DropdownMenuItem>
                  <DropdownMenuItem>Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>DropdownMenu - Proposed (rounded-xl)</CardTitle>
            </CardHeader>
            <CardContent>
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 rounded-xl">
                  <DropdownMenuItem className="rounded">Item 1</DropdownMenuItem>
                  <DropdownMenuItem className="rounded">Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Sheet - Current (borders)</CardTitle>
            </CardHeader>
            <CardContent>
<Sheet>
  <SheetTrigger>
    <Button variant="outline">Open Sheet</Button>
  </SheetTrigger>
                <SheetContent side="right" className="w-64">
                  Sheet with border-t/border-r
                </SheetContent>
              </Sheet>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Sheet - Proposed (rounded corners)</CardTitle>
            </CardHeader>
            <CardContent>
<Sheet>
  <SheetTrigger>
    <Button variant="outline">Open Sheet</Button>
  </SheetTrigger>
                <SheetContent side="right" className="w-64 rounded-xl">
                  Sheet with rounded-xl
                </SheetContent>
              </Sheet>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Principle 3: Shadows Over Borders */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">3. Shadows Over Borders</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Card - Current (ring-1)</CardTitle>
            </CardHeader>
            <CardContent className="h-32">
              Card with ring border
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Card - Proposed (layered shadows)</CardTitle>
            </CardHeader>
            <CardContent className="h-32 shadow-[0_1px_2px_rgb(0,0,0,0.05),0_2px_4px_rgb(0,0,0,0.03)]">
              Card with layered shadows
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>DropdownMenu - Current (ring-1 + shadow-md)</CardTitle>
            </CardHeader>
            <CardContent>
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>Item 1</DropdownMenuItem>
                  <DropdownMenuItem>Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>DropdownMenu - Proposed (layered shadows)</CardTitle>
            </CardHeader>
            <CardContent>
<DropdownMenu>
  <DropdownMenuTrigger>
    <Button variant="outline">Open Menu</Button>
  </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 shadow-[0_2px_8px_rgb(0,0,0,0.08),0_8px_24px_rgb(0,0,0,0.05)]">
                  <DropdownMenuItem>Item 1</DropdownMenuItem>
                  <DropdownMenuItem>Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Sidebar Floating - Current (ring-1 + shadow-sm)</CardTitle>
            </CardHeader>
            <CardContent>
              <SidebarProvider>
                <Sidebar variant="floating" collapsible="icon">
                  <SidebarContent>
                    <div className="p-4 h-32 bg-sidebar">Sidebar content</div>
                  </SidebarContent>
                </Sidebar>
              </SidebarProvider>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Sidebar Floating - Proposed (shadow only)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-xl bg-sidebar shadow-[0_2px_8px_rgb(0,0,0,0.06),0_8px_24px_rgb(0,0,0,0.04)] p-4 h-32">
                Sidebar with shadow only
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Principle 16: Minimum Hit Areas */}
      <section className="mt-12">
        <h2 className="text-xl font-semibold mb-4">16. Minimum Hit Areas (40×40px desktop / 44×44px touch)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Button - Current (28px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Button>Default</Button>
              <Button size="sm">Small</Button>
              <Button size="xs">XS</Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500">
            <CardHeader>
              <CardTitle>Button - With pseudo-element (40px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Button className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md">Default</Button>
              <Button size="sm" className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md">Small</Button>
              <Button size="xs" className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md">XS</Button>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Touch target (44px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Button className="relative before:absolute before:inset-0 before:-m-4 before:rounded-md min-h-[44px]">Default</Button>
              <Button size="sm" className="relative before:absolute before:inset-0 before:-m-4 before:rounded-md min-h-[44px]">Small</Button>
              <Button size="xs" className="relative before:absolute before:inset-0 before:-m-4 before:rounded-md min-h-[44px]">XS</Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Input - Current (28px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Input placeholder="Default input" className="w-48" />
              <Input placeholder="Small" className="w-48 h-6" />
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500">
            <CardHeader>
              <CardTitle>Input - With pseudo-element</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Input placeholder="Default input" className="w-48 relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md" />
              <Input placeholder="Small" className="w-48 h-6 relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md" />
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Touch target (44px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Input placeholder="Default input" className="w-48 relative before:absolute before:inset-0 before:-m-4 before:rounded-md min-h-[44px]" />
              <Input placeholder="Small" className="w-48 h-6 relative before:absolute before:inset-0 before:-m-4 before:rounded-md min-h-[44px]" />
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>Avatar - Current (24/32/40px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar size="sm">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar size="lg">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>

          <Card className="border-2 border-yellow-500">
            <CardHeader>
              <CardTitle>Avatar - With pseudo-element</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar size="sm" className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-full">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-full">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar size="lg" className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-full">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>Touch target (44px)</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <Avatar size="sm" className="relative before:absolute before:inset-0 before:-m-4 before:rounded-full min-h-[44px] min-w-[44px]">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar className="relative before:absolute before:inset-0 before:-m-4 before:rounded-full min-h-[44px] min-w-[44px]">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
              <Avatar size="lg" className="relative before:absolute before:inset-0 before:-m-4 before:rounded-full min-h-[44px] min-w-[44px]">
                <AvatarFallback>AB</AvatarFallback>
              </Avatar>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <Card className="border-2 border-red-500">
            <CardHeader>
              <CardTitle>DropdownMenuItem - Current (28px)</CardTitle>
            </CardHeader>
            <CardContent>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="outline">Open</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem>Item 1</DropdownMenuItem>
                  <DropdownMenuItem>Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>

          <Card className="border-2 border-green-500">
            <CardHeader>
              <CardTitle>DropdownMenuItem - With pseudo-element</CardTitle>
            </CardHeader>
            <CardContent>
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <Button variant="outline">Open</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48">
                  <DropdownMenuItem className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md min-h-[40px]">Item 1</DropdownMenuItem>
                  <DropdownMenuItem className="relative before:absolute before:inset-0 before:-m-2.5 before:rounded-md min-h-[40px]">Item 2</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}