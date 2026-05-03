import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { ShieldX } from "lucide-react";

const ROLE_HOME = {
  resident: "/resident",
  clerk: "/clerk",
  admin: "/admin",
  superadmin: "/superadmin",
};

export default function UnauthorizedPage() {
  const { user } = useAuth();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4">
      <div className="text-center max-w-sm">
        <div className="w-16 h-16 rounded-2xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center mx-auto mb-4">
          <ShieldX size={30} className="text-red-500 dark:text-red-400" />
        </div>
        <h1 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Access Denied
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
          You don't have permission to view this page.
        </p>
        <Link
          to={user ? (ROLE_HOME[user.role] ?? "/") : "/login"}
          className="btn-primary">
          {user ? "Back to Dashboard" : "Go to Login"}
        </Link>
      </div>
    </div>
  );
}
