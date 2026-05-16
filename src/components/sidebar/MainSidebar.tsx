import { useLocation } from "react-router-dom";
import { PanelLeftClose, Search } from "lucide-react";
import { navigation, isNavGroup } from "@/lib/navigation";
import { useSidebar } from "@/context/SidebarContext";
import { cn } from "@/lib/cn";
import { SidebarBrand } from "./SidebarBrand";
import { NavItem } from "./NavItem";

export function MainSidebar() {
  const location = useLocation();
  const {
    isMobile,
    isMainShrunk,
    isSubSidebarOpen,
    expandedModuleLabel,
    openModuleSub,
    closeDrawer,
    setMobileShowSub,
    closeSubSidebar,
  } = useSidebar();

  const collapsed = isMainShrunk;

  const handleGroupClick = (moduleLabel: string) => {
    const isOpen = expandedModuleLabel === moduleLabel && isSubSidebarOpen;

    if (isOpen) {
      closeSubSidebar();
      if (isMobile) setMobileShowSub(false);
      return;
    }

    openModuleSub(moduleLabel);
    if (isMobile) setMobileShowSub(true);
  };

  const isGroupActive = (children: { path: string }[]) =>
    children.some((c) => location.pathname === c.path);

  return (
    <div
      className={cn(
        "relative flex h-full shrink-0 flex-col overflow-visible border-r border-border bg-sidebar transition-[width] duration-300 ease-in-out",
        collapsed ? "w-16" : "w-60",
      )}
    >
      <div
        className={cn(
          "relative flex w-full shrink-0 items-center overflow-visible border-b border-border",
          collapsed
            ? "mb-2 min-h-[52px] justify-center px-1.5 py-3"
            : "px-3 py-3",
        )}
      >
        <SidebarBrand collapsed={collapsed} />
        {isMobile && (
          <button
            type="button"
            onClick={closeDrawer}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-muted hover:bg-hover"
            aria-label="Close menu"
          >
            <PanelLeftClose size={18} strokeWidth={1.5} />
          </button>
        )}
      </div>

      {!collapsed && (
        <div className="shrink-0 px-3 py-2">
          <div className="flex items-center gap-2 rounded-lg bg-input-bg px-3 py-2">
            <Search
              size={16}
              strokeWidth={1.5}
              className="shrink-0 text-muted"
            />
            <span className="text-sm text-muted">Search</span>
          </div>
        </div>
      )}

      <nav
        className={cn(
          "flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden px-2 py-2",
          collapsed && "px-1.5 pt-3",
        )}
      >
        {navigation.map((item) => {
          if (isNavGroup(item)) {
            const active = isGroupActive(item.children);
            const isExpanded =
              expandedModuleLabel === item.label && isSubSidebarOpen;
            return (
              <button
                key={item.label}
                type="button"
                title={collapsed ? item.label : undefined}
                onClick={() => handleGroupClick(item.label)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-charcoal transition-colors",
                  collapsed && "justify-center px-0",
                  active || isExpanded
                    ? "bg-sidebar-active font-medium"
                    : "hover:bg-hover",
                )}
              >
                <item.icon size={18} strokeWidth={1.5} className="shrink-0" />
                {!collapsed && (
                  <span className="truncate text-left">{item.label}</span>
                )}
              </button>
            );
          }

          return (
            <NavItem
              key={item.path}
              to={item.path}
              label={item.label}
              icon={item.icon}
              collapsed={collapsed}
              end
              onClick={() => {
                closeSubSidebar();
                if (isMobile) closeDrawer();
              }}
            />
          );
        })}
      </nav>

    </div>
  );
}
