import {
  Wallet,
  CalendarCheck,
  Users,
  FileText,
  Megaphone,
  Briefcase,
  Package,
  LineChart,
} from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Skeleton } from "@/components/ui/Skeleton";
import { avatarForIndex } from "@/lib/avatars";
import { cn } from "@/lib/cn";

const cards = [
  {
    label: "Total Students",
    value: "1,248",
    icon: Users,
    bg: "bg-pastel-students",
    iconColor: "text-pastel-students-icon",
    span: "lg:col-span-2",
  },
  {
    label: "Attendance Today",
    value: "94.2%",
    icon: CalendarCheck,
    bg: "bg-pastel-attendance",
    iconColor: "text-pastel-attendance-icon",
    span: "",
  },
  {
    label: "Pending Fees",
    value: "₹2.4L",
    icon: Wallet,
    bg: "bg-pastel-fees",
    iconColor: "text-pastel-fees-icon",
    span: "",
  },
  {
    label: "Upcoming Exams",
    value: "12",
    icon: FileText,
    bg: "bg-pastel-exams",
    iconColor: "text-pastel-exams-icon",
    span: "lg:col-span-2",
  },
  {
    label: "Staff On Duty",
    value: "86",
    icon: Briefcase,
    bg: "bg-pastel-staff",
    iconColor: "text-pastel-staff-icon",
    span: "",
  },
  {
    label: "Notices",
    value: "5",
    icon: Megaphone,
    bg: "bg-pastel-notice",
    iconColor: "text-pastel-notice-icon",
    span: "",
  },
  {
    label: "Inventory Items",
    value: "342",
    icon: Package,
    bg: "bg-pastel-inventory",
    iconColor: "text-pastel-inventory-icon",
    span: "",
  },
  {
    label: "Analytics Score",
    value: "87%",
    icon: LineChart,
    bg: "bg-pastel-analytics",
    iconColor: "text-pastel-analytics-icon",
    span: "",
  },
];

const activityItems = [
  "Fee payment received",
  "New student enrolled",
  "Attendance marked for Class 10-A",
  "Exam schedule published",
  "Staff leave approved",
];

export function DashboardPage() {
  return (
    <div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className={cn("erp-card-pastel p-5 sm:p-6", card.bg, card.span)}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="label-text">{card.label}</p>
                <p className="mt-2 text-2xl font-semibold text-charcoal">
                  {card.value}
                </p>
              </div>
              <card.icon
                size={20}
                strokeWidth={1.5}
                className={card.iconColor}
              />
            </div>
            <Skeleton className="mt-4 h-2 w-full" />
          </div>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="erp-card p-6">
          <h2 className="section-heading">Recent Activity</h2>
          <div className="mt-4 space-y-3">
            {activityItems.map((item, i) => (
              <div key={item} className="flex items-center gap-3">
                <Avatar src={avatarForIndex(i)} alt="" size={32} />
                <div className="flex-1">
                  <p className="body-text">{item}</p>
                  <p className="text-xs text-muted">Just now</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="erp-card p-6">
          <h2 className="section-heading">Quick Stats</h2>
          <div className="mt-4 space-y-2">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
