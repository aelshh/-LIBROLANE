import { findModuleByLabel } from "@/lib/navigation";
import { useSidebar, SIDEBAR_DIMENSIONS } from "@/context/SidebarContext";
import { cn } from "@/lib/cn";
import { MainSidebar } from "./MainSidebar";
import { SubSidebar } from "./SubSidebar";
import { SidebarCollapseToggle } from "./SidebarCollapseToggle";

export function SidebarShell() {
  const {
    isMobile,
    isMainCollapsed,
    isDrawerOpen,
    isSubSidebarOpen,
    expandedModuleLabel,
    mobileShowSub,
    closeDrawer,
  } = useSidebar();

  const expandedModule = expandedModuleLabel
    ? findModuleByLabel(expandedModuleLabel)
    : null;

  const showSub = isSubSidebarOpen && expandedModule !== null;

  if (isMobile) {
    return (
      <>
        {isDrawerOpen && (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-charcoal/20 lg:hidden"
            onClick={closeDrawer}
            aria-label="Close menu backdrop"
          />
        )}
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex overflow-hidden bg-sidebar transition-transform duration-300 ease-in-out lg:hidden",
            isDrawerOpen ? "translate-x-0" : "-translate-x-full",
          )}
          style={{
            width:
              mobileShowSub && showSub
                ? SIDEBAR_DIMENSIONS.MAIN_WIDTH + SIDEBAR_DIMENSIONS.SUB_WIDTH
                : SIDEBAR_DIMENSIONS.MAIN_WIDTH,
          }}
        >
          <div
            className="flex h-full transition-transform duration-300 ease-in-out"
            style={{
              width:
                SIDEBAR_DIMENSIONS.MAIN_WIDTH + SIDEBAR_DIMENSIONS.SUB_WIDTH,
              transform:
                mobileShowSub && showSub
                  ? `translateX(-${SIDEBAR_DIMENSIONS.MAIN_WIDTH}px)`
                  : "translateX(0)",
            }}
          >
            <MainSidebar />
            {showSub && expandedModule && (
              <SubSidebar module={expandedModule} showBack />
            )}
          </div>
        </aside>
      </>
    );
  }

  const mainWidth = isMainCollapsed
    ? SIDEBAR_DIMENSIONS.MAIN_COLLAPSED_WIDTH
    : SIDEBAR_DIMENSIONS.MAIN_WIDTH;
  const subWidth = showSub ? SIDEBAR_DIMENSIONS.SUB_WIDTH : 0;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex overflow-visible">
      <MainSidebar />
      <div
        className={cn(
          "overflow-hidden transition-[width] duration-300 ease-in-out",
          showSub ? "w-[200px]" : "w-0",
        )}
      >
        {showSub && expandedModule && <SubSidebar module={expandedModule} />}
      </div>
      <SidebarCollapseToggle mainWidth={mainWidth} subWidth={subWidth} />
    </aside>
  );
}
