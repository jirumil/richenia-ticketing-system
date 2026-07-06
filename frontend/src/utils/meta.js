// Full monochromatic palette — zero purple/violet/indigo.
// Semantic colors (emerald for resolved, amber for in-progress,
// red for high priority) are intentional and explicitly allowed per spec.

export const STATUS_META = {
  Open: {
    dot: "bg-zinc-500 dark:bg-zinc-400",
    text: "text-zinc-700 dark:text-zinc-300",
    bg: "bg-zinc-100 dark:bg-zinc-800",
    border: "border-zinc-300 dark:border-zinc-700",
  },
  "In-Progress": {
    dot: "bg-amber-600 dark:bg-amber-500",
    text: "text-amber-800 dark:text-amber-300",
    bg: "bg-amber-50 dark:bg-amber-950",
    border: "border-amber-300 dark:border-amber-700",
  },
  Resolved: {
    dot: "bg-emerald-600 dark:bg-emerald-500",
    text: "text-emerald-800 dark:text-emerald-300",
    bg: "bg-emerald-50 dark:bg-emerald-950",
    border: "border-emerald-300 dark:border-emerald-700",
  },
};

export const PRIORITY_META = {
  Low: {
    dot: "bg-zinc-400 dark:bg-zinc-500",
    text: "text-zinc-600 dark:text-zinc-400",
    bg: "bg-zinc-100 dark:bg-zinc-800",
    border: "border-zinc-300 dark:border-zinc-700",
  },
  Medium: {
    dot: "bg-amber-600 dark:bg-amber-500",
    text: "text-amber-800 dark:text-amber-300",
    bg: "bg-amber-50 dark:bg-amber-950",
    border: "border-amber-300 dark:border-amber-700",
  },
  High: {
    dot: "bg-red-600 dark:bg-red-500",
    text: "text-red-800 dark:text-red-300",
    bg: "bg-red-50 dark:bg-red-950",
    border: "border-red-300 dark:border-red-700",
  },
};

export const STATUS_OPTIONS = Object.keys(STATUS_META);
export const PRIORITY_OPTIONS = Object.keys(PRIORITY_META);

export const formatTicketCode = (id) =>
  id ? `TKT-${id.slice(-4).toUpperCase()}` : "TKT-0000";

export const formatRelativeTime = (iso) => {
  if (!iso) return "—";
  const diffMs = Date.now() - new Date(iso).getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
  });
};

export const formatDate = (iso) =>
  iso
    ? new Date(iso).toLocaleString(undefined, {
        month: "short",
        day: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "—";