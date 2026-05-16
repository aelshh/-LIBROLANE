import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";

const TOGGLE_GAP = 12;

type SidebarCollapseToggleProps = {
  mainWidth: number;
  subWidth: number;
};

export function SidebarCollapseToggle({
  mainWidth,
  subWidth,
}: SidebarCollapseToggleProps) {
  const { isMainCollapsed, toggleMainCollapsed } = useSidebar();
  const collapsed = isMainCollapsed;

  return (
    <button
      type="button"
      onClick={toggleMainCollapsed}
      className="absolute top-7 z-20 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg border border-border bg-white text-muted transition-[left] duration-300 ease-in-out hover:bg-hover"
      style={{ left: mainWidth + subWidth + TOGGLE_GAP }}
      aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
    >
      {collapsed ? (
        <PanelLeftOpen size={16} strokeWidth={1.5} />
      ) : (
        <PanelLeftClose size={16} strokeWidth={1.5} />
      )}
    </button>
  );
}
