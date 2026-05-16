import { Menu } from "lucide-react";
import { useLocation } from "react-router-dom";
import { findRouteMeta } from "@/lib/navigation";
import { useSidebar } from "@/context/SidebarContext";
import { Avatar } from "@/components/ui/Avatar";
import { DEFAULT_USER_AVATAR } from "@/lib/avatars";

export function Topbar() {
  const location = useLocation();
  const { isMobile, openDrawer } = useSidebar();
  const { title, subtitle } = findRouteMeta(location.pathname);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-border bg-white px-6">
      <div className="flex items-center gap-4">
        {isMobile && (
          <button
            type="button"
            onClick={openDrawer}
            className="rounded-lg p-2 text-charcoal hover:bg-hover"
            aria-label="Open menu"
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        )}
        <div>
          <h1 className="page-title">{title}</h1>
          {subtitle ? (
            <p className="text-xs font-medium text-muted">{subtitle}</p>
          ) : null}
        </div>
      </div>

      <div title="User profile">
        <Avatar src={DEFAULT_USER_AVATAR} alt="User profile" />
      </div>
    </header>
  );
}
