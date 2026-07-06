import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import { ShieldCheck, CircleDot, Clock, CheckCircle2 } from "lucide-react";
import { useTickets } from "../context/TicketsContext";
import { useAuth } from "../context/AuthContext";
import TicketsTable from "../components/TicketsTable";
import SearchFilterBar from "../components/SearchFilterBar";
import MetricCard from "../components/MetricCard";

const AdminDashboard = () => {
  const { user } = useAuth();
  const { tickets, loading, updateStatus, claimTicket, unclaimTicket } = useTickets();
  const [updatingId, setUpdatingId] = useState(null);
  const [claimingId, setClaimingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});

  const toggleFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: prev[key] === value ? undefined : value }));

  const clearFilters = () => {
    setSearchQuery("");
    setFilters({});
  };

  const visibleTickets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (query) {
        const inTitle = t.title?.toLowerCase().includes(query);
        const inDesc = t.description?.toLowerCase().includes(query);
        if (!inTitle && !inDesc) return false;
      }
      return true;
    });
  }, [tickets, searchQuery, filters]);

  const handleStatusUpdate = async (id, status) => {
    setUpdatingId(id);
    try {
      await updateStatus(id, status);
      toast.success(`Status updated to "${status}"`);
    } catch (err) {
      toast.error(err.message || "Failed to update ticket");
    } finally {
      setUpdatingId(null);
    }
  };

  const handleClaimTicket = async (id) => {
    setClaimingId(id);
    try {
      await claimTicket(id);
      toast.success("Ticket assigned to you");
    } catch (err) {
      toast.error(err.message || "Failed to claim ticket");
    } finally {
      setClaimingId(null);
    }
  };

  const handleUnclaimTicket = async (id) => {
    setClaimingId(id);
    try {
      await unclaimTicket(id);
      toast.success("Ticket returned to the unassigned queue");
    } catch (err) {
      toast.error(err.message || "Failed to unclaim ticket");
    } finally {
      setClaimingId(null);
    }
  };

  const counts = tickets.reduce(
    (acc, t) => { acc[t.status] = (acc[t.status] || 0) + 1; return acc; },
    { Open: 0, "In-Progress": 0, Resolved: 0 }
  );

  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700">
          <ShieldCheck className="h-5 w-5 text-zinc-700 dark:text-zinc-300" strokeWidth={2.2} />
        </div>
        <div>
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Admin Console
          </h1>
          <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-0.5">
            {tickets.length} ticket{tickets.length === 1 ? "" : "s"} across all clients
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <MetricCard
          label="Open"
          value={counts.Open}
          icon={CircleDot}
          tint={{ bg: "bg-zinc-100 dark:bg-zinc-800", icon: "text-zinc-600 dark:text-zinc-300", bar: "bg-zinc-400 dark:bg-zinc-600" }}
        />
        <MetricCard
          label="In Progress"
          value={counts["In-Progress"]}
          icon={Clock}
          tint={{ bg: "bg-amber-50 dark:bg-amber-950", icon: "text-amber-700 dark:text-amber-400", bar: "bg-amber-500" }}
        />
        <MetricCard
          label="Resolved"
          value={counts.Resolved}
          icon={CheckCircle2}
          tint={{ bg: "bg-emerald-50 dark:bg-emerald-950", icon: "text-emerald-700 dark:text-emerald-400", bar: "bg-emerald-500" }}
        />
      </div>

      <SearchFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filters={filters}
        onToggleFilter={toggleFilter}
        onClear={clearFilters}
      />

      {loading ? (
        <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
          <p className="text-zinc-400 dark:text-zinc-500 text-sm">Loading tickets…</p>
        </div>
      ) : (
        <TicketsTable
          tickets={visibleTickets}
          onStatusUpdate={handleStatusUpdate}
          onClaimTicket={handleClaimTicket}
          onUnclaimTicket={handleUnclaimTicket}
          claimingId={claimingId}
          updatingId={updatingId}
          currentAdminName={user.name}
        />
      )}
    </div>
  );
};

export default AdminDashboard;