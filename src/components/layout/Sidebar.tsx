import { useNavigate, useLocation } from "react-router-dom";
import { Home, CreditCard, Lightbulb } from "lucide-react";
import { useRole } from "../../contexts/RoleContext";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/" },
  { icon: CreditCard, label: "Transactions", path: "/transactions" },
  { icon: Lightbulb, label: "Insights", path: "/insights" },
];

export const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { role } = useRole();

  return (
    <div className="hidden lg:block fixed inset-y-0 left-0 w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 pt-20">
      <div className="px-6 py-8">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <div
                key={item.label}
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-5 py-4 rounded-2xl text-sm font-medium cursor-pointer transition-all ${
                  isActive
                    ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400"
                }`}
              >
                <item.icon size={22} />
                {item.label}
              </div>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-8 left-6 right-6 px-5">
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Role: <span className="font-semibold text-emerald-600 capitalize">{role}</span>
        </div>
      </div>
    </div>
  );
};