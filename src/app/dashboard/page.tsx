"use client";

import { useMemo } from "react";
import { useExpenses } from "@/components/ExpenseStore";
import StatCard from "@/components/StatCard";
import { CATEGORIES } from "@/types";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";

export default function DashboardPage() {
  const { expenses } = useExpenses();

  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();
  const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
  const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

  const thisMonthExpenses = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const lastMonthExpenses = expenses.filter((e) => {
    const d = new Date(e.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

  const totalThisMonth = thisMonthExpenses.reduce((s, e) => s + e.amount, 0);
  const totalLastMonth = lastMonthExpenses.reduce((s, e) => s + e.amount, 0);
  const diff = totalLastMonth > 0 ? Math.abs(((totalThisMonth - totalLastMonth) / totalLastMonth) * 100) : 0;
  const isUp = totalThisMonth > totalLastMonth;

  const avgPerDay = useMemo(() => {
    const days = now.getDate();
    return days > 0 ? totalThisMonth / days : 0;
  }, [totalThisMonth, now]);

  // Category breakdown
  const byCategory = useMemo(() => {
    const map: Record<string, number> = {};
    thisMonthExpenses.forEach((e) => {
      map[e.category] = (map[e.category] ?? 0) + e.amount;
    });
    return CATEGORIES.filter((c) => map[c.value])
      .map((c) => ({ name: c.label, value: map[c.value], color: c.color, icon: c.icon }))
      .sort((a, b) => b.value - a.value);
  }, [thisMonthExpenses]);

  // Monthly trend (last 6 months)
  const monthlyTrend = useMemo(() => {
    const months = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(currentYear, currentMonth - i, 1);
      const m = d.getMonth();
      const y = d.getFullYear();
      const total = expenses
        .filter((e) => {
          const ed = new Date(e.date);
          return ed.getMonth() === m && ed.getFullYear() === y;
        })
        .reduce((s, e) => s + e.amount, 0);
      months.push({
        name: d.toLocaleDateString("en", { month: "short" }),
        total: parseFloat(total.toFixed(2)),
      });
    }
    return months;
  }, [expenses, currentMonth, currentYear]);

  const recent = [...expenses].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted)" }}>
          {now.toLocaleDateString("en", { month: "long", year: "numeric" })} overview
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="This Month"
          value={`€${totalThisMonth.toFixed(2)}`}
          trend={{ value: `${diff.toFixed(1)}%`, up: isUp }}
          icon="💳"
          color="#6366f1"
          subtitle="vs last month"
        />
        <StatCard
          title="Avg / Day"
          value={`€${avgPerDay.toFixed(2)}`}
          icon="📅"
          color="#a855f7"
        />
        <StatCard
          title="Transactions"
          value={String(thisMonthExpenses.length)}
          icon="🧾"
          color="#10b981"
          subtitle="this month"
        />
        <StatCard
          title="Top Category"
          value={byCategory[0]?.icon ?? "—"}
          subtitle={byCategory[0]?.name ?? "None"}
          icon="🏆"
          color="#f59e0b"
        />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* Bar chart */}
        <div className="card p-5 lg:col-span-2">
          <h2 className="text-sm font-semibold text-white mb-4">Monthly Spending</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyTrend} barSize={28}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="name" tick={{ fill: "#6b6b80", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#6b6b80", fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `€${v}`} />
              <Tooltip
                contentStyle={{ background: "#13131f", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", color: "#f0f0f5" }}
                formatter={(v) => [`€${v}`, "Total"]}
              />
              <Bar dataKey="total" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie chart */}
        <div className="card p-5">
          <h2 className="text-sm font-semibold text-white mb-4">By Category</h2>
          {byCategory.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={150}>
                <PieChart>
                  <Pie data={byCategory} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value" strokeWidth={0}>
                    {byCategory.map((c) => (
                      <Cell key={c.name} fill={c.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ background: "#13131f", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", color: "#f0f0f5" }}
                    formatter={(v) => [`€${Number(v).toFixed(2)}`, ""]}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-1.5 mt-3">
                {byCategory.slice(0, 4).map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                      <span style={{ color: "var(--muted)" }}>{c.name}</span>
                    </div>
                    <span className="font-medium text-white">€{c.value.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-center mt-8" style={{ color: "var(--muted)" }}>No data yet</p>
          )}
        </div>
      </div>

      {/* Recent */}
      <div className="card p-5">
        <h2 className="text-sm font-semibold text-white mb-4">Recent Expenses</h2>
        <div className="flex flex-col gap-0">
          {recent.map((e, i) => {
            const cat = CATEGORIES.find((c) => c.value === e.category);
            return (
              <div
                key={e.id}
                className="flex items-center justify-between py-3"
                style={{ borderBottom: i < recent.length - 1 ? "1px solid var(--border)" : "none" }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg" style={{ background: `${cat?.color}18` }}>
                    {cat?.icon}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{e.title}</p>
                    <p className="text-xs" style={{ color: "var(--muted)" }}>
                      {new Date(e.date).toLocaleDateString("en", { day: "numeric", month: "short" })} · {cat?.label}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-white">€{e.amount.toFixed(2)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
