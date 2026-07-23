import Sidebar from "@/components/Sidebar";
import TopBar from "@/components/TopBar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider style={{
      "--sidebar-width": "14rem",
    } as React.CSSProperties}>
      <Sidebar />
      <SidebarInset>
        <TopBar />
        <div className="mx-auto bg-[#eef3f9] flex w-full max-w-[1400px] flex-1 flex-col gap-4 p-4 pt-0">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
