const MetricCard = ({ label, value, icon: Icon, tint }) => (
  <div className="relative overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm font-medium">{label}</p>
        <p className="mt-2 text-4xl font-bold text-zinc-900 dark:text-white tracking-tight tabular-nums">
          {value}
        </p>
      </div>
      {Icon && (
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${tint.bg}`}>
          <Icon className={`h-5 w-5 ${tint.icon}`} strokeWidth={2.2} />
        </div>
      )}
    </div>
    <div className={`absolute bottom-0 left-0 h-0.5 w-full ${tint.bar}`} />
  </div>
);

export default MetricCard;