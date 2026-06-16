"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { UserButton } from "@clerk/nextjs";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Stethoscope,
  UserCog,
  Receipt,
  BarChart3,
  Settings,
  Heart,
  UserPlus,
  CalendarPlus,
  FileText,
  FlaskConical,
  ClipboardPlus,
  Pill,
  Star,
  User,
  History,
  CreditCard,
  type LucideIcon,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
}

const adminNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Appointments", href: "/record/appointments", icon: Calendar },
  { label: "Patients", href: "/record/patients", icon: Users },
  { label: "Doctors", href: "/record/doctors", icon: Stethoscope },
  { label: "Staff", href: "/record/staff", icon: UserCog },
  { label: "Diagnosis", href: "/diagnosis", icon: FileText },
  { label: "Lab Tests", href: "/lab-tests", icon: FlaskConical },
  { label: "Prescriptions", href: "/prescriptions", icon: Pill },
  { label: "Billing", href: "/billing", icon: Receipt },
  { label: "Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings", href: "/settings", icon: Settings },
];

const doctorNav: NavItem[] = [
  { label: "My Dashboard", href: "/doctor", icon: LayoutDashboard },
  { label: "My Appointments", href: "/record/appointments", icon: Calendar },
  { label: "Patients", href: "/record/patients", icon: Users },
  { label: "Add Medical Record", href: "/medical-records/new", icon: ClipboardPlus },
  { label: "Write Prescription", href: "/prescriptions/new", icon: Pill },
  { label: "Diagnosis", href: "/diagnosis", icon: FileText },
  { label: "Lab Tests", href: "/lab-tests", icon: FlaskConical },
  { label: "Prescriptions", href: "/prescriptions", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
];

const patientNav: NavItem[] = [
  { label: "My Profile", href: "/patient/self", icon: User },
  { label: "My Appointments", href: "/my-appointments", icon: Calendar },
  { label: "My Medical History", href: "/my-records", icon: History },
  { label: "My Prescriptions", href: "/my-prescriptions", icon: Pill },
  { label: "My Bills", href: "/my-bills", icon: CreditCard },
  { label: "Book Appointment", href: "/appointment/new", icon: CalendarPlus },
  { label: "Write Review", href: "/reviews/new", icon: Star },
  { label: "Settings", href: "/settings", icon: Settings },
];

const unregisteredNav: NavItem[] = [
  { label: "Register as Patient", href: "/patient/registration", icon: UserPlus },
  { label: "Settings", href: "/settings", icon: Settings },
];

const roleLabels: Record<string, string> = {
  admin: "Administrator",
  doctor: "Doctor",
  patient: "Patient",
  unregistered: "New User",
};

const roleColors: Record<string, string> = {
  admin: "bg-purple-100 text-purple-700",
  doctor: "bg-blue-100 text-blue-700",
  patient: "bg-green-100 text-green-700",
  unregistered: "bg-gray-100 text-gray-700",
};

export function Sidebar({ role = "unregistered" }: { role?: string }) {
  const pathname = usePathname();

  const navItems =
    role === "admin"
      ? adminNav
      : role === "doctor"
        ? doctorNav
        : role === "patient"
          ? patientNav
          : unregisteredNav;

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col">
      <div className="flex items-center gap-2 px-6 py-5 border-b border-gray-100">
        <Heart className="h-7 w-7 text-blue-600 fill-blue-600" />
        <h1 className="text-xl font-bold text-gray-900">Care-Connect</h1>
      </div>

      <div className="px-4 py-2">
        <span className={cn("text-xs font-semibold px-2 py-1 rounded-full", roleColors[role] || roleColors.unregistered)}>
          {roleLabels[role] || "New User"}
        </span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <UserButton />
          <span className="text-sm text-gray-600">My Account</span>
        </div>
      </div>
    </aside>
  );
}
