import { cn } from "@/lib/cn";

type SidebarBrandProps = {
  collapsed?: boolean;
};

export function SidebarBrand({ collapsed }: SidebarBrandProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center",
        collapsed ? "gap-0" : "gap-3",
      )}
    >
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-charcoal text-sm font-semibold text-white">
        L
      </div>
      {!collapsed && (
        <span className="text-sm font-semibold tracking-wide text-charcoal">
          LIBROLANE
        </span>
      )}
    </div>
  );
}
