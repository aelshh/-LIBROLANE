import { NavLink } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import type { NavGroup } from "@/lib/navigation";
import { useSidebar } from "@/context/SidebarContext";
import { cn } from "@/lib/cn";

type SubSidebarProps = {
  module: NavGroup;
  showBack?: boolean;
};

export function SubSidebar({ module, showBack }: SubSidebarProps) {
  const { isMobile, setMobileShowSub, closeDrawer } = useSidebar();

  return (
    <div className="flex h-full w-[200px] shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="border-b border-border px-4 py-3">
        {showBack && isMobile && (
          <button
            type="button"
            onClick={() => setMobileShowSub(false)}
            className="mb-3 flex items-center gap-1 text-sm text-muted hover:text-charcoal"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
            Back
          </button>
        )}
        <h2 className="text-sm font-semibold text-charcoal">{module.label}</h2>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
        {module.children.map((child) => (
          <NavLink
            key={child.path}
            to={child.path}
            onClick={() => {
              if (isMobile) closeDrawer();
            }}
            className={({ isActive }) =>
              cn(
                "block rounded-lg px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-sidebar-active font-medium text-charcoal"
                  : "text-charcoal hover:bg-hover",
              )
            }
          >
            {child.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
