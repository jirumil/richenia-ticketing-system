import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import { formatTicketCode, formatRelativeTime } from "../utils/meta";

const TicketCard = ({ ticket }) => (
  <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:shadow-md transition-all duration-200">
    <div className="flex items-start justify-between gap-3 mb-3">
      <div className="min-w-0">
        <p className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 mb-1">
          {formatTicketCode(ticket._id)}
        </p>
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white truncate">
          {ticket.title}
        </h3>
      </div>
      <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 whitespace-nowrap mt-0.5">
        {formatRelativeTime(ticket.createdAt)}
      </span>
    </div>

    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-4 line-clamp-2">
      {ticket.description}
    </p>

    <div className="flex flex-row items-center justify-between gap-2 flex-wrap md:flex-nowrap">
      <div className="flex flex-row items-center gap-2 flex-wrap">
        <StatusBadge status={ticket.status} />
        <PriorityBadge priority={ticket.priority} />
      </div>
      <span className="text-[11px] text-zinc-400 dark:text-zinc-500 truncate max-w-[100px]">
        {ticket.assignedTo === "Unassigned" ? "Unassigned" : ticket.assignedTo}
      </span>
    </div>
  </div>
);

export default TicketCard;