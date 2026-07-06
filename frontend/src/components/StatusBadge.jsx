import { Circle, Clock, CheckCircle2 } from "lucide-react";
import { STATUS_META } from "../utils/meta";

const ICONS = {
  Open: Circle,
  "In-Progress": Clock,
  Resolved: CheckCircle2,
};

const StatusBadge = ({ status }) => {
  const meta = STATUS_META[status] || STATUS_META.Open;
  const Icon = ICONS[status] || Circle;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1 text-xs font-medium ${meta.text}`}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} />
      {status}
    </span>
  );
};

export default StatusBadge;