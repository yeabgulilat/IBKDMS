import { Link } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import {
  Sun,
  Moon,
  FileText,
  Users,
  CheckSquare,
  Clock,
  Building2,
  ArrowRight,
  Heart,
  Scissors,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "Birth Certificate",
    desc: "Register and obtain official birth certificates for newborns and unregistered individuals.",
    tag: null,
  },
  {
    icon: FileText,
    title: "Death Certificate",
    desc: "Official documentation of death for legal and administrative purposes.",
    tag: null,
  },
  {
    icon: FileText,
    title: "Residency Certificate",
    desc: "Proof of residence within the kebele for employment, banking, and government services.",
    tag: null,
  },
  {
    icon: Heart,
    title: "Marriage Certificate",
    desc: "Register marriages and receive official kebele marriage certificates for legal purposes.",
    tag: "new",
    color: "pink",
  },
  {
    icon: Scissors,
    title: "Divorce Certificate",
    desc: "Record divorce events and issue official documentation for legal and administrative use.",
    tag: "new",
    color: "amber",
  },
  {
    icon: Users,
    title: "Resident Registration",
    desc: "Register household members and maintain up-to-date residency records.",
    tag: null,
  },
  {
    icon: CheckSquare,
    title: "Online Requests",
    desc: "Submit certificate requests online and track their status from anywhere.",
    tag: null,
  },
  {
    icon: Clock,
    title: "Fast Processing",
    desc: "Streamlined workflows ensure your requests are processed promptly.",
    tag: null,
  },
];

const iconColor = {
  pink: "bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400",
  amber: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400",
};

export default function HomePage() {
  const { dark, toggle } = useTheme();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 font-sans">
      {/* Navbar */}
      <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary-800 dark:bg-primary-600 flex items-center justify-center">
              <Building2 size={18} className="text-white" />
            </div>
            <div>
              <span className="font-bold text-primary-800 dark:text-primary-400 font-display text-sm">
                IBKDMS
              </span>
              <p className="text-[10px] text-gray-400 leading-none">
                Ifa Bula Kebele
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link to="/login" className="btn-secondary">
              Sign In
            </Link>
            <Link to="/register" className="btn-primary hidden sm:block">
              Register
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-800 to-primary-600 dark:from-primary-900 dark:to-primary-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full mb-4">
            Ifa Bula Kebele — Woreda 03
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Kebele Data Management System
          </h1>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            A modern digital platform for managing resident records, vital
            events, and official certificate services for the residents of Ifa
            Bula Kebele.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/register"
              className="bg-white text-primary-800 font-semibold px-6 py-3 rounded-xl hover:bg-primary-50 transition-colors flex items-center justify-center gap-2">
              Register as Resident <ArrowRight size={16} />
            </Link>
            <Link
              to="/login"
              className="bg-white/20 hover:bg-white/30 text-white font-semibold px-6 py-3 rounded-xl transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-display text-2xl font-bold text-gray-900 dark:text-white mb-2 text-center">
          Our Services
        </h2>
        <p className="text-gray-500 dark:text-gray-400 text-center mb-10 text-sm">
          Available to all registered residents of Ifa Bula Kebele
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(({ icon: Icon, title, desc, tag, color }) => (
            <div
              key={title}
              className={`card p-5 hover:shadow-md transition-shadow relative ${tag ? "ring-1 ring-pink-200 dark:ring-pink-800/50" : ""}`}>
              {tag && (
                <span className="absolute top-3 right-3 bg-pink-100 dark:bg-pink-900/40 text-pink-700 dark:text-pink-300 text-[10px] font-semibold px-2 py-0.5 rounded-full uppercase tracking-wide">
                  {tag}
                </span>
              )}
              <div
                className={`p-2.5 rounded-xl inline-block mb-3 ${color ? iconColor[color] : "bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400"}`}>
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1 text-sm">
                {title}
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Demo credentials */}
      <section className="max-w-6xl mx-auto px-4 pb-12">
        <div className="card p-6 border-2 border-dashed border-primary-200 dark:border-primary-800">
          <h3 className="font-display font-bold text-gray-900 dark:text-white mb-3 text-sm">
            Demo Credentials
          </h3>
          <div className="grid sm:grid-cols-3 gap-3 text-xs">
            {[
              {
                role: "Admin",
                email: "admin@ibkdms.gov.et",
                pw: "admin123",
                path: "/staff/login",
                color: "badge-admin",
              },
              {
                role: "Clerk",
                email: "clerk@ibkdms.gov.et",
                pw: "clerk123",
                path: "/staff/login",
                color: "badge-clerk",
              },
              {
                role: "Resident",
                email: "resident@ibkdms.gov.et",
                pw: "resident123",
                path: "/login",
                color: "badge-resident",
              },
            ].map((c) => (
              <div
                key={c.role}
                className="bg-gray-50 dark:bg-gray-800 rounded-lg p-3">
                <span className={c.color}>{c.role}</span>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Email: <span className="font-mono">{c.email}</span>
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Password: <span className="font-mono">{c.pw}</span>
                </p>
                <Link
                  to={c.path}
                  className="inline-block mt-1.5 text-primary-600 dark:text-primary-400 hover:underline">
                  → {c.role === "Resident" ? "Resident login" : "Staff login"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 dark:bg-gray-950 text-gray-400 text-center text-xs py-6">
        © 2024 Ifa Bula Kebele Administration · IBKDMS v1.0
      </footer>
    </div>
  );
}
