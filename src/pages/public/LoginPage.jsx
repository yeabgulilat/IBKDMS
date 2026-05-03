import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { Building2, Sun, Moon, Eye, EyeOff } from "lucide-react";

const ROLE_HOME = {
  superadmin: "/superadmin",
  admin: "/admin",
  clerk: "/clerk",
  resident: "/resident",
};

export default function LoginPage() {
  const { login } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));
    const result = login(form.identifier.trim(), form.password);
    setLoading(false);
    if (result.success) {
      const dest =
        location.state?.from?.pathname ??
        ROLE_HOME[result.user.role] ??
        "/resident";
      navigate(dest, { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex flex-col">
      <div className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary-800 dark:bg-primary-600 flex items-center justify-center">
            <Building2 size={18} className="text-white" />
          </div>
          <div>
            <p className="font-bold text-primary-800 dark:text-primary-400 font-display text-sm leading-none">
              IBKDMS
            </p>
            <p className="text-[10px] text-gray-400">Ifa Bula Kebele</p>
          </div>
        </Link>
        <button
          onClick={toggle}
          className="p-2 rounded-lg text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="card p-8">
            <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-1">
              Sign In
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Your access level is determined automatically by your account.
            </p>

            {error && (
              <div className="mb-5 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="label">Email or Username</label>
                <input
                  className="input-field"
                  type="text"
                  placeholder="e.g. dawit or email@ibkdms.gov.et"
                  required
                  value={form.identifier}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, identifier: e.target.value }))
                  }
                />
              </div>
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    className="input-field pr-10"
                    type={showPw ? "text" : "password"}
                    placeholder="••••••••"
                    required
                    value={form.password}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, password: e.target.value }))
                    }
                  />
                  <button
                    type="button"
                    onClick={() => setShowPw((s) => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-2.5 flex items-center justify-center gap-2">
                {loading && (
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                )}
                {loading ? "Signing in…" : "Sign In"}
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-700">
              <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-3">
                Demo — click to fill credentials:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  {
                    label: "Resident",
                    id: "resident@ibkdms.gov.et",
                    pw: "resident123",
                    cls: "badge-resident",
                  },
                  {
                    label: "Clerk",
                    id: "clerk@ibkdms.gov.et",
                    pw: "clerk123",
                    cls: "badge-clerk",
                  },
                  {
                    label: "Admin",
                    id: "admin@ibkdms.gov.et",
                    pw: "admin123",
                    cls: "badge-admin",
                  },
                  {
                    label: "Super Admin",
                    id: "superadmin",
                    pw: "admin123",
                    cls: "badge-admin",
                  },
                ].map((d) => (
                  <button
                    key={d.label}
                    type="button"
                    onClick={() => {
                      setForm({ identifier: d.id, password: d.pw });
                      setError("");
                    }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
                    <span className={d.cls + " text-xs"}>{d.label}</span>
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-2 text-center">
                Filling credentials does not log you in automatically.
              </p>
            </div>
          </div>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-5">
            New resident?{" "}
            <Link
              to="/register"
              className="text-primary-700 dark:text-primary-400 font-medium hover:underline">
              Create account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
