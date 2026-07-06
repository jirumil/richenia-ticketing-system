import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  ShieldAlert,
  LayoutDashboard,
  BarChart3,
  BookOpen,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useTickets } from "../context/TicketsContext";

const SidebarContent = ({ openCount, isAdmin, onNavigate }) => {
  const { user, logout } = useAuth();

  const adminNavItems = [
    { to: "/", label: "Dashboard Overview", icon: LayoutDashboard, showBadge: true },
    { to: "/analytics", label: "Analytics & Reports", icon: BarChart3, showBadge: false },
    { to: "/knowledge-base", label: "Knowledge Base / FAQ", icon: BookOpen, showBadge: false },
    { to: "/settings", label: "System Settings", icon: Settings, showBadge: false },
  ];

  const clientNavItems = [
    { to: "/", label: "Dashboard Overview", icon: LayoutDashboard, showBadge: true },
    { to: "/knowledge-base", label: "Knowledge Base / FAQ", icon: BookOpen, showBadge: false },
    { to: "/settings", label: "System Settings", icon: Settings, showBadge: false },
  ];

  const navItems = isAdmin ? adminNavItems : clientNavItems;

  return (
    <>
      <div>
        <div className="flex items-center gap-2.5 px-2 py-3 mb-5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 dark:bg-white shadow-sm">
            <ShieldAlert className="h-4.5 w-4.5 text-white dark:text-zinc-900" strokeWidth={2.2} />
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-900 dark:text-white tracking-tight leading-none">
              Richenia Tech
            </p>
            <p className="text-[11px] text-zinc-500 dark:text-zinc-500 leading-none mt-0.5">
              IT Support Helpdesk
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-0.5">
          {navItems.map(({ to, label, icon: Icon, showBadge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900"
                    : "text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-white"
                }`
              }
            >
              <span className="flex items-center gap-3">
                <Icon className="h-4 w-4" strokeWidth={2} />
                {label}
              </span>
              {showBadge && openCount !== null && openCount !== undefined && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-5 rounded-full px-1.5 text-[10px] font-bold bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300">
                  {openCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4">
        <div className="flex items-center gap-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 px-3 py-2.5 mb-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 dark:bg-zinc-700 text-[12px] font-bold text-white shrink-0">
            {user?.name?.charAt(0)?.toUpperCase() || "?"}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200 truncate">
              {user?.name}
            </p>
            <span
              className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider mt-0.5 ${
                isAdmin
                  ? "bg-zinc-900 dark:bg-zinc-700 text-white"
                  : "bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
              }`}
            >
              {isAdmin ? "Admin" : "Client"}
            </span>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-900 hover:bg-red-50 dark:hover:bg-red-950 transition-all duration-200"
        >
          <LogOut className="h-3.5 w-3.5" strokeWidth={2.2} />
          Logout
        </button>
      </div>
    </>
  );
};

const Sidebar = ({ mobileOpen, onCloseMobile }) => {
  const { tickets } = useTickets();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";
  const openCount = tickets.filter((t) => t.status === "Open").length;

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-64 h-screen fixed left-0 top-0 bg-white dark:bg-zinc-950 border-r border-zinc-200 dark:border-zinc-800 flex-col justify-between z-30 p-4">
        <SidebarContent openCount={openCount} isAdmin={isAdmin} />
      </aside>

      {/* Mobile backdrop overlay */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-300 ease-in-out ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          onClick={onCloseMobile}
          className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm no-theme-transition"
        />
      </div>

      {/* Mobile drawer panel */}
      <aside
        className={`fixed inset-y-0 left-0 w-64 bg-white dark:bg-zinc-950 z-50 transform transition-transform duration-300 ease-in-out md:hidden flex flex-col justify-between p-4 border-r border-zinc-200 dark:border-zinc-800 shadow-2xl no-theme-transition ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-end mb-1">
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800"
            aria-label="Close menu"
          >
            <X className="h-4.5 w-4.5" strokeWidth={2.2} />
          </button>
        </div>
        <div className="flex-1 flex flex-col justify-between -mt-2">
          <SidebarContent
            openCount={openCount}
            isAdmin={isAdmin}
            onNavigate={onCloseMobile}
          />
        </div>
      </aside>
    </>
  );
};

export default Sidebar;