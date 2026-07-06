import { useState, useMemo } from "react";
import toast from "react-hot-toast";
import { Ticket, Send, Inbox } from "lucide-react";
import { useTickets } from "../context/TicketsContext";
import PriorityRadioCard from "../components/PriorityRadioCard";
import TicketCard from "../components/TicketCard";
import SearchFilterBar from "../components/SearchFilterBar";

const ClientPortal = () => {
  const { tickets, loading, createTicket } = useTickets();
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", priority: "Medium" });
  const [errors, setErrors] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({});

  const toggleFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: prev[key] === value ? undefined : value }));

  const clearFilters = () => { setSearchQuery(""); setFilters({}); };

  const visibleTickets = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tickets.filter((t) => {
      if (filters.status && t.status !== filters.status) return false;
      if (filters.priority && t.priority !== filters.priority) return false;
      if (query) {
        if (!t.title?.toLowerCase().includes(query) && !t.description?.toLowerCase().includes(query)) return false;
      }
      return true;
    });
  }, [tickets, searchQuery, filters]);

  const update = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.title.trim() || form.title.trim().length < 3) next.title = "Title must be at least 3 characters.";
    if (!form.description.trim() || form.description.trim().length < 10) next.description = "Description must be at least 10 characters.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    try {
      await createTicket(form);
      toast.success("Ticket submitted — we're on it");
      setForm({ title: "", description: "", priority: "Medium" });
    } catch (err) {
      toast.error(err.message || "Failed to submit ticket");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
            <Send className="h-4 w-4 text-zinc-600 dark:text-zinc-300" strokeWidth={2.2} />
          </div>
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white tracking-tight">
            Submit a ticket
          </h1>
        </div>
        <p className="text-zinc-400 dark:text-zinc-500 text-sm mb-6 pl-12">
          Tell us what's wrong — we'll route it to the right person.
        </p>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-5"
        >
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Title
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              placeholder="e.g. Can't access shared drive"
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-zinc-900 dark:focus:border-white transition-all duration-200"
            />
            {errors.title && <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">{errors.title}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5">
              Description
            </label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              placeholder="What's happening, and since when?"
              className="w-full rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-4 py-2.5 text-sm text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white focus:border-zinc-900 dark:focus:border-white transition-all duration-200 resize-none"
            />
            {errors.description && <p className="text-red-600 dark:text-red-400 text-xs mt-1.5">{errors.description}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Priority
            </label>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {["Low", "Medium", "High"].map((p) => (
                <PriorityRadioCard key={p} value={p} selected={form.priority} onSelect={(v) => update("priority", v)} />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-zinc-900 dark:bg-white px-5 py-3 text-sm font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200 disabled:opacity-50"
          >
            {submitting ? "Submitting…" : "Submit ticket"}
          </button>
        </form>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800">
            <Ticket className="h-4 w-4 text-zinc-500 dark:text-zinc-400" strokeWidth={2.2} />
          </div>
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-white tracking-tight">
              My tickets
            </h2>
            <p className="text-zinc-400 dark:text-zinc-500 text-sm mt-0.5">
              {tickets.length} submitted so far
            </p>
          </div>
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
            <p className="text-zinc-400 dark:text-zinc-500 text-sm">Loading your tickets…</p>
          </div>
        ) : visibleTickets.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-800">
              <Inbox className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
            </div>
            <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">
              {tickets.length === 0 ? "No tickets yet" : "No tickets match your search"}
            </p>
            <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-1">
              {tickets.length === 0 ? "Submit your first one on the left." : "Try clearing your filters."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {visibleTickets.map((t) => <TicketCard key={t._id} ticket={t} />)}
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientPortal;