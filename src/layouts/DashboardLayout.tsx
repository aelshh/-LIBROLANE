import { Outlet } from "react-router-dom";
import { SidebarProvider, useSidebar } from "@/context/SidebarContext";
import { SidebarShell } from "@/components/sidebar/SidebarShell";
import { Topbar } from "@/components/topbar/Topbar";
import { cn } from "@/lib/cn";

function LayoutContent() {
  const { sidebarWidth, isMobile } = useSidebar();

  return (
    <div className="min-h-screen bg-white">
      <SidebarShell />
      <div
        className={cn(
          "flex min-h-screen flex-col transition-[margin] duration-300 ease-in-out",
          !isMobile && "pl-4",
        )}
        style={{ marginLeft: isMobile ? 0 : sidebarWidth }}
      >
        <Topbar />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export function DashboardLayout() {
  return (
    <SidebarProvider>
      <LayoutContent />
    </SidebarProvider>
  );
}
