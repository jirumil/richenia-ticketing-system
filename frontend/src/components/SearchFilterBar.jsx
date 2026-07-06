import { Search, RotateCcw } from "lucide-react";
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from "../utils/meta";

const Chip = ({ active, label, onClick }) => (
  <button
    onClick={onClick}
    className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-all duration-200 whitespace-nowrap ${
      active
        ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-transparent"
        : "border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 hover:border-zinc-400 dark:hover:border-zinc-500 hover:text-zinc-900 dark:hover:text-white"
    }`}
  >
    {label}
  </button>
);

const SearchFilterBar = ({ searchQuery, onSearchChange, filters, onToggleFilter, onClear }) => {
  const hasActiveFilters = Boolean(searchQuery || filters.status || filters.priority);

  return (
    <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 shadow-sm mb-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1">
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 dark:text-zinc-500"
            strokeWidth={2}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title or description…"
            className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 pl-10 pr-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-zinc-900 dark:focus:border-white focus:bg-white dark:focus:bg-zinc-800 transition-all duration-200"
          />
        </div>

        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3.5 py-2.5 text-xs font-semibold text-zinc-600 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 hover:bg-red-50 dark:hover:bg-red-950 transition-all duration-200 whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2.2} />
            Clear filters
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-4">
        <span className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-medium mr-1">
          Status
        </span>
        {STATUS_OPTIONS.map((s) => (
          <Chip
            key={s}
            label={s}
            active={filters.status === s}
            onClick={() => onToggleFilter("status", s)}
          />
        ))}

        <span className="text-[11px] uppercase tracking-wider text-zinc-400 dark:text-zinc-500 font-medium ml-3 mr-1">
          Priority
        </span>
        {PRIORITY_OPTIONS.map((p) => (
          <Chip
            key={p}
            label={p}
            active={filters.priority === p}
            onClick={() => onToggleFilter("priority", p)}
          />
        ))}
      </div>
    </div>
  );
};

export default SearchFilterBar;