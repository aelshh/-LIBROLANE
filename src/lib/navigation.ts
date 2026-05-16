import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  CalendarCheck,
  Wallet,
  FileText,
  Briefcase,
  Package,
  Megaphone,
  LineChart,
  Settings,
} from "lucide-react";

export type NavLeaf = {
  label: string;
  path: string;
};

export type NavGroup = {
  label: string;
  icon: LucideIcon;
  children: NavLeaf[];
};

export type NavItem =
  | (NavLeaf & { icon: LucideIcon })
  | NavGroup;

export function isNavGroup(item: NavItem): item is NavGroup {
  return "children" in item;
}

export const navigation: NavItem[] = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  {
    label: "Admissions",
    icon: UserPlus,
    children: [
      { label: "Applications", path: "/admissions/applications" },
      { label: "Enrollment", path: "/admissions/enrollment" },
    ],
  },
  {
    label: "Students",
    icon: Users,
    children: [
      { label: "All Students", path: "/students/all" },
      { label: "Class Groups", path: "/students/class-groups" },
      { label: "Profiles", path: "/students/profiles" },
    ],
  },
  {
    label: "Attendance",
    icon: CalendarCheck,
    children: [
      { label: "Daily Log", path: "/attendance/daily-log" },
      { label: "Reports", path: "/attendance/reports" },
      { label: "Leave Requests", path: "/attendance/leave-requests" },
    ],
  },
  {
    label: "Fees & Finance",
    icon: Wallet,
    children: [
      { label: "Fee Structure", path: "/fees/fee-structure" },
      { label: "Invoices", path: "/fees/invoices" },
      { label: "Payments", path: "/fees/payments" },
    ],
  },
  {
    label: "Exams & Results",
    icon: FileText,
    children: [
      { label: "Exam Schedule", path: "/exams/exam-schedule" },
      { label: "Gradebook", path: "/exams/gradebook" },
      { label: "Results", path: "/exams/results" },
    ],
  },
  {
    label: "Staff & Teachers",
    icon: Briefcase,
    children: [
      { label: "Directory", path: "/staff/directory" },
      { label: "Roles", path: "/staff/roles" },
      { label: "Payroll", path: "/staff/payroll" },
    ],
  },
  {
    label: "Inventory",
    icon: Package,
    children: [
      { label: "Stock", path: "/inventory/stock" },
      { label: "Assets", path: "/inventory/assets" },
      { label: "Suppliers", path: "/inventory/suppliers" },
    ],
  },
  {
    label: "Communication",
    icon: Megaphone,
    children: [
      { label: "Notices", path: "/communication/notices" },
      { label: "Messages", path: "/communication/messages" },
      { label: "Announcements", path: "/communication/announcements" },
    ],
  },
  {
    label: "Analytics",
    icon: LineChart,
    children: [
      { label: "Overview", path: "/analytics/overview" },
      { label: "Reports", path: "/analytics/reports" },
      { label: "Insights", path: "/analytics/insights" },
    ],
  },
  {
    label: "Settings",
    icon: Settings,
    children: [
      { label: "General", path: "/settings/general" },
      { label: "Users", path: "/settings/users" },
      { label: "Permissions", path: "/settings/permissions" },
    ],
  },
];

export function getAllRoutes(): NavLeaf[] {
  const routes: NavLeaf[] = [];
  for (const item of navigation) {
    if (isNavGroup(item)) {
      routes.push(...item.children);
    } else {
      routes.push({ label: item.label, path: item.path });
    }
  }
  return routes;
}

export function findModuleByLabel(label: string): NavGroup | null {
  for (const item of navigation) {
    if (isNavGroup(item) && item.label === label) return item;
  }
  return null;
}

export function findActiveModule(pathname: string): NavGroup | null {
  for (const item of navigation) {
    if (isNavGroup(item)) {
      const matches = item.children.some(
        (child) =>
          pathname === child.path || pathname.startsWith(child.path + "/"),
      );
      if (matches) return item;
    }
  }
  return null;
}

export function findRouteMeta(pathname: string): {
  title: string;
  subtitle: string;
  module?: string;
} {
  if (pathname === "/") {
    return { title: "Dashboard", subtitle: "" };
  }

  const module = findActiveModule(pathname);
  if (module) {
    const child = module.children.find((c) => c.path === pathname);
    if (child) {
      return {
        title: child.label,
        subtitle: `${module.label} module`,
        module: module.label,
      };
    }
  }

  return { title: "Page", subtitle: "LIBROLANE ERP" };
}
