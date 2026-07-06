import { UserPlus, UserMinus, Inbox } from "lucide-react";
import StatusBadge from "./StatusBadge";
import PriorityBadge from "./PriorityBadge";
import StatusUpdateMenu from "./StatusUpdateMenu";
import { formatTicketCode, formatRelativeTime } from "../utils/meta";

const TicketsTable = ({
  tickets,
  onStatusUpdate,
  onClaimTicket,
  onUnclaimTicket,
  claimingId,
  updatingId,
  currentAdminName,
}) => {
  if (tickets.length === 0) {
    return (
      <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 py-20 text-center shadow-sm">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-50 dark:bg-zinc-800">
          <Inbox className="h-5 w-5 text-zinc-400 dark:text-zinc-500" />
        </div>
        <p className="text-zinc-700 dark:text-zinc-300 text-sm font-medium">No tickets match this view</p>
        <p className="text-zinc-400 dark:text-zinc-500 text-xs mt-1">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tickets.map((t) => {
        const isUnassigned = !t.assignedTo || t.assignedTo === "Unassigned";
        const isClaimedByMe = t.assignedTo === currentAdminName;

        return (
          <div
            key={t._id}
            className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 shadow-sm hover:shadow-md transition-all duration-200"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-zinc-400 dark:text-zinc-500 mb-1">
                  {formatTicketCode(t._id)}
                </p>
                <p className="text-sm font-semibold text-zinc-900 dark:text-white truncate">{t.title}</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500 truncate mt-0.5">{t.description}</p>
              </div>
            </div>

            <div className="flex flex-row items-center gap-2 flex-wrap md:flex-nowrap mt-3">
              <span className="text-xs text-zinc-500 dark:text-zinc-400 mr-1">
                Submitted by{" "}
                <span className="font-medium text-zinc-700 dark:text-zinc-200">
                  {t.createdBy?.name || "Unknown"}
                </span>
              </span>
              <StatusBadge status={t.status} />
              <PriorityBadge priority={t.priority} />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
                {isUnassigned ? (
                  <span>Unassigned</span>
                ) : isClaimedByMe ? (
                  <span className="font-semibold text-zinc-900 dark:text-white">
                    Assigned to you
                  </span>
                ) : (
                  <span>Assigned to {t.assignedTo}</span>
                )}
                <span>·</span>
                <span className="font-mono">{formatRelativeTime(t.createdAt)}</span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-2 w-full sm:w-auto">
                {isUnassigned ? (
                  <button
                    onClick={() => onClaimTicket(t._id)}
                    disabled={claimingId === t._id}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-zinc-900 dark:border-white bg-zinc-900 dark:bg-white px-3 py-2 sm:py-1.5 text-xs font-semibold text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-100 transition-all duration-200 disabled:opacity-50 whitespace-nowrap w-full sm:w-auto"
                  >
                    <UserPlus className="h-3.5 w-3.5" />
                    {claimingId === t._id ? "Claiming…" : "Claim ticket"}
                  </button>
                ) : isClaimedByMe ? (
                  <button
                    onClick={() => onUnclaimTicket(t._id)}
                    disabled={claimingId === t._id}
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950 px-3 py-2 sm:py-1.5 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900 transition-all duration-200 disabled:opacity-50 whitespace-nowrap w-full sm:w-auto"
                  >
                    <UserMinus className="h-3.5 w-3.5" />
                    {claimingId === t._id ? "…" : "Unclaim"}
                  </button>
                ) : null}

                <StatusUpdateMenu
                  currentStatus={t.status}
                  updating={updatingId === t._id}
                  onUpdate={(status) => onStatusUpdate(t._id, status)}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TicketsTable;