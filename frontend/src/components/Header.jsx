import { Calendar, Menu, Sun, Moon } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const Header = ({ title, breadcrumb, onOpenMobile }) => {
  const { isDark, toggleTheme } = useTheme();

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <header className="h-16 w-full border-b border-zinc-200 dark:border-zinc-800 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md flex items-center justify-between px-4 md:px-8 sticky top-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobile}
          className="block md:hidden rounded-lg p-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" strokeWidth={2.2} />
        </button>

        <div className="min-w-0">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white tracking-tight truncate">
            {title}
          </p>
          <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5 hidden sm:block truncate">
            {breadcrumb}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden sm:flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500 whitespace-nowrap">
          <Calendar className="h-3.5 w-3.5" strokeWidth={2} />
          {today}
        </div>

        {/* Cinematic dark/light toggle */}
        <button
          onClick={toggleTheme}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all duration-200"
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {/* Sun icon — animates in when dark, out when light */}
          <Sun
            className="absolute h-4 w-4 text-zinc-400 dark:text-zinc-200
              rotate-90 scale-0 dark:rotate-0 dark:scale-100
              no-theme-transition transition-all duration-300 ease-in-out"
            strokeWidth={2}
          />
          {/* Moon icon — animates in when light, out when dark */}
          <Moon
            className="h-4 w-4 text-zinc-600 dark:text-zinc-400
              rotate-0 scale-100 dark:-rotate-90 dark:scale-0
              no-theme-transition transition-all duration-300 ease-in-out"
            strokeWidth={2}
          />
        </button>
      </div>
    </header>
  );
};

export default Header;