import { createContext, useContext, useState, useEffect, useCallback } from "react";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";
import { apiGetTickets, apiUpdateTicket, apiCreateTicket } from "../api/client";
import { generateIdempotencyKey } from "../utils/idempotency";

const TicketsContext = createContext(null);

export const TicketsProvider = ({ children }) => {
  const { user, isAuthenticated } = useAuth();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoading(true);
    try {
      const res = await apiGetTickets();
      setTickets(res.data || []);
    } catch (err) {
      toast.error(err.message || "Failed to load tickets");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    load();
  }, [load]);

  const patchTicket = (id, patch) => {
    setTickets((prev) => prev.map((t) => (t._id === id ? { ...t, ...patch } : t)));
  };

  const createTicket = async (payload) => {
    const res = await apiCreateTicket(payload, generateIdempotencyKey());
    setTickets((prev) => [res.data, ...prev]);
    return res.data;
  };

  const updateStatus = async (id, status) => {
    const res = await apiUpdateTicket(id, { status }, generateIdempotencyKey());
    patchTicket(id, { status: res.data.status });
    return res.data;
  };

  const claimTicket = async (id) => {
    const res = await apiUpdateTicket(id, { assignedTo: user.name }, generateIdempotencyKey());
    patchTicket(id, { assignedTo: res.data.assignedTo });
    return res.data;
  };

  const unclaimTicket = async (id) => {
    const res = await apiUpdateTicket(id, { assignedTo: "Unassigned" }, generateIdempotencyKey());
    patchTicket(id, { assignedTo: res.data.assignedTo });
    return res.data;
  };

  return (
    <TicketsContext.Provider
      value={{ tickets, loading, refresh: load, createTicket, updateStatus, claimTicket, unclaimTicket }}
    >
      {children}
    </TicketsContext.Provider>
  );
};

export const useTickets = () => {
  const ctx = useContext(TicketsContext);
  if (!ctx) throw new Error("useTickets must be used within a TicketsProvider");
  return ctx;
};