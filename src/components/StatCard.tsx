interface StatCardProps {
  title: string;
  value: string;
  subtitle?: string;
  trend?: { value: string; up: boolean };
  icon: string;
  color: string;
}

export default function StatCard({ title, value, subtitle, trend, icon, color }: StatCardProps) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ background: `${color}18` }}
        >
          {icon}
        </div>
        {trend && (
          <span
            className="text-xs font-semibold px-2 py-0.5 rounded-full"
            style={{
              color: trend.up ? "var(--danger)" : "var(--success)",
              background: trend.up ? "rgba(239,68,68,0.1)" : "rgba(16,185,129,0.1)",
            }}
          >
            {trend.up ? "+" : "-"}{trend.value}
          </span>
        )}
      </div>
      <p className="text-sm font-medium mb-1" style={{ color: "var(--muted)" }}>
        {title}
      </p>
      <p className="text-2xl font-bold text-white">{value}</p>
      {subtitle && (
        <p className="text-xs mt-1" style={{ color: "var(--muted)" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
