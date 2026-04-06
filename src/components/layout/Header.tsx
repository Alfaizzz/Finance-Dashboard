import { useRole } from "../../contexts/RoleContext";
import { Moon, Sun, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const { role, setRole } = useRole();
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  // Load dark mode from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("darkMode") === "true";
    setDarkMode(saved);
    if (saved) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    localStorage.setItem("darkMode", String(newMode));
    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <div
          className="flex items-center gap-4 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="w-9 h-9 bg-emerald-600 rounded-2xl flex items-center justify-center">
            <span className="text-white font-bold text-2xl">₹</span>
          </div>
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
              FinTrack
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 -mt-1">
              Personal Finance
            </p>
          </div>
        </div>

        {/* Desktop Controls */}
        <div className="flex bg-slate-100 dark:bg-slate-800 rounded-2xl p-1">
          <button
            onClick={() => setRole("viewer")}
            className={`px-5 py-2 text-sm font-medium rounded-xl transition-all ${
              role === "viewer"
                ? "bg-white dark:bg-slate-900 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Viewer
          </button>
          <button
            onClick={() => setRole("admin")}
            className={`px-5 py-2 text-sm font-medium rounded-xl transition-all ${
              role === "admin"
                ? "bg-white dark:bg-slate-900 shadow-sm"
                : "text-slate-500"
            }`}
          >
            Admin
          </button>
        </div>

        <button
            onClick={toggleDarkMode}
            className="w-10 h-10 flex items-center justify-center rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} />}
          </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-3 text-slate-600 dark:text-slate-400"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown (centered) */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/60 flex items-center justify-center">
          <div className="bg-white dark:bg-slate-900 w-[90%] max-w-xs rounded-3xl shadow-2xl p-6">
            <div className="space-y-4">
              <button
                onClick={() => {
                  navigate("/");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-6 py-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 text-lg"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  navigate("/transactions");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-6 py-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 text-lg"
              >
                Transactions
              </button>
              <button
                onClick={() => {
                  navigate("/insights");
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-6 py-4 rounded-2xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center gap-3 text-lg"
              >
                Insights
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
