import { Check, Minus, AlertTriangle, Flame } from "lucide-react";

const config = {
  Low: {
    icon: Minus,
    activeBorder: "border-zinc-900 dark:border-white",
    activeBg: "bg-zinc-50 dark:bg-zinc-800",
    activeRing: "ring-2 ring-zinc-900 dark:ring-white ring-offset-2 ring-offset-white dark:ring-offset-zinc-950",
    iconBg: "bg-zinc-100 dark:bg-zinc-800",
    iconText: "text-zinc-500 dark:text-zinc-400",
    sub: "Can wait",
  },
  Medium: {
    icon: AlertTriangle,
    activeBorder: "border-amber-600 dark:border-amber-500",
    activeBg: "bg-amber-50 dark:bg-amber-950",
    activeRing: "ring-2 ring-amber-600 dark:ring-amber-500 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950",
    iconBg: "bg-amber-100 dark:bg-amber-900",
    iconText: "text-amber-700 dark:text-amber-400",
    sub: "Needs attention",
  },
  High: {
    icon: Flame,
    activeBorder: "border-red-600 dark:border-red-500",
    activeBg: "bg-red-50 dark:bg-red-950",
    activeRing: "ring-2 ring-red-600 dark:ring-red-500 ring-offset-2 ring-offset-white dark:ring-offset-zinc-950",
    iconBg: "bg-red-100 dark:bg-red-900",
    iconText: "text-red-700 dark:text-red-400",
    sub: "Urgent issue",
  },
};

const PriorityRadioCard = ({ value, selected, onSelect }) => {
  const meta = config[value];
  const Icon = meta.icon;
  const active = selected === value;

  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={active}
      className={`relative flex flex-1 flex-col items-start gap-2.5 rounded-xl border-2 p-4 text-left transition-all duration-200 ${
        active
          ? `${meta.activeBorder} ${meta.activeBg} ${meta.activeRing}`
          : "border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:border-zinc-300 dark:hover:border-zinc-700"
      }`}
    >
      {active && (
        <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 dark:bg-white ring-2 ring-white dark:ring-zinc-950">
          <Check className="h-3 w-3 text-white dark:text-zinc-900" strokeWidth={3} />
        </span>
      )}

      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
          active ? meta.iconBg : "bg-zinc-100 dark:bg-zinc-800"
        }`}
      >
        <Icon
          className={`h-4 w-4 ${active ? meta.iconText : "text-zinc-400 dark:text-zinc-500"}`}
          strokeWidth={2}
        />
      </span>

      <div>
        <p className={`text-sm font-semibold ${active ? "text-zinc-900 dark:text-white" : "text-zinc-600 dark:text-zinc-400"}`}>
          {value}
        </p>
        <p className="text-[11px] text-zinc-400 dark:text-zinc-500 mt-0.5">{meta.sub}</p>
      </div>
    </button>
  );
};

export default PriorityRadioCard;