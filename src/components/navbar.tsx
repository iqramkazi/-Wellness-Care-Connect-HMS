"use client";

import { usePathname } from "next/navigation";
import { Search, Bell } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/dashboard": "Admin Dashboard",
  "/record/appointments": "Appointments",
  "/record/patients": "Patients",
  "/record/doctors": "Doctors",
  "/record/staff": "Staff Members",
  "/billing": "Billing & Payments",
  "/reports": "Reports & Analytics",
  "/settings": "Settings",
  "/doctor": "Doctor Dashboard",
  "/my-appointments": "My Appointments",
  "/my-records": "My Medical History",
  "/my-prescriptions": "My Prescriptions",
  "/my-bills": "My Bills & Payments",
  "/patient/self": "My Profile",
  "/reviews/new": "Write a Review",
  "/diagnosis": "Diagnosis Records",
  "/lab-tests": "Lab Tests & Results",
  "/prescriptions": "Prescriptions",
  "/prescriptions/new": "Write Prescription",
  "/medical-records/new": "Add Medical Record",
  "/billing/new": "Generate Bill",
  "/record/doctors/new": "Add New Doctor",
  "/record/staff/new": "Add New Staff",
  "/patient/registration": "Patient Registration",
  "/appointment/new": "New Appointment",
};

export function Navbar() {
  const pathname = usePathname();

  const title =
    pageTitles[pathname] ||
    Object.entries(pageTitles).find(([key]) =>
      pathname.startsWith(key)
    )?.[1] ||
    "Care-Connect";

  return (
    <header className="sticky top-0 z-30 h-16 bg-white border-b border-gray-200 px-6 flex items-center justify-between">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>

      <div className="flex items-center gap-4">
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-64 rounded-lg border border-gray-200 bg-gray-50 pl-9 pr-4 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors">
          <Bell size={20} className="text-gray-600" />
          <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  );
}
