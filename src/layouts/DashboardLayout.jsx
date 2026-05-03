import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

const TITLES = {
  "/superadmin": "Super Admin Dashboard",
  "/superadmin/users": "All System Users",
  "/superadmin/roles": "Roles & Permissions",
  "/superadmin/residents": "Residents",
  "/superadmin/system": "System Control",
  "/admin/marriage-divorce": "Marriage & Divorce Records",
  "/clerk/marriage-divorce": "Marriage & Divorce Registration",
  "/resident/civil-status": "Civil Status Certificates",
  "/admin/users": "Manage Users",
  "/admin/residents": "Manage Residents",
  "/admin/requests": "Certificate Requests",
  "/admin/approvals": "Approve / Reject Certificates",
  "/clerk": "Clerk Dashboard",
  "/clerk/register-resident": "Register Resident",
  "/clerk/residents": "Manage Residents",
  "/clerk/requests": "Process Requests",
  "/clerk/vital-events": "Record Vital Events",
  "/resident": "My Dashboard",
  "/resident/request": "Request Certificate",
  "/resident/status": "My Certificates",
};

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { pathname } = useLocation();
  const title = TITLES[pathname] || "IBKDMS";

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900 overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar
          onMenuToggle={() => setSidebarOpen((o) => !o)}
          pageTitle={title}
        />
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
