import { Minus, AlertTriangle, Flame } from "lucide-react";
import { PRIORITY_META } from "../utils/meta";

const ICONS = { Low: Minus, Medium: AlertTriangle, High: Flame };

const PriorityBadge = ({ priority }) => {
  const meta = PRIORITY_META[priority] || PRIORITY_META.Medium;
  const Icon = ICONS[priority] || Minus;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${meta.border} ${meta.bg} px-2.5 py-1 text-xs font-medium ${meta.text}`}
    >
      <Icon className="h-3 w-3" strokeWidth={2.5} />
      {priority}
    </span>
  );
};

export default PriorityBadge;