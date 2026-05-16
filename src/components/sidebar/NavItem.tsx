import { NavLink } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

type NavItemProps = {
  to: string;
  label: string;
  icon?: LucideIcon;
  collapsed?: boolean;
  end?: boolean;
  onClick?: () => void;
};

export function NavItem({
  to,
  label,
  icon: Icon,
  collapsed,
  end,
  onClick,
}: NavItemProps) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-charcoal transition-colors",
          collapsed && "justify-center px-0",
          isActive ? "bg-sidebar-active font-medium" : "hover:bg-hover",
        )
      }
    >
      {Icon && (
        <Icon size={18} strokeWidth={1.5} className="shrink-0 text-charcoal" />
      )}
      {!collapsed && <span className="truncate">{label}</span>}
    </NavLink>
  );
}
