import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { findRouteMeta } from "@/lib/navigation";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { avatarForIndex } from "@/lib/avatars";

export function ModulePlaceholderPage() {
  const location = useLocation();
  const { subtitle, module } = findRouteMeta(location.pathname);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-4 w-48" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 rounded-lg" />
          ))}
        </div>
        <Skeleton className="h-64 w-full rounded-lg" />
      </div>
    );
  }

  return (
    <div>
      <p className="body-text mb-6 text-muted">
        {subtitle}
        {module && ` · ${module}`}
      </p>

      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {["Total Records", "This Month", "Pending"].map((label) => (
          <div key={label} className="erp-card p-5">
            <p className="label-text">{label}</p>
            <p className="mt-2 text-xl font-semibold text-charcoal">
              {Math.floor(Math.random() * 900) + 100}
            </p>
          </div>
        ))}
      </div>

      <div className="erp-table-wrap">
        <table className="erp-table">
          <thead>
            <tr>
              {["", "ID", "Name", "Status", "Date"].map((col) => (
                <th key={col || "avatar"} className={col === "" ? "w-12" : undefined}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 8 }).map((_, i) => (
              <tr key={i}>
                <td className="px-4 py-3">
                  <Avatar
                    src={avatarForIndex(i)}
                    alt={`Record ${i + 1}`}
                    size={32}
                  />
                </td>
                <td className="text-muted">
                  #{String(i + 1).padStart(4, "0")}
                </td>
                <td>Sample Record {i + 1}</td>
                <td>
                  <span className="rounded-lg bg-sidebar-active px-2 py-1 text-xs font-medium text-charcoal">
                    {i % 3 === 0 ? "Active" : i % 3 === 1 ? "Pending" : "Done"}
                  </span>
                </td>
                <td className="text-muted">May {10 + i}, 2026</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
