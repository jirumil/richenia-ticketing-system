import { useMemo } from "react";
import { BarChart3, Flame, Clock, CheckCircle2, CircleDot, Ticket } from "lucide-react";
import { useTickets } from "../context/TicketsContext";

const MetricBlock = ({ label, value, sub, icon: Icon, tint }) => (
  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
    <div className={`flex h-10 w-10 items-center justify-center rounded-lg mb-4 ${tint.bg}`}>
      <Icon className={`h-4.5 w-4.5 ${tint.text}`} strokeWidth={2.1} />
    </div>
    <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{label}</p>
    <p className="mt-1 text-3xl font-bold text-zinc-900 dark:text-white tracking-tight tabular-nums">{value}</p>
    <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">{sub}</p>
  </div>
);

const ProgressBar = ({ label, value, total, color }) => {
  const pct = total > 0 ? Math.round((value / total) * 100) : 0;
  return (
    <div>
      <div className="flex items-center justify-between text-xs mb-1.5">
        <span className="font-medium text-zinc-600 dark:text-zinc-400">{label}</span>
        <span className="text-zinc-400 dark:text-zinc-500 tabular-nums">{value} · {pct}%</span>
      </div>
      <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
        <div
          className={`h-full rounded-full ${color} transition-all duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

const AnalyticsReports = () => {
  const { tickets, loading } = useTickets();

  const stats = useMemo(() => {
    const total = tickets.length;
    const statusCounts = tickets.reduce(
      (acc, t) => { acc[t.status] = (acc[t.status] || 0) + 1; return acc; },
      { Open: 0, "In-Progress": 0, Resolved: 0 }
    );
    const priorityCounts = tickets.reduce(
      (acc, t) => { acc[t.priority] = (acc[t.priority] || 0) + 1; return acc; },
      { Low: 0, Medium: 0, High: 0 }
    );
    const highPct = total > 0 ? Math.round((priorityCounts.High / total) * 100) : 0;
    const resolutionRate = total > 0 ? Math.round((statusCounts.Resolved / total) * 100) : 0;
    const unassigned = tickets.filter((t) => !t.assignedTo || t.assignedTo === "Unassigned").length;
    return { total, statusCounts, priorityCounts, highPct, resolutionRate, unassigned };
  }, [tickets]);

  if (loading) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
        <p className="text-zinc-400 dark:text-zinc-500 text-sm">Crunching live ticket data…</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
          <BarChart3 className="h-5 w-5 text-zinc-700 dark:text-zinc-300" strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">Analytics & Reports</h1>
          <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-0.5">
            Computed live from {stats.total} ticket{stats.total === 1 ? "" : "s"}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <MetricBlock label="Total Backlog" value={stats.total} sub="All tickets submitted" icon={Ticket} tint={{ bg: "bg-zinc-100 dark:bg-zinc-800", text: "text-zinc-600 dark:text-zinc-300" }} />
        <MetricBlock label="Resolution Rate" value={`${stats.resolutionRate}%`} sub={`${stats.statusCounts.Resolved} of ${stats.total} resolved`} icon={CheckCircle2} tint={{ bg: "bg-emerald-50 dark:bg-emerald-950", text: "text-emerald-700 dark:text-emerald-400" }} />
        <MetricBlock label="High Priority Share" value={`${stats.highPct}%`} sub={`${stats.priorityCounts.High} flagged urgent`} icon={Flame} tint={{ bg: "bg-red-50 dark:bg-red-950", text: "text-red-700 dark:text-red-400" }} />
        <MetricBlock label="Unassigned Queue" value={stats.unassigned} sub="Awaiting an admin" icon={Clock} tint={{ bg: "bg-amber-50 dark:bg-amber-950", text: "text-amber-700 dark:text-amber-400" }} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white mb-1">Status breakdown</p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-6">Live distribution across all tickets</p>
          {stats.total === 0 ? (
            <p className="text-sm text-zinc-400 dark:text-zinc-500 py-8 text-center">No ticket data yet.</p>
          ) : (
            <div className="space-y-4">
              <ProgressBar label="Open" value={stats.statusCounts.Open} total={stats.total} color="bg-zinc-500 dark:bg-zinc-400" />
              <ProgressBar label="In-Progress" value={stats.statusCounts["In-Progress"]} total={stats.total} color="bg-amber-500" />
              <ProgressBar label="Resolved" value={stats.statusCounts.Resolved} total={stats.total} color="bg-emerald-600" />
            </div>
          )}
        </div>

        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm">
          <p className="text-sm font-semibold text-zinc-900 dark:text-white mb-1">Priority breakdown</p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mb-6">Live distribution across all tickets</p>
          {stats.total === 0 ? (
            <p className="text-sm text-zinc-400 dark:text-zinc-500 py-8 text-center">No ticket data yet.</p>
          ) : (
            <div className="space-y-4">
              <ProgressBar label="Low" value={stats.priorityCounts.Low} total={stats.total} color="bg-zinc-400 dark:bg-zinc-500" />
              <ProgressBar label="Medium" value={stats.priorityCounts.Medium} total={stats.total} color="bg-amber-500" />
              <ProgressBar label="High" value={stats.priorityCounts.High} total={stats.total} color="bg-red-600" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsReports;